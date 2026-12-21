-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production.
-- Migration 0010 (2026-12-21): schema for UI features added after the v0.3 draft --
-- allergies/medical-history popups, first-login onboarding, Live Lecture screen,
-- WhatsApp-style guided staff chat (app + website, same thread), website guest
-- booking/query (claimable), help-agent feature flag, Daily Activity naming.
-- Supabase only, throwaway project only. Apply after 0001->0009.

-- ---------------------------------------------------------------------------
-- 1. Patient profile: onboarding state (gender/blood_group already in 0001)
-- ---------------------------------------------------------------------------
alter table public.patients
  add column if not exists onboarded_at timestamptz,
  add column if not exists profile_completed boolean not null default false,
  add column if not exists onboarding_step text
    check (onboarding_step in ('welcome','language','profile','health','guide','done'));
comment on column public.patients.onboarded_at is
  'First-login guide finished/skipped at; null = show onboarding on next login';
comment on column public.patients.profile_completed is
  'Onboarding profile-fill (name/dob/gender/blood group/allergies/history) completed';
-- Profile-fill columns patient may update on own row (extends 0007 column grant).
grant update (dob, gender, blood_group, onboarded_at, profile_completed, onboarding_step)
  on public.patients to authenticated;

-- ---------------------------------------------------------------------------
-- 2. Allergies + medical history (Profile popups; add/remove, local-state in UI)
-- ---------------------------------------------------------------------------
create table public.patient_allergies (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  name text not null check (length(btrim(name)) between 1 and 120),
  severity text not null default 'moderate'
    check (severity in ('mild','moderate','severe')),
  notes text,
  recorded_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create unique index patient_allergies_uq
  on public.patient_allergies(patient_id, lower(btrim(name)));
create index patient_allergies_patient_idx on public.patient_allergies(patient_id);

create table public.patient_medical_history (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  condition text not null check (length(btrim(condition)) between 1 and 200),
  since_year int check (since_year between 1900 and 2100),
  status text not null default 'active'
    check (status in ('active','resolved','monitoring')),
  notes text,
  recorded_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create unique index patient_medical_history_uq
  on public.patient_medical_history(patient_id, lower(btrim(condition)));
create index patient_medical_history_patient_idx
  on public.patient_medical_history(patient_id);

-- ---------------------------------------------------------------------------
-- 3. Live lectures + reminders/registrations (Live Lecture screen)
--    content_posts type='lecture' (0006) stays for feed posts; scheduled live
--    sessions with join links live here. join_url is column-protected (below).
-- ---------------------------------------------------------------------------
create table public.live_lectures (
  id uuid primary key default gen_random_uuid(),
  title_en text not null, title_hi text,
  description_en text, description_hi text,
  speaker_doctor_id uuid references public.doctors(id),
  speaker_name text,
  starts_at timestamptz not null,
  duration_minutes int not null default 60 check (duration_minutes between 5 and 480),
  join_url text,
  thumbnail_icon text not null default 'video',
  status text not null default 'upcoming'
    check (status in ('upcoming','live','ended','cancelled')),
  created_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create index live_lectures_starts_idx on public.live_lectures(starts_at)
  where status in ('upcoming','live');

create table public.lecture_registrations (
  id uuid primary key default gen_random_uuid(),
  lecture_id uuid not null references public.live_lectures(id) on delete cascade,
  patient_id uuid not null references public.patients(id) on delete cascade,
  remind boolean not null default true,
  reminder_sent_at timestamptz,
  joined_at timestamptz,
  created_at timestamptz not null default now(),
  unique (lecture_id, patient_id));
create index lecture_registrations_patient_idx
  on public.lecture_registrations(patient_id, created_at desc);
create index lecture_registrations_remind_idx
  on public.lecture_registrations(lecture_id)
  where remind and reminder_sent_at is null;

-- Join link only for registered patients inside the join window (or staff).
create or replace function public.lecture_join_url(p_lecture_id uuid) returns text
language plpgsql stable security definer set search_path = '' as $$
declare v_url text; v_start timestamptz; v_dur int; v_status text;
begin
  select join_url, starts_at, duration_minutes, status
    into v_url, v_start, v_dur, v_status
    from public.live_lectures where id = p_lecture_id;
  if v_url is null then return null; end if;
  if public.current_staff_role() in ('reception','support','admin','owner') then
    return v_url; end if;
  if v_status not in ('upcoming','live')
     or now() < v_start - interval '15 minutes'
     or now() > v_start + make_interval(mins => v_dur) + interval '30 minutes' then
    raise exception 'lecture not joinable now'; end if;
  if not exists (select 1 from public.lecture_registrations r
                 where r.lecture_id = p_lecture_id
                   and r.patient_id = public.current_patient_id()) then
    raise exception 'register for the lecture first'; end if;
  return v_url;
end $$;

-- ---------------------------------------------------------------------------
-- 4. Support chat extensions (guided prompts, guest queries, assignment)
--    Same thread in app + website + staff inbox. Guest rows are created by
--    Edge Function (service_role) only -- anon gets no direct table access.
-- ---------------------------------------------------------------------------
alter table public.support_tickets
  alter column patient_id drop not null,
  add column if not exists category text
    check (category in ('appointment','medicine','billing','report','other')),
  add column if not exists guided_step text not null default 'category'
    check (guided_step in ('category','subject','details','phone','open')),
  add column if not exists guided_state jsonb not null default '{}'::jsonb,
  add column if not exists guest_name text,
  add column if not exists guest_phone text
    check (guest_phone is null or guest_phone ~ '^\+91[6-9][0-9]{9}$'),
  add column if not exists source text not null default 'app'
    check (source in ('app','website','help_agent')),
  add column if not exists claim_token_hash text,
  add column if not exists claimed_at timestamptz,
  add column if not exists resolved_at timestamptz,
  add column if not exists last_message_at timestamptz;
-- Status vocabulary for UI: open -> replied -> resolved (+ legacy in_progress/closed).
alter table public.support_tickets drop constraint if exists support_tickets_status_check;
alter table public.support_tickets add constraint support_tickets_status_check
  check (status in ('open','replied','in_progress','resolved','closed'));
alter table public.support_tickets add constraint support_tickets_owner_check
  check (patient_id is not null or guest_phone is not null);
create index support_tickets_status_idx
  on public.support_tickets(status, last_message_at desc nulls last);
create index support_tickets_assigned_idx
  on public.support_tickets(assigned_staff_id, status)
  where assigned_staff_id is not null;
create index support_tickets_guest_phone_idx
  on public.support_tickets(guest_phone) where patient_id is null;

alter table public.support_messages
  alter column sender_user_id drop not null,
  add column if not exists sender_kind text not null default 'patient'
    check (sender_kind in ('patient','staff','guest','system')),
  add column if not exists delivered_at timestamptz,
  add column if not exists read_at timestamptz;
comment on column public.support_messages.sender_kind is
  'system = guided-prompt bot messages; guest = website visitor before claim';

-- Guard: patients may not reassign/resolve/relabel their ticket; staff may.
-- (Column grants cannot split patient vs staff, so enforce in trigger.)
create or replace function public.support_ticket_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if public.current_staff_role() in ('reception','support','admin','owner') then
    if new.status = 'resolved' and old.status <> 'resolved' then
      new.resolved_at := coalesce(new.resolved_at, now());
    end if;
    if new.status in ('open','replied','in_progress') then
      new.resolved_at := null;
    end if;
  elsif auth.uid() is not null then
    -- Claim path: guest ticket (patient_id null) binding to the claiming patient.
    if old.patient_id is null and new.patient_id = public.current_patient_id() then
      new.updated_at := now();
      return new;
    end if;
    if new.assigned_staff_id is distinct from old.assigned_staff_id
       or new.resolved_at is distinct from old.resolved_at
       or new.patient_id is distinct from old.patient_id
       or new.guest_phone is distinct from old.guest_phone
       or new.claim_token_hash is distinct from old.claim_token_hash then
      raise exception 'not authorised to change ticket assignment/ownership';
    end if;
    if new.status not in ('open','closed') and new.status is distinct from old.status then
      raise exception 'patients may only reopen or close their query';
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists support_tickets_guard on public.support_tickets;
create trigger support_tickets_guard before update on public.support_tickets
  for each row execute function public.support_ticket_guard();

-- Insert sanitiser: patient-created tickets start unassigned/open, no guest fields.
create or replace function public.support_ticket_insert_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null
     and public.current_staff_role() not in ('reception','support','admin','owner') then
    new.assigned_staff_id := null;
    new.resolved_at := null;
    new.claim_token_hash := null;
    new.claimed_at := null;
    new.guest_name := null;
    new.guest_phone := null;
    new.status := 'open';
  end if;
  return new;
end $$;
drop trigger if exists support_tickets_insert_guard on public.support_tickets;
create trigger support_tickets_insert_guard before insert on public.support_tickets
  for each row execute function public.support_ticket_insert_guard();

-- Outbox on ticket status/assignment change (IDs only, no message body/PHI).
create or replace function public.support_ticket_outbox() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.outbox_events(aggregate, aggregate_id, event_type, payload)
    values ('support', new.id, 'support.created',
            jsonb_build_object('ticket_id', new.id, 'source', new.source));
  elsif new.status is distinct from old.status
     or new.assigned_staff_id is distinct from old.assigned_staff_id then
    insert into public.outbox_events(aggregate, aggregate_id, event_type, payload)
    values ('support', new.id, 'support.' || new.status,
            jsonb_build_object('ticket_id', new.id, 'status', new.status));
  end if;
  return new;
end $$;
drop trigger if exists support_tickets_outbox on public.support_tickets;
create trigger support_tickets_outbox after insert or update on public.support_tickets
  for each row execute function public.support_ticket_outbox();

-- Claim a guest ticket/appointment thread after OTP login (hash checked in
-- Edge Function; this RPC only binds an already-verified phone match).
create or replace function public.claim_guest_records() returns int
language plpgsql security definer set search_path = '' as $$
declare v_patient uuid := public.current_patient_id(); v_phone text; v_n int := 0; v_m int := 0;
begin
  if v_patient is null then raise exception 'patient profile required'; end if;
  select phone into v_phone from public.users where id = auth.uid();
  if v_phone is null then return 0; end if;
  update public.support_tickets
     set patient_id = v_patient, claimed_at = now(), claim_token_hash = null
   where patient_id is null and guest_phone = v_phone;
  get diagnostics v_n = row_count;
  update public.appointments
     set patient_id = v_patient, claimed_at = now(), claim_token_hash = null
   where patient_id is null and guest_phone = v_phone
     and status in ('booked','confirmed');
  get diagnostics v_m = row_count;
  return v_n + v_m;
end $$;

-- ---------------------------------------------------------------------------
-- 5. Website guest booking (claimable; created via Edge Function/service_role
--    or reception -- no anon insert policy, slot unique index still applies)
-- ---------------------------------------------------------------------------
alter table public.appointments
  alter column patient_id drop not null,
  add column if not exists guest_name text,
  add column if not exists guest_phone text
    check (guest_phone is null or guest_phone ~ '^\+91[6-9][0-9]{9}$'),
  add column if not exists claim_token_hash text,
  add column if not exists claimed_at timestamptz;
alter table public.appointments add constraint appointments_owner_check
  check (patient_id is not null or guest_phone is not null);
create index appointments_guest_phone_idx
  on public.appointments(guest_phone) where patient_id is null;

-- ---------------------------------------------------------------------------
-- 6. Settings: help-agent flag (toggleable, decision pending) + Daily Activity
-- ---------------------------------------------------------------------------
insert into public.app_settings (key, value, value_type, description) values
  ('help_agent_enabled','true','bool',
   'Website floating help agent vs old-school query page; DECISION PENDING (2026-12-21), admin toggle'),
  ('daily_activity_enabled','true','bool',
   'Daily Activity feed (renamed from Daily Digest 2026-12-21; HI: daily activity label)')
on conflict (key) do nothing;
comment on table public.content_posts is
  'Feed content incl. Daily Activity (renamed from Daily Digest 2026-12-21) health tips/lectures';

-- Public-safe settings projection gains the two UI flags (replaces 0009 version).
create or replace function public.public_settings() returns table(key text, value jsonb)
language sql stable security definer set search_path = '' as $$
  select key, value from public.app_settings
  where key in ('pharmacy_enabled','checkout_freeze','cod_enabled',
                'consultation_online_payment_enabled','delivery_fee_paise',
                'help_agent_enabled','daily_activity_enabled','feed_enabled') $$;

-- Outbox allowlist gains lecture/patient aggregates (replaces 0009 version).
create or replace function public.outbox_emit(p_aggregate text, p_aggregate_id uuid,
  p_event_type text, p_payload jsonb default '{}'::jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if p_aggregate not in ('appointment','order','payment','prescription','support',
                         'lecture','patient')
     or p_event_type !~ '^[a-z]+\\.[a-z_]+$' or length(p_payload::text) > 500 then
    raise exception 'bad event'; end if;
  insert into public.outbox_events(aggregate, aggregate_id, event_type, payload)
  values (p_aggregate, p_aggregate_id, p_event_type, p_payload) returning id into v_id;
  return v_id;
end $$;

-- ---------------------------------------------------------------------------
-- 7. RLS + grants for new tables (deny-by-default, per-verb, least privilege)
-- ---------------------------------------------------------------------------
alter table public.patient_allergies enable row level security;
alter table public.patient_medical_history enable row level security;
alter table public.live_lectures enable row level security;
alter table public.lecture_registrations enable row level security;

-- Allergies/history: patient own CRUD; treating doctor read; pharmacist/admin
-- read (allergy check at dispensing); reception no clinical detail.
create policy allergies_select on public.patient_allergies for select using (
  patient_id = public.current_patient_id()
  or public.current_staff_role() in ('pharmacist','admin','owner')
  or exists (select 1 from public.appointments a join public.doctors d on d.id = a.doctor_id
             where a.patient_id = patient_allergies.patient_id and d.user_id = auth.uid()));
create policy allergies_insert_own on public.patient_allergies for insert with check (
  patient_id = public.current_patient_id()
  or public.current_staff_role() in ('doctor','admin','owner'));
create policy allergies_update_own on public.patient_allergies for update
  using (patient_id = public.current_patient_id()
         or public.current_staff_role() in ('doctor','admin','owner'))
  with check (patient_id = public.current_patient_id()
              or public.current_staff_role() in ('doctor','admin','owner'));
create policy allergies_delete_own on public.patient_allergies for delete using (
  patient_id = public.current_patient_id()
  or public.is_admin());

create policy history_select on public.patient_medical_history for select using (
  patient_id = public.current_patient_id()
  or public.is_admin()
  or exists (select 1 from public.appointments a join public.doctors d on d.id = a.doctor_id
             where a.patient_id = patient_medical_history.patient_id and d.user_id = auth.uid()));
create policy history_insert_own on public.patient_medical_history for insert with check (
  patient_id = public.current_patient_id()
  or public.current_staff_role() in ('doctor','admin','owner'));
create policy history_update_own on public.patient_medical_history for update
  using (patient_id = public.current_patient_id()
         or public.current_staff_role() in ('doctor','admin','owner'))
  with check (patient_id = public.current_patient_id()
              or public.current_staff_role() in ('doctor','admin','owner'));
create policy history_delete_own on public.patient_medical_history for delete using (
  patient_id = public.current_patient_id()
  or public.is_admin());

-- Lectures: upcoming/live/ended readable by signed-in users (website shows
-- schedule too, but join_url column is revoked below); writes admin/owner.
create policy lectures_select on public.live_lectures for select using (
  status in ('upcoming','live','ended') or public.is_admin());
create policy lectures_write on public.live_lectures for all
  using (public.is_admin()) with check (public.is_admin());
create policy lecture_reg_select on public.lecture_registrations for select using (
  patient_id = public.current_patient_id()
  or public.current_staff_role() in ('reception','support','admin','owner'));
create policy lecture_reg_insert_own on public.lecture_registrations for insert with check (
  patient_id = public.current_patient_id());
create policy lecture_reg_update_own on public.lecture_registrations for update
  using (patient_id = public.current_patient_id())
  with check (patient_id = public.current_patient_id());
create policy lecture_reg_delete_own on public.lecture_registrations for delete using (
  patient_id = public.current_patient_id());

-- Support: split 0007 all-policy so guest rows stay staff/service-only and
-- patients cannot insert tickets for others. Messages: read-receipt update.
drop policy if exists tickets_own on public.support_tickets;
create policy tickets_select on public.support_tickets for select using (
  patient_id = public.current_patient_id()
  or public.current_staff_role() in ('reception','support','admin','owner'));
create policy tickets_insert on public.support_tickets for insert with check (
  patient_id = public.current_patient_id()
  or public.current_staff_role() in ('reception','support','admin','owner'));
create policy tickets_update on public.support_tickets for update
  using (patient_id = public.current_patient_id()
         or public.current_staff_role() in ('reception','support','admin','owner'))
  with check (patient_id = public.current_patient_id()
              or public.current_staff_role() in ('reception','support','admin','owner'));
-- Column grants: guided state/category/subject by patient; assignment/resolve
-- columns staff-only in effect via support_ticket_guard trigger above.
revoke update on public.support_tickets from authenticated;
grant update (status, category, subject, guided_step, guided_state,
              assigned_staff_id, resolved_at, last_message_at)
  on public.support_tickets to authenticated;
create policy messages_update_read on public.support_messages for update
  using (exists (select 1 from public.support_tickets t
                 where t.id = ticket_id
                   and (t.patient_id = public.current_patient_id()
                        or public.current_staff_role()
                           in ('reception','support','admin','owner'))))
  with check (true);
revoke update on public.support_messages from authenticated;
grant update (read_at, delivered_at) on public.support_messages to authenticated;

-- Table grants (RLS still applies; service_role bypass is server-only).
grant select, insert, update, delete
  on public.patient_allergies, public.patient_medical_history,
     public.lecture_registrations to authenticated;
-- Column-level select excluding join_url (table grant would expose it).
revoke select on public.live_lectures from authenticated, anon;
grant select (id, title_en, title_hi, description_en, description_hi,
              speaker_doctor_id, speaker_name, starts_at, duration_minutes,
              thumbnail_icon, status, created_by, created_at, updated_at)
  on public.live_lectures to authenticated;
grant insert, update, delete on public.live_lectures to authenticated;  -- RLS: admin only
grant all on public.patient_allergies, public.patient_medical_history,
  public.live_lectures, public.lecture_registrations to service_role;
grant execute on function public.lecture_join_url(uuid),
  public.claim_guest_records(), public.public_settings() to authenticated;
