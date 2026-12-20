-- Run in Supabase SQL editor on THROWAWAY project after migrations+seed. Read-only checks.
-- 1. Every public table has RLS enabled (expect 0 rows)
select c.relname as table_without_rls from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity;
-- 2. Slot unique partial index exists
select indexname from pg_indexes where indexname = 'appointments_slot_uq';
-- 3. Payments exactly-one-FK check exists
select conname from pg_constraint where conrelid = 'public.payments'::regclass and contype = 'c';
-- 4. Views are security_invoker
select c.relname, c.reloptions from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'v';
-- 5. Reconciliation drift (expect 0 rows on fresh seed)
select * from public.reconcile_stock();
-- 6. Settings/kill switches present
select key, value from public.app_settings order by key;
