-- Migration 0012: foundation auth helpers -- suspended/closed users lose RLS role.
-- Alp release careflow-0.1.0-alp, feature: foundation (2026-12-24).
-- Fix HIGH #1 in docs/reports/audits/2026-12-24-foundation-audit.md:
-- current_staff_role()/current_patient_id() (0001) did not check
-- public.users.status/deleted_at, so a suspended admin/doctor/patient kept
-- every RLS grant via direct PostgREST until token expiry.
-- No table/policy changes. Revert: re-apply 0001 helper definitions.

create or replace function public.current_patient_id() returns uuid
language sql stable security definer set search_path = '' as
$$ select p.id from public.patients p
   join public.users u on u.id = p.user_id
   where p.user_id = auth.uid() and p.deleted_at is null
     and u.status = 'active' and u.deleted_at is null $$;

create or replace function public.current_staff_role() returns text
language sql stable security definer set search_path = '' as
$$ select r.name from public.staff_members s
   join public.roles r on r.id = s.role_id
   join public.users u on u.id = s.user_id
   where s.user_id = auth.uid() and s.is_active
     and u.status = 'active' and u.deleted_at is null $$;

-- Pin search_path for consistency (audit LOW #7); behaviour unchanged.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select public.current_staff_role() in ('admin','owner') $$;
