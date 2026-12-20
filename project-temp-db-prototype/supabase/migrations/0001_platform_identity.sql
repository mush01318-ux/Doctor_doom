-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production. Source: raw/PROJECT-TEMP_DB-Structure-Draft.md v0.3

-- Module: platform + identity. Single clinic, no family members, Supabase Auth identity.
create extension if not exists pgcrypto;
create extension if not exists btree_gist;
create extension if not exists pg_trgm;

-- SUPABASE ONLY: assumes Supabase auth schema (auth.users, auth.uid()),
-- roles anon/authenticated/service_role, storage schema. Do NOT run on plain Postgres/VPS.
-- PROTOTYPE: apply only to a throwaway Supabase project, never production.

create table public.clinics (
  id uuid primary key default gen_random_uuid(),
  name text not null, legal_name text, gstin text, logo_url text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
comment on table public.clinics is 'One row v1 (single clinic decided 2026-12-19)';

create table public.app_settings (
  key text primary key, value jsonb not null, value_type text not null default 'json',
  description text, updated_by uuid, updated_at timestamptz not null default now());

create table public.roles (
  id uuid primary key default gen_random_uuid(), name text not null unique
    check (name in ('owner','admin','doctor','reception','pharmacist','support')),
  permissions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now());

-- users.id = auth.users.id; profile/role rows server-created only (RLS 0007).
create table public.users (
  id uuid primary key references auth.users(id) on delete restrict,
  phone text unique check (phone ~ '^\+91[6-9][0-9]{9}$'),
  email text, auth_provider text not null default 'phone_otp',
  status text not null default 'active' check (status in ('active','suspended','closed')),
  failed_login_count int not null default 0, locked_until timestamptz,
  last_login_at timestamptz, deleted_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create unique index users_email_uq on public.users(lower(email)) where email is not null and deleted_at is null;

create table public.patients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete restrict,
  full_name text not null, dob date check (dob <= current_date),
  gender text check (gender in ('female','male','other','undisclosed')),
  blood_group text check (blood_group in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  address jsonb, emergency_contact jsonb, language_pref text not null default 'en',
  guardian_name text, guardian_phone text, guardian_consent_at timestamptz,
  cod_refusals int not null default 0, prepaid_only boolean not null default false,
  deleted_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check (dob is null or dob <= current_date - interval '18 years'
         or (guardian_name is not null and guardian_phone is not null and guardian_consent_at is not null)));
comment on column public.patients.cod_refusals is 'COD abuse score; prepaid_only set by policy job';

create table public.staff_members (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete restrict,
  role_id uuid not null references public.roles(id),
  employee_code text unique, is_active boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index staff_role_idx on public.staff_members(role_id);

create table public.consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id),
  purpose text not null check (purpose in ('treatment','marketing','data_sharing','record_export')),
  version text not null, granted_at timestamptz not null default now(), revoked_at timestamptz);
create index consents_user_idx on public.consents(user_id, purpose);

create table public.otp_challenges (
  id uuid primary key default gen_random_uuid(), phone text not null,
  channel text not null check (channel in ('whatsapp','sms')),
  code_hash text not null, attempts int not null default 0 check (attempts >= 0),
  expires_at timestamptz not null, consumed_at timestamptz,
  created_at timestamptz not null default now());
create index otp_phone_idx on public.otp_challenges(phone, created_at desc);

create table public.device_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  platform text not null check (platform in ('android','ios','web')),
  fcm_token text not null, device_key_id text, last_seen_at timestamptz not null default now(),
  unique (user_id, fcm_token));

-- Append-only audit, hash-chained, redacted payloads (draft 17.6).
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(), seq bigint generated always as identity,
  actor_user_id uuid references public.users(id), actor_role text,
  action text not null, entity text not null, entity_id uuid,
  before jsonb, after jsonb, ip inet, request_id uuid,
  prev_hash text, row_hash text, created_at timestamptz not null default now());
create index audit_entity_idx on public.audit_logs(entity, entity_id, created_at desc);
create index audit_actor_idx on public.audit_logs(actor_user_id, created_at desc);
revoke update, delete on public.audit_logs from public;

create table public.outbox_events (
  id uuid primary key default gen_random_uuid(), aggregate text not null,
  aggregate_id uuid, event_type text not null, payload jsonb not null default '{}'::jsonb,
  published_at timestamptz, created_at timestamptz not null default now());
comment on column public.outbox_events.payload is 'IDs only -- no PHI (draft 18.7)';
create index outbox_unpub_idx on public.outbox_events(created_at) where published_at is null;

create table public.abuse_events (
  id uuid primary key default gen_random_uuid(), user_id uuid references public.users(id),
  phone text, ip inet, device_id text, kind text not null, detail jsonb,
  created_at timestamptz not null default now());
create index abuse_kind_idx on public.abuse_events(kind, created_at desc);

create table public.export_jobs (
  id uuid primary key default gen_random_uuid(), requested_by uuid not null references public.users(id),
  kind text not null, row_count int, status text not null default 'requested'
    check (status in ('requested','ready','expired','rejected')),
  created_at timestamptz not null default now());

-- Auth-context helpers (RLS + RPCs). SECURITY DEFINER, pinned search_path.
create or replace function public.current_patient_id() returns uuid
language sql stable security definer set search_path = '' as
$$ select id from public.patients where user_id = auth.uid() and deleted_at is null $$;
create or replace function public.current_staff_role() returns text
language sql stable security definer set search_path = '' as
$$ select r.name from public.staff_members s join public.roles r on r.id = s.role_id
   where s.user_id = auth.uid() and s.is_active $$;
create or replace function public.is_admin() returns boolean
language sql stable as $$ select public.current_staff_role() in ('admin','owner') $$;
create or replace function public.setting_bool(p_key text, p_default boolean) returns boolean
language sql stable security definer set search_path = '' as
$$ select coalesce((select (value)::boolean from public.app_settings where key = p_key), p_default) $$;
create or replace function public.setting_int(p_key text, p_default int) returns int
language sql stable security definer set search_path = '' as
$$ select coalesce((select (value)::int from public.app_settings where key = p_key), p_default) $$;
