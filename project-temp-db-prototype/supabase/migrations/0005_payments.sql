-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production. Source: raw/PROJECT-TEMP_DB-Structure-Draft.md v0.3

-- Module: payments. Confirmation only via verified webhook (draft 10/17); fee 2.36% GST-incl tracked.
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id),
  order_id uuid references public.medicine_orders(id),
  appointment_id uuid references public.appointments(id),
  provider text not null default 'razorpay' check (provider in ('razorpay','cod')),
  provider_order_id text, provider_payment_id text unique,
  amount_paise bigint not null check (amount_paise >= 0),
  fee_paise bigint not null default 0 check (fee_paise >= 0),
  status text not null default 'created'
    check (status in ('created','authorized','captured','failed','refunded','partially_refunded')),
  method text check (method in ('upi','card','netbanking','wallet','cod')),
  webhook_payload jsonb, settlement_id text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check ((order_id is not null) <> (appointment_id is not null)));  -- exactly one target
create index payments_patient_idx on public.payments(patient_id, created_at desc);

create table public.refunds (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.payments(id),
  amount_paise bigint not null check (amount_paise > 0),
  status text not null default 'requested' check (status in ('requested','approved','processed','failed','rejected')),
  provider_refund_id text unique, reason text,
  requested_by uuid references public.users(id), approved_by uuid references public.users(id),
  created_at timestamptz not null default now(),
  check (approved_by is null or approved_by <> requested_by));
create index refunds_payment_idx on public.refunds(payment_id);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_number text not null unique,
  order_id uuid references public.medicine_orders(id),
  appointment_id uuid references public.appointments(id),
  gst_breakup jsonb not null default '{}'::jsonb, total_paise bigint not null,
  issued_at timestamptz not null default now(),
  check ((order_id is not null) <> (appointment_id is not null)));
revoke update, delete on public.invoices from public;  -- corrections via credit notes only
create table public.credit_notes (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices(id),
  amount_paise bigint not null check (amount_paise > 0), reason text,
  issued_by uuid references public.users(id), created_at timestamptz not null default now());

create table public.idempotency_keys (
  key uuid primary key, user_id uuid references public.users(id),
  scope text not null, request_hash text not null, response jsonb,
  expires_at timestamptz not null default now() + interval '48 hours',
  created_at timestamptz not null default now());
