-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production.
-- Backend screening round fixes (see BACKEND-SCREENING-REPORT.md). Supabase-only.
-- Overrides/hardens 0007-0008 where screening found authorisation/integrity gaps.

-- Atomic DB-backed rate limiter (in-memory limits fail across serverless
-- instances; count-then-insert races). Keys hashed: phone/IP are PII.
create or replace function public.rate_limit_hit(p_kind text, p_key text, p_max int, p_window_minutes int)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_count int; v_hash text := encode(sha256(convert_to(p_key,'UTF8')),'hex');
begin
  if p_max < 1 or p_window_minutes < 1 or p_window_minutes > 1440 then return false; end if;
  perform pg_advisory_xact_lock(hashtext(p_kind || ':' || v_hash));
  select count(*) into v_count from public.abuse_events
   where kind = p_kind and device_id = v_hash
     and created_at >= now() - make_interval(mins => p_window_minutes);
  if v_count >= p_max then return false; end if;
  insert into public.abuse_events(kind, device_id) values (p_kind, v_hash);
  return true;
end $$;
revoke execute on function public.rate_limit_hit(text,text,int,int) from public, anon, authenticated;

-- Outbox atomic claim (concurrent dispatchers cannot double-send).
alter table public.outbox_events add column if not exists claimed_at timestamptz;
alter table public.outbox_events add column if not exists attempts int not null default 0;
create or replace function public.claim_outbox(p_limit int default 50)
returns setof public.outbox_events language plpgsql security definer set search_path = '' as $$
begin
  return query update public.outbox_events e
     set claimed_at = now(), attempts = attempts + 1
   where e.id in (select id from public.outbox_events
                   where published_at is null
                     and (claimed_at is null or claimed_at < now() - interval '5 minutes')
                   order by created_at limit least(greatest(p_limit,1),200)
                   for update skip locked)
  returning e.*;
end $$;
revoke execute on function public.claim_outbox(int) from public, anon, authenticated;

-- Cancel order + release reservations/reserved stock atomically (checkout cleanup).
create or replace function public.cancel_order_release(p_order_id uuid, p_reason text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare r record;
begin
  if auth.role() <> 'service_role'
     and public.current_staff_role() not in ('pharmacist','admin','owner')
     and not exists (select 1 from public.medicine_orders o
                      where o.id = p_order_id and o.patient_id = public.current_patient_id())
  then raise exception 'not authorised'; end if;
  for r in select * from public.inventory_reservations
            where order_id = p_order_id and status = 'active' for update loop
    update public.inventory_batches
       set quantity_reserved = greatest(quantity_reserved - r.quantity, 0)
     where id = r.batch_id;
    update public.inventory_reservations set status = 'released' where id = r.id;
    insert into public.stock_movements(medicine_id, batch_id, type, qty_delta, ref_type, ref_id, actor_user_id, reason)
    values (r.medicine_id, r.batch_id, 'release', r.quantity, 'order', p_order_id, auth.uid(), p_reason);
  end loop;
  update public.medicine_orders set status = 'cancelled', updated_at = now()
   where id = p_order_id and status in ('placed','confirmed');
end $$;
revoke execute on function public.cancel_order_release(uuid,text) from public, anon;

-- Booking: schedule alignment, source, slot length, griefing cap.
create or replace function public.book_appointment(p_doctor_id uuid, p_slot_start timestamptz,
  p_slot_minutes int default 15, p_reason text default null, p_source text default 'app')
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_patient uuid := public.current_patient_id(); v_id uuid; v_pay boolean;
begin
  if v_patient is null then raise exception 'patient profile required'; end if;
  if p_source not in ('app','website') then raise exception 'source not allowed'; end if;
  if p_slot_minutes < 5 or p_slot_minutes > 60 then raise exception 'bad slot length'; end if;
  if p_reason is not null and length(p_reason) > 500 then raise exception 'reason too long'; end if;
  if p_slot_start < now() or p_slot_start > now() + interval '90 days' then
    raise exception 'slot out of bookable range'; end if;
  if (select count(*) from public.appointments where patient_id = v_patient
        and status in ('booked','confirmed') and slot_start > now()) >= 5 then
    raise exception 'too many active appointments'; end if;
  if not exists (select 1 from public.doctors d
                  join public.doctor_schedules s on s.doctor_id = d.id
                 where d.id = p_doctor_id and d.is_active
                   and s.weekday = extract(dow from p_slot_start at time zone 'Asia/Kolkata')::int
                   and (p_slot_start at time zone 'Asia/Kolkata')::time >= s.start_time
                   and (p_slot_start at time zone 'Asia/Kolkata')::time
                       + make_interval(mins => p_slot_minutes) <= s.end_time
                   and s.slot_minutes = p_slot_minutes) then
    raise exception 'slot not in doctor schedule'; end if;
  if exists (select 1 from public.schedule_exceptions e where e.doctor_id = p_doctor_id
              and e.exception_date = (p_slot_start at time zone 'Asia/Kolkata')::date
              and e.type in ('leave','holiday')) then
    raise exception 'doctor unavailable'; end if;
  v_pay := public.setting_bool('consultation_online_payment_enabled', false);
  insert into public.appointments(patient_id, doctor_id, slot_start, slot_end, status,
      payment_status, payment_hold_expires_at, source, reason, booked_by_user_id)
  values (v_patient, p_doctor_id, p_slot_start, p_slot_start + make_interval(mins => p_slot_minutes),
      'booked', case when v_pay then 'pending' else 'not_required' end,
      case when v_pay then now() + make_interval(mins => public.setting_int('payment_hold_minutes', 15)) end,
      p_source, p_reason, auth.uid()) returning id into v_id;
  insert into public.appointment_status_history(appointment_id, to_status, changed_by)
  values (v_id, 'booked', auth.uid());
  perform public.outbox_emit('appointment', v_id, 'appointment.booked',
    jsonb_build_object('appointment_id', v_id));
  return v_id;
end $$;

-- Transition role matrix: patient cancels own only; doctor own visits only.
create or replace function public.transition_appointment(p_id uuid, p_to text, p_note text default null)
returns void language plpgsql security definer set search_path = '' as $$
declare v_from text; v_patient uuid; v_doctor_user uuid; v_role text := public.current_staff_role();
begin
  select a.status, a.patient_id, d.user_id into v_from, v_patient, v_doctor_user
    from public.appointments a join public.doctors d on d.id = a.doctor_id
   where a.id = p_id for update of a;
  if v_from is null then raise exception 'appointment not found'; end if;
  if (v_from, p_to) not in (('booked','confirmed'),('booked','cancelled'),('confirmed','checked_in'),
      ('confirmed','cancelled'),('confirmed','no_show'),('checked_in','completed')) then
    raise exception 'illegal transition'; end if;
  if not (
    (v_patient = public.current_patient_id() and p_to = 'cancelled')
    or (v_doctor_user = auth.uid() and p_to in ('checked_in','completed','no_show','confirmed'))
    or (v_role = 'reception' and p_to in ('confirmed','checked_in','cancelled','no_show'))
    or v_role in ('admin','owner')) then
    raise exception 'not authorised'; end if;
  update public.appointments set status = p_to, updated_at = now(),
    checked_in_at = case when p_to = 'checked_in' then now() else checked_in_at end,
    cancelled_by = case when p_to = 'cancelled' then auth.uid() else cancelled_by end
  where id = p_id;
  insert into public.appointment_status_history(appointment_id, from_status, to_status, changed_by, note)
  values (p_id, v_from, p_to, auth.uid(), left(p_note, 500));
  perform public.outbox_emit('appointment', p_id, 'appointment.' || p_to,
    jsonb_build_object('appointment_id', p_id));
end $$;

create or replace function public.reschedule_appointment(p_id uuid, p_new_start timestamptz)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_old public.appointments%rowtype; v_new uuid;
begin
  select * into v_old from public.appointments where id = p_id for update;
  if v_old.id is null or v_old.patient_id <> public.current_patient_id() then
    raise exception 'not authorised'; end if;
  if v_old.status not in ('booked','confirmed') then raise exception 'cannot reschedule'; end if;
  v_new := public.book_appointment(v_old.doctor_id, p_new_start,
             (extract(epoch from (v_old.slot_end - v_old.slot_start)) / 60)::int, v_old.reason, 'app');
  update public.appointments set rescheduled_from_id = p_id where id = v_new;
  perform public.transition_appointment(p_id, 'cancelled', 'rescheduled');
  return v_new;
end $$;

-- Reservation: order ownership/status, qty bounds, Rx belongs to patient.
create or replace function public.create_reservation(p_order_id uuid, p_medicine_id uuid, p_qty int)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_patient uuid := public.current_patient_id(); v_grade text; v_rx boolean;
        v_need int := p_qty; v_batch record; v_first uuid; v_ttl int;
begin
  if v_patient is null or p_qty < 1 or p_qty > 99 then raise exception 'bad request'; end if;
  if not exists (select 1 from public.medicine_orders
                  where id = p_order_id and patient_id = v_patient and status = 'placed') then
    raise exception 'order not reservable'; end if;
  if not public.setting_bool('pharmacy_enabled', true) then raise exception 'pharmacy disabled'; end if;
  if public.setting_bool('checkout_freeze', false) then raise exception 'checkout frozen'; end if;
  select enforcement_grade, requires_rx into v_grade, v_rx from public.medicines
   where id = p_medicine_id and is_active and not is_discontinued;
  if v_grade is null then raise exception 'medicine unavailable'; end if;
  if v_rx and not exists (select 1 from public.medicine_orders o
        join public.prescriptions rx on rx.id = o.prescription_id
        where o.id = p_order_id and rx.patient_id = v_patient
          and rx.verification_status = 'verified'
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
                now() + make_interval(mins => v_ttl)) returning id into v_first;
        insert into public.stock_movements(medicine_id, batch_id, type, qty_delta, ref_type, ref_id, actor_user_id)
        values (p_medicine_id, v_batch.id, 'reserve', -v_take, 'order', p_order_id, auth.uid());
        v_need := v_need - v_take;
      end if;
    end;
  end loop;
  if v_need > 0 then raise exception 'insufficient stock'; end if; -- no silent partial (incl. grade C: backorder is explicit flow, not partial reserve)
  return v_first;
end $$;

-- confirm_order: service-role (webhook/COD confirm) or pharmacy staff only.
create or replace function public.confirm_order(p_order_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.role() <> 'service_role'
     and public.current_staff_role() not in ('pharmacist','admin','owner') then
    raise exception 'not authorised'; end if;
  update public.inventory_reservations set status = 'converted'
   where order_id = p_order_id and status = 'active' and expires_at > now();
  update public.medicine_orders set status = 'confirmed', updated_at = now()
   where id = p_order_id and status = 'placed';
  if not found then raise exception 'order not confirmable'; end if;
  perform public.outbox_emit('order', p_order_id, 'order.confirmed',
    jsonb_build_object('order_id', p_order_id));
end $$;

-- Stock movement: typed, bounded, reasoned; adjustments cannot bypass two-person flow silently.
create or replace function public.record_stock_movement(p_batch_id uuid, p_type text,
  p_qty_delta int, p_reason text default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_med uuid; v_id uuid;
begin
  if public.current_staff_role() not in ('pharmacist','admin','owner') then
    raise exception 'pharmacist role required'; end if;
  if p_type not in ('purchase','return','expiry') then
    raise exception 'type not allowed here (adjustments via stock_adjustments approval)'; end if;
  if p_qty_delta = 0 or abs(p_qty_delta) > 100000 then raise exception 'bad quantity'; end if;
  if p_type = 'expiry' and (p_reason is null or length(p_reason) < 3) then
    raise exception 'reason required'; end if;
  select medicine_id into v_med from public.inventory_batches where id = p_batch_id for update;
  if v_med is null then raise exception 'batch not found'; end if;
  update public.inventory_batches set quantity_on_hand = quantity_on_hand + p_qty_delta
   where id = p_batch_id;
  insert into public.stock_movements(medicine_id, batch_id, type, qty_delta, actor_user_id, reason)
  values (v_med, p_batch_id, p_type, p_qty_delta, auth.uid(), left(p_reason,500)) returning id into v_id;
  return v_id;
end $$;

-- Reconcile now freezes drifted batches (quarantine), not just reports.
create or replace function public.reconcile_stock() returns table(batch_id uuid, drift int)
language plpgsql security definer set search_path = '' as $$
begin
  return query
  with ledger as (select m.batch_id, sum(case when m.type in ('reserve','release') then 0
                        else m.qty_delta end)::int as qty
                  from public.stock_movements m where m.batch_id is not null group by m.batch_id),
  drifted as (select b.id, (b.quantity_on_hand - coalesce(l.qty,0))::int as d
              from public.inventory_batches b left join ledger l on l.batch_id = b.id
              where b.quantity_on_hand <> coalesce(l.qty,0))
  , frozen as (update public.inventory_batches b set status = 'quarantine'
               from drifted where b.id = drifted.id returning b.id)
  select drifted.id, drifted.d from drifted;
end $$;

create or replace function public.verify_prescription(p_rx_id uuid, p_approve boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare v_patient_user uuid; v_status text;
begin
  if public.current_staff_role() not in ('pharmacist','admin','owner') then
    raise exception 'pharmacist role required'; end if;
  select p.user_id, rx.verification_status into v_patient_user, v_status
    from public.prescriptions rx join public.patients p on p.id = rx.patient_id
   where rx.id = p_rx_id for update of rx;
  if v_status is null then raise exception 'prescription not found'; end if;
  if v_status <> 'pending' then raise exception 'already decided'; end if;
  if v_patient_user = auth.uid() then raise exception 'verifier cannot be the patient'; end if;
  update public.prescriptions set
    verification_status = case when p_approve then 'verified' else 'rejected' end,
    verified_by = auth.uid(), verified_at = now(), updated_at = now()
  where id = p_rx_id;
end $$;

-- Payment confirm: exactly one target, amount equals DB total/fee, replay linkage must match.
create or replace function public.confirm_payment_webhook(p_provider_payment_id text,
  p_amount_paise bigint, p_order_id uuid default null, p_appointment_id uuid default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_pay public.payments%rowtype; v_expected bigint; v_patient uuid;
begin
  if auth.role() <> 'service_role' then raise exception 'service role only'; end if;
  if (p_order_id is null) = (p_appointment_id is null) then raise exception 'exactly one target'; end if;
  if p_amount_paise <= 0 then raise exception 'bad amount'; end if;
  select * into v_pay from public.payments
   where provider_payment_id = p_provider_payment_id for update;
  if v_pay.id is not null then
    if v_pay.amount_paise <> p_amount_paise
       or v_pay.order_id is distinct from p_order_id
       or v_pay.appointment_id is distinct from p_appointment_id then
      raise exception 'replay mismatch'; end if;
    return v_pay.id;
  end if;
  if p_order_id is not null then
    select total_paise, patient_id into v_expected, v_patient
      from public.medicine_orders where id = p_order_id and status in ('placed','confirmed');
  else
    select d.consultation_fee_paise, a.patient_id into v_expected, v_patient
      from public.appointments a join public.doctors d on d.id = a.doctor_id
     where a.id = p_appointment_id and a.status = 'booked' and a.payment_status = 'pending';
  end if;
  if v_patient is null then raise exception 'target not payable'; end if;
  if v_expected <> p_amount_paise then raise exception 'amount mismatch'; end if;
  insert into public.payments(patient_id, order_id, appointment_id, provider_payment_id,
      amount_paise, fee_paise, status)
  values (v_patient, p_order_id, p_appointment_id, p_provider_payment_id,
          p_amount_paise, round(p_amount_paise * 0.0236), 'captured')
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
  if public.current_staff_role() not in ('pharmacist','admin','owner') then
    raise exception 'not authorised'; end if;
  if p_amount_paise <= 0 then raise exception 'bad amount'; end if;
  select amount_paise into v_captured from public.payments
   where id = p_payment_id and status in ('captured','partially_refunded') for update;
  if v_captured is null then raise exception 'payment not refundable'; end if;
  select coalesce(sum(amount_paise),0) into v_refunded from public.refunds
   where payment_id = p_payment_id and status in ('requested','approved','processed');
  if v_refunded + p_amount_paise > v_captured then raise exception 'refund exceeds captured'; end if;
  insert into public.refunds(payment_id, amount_paise, reason, requested_by, status)
  values (p_payment_id, p_amount_paise, left(p_reason,500), auth.uid(),
          case when p_amount_paise > public.setting_int('refund_approval_threshold_paise', 100000)
               then 'requested' else 'approved' end)
  returning id into v_id;
  return v_id;
end $$;

-- Audit: authenticated actor required, allowlisted shape, chain lock, full-content hash.
create or replace function public.audit_write(p_action text, p_entity text, p_entity_id uuid,
  p_before jsonb default null, p_after jsonb default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_prev text; v_id uuid; v_now timestamptz := now();
begin
  if auth.uid() is null then raise exception 'actor required'; end if;
  if p_action !~ '^[a-z0-9_.-]{1,80}$' or p_entity !~ '^[a-z0-9_]{1,60}$' then
    raise exception 'bad audit shape'; end if;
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

-- Outbox: allowlisted aggregates/events, IDs-only payload cap (no PHI smuggling).
create or replace function public.outbox_emit(p_aggregate text, p_aggregate_id uuid,
  p_event_type text, p_payload jsonb default '{}'::jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if p_aggregate not in ('appointment','order','payment','prescription','support')
     or p_event_type !~ '^[a-z]+\.[a-z_]+$' or length(p_payload::text) > 500 then
    raise exception 'bad event'; end if;
  insert into public.outbox_events(aggregate, aggregate_id, event_type, payload)
  values (p_aggregate, p_aggregate_id, p_event_type, p_payload) returning id into v_id;
  return v_id;
end $$;

-- Availability band for clients (exact qty is pharmacy-internal).
create or replace function public.availability_band(p_medicine_id uuid) returns text
language sql stable security definer set search_path = '' as $$
  select case when q <= 0 then 'out' when q <= 5 then 'low' else 'in' end
  from (select public.available_qty(p_medicine_id) q) s $$;

-- Policy tightening: exact catalogue/settings are staff/admin; clients use views.
drop policy if exists medicines_select on public.medicines;
create policy medicines_select on public.medicines for select
  using (public.current_staff_role() in ('pharmacist','admin','owner'));
drop policy if exists settings_select on public.app_settings;
create policy settings_select on public.app_settings for select
  using (public.current_staff_role() in ('admin','owner'));
create view public.public_settings with (security_invoker = true) as
  select key, value from public.app_settings
  where key in ('pharmacy_enabled','checkout_freeze','cod_enabled',
                'consultation_online_payment_enabled','delivery_fee_paise');
-- security_invoker view over RLS table returns nothing to patients; make it a
-- definer-style safe projection via a function instead:
drop view public.public_settings;
create or replace function public.public_settings() returns table(key text, value jsonb)
language sql stable security definer set search_path = '' as $$
  select key, value from public.app_settings
  where key in ('pharmacy_enabled','checkout_freeze','cod_enabled',
                'consultation_online_payment_enabled','delivery_fee_paise') $$;

-- Notifications: read-receipt column only.
revoke update on public.notifications from authenticated;
grant update (read_at) on public.notifications to authenticated;
-- Support messages: patient/staff insert, internal notes staff-only.
create policy messages_insert on public.support_messages for insert with check (
  (not is_internal and exists (select 1 from public.support_tickets t
     where t.id = ticket_id and t.patient_id = public.current_patient_id()
       and sender_user_id = auth.uid()))
  or (public.current_staff_role() in ('reception','support','admin','owner')
      and sender_user_id = auth.uid()));
-- Tickets: patients create/read own, cannot reassign/close via column grants.
revoke update on public.support_tickets from authenticated;
grant update (status) on public.support_tickets to authenticated;

alter table public.idempotency_keys alter column user_id set not null;

-- Grants: internal-check RPCs to authenticated; service-only stay ungranted.
revoke execute on all functions in schema public from public, anon;
grant execute on function public.book_appointment(uuid,timestamptz,int,text,text),
  public.transition_appointment(uuid,text,text), public.reschedule_appointment(uuid,timestamptz),
  public.create_reservation(uuid,uuid,int), public.availability_band(uuid),
  public.verify_prescription(uuid,boolean), public.process_refund(uuid,bigint,text),
  public.record_stock_movement(uuid,text,int,text), public.confirm_order(uuid),
  public.cancel_order_release(uuid,text), public.audit_write(text,text,uuid,jsonb,jsonb),
  public.public_settings() to authenticated;
grant execute on function public.current_patient_id(), public.current_staff_role(),
  public.is_admin(), public.setting_bool(text,boolean), public.setting_int(text,int)
  to anon, authenticated;
-- confirm_payment_webhook, rate_limit_hit, claim_outbox, release_expired,
-- reconcile_stock, eoq_recompute, outbox_emit, available_qty: no client grant.
