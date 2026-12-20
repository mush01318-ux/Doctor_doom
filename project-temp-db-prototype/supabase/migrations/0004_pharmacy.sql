-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production. Source: raw/PROJECT-TEMP_DB-Structure-Draft.md v0.3

-- Module: pharmacy (e-commerce). Freeze at checkout, never browse (draft 10).
create table public.medicine_categories (
  id uuid primary key default gen_random_uuid(), name text not null unique, sort_order int not null default 0);

create table public.medicines (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.medicine_categories(id),
  name text not null, generic_name text, manufacturer text, pack_size text,
  sku text unique, barcode text unique,
  mrp_paise bigint not null check (mrp_paise >= 0),
  sale_price_paise bigint not null check (sale_price_paise >= 0 and sale_price_paise <= mrp_paise),
  requires_rx boolean not null default false,
  schedule text not null default 'none' check (schedule in ('none','H','H1','X')),
  gst_rate numeric not null default 12, hsn_code text,
  cold_chain boolean not null default false, storage_condition text,
  substitute_of_id uuid references public.medicines(id),
  pack_unit text not null default 'strip' check (pack_unit in ('strip','tablet','bottle','tube','other')),
  enforcement_grade text not null default 'B' check (enforcement_grade in ('A','B','C')),
  eoq_qty int, reorder_point int, safety_stock int, lead_time_days int,
  avg_daily_demand numeric, holding_cost_pct numeric, ordering_cost_paise bigint,
  image_path text, is_active boolean not null default true, is_discontinued boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check (schedule = 'none' or requires_rx));
create index medicines_name_trgm on public.medicines using gin (name gin_trgm_ops);
alter table public.prescription_items
  add constraint rx_items_medicine_fk foreign key (medicine_id) references public.medicines(id);

create table public.suppliers (
  id uuid primary key default gen_random_uuid(), name text not null,
  gstin text, drug_licence_no text, contact jsonb, is_active boolean not null default true);
create table public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id),
  status text not null default 'draft' check (status in ('draft','sent','partial','received','cancelled')),
  created_by uuid references public.users(id), created_at timestamptz not null default now());
create table public.purchase_items (
  id uuid primary key default gen_random_uuid(),
  purchase_order_id uuid not null references public.purchase_orders(id) on delete cascade,
  medicine_id uuid not null references public.medicines(id),
  qty_ordered int not null check (qty_ordered > 0), unit_cost_paise bigint check (unit_cost_paise >= 0));
create table public.goods_receipts (
  id uuid primary key default gen_random_uuid(),
  purchase_order_id uuid references public.purchase_orders(id),
  received_by uuid references public.users(id), received_at timestamptz not null default now(), note text);

create table public.inventory_batches (
  id uuid primary key default gen_random_uuid(),
  medicine_id uuid not null references public.medicines(id),
  batch_number text not null, expiry_date date not null,
  quantity_on_hand int not null default 0, quantity_reserved int not null default 0,
  cost_price_paise bigint, status text not null default 'available'
    check (status in ('available','quarantine','recalled','expired')),
  goods_receipt_id uuid references public.goods_receipts(id),
  created_at timestamptz not null default now(),
  unique (medicine_id, batch_number),
  check (quantity_on_hand >= 0 and quantity_reserved >= 0 and quantity_reserved <= quantity_on_hand));
create index batches_medicine_idx on public.inventory_batches(medicine_id, expiry_date);

-- Append-only ledger; batch quantities are projections reconciled nightly.
create table public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  medicine_id uuid not null references public.medicines(id),
  batch_id uuid references public.inventory_batches(id),
  type text not null check (type in ('purchase','sale','reserve','release','adjustment','expiry','return')),
  qty_delta int not null, ref_type text, ref_id uuid,
  actor_user_id uuid references public.users(id), reason text,
  created_at timestamptz not null default now());
create index movements_batch_idx on public.stock_movements(batch_id, created_at);
revoke update, delete on public.stock_movements from public;

create table public.stock_adjustments (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.inventory_batches(id),
  qty_delta int not null, reason text not null,
  requested_by uuid not null references public.users(id),
  approved_by uuid references public.users(id),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  check (approved_by is null or approved_by <> requested_by));  -- two-person rule in DB

create table public.batch_recalls (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.inventory_batches(id),
  reason text not null, initiated_by uuid references public.users(id),
  status text not null default 'open' check (status in ('open','notified','closed')),
  created_at timestamptz not null default now());

create table public.saved_addresses (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id),
  label text, address jsonb not null, is_default boolean not null default false,
  created_at timestamptz not null default now());

create table public.medicine_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  patient_id uuid not null references public.patients(id),
  prescription_id uuid references public.prescriptions(id),
  status text not null default 'placed' check (status in
    ('placed','confirmed','packed','dispatched','out_for_delivery','delivered','cancelled','return_requested','returned')),
  source text not null default 'app' check (source in ('app','website','walkin','phone')),
  subtotal_paise bigint not null default 0, discount_paise bigint not null default 0,
  delivery_fee_paise bigint not null default 0, total_paise bigint not null default 0,
  delivery_address jsonb, placed_at timestamptz not null default now(), delivered_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check (total_paise = subtotal_paise - discount_paise + delivery_fee_paise),
  check (discount_paise >= 0 and total_paise >= 0));
create index orders_patient_idx on public.medicine_orders(patient_id, placed_at desc);
create index orders_status_idx on public.medicine_orders(status, placed_at);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.medicine_orders(id) on delete cascade,
  medicine_id uuid not null references public.medicines(id),
  batch_id uuid references public.inventory_batches(id),
  quantity int not null check (quantity > 0), unit_price_paise bigint not null check (unit_price_paise >= 0));
create index order_items_order_idx on public.order_items(order_id);
create index order_items_batch_idx on public.order_items(batch_id);

create table public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.medicine_orders(id),
  from_status text, to_status text not null, changed_by uuid references public.users(id), note text,
  created_at timestamptz not null default now());
revoke update, delete on public.order_status_history from public;

create table public.inventory_reservations (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.medicine_orders(id),
  patient_id uuid not null references public.patients(id),
  medicine_id uuid not null references public.medicines(id),
  batch_id uuid not null references public.inventory_batches(id),
  quantity int not null check (quantity > 0),
  status text not null default 'active' check (status in ('active','converted','released','expired')),
  expires_at timestamptz not null, created_at timestamptz not null default now());
create index reservations_active_idx on public.inventory_reservations(medicine_id, expires_at) where status = 'active';
create index reservations_patient_idx on public.inventory_reservations(patient_id) where status = 'active';

create table public.coupons (
  id uuid primary key default gen_random_uuid(), code text not null unique,
  discount_pct numeric check (discount_pct between 0 and 50), max_discount_paise bigint,
  single_use boolean not null default true, valid_from timestamptz, valid_until timestamptz, is_active boolean not null default true);
create table public.coupon_redemptions (
  id uuid primary key default gen_random_uuid(),
  coupon_id uuid not null references public.coupons(id),
  patient_id uuid not null references public.patients(id),
  order_id uuid references public.medicine_orders(id), reversed_at timestamptz,
  created_at timestamptz not null default now());
create unique index coupon_single_use_uq on public.coupon_redemptions(coupon_id, patient_id) where reversed_at is null;

create table public.medicine_price_history (
  id uuid primary key default gen_random_uuid(),
  medicine_id uuid not null references public.medicines(id),
  old_price_paise bigint, new_price_paise bigint not null,
  changed_by uuid references public.users(id), effective_at timestamptz not null default now());

create table public.return_requests (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.medicine_orders(id),
  reason text, status text not null default 'requested'
    check (status in ('requested','approved','rejected','received','refunded')),
  created_at timestamptz not null default now());
create table public.return_items (
  id uuid primary key default gen_random_uuid(),
  return_request_id uuid not null references public.return_requests(id) on delete cascade,
  order_item_id uuid not null references public.order_items(id),
  condition text not null check (condition in ('sealed','opened','cold_chain_broken')),
  restock_eligible boolean not null default false,
  check (condition = 'sealed' or restock_eligible = false));

create table public.delivery_assignments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.medicine_orders(id),
  courier_name text, courier_phone text, delivery_otp_hash text,
  cod_collected_by uuid references public.users(id), cod_collected_amount_paise bigint,
  cod_reconciled_at timestamptz, delivered_at timestamptz, proof jsonb);
