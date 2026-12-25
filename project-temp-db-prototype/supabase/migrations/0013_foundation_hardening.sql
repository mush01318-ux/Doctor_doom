-- Migration 0013: foundation hardening + profile creation.
-- Alp release careflow-0.1.0-alp (2026-12-25). Fixes foundation audit
-- MEDIUM #2-#6 (docs/reports/audits/2026-12-24-foundation-audit.md) and
-- LOW #13 (admin-settings allowlist is in the Edge Function, same commit).
-- No new tables. Revert notes per section.

-- #4: setting helpers are internal. SECURITY DEFINER RPCs that call them run
-- as owner, so client grants are not needed. Clients use public_settings()
-- (allowlisted keys only); grant that to anon too (guest website flags).
revoke execute on function public.setting_bool(text,boolean),
  public.setting_int(text,int) from public, anon, authenticated;
grant execute on function public.public_settings() to anon, authenticated;

-- #3: audit_write stays callable by authenticated (Edge Functions call it
-- with the acting user's client so actor is stamped from auth.uid()), but
-- only for allowlisted action/entity pairs and capped payloads. Arbitrary
-- chain pollution / forged-looking events are rejected.
create or replace function public.audit_write(p_action text, p_entity text, p_entity_id uuid,
  p_before jsonb default null, p_after jsonb default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_prev text; v_id uuid; v_now timestamptz := now();
begin
  if auth.uid() is null then raise exception 'actor required'; end if;
  if not (
    (p_action = 'refund.requested' and p_entity = 'payment')
    or (p_action = 'snapshot.export' and p_entity = 'sync')
    or (p_action like 'settings.%' and p_entity = 'app_settings'
        and public.current_staff_role() = 'owner')
    or (p_action = 'profile.created' and p_entity = 'patient')
  ) then raise exception 'audit action not allowlisted'; end if;
  if length(coalesce(p_before::text,'')) > 2000
     or length(coalesce(p_after::text,'')) > 2000 then
    raise exception 'audit payload too large'; end if;
  perform pg_advisory_xact_lock(hashtext('audit_chain'));
  select row_hash into v_prev from public.audit_logs order by seq desc limit 1;
  insert into public.audit_logs(actor_user_id, actor_role, action, entity, entity_id, before, after, prev_hash, row_hash, created_at)
  values (auth.uid(), public.current_staff_role(), p_action, p_entity, p_entity_id, p_before, p_after, v_prev,
          encode(sha256(convert_to(coalesce(v_prev,'') || auth.uid()::text || p_action || p_entity ||
                 coalesce(p_entity_id::text,'') || coalesce(p_before::text,'') ||
                 coalesce(p_after::text,'') || v_now::text, 'UTF8')), 'hex'), v_now)
  returning id into v_id;
  return v_id;
end $$;

-- #5: app_settings direct writes closed. Owner reads via settings_select
-- (0009, admin/owner); writes only through admin-settings Edge Function
-- (service role, allowlist + type/range + audit). No PostgREST bypass.
drop policy if exists settings_write on public.app_settings;
revoke insert, update, delete on public.app_settings from authenticated, anon;

-- #6: consents append-only. Patient inserts own (granted_at server-stamped:
-- column default now(), client cannot set it via column grants), reads own,
-- may only stamp revoked_at. No update of other columns, no delete.
drop policy if exists consents_own on public.consents;
create policy consents_select on public.consents for select
  using (user_id = auth.uid() or public.is_admin());
create policy consents_insert on public.consents for insert
  with check (user_id = auth.uid() and revoked_at is null);
create policy consents_revoke on public.consents for update
  using (user_id = auth.uid() and revoked_at is null)
  with check (user_id = auth.uid());
revoke insert, update, delete on public.consents from authenticated;
grant insert (user_id, purpose, version) on public.consents to authenticated;
grant update (revoked_at) on public.consents to authenticated;

-- #2: profile creation path. After Supabase phone-OTP signup, the patient
-- calls create_patient_profile once. Server stamps identity from auth.uid()
-- + auth.users phone; no role fields are accepted, staff rows are never
-- created here (staff/doctor/admin remain admin-invited, service-role only).
-- Idempotent: repeat calls return the existing patient id.
create or replace function public.create_patient_profile(
  p_full_name text, p_language_pref text default 'en')
returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := auth.uid(); v_phone text; v_patient uuid;
begin
  if v_uid is null then raise exception 'auth required'; end if;
  if p_full_name is null or length(trim(p_full_name)) < 2
     or length(p_full_name) > 120 then raise exception 'bad name'; end if;
  if p_language_pref not in ('en','hi') then raise exception 'bad language'; end if;
  select id into v_patient from public.patients where user_id = v_uid;
  if v_patient is not null then return v_patient; end if;
  if exists (select 1 from public.staff_members where user_id = v_uid) then
    raise exception 'staff account cannot create patient profile'; end if;
  select phone into v_phone from auth.users where id = v_uid;
  insert into public.users (id, phone, auth_provider)
  values (v_uid,
          case when v_phone ~ '^\+91[6-9][0-9]{9}$' then v_phone end,
          'phone_otp')
  on conflict (id) do nothing;
  insert into public.patients (user_id, full_name, language_pref)
  values (v_uid, trim(p_full_name), p_language_pref)
  returning id into v_patient;
  perform public.audit_write('profile.created', 'patient', v_patient, null, null);
  return v_patient;
end $$;
revoke execute on function public.create_patient_profile(text,text) from public, anon;
grant execute on function public.create_patient_profile(text,text) to authenticated;
