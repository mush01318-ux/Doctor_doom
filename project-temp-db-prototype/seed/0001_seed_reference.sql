-- SEED: reference data (roles/settings/categories/templates). Safe to re-run (on conflict).
insert into public.clinics (name, legal_name) select 'CareFlow Pro (sample)','Sample Clinic Pvt Ltd'
 where not exists (select 1 from public.clinics);
insert into public.roles (name, permissions) values
 ('owner','["*"]'),('admin','["settings.write","staff.manage","reports.view","data.export"]'),
 ('doctor','["appointments.own","prescriptions.issue"]'),
 ('reception','["appointments.all","orders.view","cod.collect"]'),
 ('pharmacist','["pharmacy.all","prescriptions.verify","stock.adjust"]'),
 ('support','["support.all"]')
on conflict (name) do nothing;
-- Flags/kill switches. PROPOSED defaults marked; build-start defaults NOT accepted by user (2026-12-20).
insert into public.app_settings (key, value, value_type, description) values
 ('consultation_online_payment_enabled','false','bool','Toggle: online consult fee vs pay-at-clinic'),
 ('payment_hold_minutes','15','int','PROPOSED default, not yet accepted'),
 ('pharmacy_enabled','true','bool','Kill switch: whole pharmacy module'),
 ('checkout_freeze','false','bool','Kill switch: freeze checkout, clinic core continues'),
 ('cod_enabled','true','bool','Kill switch: cash on delivery'),
 ('feed_enabled','true','bool','Feature flag: engagement feed'),
 ('max_active_reservations','3','int','Per-patient reservation cap'),
 ('refund_approval_threshold_paise','100000','int','Above this, second approver required'),
 ('doctor_earnings_visible','false','bool','PROPOSED default off, not yet accepted'),
 ('slot_capacity_enabled','false','bool','false = 1 patient/slot unique index (decided)')
on conflict (key) do nothing;
insert into public.medicine_categories (name, sort_order) values
 ('Prescription',1),('Vitamins',2),('Pain Relief',3),('Cold & Flu',4)
on conflict (name) do nothing;
insert into public.notification_templates (code, channel, language, body) values
 ('otp','whatsapp','en','Your CareFlow Pro code is {{1}}. Valid 5 minutes.'),
 ('appointment_reminder','whatsapp','en','Reminder: appointment tomorrow. Open app for details.'),
 ('order_update','whatsapp','en','Your medicine order status updated. Open app for details.'),
 ('appointment_reminder','sms','en','CareFlow Pro: appointment reminder. Open app for details.')
on conflict (code, channel, language) do nothing;
