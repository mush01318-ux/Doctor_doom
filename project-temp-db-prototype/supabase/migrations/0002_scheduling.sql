-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production. Source: raw/PROJECT-TEMP_DB-Structure-Draft.md v0.3

-- Module: scheduling. Doctor = admin-managed profile + own login (view/interact own only).
create table public.doctors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references public.users(id) on delete restrict,
  name text not null, speciality text, qualifications text,
  registration_number text, consultation_fee_paise bigint not null default 0 check (consultation_fee_paise >= 0),
  photo_url text, is_active boolean not null default true,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());

create table public.doctor_schedules (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references public.doctors(id),
  weekday int not null check (weekday between 0 and 6),
  start_time time not null, end_time time not null, slot_minutes int not null check (slot_minutes > 0),
  max_patients_per_slot int not null default 1 check (max_patients_per_slot >= 1),
  effective_from date not null default current_date, effective_to date,
  check (end_time > start_time),
  exclude using gist (doctor_id with =, weekday with =,
    tsrange('2000-01-01'::date + start_time, '2000-01-01'::date + end_time) with &&));
create index schedules_doctor_idx on public.doctor_schedules(doctor_id, weekday);

create table public.schedule_exceptions (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references public.doctors(id),
  exception_date date not null, type text not null check (type in ('leave','holiday','extra','break')),
  start_time time, end_time time, note text,
  created_at timestamptz not null default now());
create index exceptions_doctor_idx on public.schedule_exceptions(doctor_id, exception_date);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id),
  doctor_id uuid not null references public.doctors(id),
  slot_start timestamptz not null, slot_end timestamptz not null,
  status text not null default 'booked'
    check (status in ('booked','confirmed','checked_in','completed','cancelled','no_show')),
  payment_status text not null default 'not_required'
    check (payment_status in ('not_required','pending','paid','refunded')),
  payment_hold_expires_at timestamptz,
  source text not null default 'app' check (source in ('app','website','walkin','phone')),
  reason text, token_number int, checked_in_at timestamptz,
  booked_by_user_id uuid references public.users(id),
  cancelled_by uuid references public.users(id), cancelled_reason text,
  rescheduled_from_id uuid references public.appointments(id),
  checkin_token_hash text, reminder_notification_id uuid,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check (slot_end > slot_start));
-- Slot locking: 1 patient/slot DECIDED (draft 17.4). Count mode = separate migration, never both.
create unique index appointments_slot_uq on public.appointments(doctor_id, slot_start)
  where status in ('booked','confirmed','checked_in');
-- Clinic-local day pinned to Asia/Kolkata: timestamptz::date depends on session
-- timezone (not immutable, rejected in index expressions); daily token is IST day.
create unique index appointments_token_uq on public.appointments(doctor_id, ((slot_start at time zone 'Asia/Kolkata')::date), token_number)
  where token_number is not null;
create index appointments_patient_idx on public.appointments(patient_id, slot_start desc);
create index appointments_doctor_idx on public.appointments(doctor_id, slot_start);

create table public.appointment_status_history (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references public.appointments(id),
  from_status text, to_status text not null,
  changed_by uuid references public.users(id), note text,
  created_at timestamptz not null default now());
create index appt_hist_idx on public.appointment_status_history(appointment_id, created_at);
revoke update, delete on public.appointment_status_history from public;
