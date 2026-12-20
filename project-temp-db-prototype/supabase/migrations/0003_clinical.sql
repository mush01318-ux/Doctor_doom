-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production. Source: raw/PROJECT-TEMP_DB-Structure-Draft.md v0.3

-- Module: clinical. Files in Supabase Storage (private buckets), DB holds metadata only.
create table public.prescriptions (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id),
  doctor_id uuid references public.doctors(id),
  appointment_id uuid references public.appointments(id),
  file_path text, source text not null default 'clinic' check (source in ('clinic','patient_upload')),
  verification_status text not null default 'pending'
    check (verification_status in ('pending','verified','rejected')),
  verified_by uuid references public.users(id), verified_at timestamptz,
  issued_at timestamptz, valid_until date, notes text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check (verification_status <> 'verified' or (verified_by is not null and verified_at is not null)));
create index rx_patient_idx on public.prescriptions(patient_id, created_at desc);

create table public.prescription_items (
  id uuid primary key default gen_random_uuid(),
  prescription_id uuid not null references public.prescriptions(id) on delete cascade,
  medicine_id uuid,  -- FK added in 0004 (pharmacy owns medicines; id-only cross-module ref)
  medicine_name_text text not null, dosage text, frequency text,
  duration_days int, qty_prescribed int, qty_dispensed int not null default 0,
  check (qty_prescribed is null or qty_dispensed <= qty_prescribed));
create index rx_items_rx_idx on public.prescription_items(prescription_id);

create table public.health_records (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id),
  type text not null check (type in ('lab_report','scan','discharge','vaccination','other')),
  title text not null, file_path text not null, file_size_bytes bigint, mime_type text, file_hash text,
  recorded_at timestamptz, uploaded_by uuid references public.users(id),
  scan_status text not null default 'pending' check (scan_status in ('pending','clean','rejected')),
  created_at timestamptz not null default now());
create index records_patient_idx on public.health_records(patient_id, recorded_at desc);

create table public.vitals (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id),
  type text not null check (type in ('bp_systolic','bp_diastolic','weight','heart_rate','spo2','glucose')),
  value numeric not null, unit text not null, recorded_at timestamptz not null,
  source text not null default 'manual' check (source in ('clinic','manual')),
  unique (patient_id, type, recorded_at, source));

create table public.fitness_daily (
  patient_id uuid not null references public.patients(id),
  day date not null, steps int, calories int, distance_m int, active_minutes int,
  source text not null check (source in ('healthkit','health_connect')),
  primary key (patient_id, day, source));
comment on table public.fitness_daily is 'Daily aggregate only, never raw samples';
