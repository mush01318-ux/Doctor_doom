-- SEED: SAMPLE/MOCK data only, from supplied UI screens. Never load in production.
-- Sample medicines seen in UI (My Orders: Lipitor 10mg x30, Vitamin C 500mg; order #CF-8924 $42.50 in sample).
insert into public.medicines (name, generic_name, pack_size, mrp_paise, sale_price_paise, requires_rx, schedule, enforcement_grade, safety_stock)
select 'Lipitor 10mg Tablets','Atorvastatin','x30 (1 Pack)',65000,59500,true,'H','A',10
 where not exists (select 1 from public.medicines where name='Lipitor 10mg Tablets');
insert into public.medicines (name, generic_name, pack_size, mrp_paise, sale_price_paise, requires_rx, schedule, enforcement_grade, safety_stock)
select 'Vitamin C 500mg','Ascorbic Acid','x1 Bottle',29900,24900,false,'none','C',20
 where not exists (select 1 from public.medicines where name='Vitamin C 500mg');
insert into public.doctors (name, speciality, consultation_fee_paise)
select 'Dr. Sarah Jenkins','Cardiology',80000
 where not exists (select 1 from public.doctors where name='Dr. Sarah Jenkins');
insert into public.content_posts (type, title, body, status, published_at)
select 'health_tip','Stay Hydrated!','Drinking 8-10 glasses of water daily boosts cognitive function.','published',now()
 where not exists (select 1 from public.content_posts where title='Stay Hydrated!');
-- Sample schedules/batches need doctor/medicine ids: create after reviewing ids, e.g.
-- insert into public.doctor_schedules(doctor_id, weekday, start_time, end_time, slot_minutes)
-- select id, 1, '09:00','13:00',15 from public.doctors where name='Dr. Sarah Jenkins';
