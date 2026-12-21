-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production.
-- Migration 0011 (2026-12-21): app-wide request log + offline queue support.
-- Every write/sensitive action is first logged, then decided by user +
-- privileges before execution (request gateway). Tier 1 = always log+decide
-- synchronously, online only (payments, refunds, Rx, exports, config, role
-- changes). Tier 2 = log, decide in DB, may arrive from offline queue
-- (booking, order intent, query). Tier 3 reads are not logged.
-- Retention: entries older than 1 day are cleared (operational gate only;
-- audit_logs hash-chain + PITR remain the long-term record). Excluded from
-- SQLite snapshot sync views (0008) -- operational core only, no full import.
-- Reads are cursor-batched (<=50) so dashboards never hydrate the full table.
-- Supabase only, throwaway project only. Apply after 0001->0010.

create table public.app_requests (
  id uuid primary key default gen_random_uuid(),
  client_request_id uuid not null,
  idempotency_key text not null,
  user_id uuid references public.users(id),
  patient_id uuid references public.patients(id),
  actor_role text not null default 'patient'
    check (actor_role in ('patient','guest','owner','admin','doctor',
                          'reception','pharmacist','support','system')),
  privilege_snapshot jsonb not null default '{}'::jsonb,
  tier int not null check (tier in (1,2)),
  action text not null check (length(btrim(action)) between 1 and 80),
  payload_hash text not null check (payload_hash ~ '^[0-9a-f]{64}$'),
  source text not null default 'app'
    check (source in ('app','website','help_agent','staff','admin','system')),
  queued_offline boolean not null default false,
  status text not null default 'pending'
    check (status in ('pending','approved','denied','executed','failed','expired')),
  decision_reason text,
  outcome_code text
    check (outcome_code in ('ok','slot_taken','stock_unavailable','price_changed',
                            'rx_required','payment_required','privilege_denied',
                            'expired','duplicate','validation_failed')),
  outcome_entity text, outcome_id uuid,
  decided_by uuid references public.users(id), decided_at timestamptz,
  client_created_at timestamptz not null default now(),
  received_at timestamptz not null default now(),
  expires_at timestamptz,
  executed_at timestamptz,
  unique (idempotency_key),
  unique (client_request_id),
  check (tier = 2 or not queued_offline),
  check (expires_at is null or expires_at > client_created_at));
comment on table public.app_requests is
  'Request gateway log: metadata + payload hash only, never PHI payload. 1-day retention.';
comment on column public.app_requests.privilege_snapshot is
  'Role/flags at decision time (no PHI); privilege is rechecked at execution.';
create index app_requests_pending_idx on public.app_requests(received_at)
  where status = 'pending';
create index app_requests_user_idx on public.app_requests(user_id, received_at desc);
create index app_requests_cursor_idx on public.app_requests(received_at desc, id desc);
create index app_requests_action_idx on public.app_requests(action, status, received_at desc);

-- Submit (Edge/service or authenticated own): Tier 1 queued offline is
-- rejected; booking/order intent from offline queue expires in 30 minutes.
create or replace function public.submit_app_request(
  p_client_request_id uuid, p_idempotency_key text, p_tier int, p_action text,
  p_payload_hash text, p_source text default 'app',
  p_queued_offline boolean default false,
  p_client_created_at timestamptz default now())
returns public.app_requests
language plpgsql security definer set search_path = '' as $$
declare v_row public.app_requests; v_role text; v_patient uuid;
begin
  if p_tier = 1 and p_queued_offline then
    raise exception 'tier1_online_only: sensitive actions cannot be queued offline';
  end if;
  v_role := coalesce(public.current_staff_role(),
                     case when auth.uid() is not null then 'patient' else 'guest' end);
  v_patient := public.current_patient_id();
  insert into public.app_requests(
    client_request_id, idempotency_key, user_id, patient_id, actor_role,
    privilege_snapshot, tier, action, payload_hash, source, queued_offline,
    client_created_at, expires_at)
  values (p_client_request_id, p_idempotency_key, auth.uid(), v_patient, v_role,
    jsonb_build_object('role', v_role, 'source', p_source),
    p_tier, p_action, p_payload_hash, p_source, p_queued_offline,
    p_client_created_at,
    case when p_queued_offline and p_action in ('book_appointment','create_order')
         then p_client_created_at + interval '30 minutes' end)
  on conflict (idempotency_key) do update set idempotency_key = excluded.idempotency_key
  returning * into v_row;
  return v_row;
end $$;

-- Decide: privilege rechecked now, not at queue time. Tier 1: admin/owner
-- (or pharmacist for pharmacy actions). Tier 2: staff roles or system auto.
create or replace function public.decide_app_request(
  p_request_id uuid, p_approve boolean, p_reason text default null)
returns public.app_requests
language plpgsql security definer set search_path = '' as $$
declare v_row public.app_requests; v_role text;
begin
  v_role := public.current_staff_role();
  select * into v_row from public.app_requests where id = p_request_id for update;
  if not found then raise exception 'request not found'; end if;
  if v_row.status <> 'pending' then return v_row; end if;
  if v_row.expires_at is not null and v_row.expires_at < now() then
    update public.app_requests set status = 'expired', outcome_code = 'expired',
      decided_at = now() where id = p_request_id returning * into v_row;
    return v_row;
  end if;
  if v_row.tier = 1 and v_role not in ('admin','owner','pharmacist') then
    raise exception 'privilege_denied: tier1 decision needs admin/owner/pharmacist';
  end if;
  if v_row.tier = 2 and v_role not in
     ('reception','support','pharmacist','doctor','admin','owner') then
    raise exception 'privilege_denied: tier2 decision needs staff role';
  end if;
  update public.app_requests
     set status = case when p_approve then 'approved' else 'denied' end,
         decision_reason = p_reason,
         outcome_code = case when p_approve then outcome_code else 'privilege_denied' end,
         decided_by = auth.uid(), decided_at = now()
   where id = p_request_id returning * into v_row;
  return v_row;
end $$;

-- Cursor-batched hydration: never load full table. Limit hard-capped at 50.
create or replace function public.list_app_requests(
  p_cursor_received_at timestamptz default null, p_cursor_id uuid default null,
  p_limit int default 50, p_status text default null, p_action text default null)
returns setof public.app_requests
language sql stable security definer set search_path = '' as $$
  select * from public.app_requests r
  where (public.current_staff_role() in
           ('reception','support','pharmacist','doctor','admin','owner')
         or r.user_id = auth.uid())
    and (p_status is null or r.status = p_status)
    and (p_action is null or r.action = p_action)
    and (p_cursor_received_at is null
         or (r.received_at, r.id) < (p_cursor_received_at, p_cursor_id))
  order by r.received_at desc, r.id desc
  limit least(greatest(coalesce(p_limit, 50), 1), 50)
$$;

-- Retention: batched delete older than 1 day. Schedule hourly via pg_cron:
--   select cron.schedule('app-requests-cleanup','7 * * * *',
--     $$select public.cleanup_app_requests()$$);
-- (pg_cron enablement is dashboard/config; function is safe to call manually.)
create or replace function public.cleanup_app_requests(p_batch int default 5000)
returns int language plpgsql security definer set search_path = '' as $$
declare v_deleted int;
begin
  delete from public.app_requests
   where id in (select id from public.app_requests
                 where received_at < now() - interval '1 day'
                 order by received_at limit greatest(p_batch, 1));
  get diagnostics v_deleted = row_count;
  return v_deleted;
end $$;

alter table public.app_requests enable row level security;
create policy app_requests_select on public.app_requests for select using (
  user_id = auth.uid()
  or public.current_staff_role() in
       ('reception','support','pharmacist','doctor','admin','owner'));
create policy app_requests_insert on public.app_requests for insert with check (
  user_id = auth.uid());
-- No direct update/delete for authenticated: decide/cleanup RPCs only.
revoke all on public.app_requests from anon, authenticated;
grant select, insert on public.app_requests to authenticated;
grant all on public.app_requests to service_role;
grant execute on function public.submit_app_request(uuid,text,int,text,text,text,boolean,timestamptz),
  public.decide_app_request(uuid,boolean,text),
  public.list_app_requests(timestamptz,uuid,int,text,text) to authenticated;
revoke execute on function public.cleanup_app_requests(int) from public, anon, authenticated;
grant execute on function public.cleanup_app_requests(int) to service_role;
