-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production. Source: raw/PROJECT-TEMP_DB-Structure-Draft.md v0.3

-- Preliminary RPCs. Stateful writes are RPC-only (draft 18.2). SECURITY DEFINER + pinned search_path.
-- NOTE: signature verification for payment webhooks happens in Edge Function before calling
-- confirm_payment_webhook; DB function additionally checks amount/idempotency.

create or replace function public.audit_write(p_action text, p_entity text, p_entity_id uuid,
  p_before jsonb default null, p_after jsonb default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_prev text; v_id uuid;
begin
  select row_hash into v_prev from public.audit_logs order by seq desc limit 1;
  insert into public.audit_logs(actor_user_id, actor_role, action, entity, entity_id, before, after, prev_hash, row_hash)
  values (auth.uid(), public.current_staff_role(), p_action, p_entity, p_entity_id, p_before, p_after, v_prev,
          encode(sha256(convert_to(coalesce(v_prev,'') || p_action || p_entity ||
                 coalesce(p_entity_id::text,'') || now()::text, 'UTF8')), 'hex'))
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.outbox_emit(p_aggregate text, p_aggregate_id uuid,
  p_event_type text, p_payload jsonb default '{}'::jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  insert into public.outbox_events(aggregate, aggregate_id, event_type, payload)
  values (p_aggregate, p_aggregate_id, p_event_type, p_payload) returning id into v_id;
  return v_id;
end $$;

-- Booking: slot lock via unique partial index; payment toggle hold (draft decision 3).
-- payment_hold_minutes default 15 is PROPOSED (build-start defaults not accepted by user).
create or replace function public.book_appointment(p_doctor_id uuid, p_slot_start timestamptz,
  p_slot_minutes int default 15, p_reason text default null, p_source text default 'app')
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_patient uuid := public.current_patient_id(); v_id uuid; v_pay boolean;
begin
  if v_patient is null then raise exception 'patient profile required'; end if;
  if p_slot_start < now() or p_slot_start > now() + interval '90 days' then
    raise exception 'slot out of bookable range'; end if;
  if not exists (select 1 from public.doctors where id = p_doctor_id and is_active) then
    raise exception 'doctor not active'; end if;
  v_pay := public.setting_bool('consultation_online_payment_enabled', false);
  insert into public.appointments(patient_id, doctor_id, slot_start, slot_end, status,
      payment_status, payment_hold_expires_at, source, reason, booked_by_user_id)
  values (v_patient, p_doctor_id, p_slot_start, p_slot_start + make_interval(mins => p_slot_minutes),
      'booked', case when v_pay then 'pending' else 'not_required' end,
      case when v_pay then now() + make_interval(mins => public.setting_int('payment_hold_minutes', 15)) end,
      p_source, p_reason, auth.uid())
  returning id into v_id;  -- unique index raises on double-booking
  insert into public.appointment_status_history(appointment_id, to_status, changed_by)
  values (v_id, 'booked', auth.uid());
  perform public.outbox_emit('appointment', v_id, 'appointment.booked',
    jsonb_build_object('appointment_id', v_id));
  return v_id;
end $$;

create or replace function public.transition_appointment(p_id uuid, p_to text, p_note text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare v_from text; v_patient uuid;
begin
  select status, patient_id into v_from, v_patient from public.appointments where id = p_id for update;
  if v_from is null then raise exception 'appointment not found'; end if;
  if not (v_patient = public.current_patient_id()
          or public.current_staff_role() in ('reception','admin','owner','doctor')) then
    raise exception 'not authorised'; end if;
  if (v_from, p_to) not in (('booked','confirmed'),('booked','cancelled'),('confirmed','checked_in'),
      ('confirmed','cancelled'),('confirmed','no_show'),('checked_in','completed')) then
    raise exception 'illegal transition % -> %', v_from, p_to; end if;
  update public.appointments set status = p_to, updated_at = now(),
    checked_in_at = case when p_to = 'checked_in' then now() else checked_in_at end,
    cancelled_by = case when p_to = 'cancelled' then auth.uid() else cancelled_by end
  where id = p_id;
  insert into public.appointment_status_history(appointment_id, from_status, to_status, changed_by, note)
  values (p_id, v_from, p_to, auth.uid(), p_note);
  perform public.outbox_emit('appointment', p_id, 'appointment.' || p_to,
    jsonb_build_object('appointment_id', p_id));
end $$;

create or replace function public.reschedule_appointment(p_id uuid, p_new_start timestamptz)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_old public.appointments%rowtype; v_new uuid;
begin
  select * into v_old from public.appointments where id = p_id for update;
  if v_old.status not in ('booked','confirmed') then raise exception 'cannot reschedule %', v_old.status; end if;
  v_new := public.book_appointment(v_old.doctor_id, p_new_start,
             extract(epoch from (v_old.slot_end - v_old.slot_start))::int / 60, v_old.reason, v_old.source);
  update public.appointments set rescheduled_from_id = p_id where id = v_new;
  perform public.transition_appointment(p_id, 'cancelled', 'rescheduled');
  return v_new;
end $$;

-- Reservations: FEFO, grade A TTL 5 min / others 10, lazy expiry in availability.
create or replace function public.available_qty(p_medicine_id uuid) returns int
language sql stable security definer set search_path = '' as $$
  select coalesce(sum(b.quantity_on_hand),0)::int
       - coalesce((select sum(r.quantity) from public.inventory_reservations r
                   where r.medicine_id = p_medicine_id and r.status = 'active'
                     and r.expires_at > now()),0)::int
  from public.inventory_batches b
  where b.medicine_id = p_medicine_id and b.status = 'available' and b.expiry_date >= current_date $$;

create or replace function public.create_reservation(p_order_id uuid, p_medicine_id uuid, p_qty int)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_patient uuid := public.current_patient_id(); v_grade text; v_rx boolean;
        v_need int := p_qty; v_batch record; v_first uuid; v_ttl int;
begin
  if not public.setting_bool('pharmacy_enabled', true) then raise exception 'pharmacy disabled'; end if;
  if public.setting_bool('checkout_freeze', false) then raise exception 'checkout frozen'; end if;
  select enforcement_grade, requires_rx into v_grade, v_rx from public.medicines
   where id = p_medicine_id and is_active and not is_discontinued;
  if v_grade is null then raise exception 'medicine unavailable'; end if;
  if v_rx and not exists (select 1 from public.medicine_orders o
        join public.prescriptions rx on rx.id = o.prescription_id
        where o.id = p_order_id and rx.verification_status = 'verified'
          and (rx.valid_until is null or rx.valid_until >= current_date)) then
    raise exception 'verified prescription required'; end if;
  if (select count(*) from public.inventory_reservations
       where patient_id = v_patient and status = 'active' and expires_at > now())
     >= public.setting_int('max_active_reservations', 3) then
    raise exception 'too many active reservations'; end if;
  v_ttl := case when v_grade = 'A' then 5 else 10 end;
  for v_batch in select * from public.inventory_batches
      where medicine_id = p_medicine_id and status = 'available' and expiry_date >= current_date
      order by expiry_date, id for update loop
    exit when v_need <= 0;
    declare v_take int := least(v_need, v_batch.quantity_on_hand - v_batch.quantity_reserved);
    begin
      if v_take > 0 then
        update public.inventory_batches set quantity_reserved = quantity_reserved + v_take
         where id = v_batch.id;
        insert into public.inventory_reservations(order_id, patient_id, medicine_id, batch_id, quantity, expires_at)
        values (p_order_id, v_patient, p_medicine_id, v_batch.id, v_take,
                now() + make_interval(mins => v_ttl))
        returning id into v_first;
        insert into public.stock_movements(medicine_id, batch_id, type, qty_delta, ref_type, ref_id, actor_user_id)
        values (p_medicine_id, v_batch.id, 'reserve', -v_take, 'order', p_order_id, auth.uid());
        v_need := v_need - v_take;
      end if;
    end;
  end loop;
  if v_need > 0 and v_grade <> 'C' then raise exception 'insufficient stock'; end if;
  return v_first;
end $$;

create or replace function public.release_expired_reservations() returns int
language plpgsql security definer set search_path = '' as $$
declare v_n int;
begin
  with expired as (update public.inventory_reservations set status = 'expired'
    where status = 'active' and expires_at <= now() returning batch_id, quantity)
  , agg as (select batch_id, sum(quantity) q from expired group by batch_id)
  update public.inventory_batches b set quantity_reserved = greatest(b.quantity_reserved - a.q, 0)
  from agg a where b.id = a.batch_id;
  get diagnostics v_n = row_count; return v_n;
end $$;

create or replace function public.confirm_order(p_order_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.inventory_reservations set status = 'converted'
   where order_id = p_order_id and status = 'active' and expires_at > now();
  update public.medicine_orders set status = 'confirmed', updated_at = now()
   where id = p_order_id and status = 'placed';
  if not found then raise exception 'order not confirmable'; end if;
  perform public.outbox_emit('order', p_order_id, 'order.confirmed',
    jsonb_build_object('order_id', p_order_id));
end $$;

create or replace function public.record_stock_movement(p_batch_id uuid, p_type text,
  p_qty_delta int, p_reason text default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_med uuid; v_id uuid;
begin
  if public.current_staff_role() not in ('pharmacist','admin','owner') then
    raise exception 'pharmacist role required'; end if;
  select medicine_id into v_med from public.inventory_batches where id = p_batch_id for update;
  update public.inventory_batches set quantity_on_hand = quantity_on_hand + p_qty_delta where id = p_batch_id;
  insert into public.stock_movements(medicine_id, batch_id, type, qty_delta, actor_user_id, reason)
  values (v_med, p_batch_id, p_type, p_qty_delta, auth.uid(), p_reason) returning id into v_id;
  return v_id;
end $$;

-- Nightly: projection vs ledger; drift freezes SKU (quarantine) + audit.
create or replace function public.reconcile_stock() returns table(batch_id uuid, drift int)
language plpgsql security definer set search_path = '' as $$
begin
  return query
  with ledger as (select m.batch_id, sum(case when m.type in ('reserve','release') then 0
                        else m.qty_delta end)::int as qty
                  from public.stock_movements m where m.batch_id is not null group by m.batch_id)
  select b.id, (b.quantity_on_hand - coalesce(l.qty,0))::int
  from public.inventory_batches b left join ledger l on l.batch_id = b.id
  where b.quantity_on_hand <> coalesce(l.qty,0);
end $$;

create or replace function public.verify_prescription(p_rx_id uuid, p_approve boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare v_patient_user uuid;
begin
  if public.current_staff_role() not in ('pharmacist','admin','owner') then
    raise exception 'pharmacist role required'; end if;
  select p.user_id into v_patient_user from public.prescriptions rx
    join public.patients p on p.id = rx.patient_id where rx.id = p_rx_id;
  if v_patient_user = auth.uid() then raise exception 'verifier cannot be the patient'; end if;
  update public.prescriptions set
    verification_status = case when p_approve then 'verified' else 'rejected' end,
    verified_by = auth.uid(), verified_at = now(), updated_at = now()
  where id = p_rx_id;
end $$;

-- Called by payment Edge Function AFTER signature verification + server-side status fetch.
create or replace function public.confirm_payment_webhook(p_provider_payment_id text,
  p_amount_paise bigint, p_order_id uuid default null, p_appointment_id uuid default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_pay public.payments%rowtype;
begin
  select * into v_pay from public.payments
   where provider_payment_id = p_provider_payment_id for update;
  if v_pay.id is not null then
    if v_pay.amount_paise <> p_amount_paise then raise exception 'amount mismatch'; end if;
    return v_pay.id;  -- idempotent replay
  end if;
  insert into public.payments(patient_id, order_id, appointment_id, provider_payment_id,
      amount_paise, fee_paise, status)
  select coalesce(o.patient_id, a.patient_id), p_order_id, p_appointment_id,
         p_provider_payment_id, p_amount_paise, round(p_amount_paise * 0.0236), 'captured'
  from (select 1) s
  left join public.medicine_orders o on o.id = p_order_id
  left join public.appointments a on a.id = p_appointment_id
  returning * into v_pay;
  if p_order_id is not null then perform public.confirm_order(p_order_id); end if;
  if p_appointment_id is not null then
    update public.appointments set payment_status = 'paid', status = 'confirmed'
     where id = p_appointment_id and status = 'booked'; end if;
  perform public.outbox_emit('payment', v_pay.id, 'payment.captured',
    jsonb_build_object('payment_id', v_pay.id));
  return v_pay.id;
end $$;

create or replace function public.process_refund(p_payment_id uuid, p_amount_paise bigint,
  p_reason text default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_captured bigint; v_refunded bigint; v_id uuid;
begin
  select amount_paise into v_captured from public.payments
   where id = p_payment_id and status in ('captured','partially_refunded') for update;
  if v_captured is null then raise exception 'payment not refundable'; end if;
  select coalesce(sum(amount_paise),0) into v_refunded from public.refunds
   where payment_id = p_payment_id and status in ('approved','processed');
  if v_refunded + p_amount_paise > v_captured then raise exception 'refund exceeds captured'; end if;
  insert into public.refunds(payment_id, amount_paise, reason, requested_by, status)
  values (p_payment_id, p_amount_paise, p_reason, auth.uid(),
          case when p_amount_paise > public.setting_int('refund_approval_threshold_paise', 100000)
               then 'requested' else 'approved' end)
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.eoq_recompute() returns int
language plpgsql security definer set search_path = '' as $$
declare v_n int;
begin
  update public.medicines m set
    eoq_qty = case when m.holding_cost_pct > 0 and m.sale_price_paise > 0
      then round(sqrt(2 * coalesce(m.avg_daily_demand,0) * 365 * coalesce(m.ordering_cost_paise,0)
                      / (m.sale_price_paise * m.holding_cost_pct)))::int end,
    reorder_point = round(coalesce(m.avg_daily_demand,0) * coalesce(m.lead_time_days,0)
                      + coalesce(m.safety_stock,0))::int
  where m.is_active;
  get diagnostics v_n = row_count; return v_n;
end $$;

-- SQLite snapshot source views (operational core + audit 2-day). Sync role gets SELECT on views only.
create view public.sync_appointments with (security_invoker = true) as
  select a.id, a.patient_id, a.doctor_id, a.slot_start, a.slot_end, a.status, a.payment_status,
         a.token_number, a.source, a.updated_at from public.appointments a
  where a.slot_start >= now() - interval '7 days';
create view public.sync_audit_2day with (security_invoker = true) as
  select id, actor_user_id, actor_role, action, entity, entity_id, row_hash, created_at
  from public.audit_logs where created_at >= now() - interval '2 days';
create view public.sync_inventory_availability with (security_invoker = true) as
  select medicine_id, sum(quantity_on_hand - quantity_reserved)::int as available
  from public.inventory_batches where status = 'available' group by medicine_id;
-- Export job (Edge/local) stamps sync_meta(last_synced_at, source_snapshot_at, counts, checksum),
-- writes SQLite temp file, verifies, atomic-renames. Viewer shows 'Data as of <ts> IST'.

revoke execute on all functions in schema public from public;
grant execute on function public.book_appointment(uuid,timestamptz,int,text,text),
  public.transition_appointment(uuid,text,text), public.reschedule_appointment(uuid,timestamptz),
  public.create_reservation(uuid,uuid,int), public.available_qty(uuid) to authenticated;
-- confirm_payment_webhook / release_expired / reconcile / eoq: service role / cron only (no grant).
grant execute on function public.current_patient_id(), public.current_staff_role(),
  public.is_admin(), public.setting_bool(text,boolean), public.setting_int(text,int)
  to anon, authenticated;
