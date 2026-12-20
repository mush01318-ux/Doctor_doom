-- PROJECT-TEMP prototype DB -- PRELIMINARY, not production. Source: raw/PROJECT-TEMP_DB-Structure-Draft.md v0.3

-- RLS: deny-by-default, every table enabled, per-verb policies (draft 17.3 matrix).
-- Preliminary: covers matrix shape; CI must test every verb x role before production.
do $$ declare t text; begin
  foreach t in array array[
    'clinics','app_settings','roles','users','patients','staff_members','consents','otp_challenges',
    'device_tokens','audit_logs','outbox_events','abuse_events','export_jobs','doctors','doctor_schedules',
    'schedule_exceptions','appointments','appointment_status_history','prescriptions','prescription_items',
    'health_records','vitals','fitness_daily','medicine_categories','medicines','suppliers','purchase_orders',
    'purchase_items','goods_receipts','inventory_batches','stock_movements','stock_adjustments','batch_recalls',
    'saved_addresses','medicine_orders','order_items','order_status_history','inventory_reservations','coupons',
    'coupon_redemptions','medicine_price_history','return_requests','return_items','delivery_assignments',
    'payments','refunds','invoices','credit_notes','idempotency_keys','content_posts','notification_templates',
    'notifications','support_tickets','support_messages']
  loop execute format('alter table public.%I enable row level security', t); end loop;
end $$;

-- Identity
create policy users_select_own on public.users for select using (id = auth.uid() or public.is_admin());
create policy patients_select on public.patients for select using (
  user_id = auth.uid() or public.current_staff_role() in ('reception','pharmacist','admin','owner')
  or exists (select 1 from public.appointments a join public.doctors d on d.id = a.doctor_id
             where a.patient_id = patients.id and d.user_id = auth.uid()));
create policy patients_update_own on public.patients for update
  using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Column protection: patients may update only profile columns (draft 17.2).
revoke update on public.patients from authenticated;
grant update (full_name, address, emergency_contact, language_pref) on public.patients to authenticated;
create policy staff_select on public.staff_members for select using (user_id = auth.uid() or public.is_admin());
create policy roles_select on public.roles for select using (auth.uid() is not null);
create policy consents_own on public.consents for all
  using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid());
create policy device_tokens_own on public.device_tokens for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
-- otp_challenges, outbox_events, abuse_events, idempotency_keys: no policies = server only.

-- Scheduling (stateful writes RPC-only: no direct insert/update policies for patients)
create policy doctors_select on public.doctors for select using (true);
create policy schedules_select on public.doctor_schedules for select using (true);
create policy exceptions_select on public.schedule_exceptions for select using (true);
create policy appointments_select on public.appointments for select using (
  patient_id = public.current_patient_id()
  or exists (select 1 from public.doctors d where d.id = doctor_id and d.user_id = auth.uid())
  or public.current_staff_role() in ('reception','admin','owner'));
create policy appt_history_select on public.appointment_status_history for select using (
  exists (select 1 from public.appointments a where a.id = appointment_id
          and (a.patient_id = public.current_patient_id() or public.is_admin()
               or public.current_staff_role() = 'reception')));

-- Clinical
create policy rx_select on public.prescriptions for select using (
  patient_id = public.current_patient_id()
  or exists (select 1 from public.doctors d where d.id = doctor_id and d.user_id = auth.uid())
  or public.current_staff_role() in ('pharmacist','admin','owner'));
create policy rx_insert_upload on public.prescriptions for insert with check (
  patient_id = public.current_patient_id() and source = 'patient_upload' and verification_status = 'pending');
create policy rx_items_select on public.prescription_items for select using (
  exists (select 1 from public.prescriptions p where p.id = prescription_id
          and (p.patient_id = public.current_patient_id()
               or public.current_staff_role() in ('pharmacist','admin','owner'))));
create policy records_own on public.health_records for select using (
  patient_id = public.current_patient_id()
  or exists (select 1 from public.appointments a join public.doctors d on d.id = a.doctor_id
             where a.patient_id = health_records.patient_id and d.user_id = auth.uid()));
create policy records_insert_own on public.health_records for insert
  with check (patient_id = public.current_patient_id());
create policy vitals_own on public.vitals for all
  using (patient_id = public.current_patient_id()) with check (patient_id = public.current_patient_id());
create policy fitness_own on public.fitness_daily for all
  using (patient_id = public.current_patient_id()) with check (patient_id = public.current_patient_id());

-- Pharmacy: public catalogue via view (bands only); exact stock pharmacist/admin.
create view public.medicines_public with (security_invoker = true) as
  select m.id, m.name, m.generic_name, m.pack_size, m.mrp_paise, m.sale_price_paise,
         m.requires_rx, m.category_id,
         case when coalesce(sum(b.quantity_on_hand - b.quantity_reserved),0) <= 0 then 'out'
              when coalesce(sum(b.quantity_on_hand - b.quantity_reserved),0) <= coalesce(m.safety_stock,5) then 'low'
              else 'in' end as availability_band
  from public.medicines m
  left join public.inventory_batches b on b.medicine_id = m.id and b.status = 'available'
  where m.is_active and not m.is_discontinued group by m.id;
create policy categories_select on public.medicine_categories for select using (true);
create policy medicines_select on public.medicines for select using (auth.uid() is not null);
create policy medicines_write on public.medicines for all
  using (public.current_staff_role() in ('pharmacist','admin','owner'))
  with check (public.current_staff_role() in ('pharmacist','admin','owner'));
create policy batches_staff on public.inventory_batches for all
  using (public.current_staff_role() in ('pharmacist','admin','owner'))
  with check (public.current_staff_role() in ('pharmacist','admin','owner'));
create policy movements_staff on public.stock_movements for select
  using (public.current_staff_role() in ('pharmacist','admin','owner'));
create policy orders_select on public.medicine_orders for select using (
  patient_id = public.current_patient_id()
  or public.current_staff_role() in ('reception','pharmacist','admin','owner'));
create policy order_items_select on public.order_items for select using (
  exists (select 1 from public.medicine_orders o where o.id = order_id
          and (o.patient_id = public.current_patient_id()
               or public.current_staff_role() in ('reception','pharmacist','admin','owner'))));
create policy reservations_own on public.inventory_reservations for select
  using (patient_id = public.current_patient_id() or public.is_admin());
create policy addresses_own on public.saved_addresses for all
  using (patient_id = public.current_patient_id()) with check (patient_id = public.current_patient_id());
-- suppliers/purchase/adjustments/recalls/coupons/returns/delivery: staff-scoped
create policy pharmacy_ops on public.suppliers for all
  using (public.current_staff_role() in ('pharmacist','admin','owner'))
  with check (public.current_staff_role() in ('pharmacist','admin','owner'));
create policy purchase_ops on public.purchase_orders for all
  using (public.current_staff_role() in ('pharmacist','admin','owner'))
  with check (public.current_staff_role() in ('pharmacist','admin','owner'));
create policy adjustments_ops on public.stock_adjustments for all
  using (public.current_staff_role() in ('pharmacist','admin','owner'))
  with check (public.current_staff_role() in ('pharmacist','admin','owner'));
create policy delivery_ops on public.delivery_assignments for all
  using (public.current_staff_role() in ('reception','pharmacist','admin','owner'))
  with check (public.current_staff_role() in ('reception','pharmacist','admin','owner'));

-- Payments: patient own; reception COD insert only via RPC; admin all. No client update.
create policy payments_select on public.payments for select using (
  patient_id = public.current_patient_id() or public.is_admin()
  or public.current_staff_role() = 'pharmacist');
create policy refunds_select on public.refunds for select using (
  exists (select 1 from public.payments p where p.id = payment_id
          and (p.patient_id = public.current_patient_id() or public.is_admin())));
create policy invoices_select on public.invoices for select using (public.is_admin()
  or exists (select 1 from public.medicine_orders o where o.id = order_id
             and o.patient_id = public.current_patient_id()));

-- Engagement / support / platform
create policy content_select on public.content_posts for select using (status = 'published' or public.is_admin());
create policy notifications_own on public.notifications for select using (user_id = auth.uid());
create policy notifications_read on public.notifications for update
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy tickets_own on public.support_tickets for all
  using (patient_id = public.current_patient_id()
         or public.current_staff_role() in ('reception','pharmacist','support','admin','owner'))
  with check (patient_id = public.current_patient_id()
              or public.current_staff_role() in ('reception','support','admin','owner'));
create policy messages_select on public.support_messages for select using (
  (not is_internal and exists (select 1 from public.support_tickets t
     where t.id = ticket_id and t.patient_id = public.current_patient_id()))
  or public.current_staff_role() in ('reception','pharmacist','support','admin','owner'));
create policy audit_select on public.audit_logs for select using (public.is_admin());
create policy settings_select on public.app_settings for select using (auth.uid() is not null);
create policy settings_write on public.app_settings for all
  using (public.current_staff_role() = 'owner') with check (public.current_staff_role() = 'owner');
create policy clinics_select on public.clinics for select using (true);

-- Storage (Supabase only; guarded so local Postgres skips): private buckets, path = patient_id/uuid.
do $$ begin
  if exists (select 1 from pg_namespace where nspname = 'storage') then
    insert into storage.buckets (id, name, public) values
      ('prescriptions','prescriptions',false), ('health-records','health-records',false),
      ('medicine-images','medicine-images',true), ('exports','exports',false)
    on conflict (id) do nothing;
    execute $pol$
      create policy rx_objects_own on storage.objects for select to authenticated
        using (bucket_id in ('prescriptions','health-records')
               and (storage.foldername(name))[1] = public.current_patient_id()::text);
      create policy rx_objects_insert_own on storage.objects for insert to authenticated
        with check (bucket_id in ('prescriptions','health-records')
               and (storage.foldername(name))[1] = public.current_patient_id()::text);
      create policy medicine_images_read on storage.objects for select to public
        using (bucket_id = 'medicine-images');
      create policy exports_admin on storage.objects for select to authenticated
        using (bucket_id = 'exports' and public.is_admin());
    $pol$;
  end if;
end $$;

-- Supabase role grants (RLS still applies to anon/authenticated; service_role bypasses RLS -- server only)
grant usage on schema public to anon, authenticated, service_role;
grant select on public.medicines_public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;
revoke insert, update, delete on public.audit_logs, public.stock_movements, public.invoices from authenticated;
