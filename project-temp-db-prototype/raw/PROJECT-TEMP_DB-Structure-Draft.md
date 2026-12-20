# PROJECT-TEMP — Database Structure Draft v0.3 (hardened, screening rounds 1-3)

Date: 2026-12-19 · Status: draft for discussion · Engine: PostgreSQL on Supabase (decided 2026-12-19)
Architecture: Hybrid, single clinic v1 (patient app + admin + staff + website sync, one central DB)

## Decisions locked (2026-12-19)

1. **Single clinic** v1 — no branches; `clinic_branches` and all `branch_id` columns removed. `clinics` holds one row (settings/branding). Multi-branch later = add branches table + FKs, no redesign.
2. **No family members** v1 — `family_members` removed; one login = one patient. (Re-add later as child table if needed.)
3. **Consultation fee online payment is a backend toggle** — `app_settings.consultation_online_payment_enabled` (bool, admin-controlled). Off = pay-at-clinic only, booking confirms without payment. On = booking holds slot pending payment (`appointments.payment_status`: not_required/pending/paid/refunded), auto-release unpaid hold after X minutes (`app_settings.payment_hold_minutes`, default 15).
4. **Doctor: admin-managed profile with login** — admin creates/edits doctor profile, schedule, fee; doctor gets own login (role `doctor`) to view own appointments/patients, check-in/complete visits, issue prescriptions, view own earnings summary if permitted. Doctor cannot edit own fee/schedule or see other doctors' patients (RLS).
5. **Supabase** — Postgres + Auth + Storage + RLS. RLS policies enforce patient-owns-rows, staff role permissions, doctor-own-patients. Auth phone OTP via WhatsApp/SMS provider hook.
Conventions: `id uuid PK`, `created_at/updated_at timestamptz`, money in paise (`bigint`), soft-delete `deleted_at` where noted, all FKs indexed, enums as Postgres enum or check-constrained text.

## 1. Entity map

```mermaid
erDiagram
  users ||--o| patients : "is"
  users ||--o| staff_members : "is"
  roles ||--o{ staff_members : assigned
  doctors ||--o{ doctor_schedules : works
  patients ||--o{ appointments : books
  doctor_schedules ||--o{ appointments : slots
  patients ||--o{ medicine_orders : places
  medicine_orders ||--|{ order_items : contains
  medicines ||--o{ order_items : sold_as
  medicines ||--o{ inventory_batches : stocked_in
  patients ||--o{ prescriptions : receives
  patients ||--o{ health_records : owns
  medicine_orders ||--o{ payments : paid_by
  appointments ||--o{ payments : paid_by
  users ||--o{ notifications : receives
  users ||--o{ audit_logs : acts
```

## 2. Identity & access (F-001, F-007, F-008)

| Table | Key columns | Notes |
|---|---|---|
| `users` | id, phone (unique, +91), email (staff/doctor/admin), auth_provider, status, last_login_at | One login identity for patient/staff/admin |
| `otp_challenges` | id, phone, channel (whatsapp/sms), code_hash, attempts, expires_at, consumed_at | Never store raw OTP |
| `patients` | id, user_id FK unique, full_name, dob, gender, blood_group, address, emergency_contact, consent_dpdp_at | Profile separate from login |
| `staff_members` | id, user_id FK, role_id FK, employee_code, is_active | Reception, pharmacist, admin… |
| `roles` | id, name (owner/admin/doctor/reception/pharmacist/support), permissions jsonb | RBAC; staff portal hides financials by permission, not UI only |
| `doctors` | id, user_id FK unique, name, speciality, qualifications, consultation_fee_paise, photo_url, is_active | Admin-managed profile; doctor login role=doctor, view/interact own appointments + prescriptions only |

## 3. Clinic & scheduling (F-002, F-007, F-009)

| Table | Key columns | Notes |
|---|---|---|
| `clinics` | id, name, legal_name, gstin, logo_url | One row v1; branding/settings anchor |
| `doctor_schedules` | id, doctor_id FK, weekday, start_time, end_time, slot_minutes, max_patients_per_slot | Recurring template |
| `schedule_exceptions` | id, doctor_id FK, date, type (leave/holiday/extra), start/end | Overrides template |
| `appointments` | id, patient_id FK, doctor_id FK, slot_start, slot_end, status, source (app/website/walkin/phone), reason, token_number, checked_in_at, cancelled_reason | Status: booked/confirmed/checked_in/completed/cancelled/no_show |
| `appointment_status_history` | id, appointment_id FK, from_status, to_status, changed_by, created_at | Audit trail per booking |

**Slot locking (app + website, same DB):** unique partial index
`UNIQUE (doctor_id, slot_start) WHERE status IN ('booked','confirmed','checked_in')`
+ transaction with `SELECT … FOR UPDATE` on schedule row. Double-booking becomes impossible at DB level, not app level. (If max_patients_per_slot > 1, enforce count inside the transaction instead.)

## 4. Pharmacy & orders (F-003, F-008, F-009)

| Table | Key columns | Notes |
|---|---|---|
| `medicine_categories` | id, name, sort_order | Prescription / Vitamins / Pain Relief / Cold & Flu… |
| `medicines` | id, category_id FK, name, generic_name, manufacturer, pack_size, mrp_paise, sale_price_paise, requires_rx bool, image_url, is_active | Catalogue |
| `inventory_batches` | id, medicine_id FK, batch_number, expiry_date, quantity_on_hand, quantity_reserved | Stock per batch; FEFO picking |
| `medicine_orders` | id, order_number (unique, e.g. CF-8924), patient_id FK, status, source, subtotal/discount/delivery_fee/total_paise, delivery_address jsonb, prescription_id FK null, placed_at, delivered_at | Status = 7 stages: placed/confirmed/packed/dispatched/out_for_delivery/delivered/cancelled (+returned) |
| `order_items` | id, order_id FK, medicine_id FK, batch_id FK null, quantity, unit_price_paise | Price snapshot at order time |
| `order_status_history` | id, order_id FK, from/to status, changed_by, note, created_at | Powers live tracking timeline |
| `carts` / `cart_items` | patient_id, medicine_id, quantity | Optional v1; can be local-only |

**Stock locking:** on order confirm, transaction increments `quantity_reserved` with check `quantity_on_hand - quantity_reserved >= qty`; on dispatch decrement both. Prevents app+website overselling the same strip.

## 5. Clinical records (F-004, F-006)

| Table | Key columns | Notes |
|---|---|---|
| `prescriptions` | id, patient_id FK, doctor_id FK, appointment_id FK null, file_url, issued_at, valid_until, notes | Clinic-issued + patient-uploaded (source column) |
| `prescription_items` | id, prescription_id FK, medicine_id FK null, medicine_name_text, dosage, frequency, duration_days | Structured Rx → one-tap reorder |
| `health_records` | id, patient_id FK, type (lab_report/scan/discharge/vaccination), title, file_url, recorded_at, uploaded_by | My Care hub; files in object storage, DB holds metadata only |
| `vitals` | id, patient_id FK, type (bp/weight/heart_rate/spo2/glucose), value, unit, recorded_at, source (clinic/manual) | |
| `fitness_daily` | patient_id, date, steps, calories, distance_m, active_minutes, source (healthkit/health_connect) | Daily aggregate only — never raw samples (DB size) |

## 6. Payments (F-003)

| Table | Key columns | Notes |
|---|---|---|
| `payments` | id, patient_id FK, order_id FK null, appointment_id FK null, provider (razorpay/cod), provider_payment_id, amount_paise, fee_paise, status (created/authorized/captured/failed/refunded), method (upi/card/netbanking/cod), created_at | Gateway fee 2.36% GST-incl. tracked per payment |
| `refunds` | id, payment_id FK, amount_paise, status, provider_refund_id, reason | Fee generally not returned by gateway — record it |

## 7. Engagement & system (F-005, F-007, F-008)

| Table | Key columns | Notes |
|---|---|---|
| `content_posts` | id, type (lecture/health_tip/quiz/safety_guide/promotion), title, body, media_url, youtube_id, published_at, expires_at | Feed/Daily Digest |
| `notifications` | id, user_id FK, channel (push/whatsapp/sms/email), template, payload jsonb, status, sent_at, read_at | Reminders, OTP excluded (own table), order updates |
| `notification_templates` | id, code, channel, body, provider_template_id | WhatsApp approved templates |
| `support_tickets` | id, patient_id FK, subject, status, assigned_staff_id FK, created_at | Staff support queue |
| `support_messages` | id, ticket_id FK, sender_user_id FK, body, created_at | |
| `audit_logs` | id, actor_user_id FK, action, entity, entity_id, before jsonb, after jsonb, ip, created_at | Append-only; admin/staff actions |
| `app_settings` | key PK, value jsonb | Delivery fee, slot defaults, feature flags |
| `device_tokens` | id, user_id FK, platform, fcm_token, last_seen_at | Push |

Phase 2 / deferred: F-010 utilities (mostly local; `user_notes`, `user_reminders` only if synced), F-011 gov links (static config, no table), F-012 vault (`vault_documents` encrypted metadata — design separately, high sensitivity).

## 8. Cross-cutting rules

- **Row-level security:** patient sees only own rows (`patient_id = current patient`); staff scoped by role permissions; financial tables (`payments`, reports) owner/admin only. Enforced by Supabase RLS policies.
- **Files:** Supabase Storage, private buckets, signed URLs; DB stores path + metadata, never blobs.
- **Indexes:** all FKs; `appointments(doctor_id, slot_start)`, `appointments(patient_id, slot_start)`, `medicine_orders(patient_id, placed_at)`, `notifications(user_id, status)`, `audit_logs(entity, entity_id)`.
- **Retention:** audit_logs + status histories grow forever — archive yearly; fitness_daily ~365 rows/patient/yr, trivial.
- **Backups (revised 2026-12-19): PITR + local mirror/snapshot.** Supabase PITR enabled (~$100/mo, 7-day retention, RPO up to ~2 min) as primary recovery. Plus a local mirror/snapshot DB on clinic hardware, synced on cycles (**SQLite file** on clinic hardware, synced on cycles (cycle length TBD) via export job: Postgres tables -> SQLite (type-mapped, indexes on lookup keys), encrypted at rest (SQLCipher or encrypted volume), atomic swap (write temp file, verify row counts/checksums, rename) so a failed sync never corrupts the last good copy), as independent copy if Supabase account/project is lost or compromised. PITR does not cover Storage objects or account-level loss; local mirror does. Local copy encrypted, access-controlled, restore-tested.
## 9. Still open

1. Cart: local-only v1 (reservations server-side at checkout) — change only with sync design.
3. Payment hold duration when online consultation payment is on (default 15 min proposed)
4. Doctor earnings visibility — own summary or hidden entirely?

## 10. E-commerce inventory integrity (added 2026-12-19)

### Freeze policy: freeze at checkout, never on browse
- Browse/cart: no freeze. Show availability band (In stock / Low / Out) from `available = on_hand - reserved`, cached 30-60s. Freezing on browse lets bots/abandoned carts lock stock (self-DoS) and lies to real buyers.
- Checkout start: create `inventory_reservations` rows (order/cart, medicine, batch, qty, expires_at = now + 10 min) inside one transaction, FEFO batch pick, check `available >= qty` with row locks (`SELECT ... FOR UPDATE` on batches, ordered by batch id to avoid deadlocks).
- Payment success / COD confirm: reservation converts to committed (reserved stays, order confirmed). Payment fail/timeout/abandon: reservation expires, sweeper job releases every minute. Extension once if payment is in-flight (gateway webhook pending).
- Rx medicines: reservation only after prescription verified (or hold with shorter TTL + pharmacist approval step), per enforcement grade.

### EOQ + enforcement grades per commodity
`medicines` gains: `enforcement_grade (A/B/C)`, `eoq_qty`, `reorder_point`, `safety_stock`, `lead_time_days`, `avg_daily_demand`, `holding_cost_pct`, `ordering_cost_paise`.
EOQ = sqrt(2 * annual_demand * ordering_cost / (unit_cost * holding_cost_pct)); reorder_point = avg_daily_demand * lead_time_days + safety_stock. Recomputed nightly from `stock_movements`; low-stock alert + draft purchase order at reorder point.
- Grade A (critical/Rx/high-value/cold-chain): hard enforcement — no oversell ever, batch+expiry mandatory, pharmacist approval to confirm, two-person check on dispatch, negative stock impossible (DB check constraint).
- Grade B (regular OTC): hard stock check, single approval, batch tracked, substitution only with patient consent recorded.
- Grade C (low-value/general): soft enforcement — allow backorder flag with explicit patient consent + ETA, no batch pick until dispatch.

### Ledger, not counters
`stock_movements` append-only: medicine, batch, type (purchase/sale/reserve/release/adjustment/expiry/return), qty_delta, ref (order/PO/user), created_at. `inventory_batches.quantity_on_hand/reserved` are cached projections, reconciled nightly against ledger; any drift = alert + freeze that SKU until pharmacist resolves. Manual adjustments require reason + second approver (grade A/B).

### Double-order prevention
- `idempotency_keys` table: client-generated UUID per checkout attempt, unique; server stores request hash + response. Retry/double-tap/network resend returns same order, never a second one.
- Unique constraints: one active reservation set per cart; payment provider id unique; order_number unique.
- UI: disable pay button on tap is cosmetic only — server idempotency is the real guard.

### Multi-level checks & anti-spoofing
1. Auth: OTP login + short-lived JWT; every order/reservation bound to patient_id from token, never from request body.
2. Price integrity: server recomputes totals from DB prices at checkout; client-sent prices ignored. Price snapshot stored on order_items.
3. Payment: verify gateway webhook signature + fetch payment status server-to-server before confirming; never trust client "payment success" callback. Amount + order id must match reservation total exactly.
4. Rx gate: requires_rx items blocked until prescription verified by pharmacist (role check in RLS + API).
5. Velocity/abuse: rate limits per user/IP/device, max active reservations per patient, COD abuse score (refused deliveries -> prepaid-only flag).
6. Approvals: grade A dispatch two-person (packer != checker); refunds/adjustments above threshold need admin approval; all in audit_logs.
7. Reconciliation: nightly jobs — ledger vs counters, payments vs orders, reservations expired vs released; discrepancies queue for pharmacist, SKU auto-frozen on mismatch.

## 11. Vulnerability analysis (2026-12-19)

### Identity & account
- OTP interception/SIM swap, WhatsApp account takeover -> OTP rate limit, attempt cap, device binding, step-up auth for address/refund changes, notify old device on new login.
- OTP brute force / SMS pumping (cost attack) -> per-phone/IP/device caps, CAPTCHA after threshold, WhatsApp-first, velocity alerts on OTP spend.
- Session/JWT theft, refresh-token replay -> short access TTL, rotating refresh with reuse detection, revoke on password/device change.
- Staff account sharing at reception -> individual logins enforced, idle timeout, audit per actor; shared login destroys accountability.
- Privilege escalation via role field in request -> role only from DB/RLS, never client claims beyond auth uid.

### Patient data (DPDP)
- IDOR: patient reads another's records/orders by guessing UUID -> RLS on every table, test with second patient account in CI.
- Storage bucket public / signed URL leakage -> private buckets, short-lived signed URLs, no patient data in filenames/URLs.
- Prescription/report upload malware, oversized files -> type/size validation, AV scan, store outside web root.
- Staff snooping (insider) -> least-privilege roles, audit log reads of clinical records, break-glass with reason for admin record access.
- Backup theft (local dump) -> encryption at rest, key separate from dump, access log.
- Analytics/logs leaking health data -> no PHI in logs/analytics events, scrub error reports.

### Commerce & inventory
- Race condition oversell (two checkouts, last unit) -> row locks + reservation transaction + DB check constraints; load-test the last-unit case.
- Reservation squatting/DoS (many accounts hold stock) -> per-patient/per-device reservation caps, shorter TTL grade A, verified-phone requirement, abuse score.
- Price manipulation (client sends lower price, coupon stacking, negative qty) -> server-side pricing, qty > 0 checks, coupon single-use + server validation.
- Payment spoofing (fake success callback, webhook replay) -> signature verify, idempotent webhook handling, amount/order match, server-to-server status fetch.
- Refund fraud (refund to different instrument, double refund) -> refund only to source, refund total <= captured, admin approval threshold.
- COD fraud / refused delivery -> abuse score, prepaid-only flag, address/phone verification for first order.
- Inventory insider theft masked as adjustment/expiry -> two-person adjustment, ledger reconciliation, expiry write-off photo/evidence, variance reports.
- Batch/expiry fraud (expired stock dispatched, FEFO bypass) -> dispatch scan of batch, system blocks expired batch pick.
- Rx forgery/reuse (same prescription for repeat Rx orders beyond validity) -> prescription valid_until + quantity dispensed tracking per prescription_item, pharmacist verification.
- Substitution fraud (cheaper generic billed as brand) -> batch scan at pack, order_item batch recorded, patient-visible batch/expiry on invoice.

### Platform & API
- Supabase service-role key leakage (in app/repo) -> service key server-only, anon key + RLS in clients, secret scanning in repo.
- RLS disabled on a new table (classic Supabase breach) -> migration checklist + automated RLS-enabled test on all public tables.
- SQL injection via search/filter -> parameterised queries only, no string-built SQL in RPCs.
- Rate limiting absent on API -> per-user/IP limits, especially OTP, search, checkout.
- Dependency/supply-chain (RN packages) -> lockfile, audit in CI, pin versions.
- Website sync surface: same DB, weaker web session -> same auth/RLS, CSRF protection, no separate weaker API path.

### Availability & integrity
- Single clinic, single Supabase project = single point of failure -> PITR (RPO ~2 min) + local mirror/snapshot synced on cycles, restore drill, status communication plan.
- Clock/timezone bugs in slot/reservation expiry -> UTC storage, IST display, server time only for TTL.
- Notification spoofing (fake WhatsApp/SMS as clinic) -> verified sender IDs, never ask OTP/payment via message links.
- Audit log tampering -> append-only (no update/delete grants), periodic export with backup.

Local SQLite purpose: site/Supabase down -> clinic still has readable patient/appointment/order data locally (read-only fallback lookup). It is not a failover write DB: no concurrent writes, no RLS, no slot/stock locking — bookings/orders taken offline during outage are reconciled manually/on paper and entered when service returns, with conflict check. Sync must include Storage file index (and optionally critical files) since PITR/SQLite cover DB rows only.

SQLite sync scope (2026-12-19): operational core only — appointments (priority), patients, doctors/schedules, medicine orders + items, prescriptions index, inventory availability. Not full DB (no content/fitness history). Audit logs included, local retention 2 days only: each sync deletes local audit rows older than 2 days (authoritative full audit stays in Supabase/PITR). Every sync request/response carries timestamps: `sync_meta` table in SQLite (last_synced_at, source_snapshot_at, row counts per table, checksum); local viewer shows 'Data as of <timestamp> IST — X min old' banner so staff always know staleness before acting on it.

## 12. Feature isolation (modular architecture, 2026-12-19)

Principle: features connect through contracts, never build on each other's internals. Any feature can be updated/replaced/removed without rewriting the majority.

### Modules (one per feature area)
| Module | Owns (tables) | Exposes (contract) | Depends on |
|---|---|---|---|
| identity | users, otp_challenges, patients, staff_members, roles | auth, current user/role, patient profile lookup | — |
| scheduling | doctors, doctor_schedules, schedule_exceptions, appointments, appointment_status_history | book/cancel/reschedule, slot availability | identity (patient/doctor ids only) |
| pharmacy | medicines, categories, inventory_batches, stock_movements, reservations, orders, order_items | catalogue, availability, place order, order status | identity, payments, clinical (Rx verification flag) |
| clinical | prescriptions, prescription_items, health_records, vitals, fitness_daily | Rx list, Rx verified?, records | identity |
| payments | payments, refunds, idempotency_keys | create payment, verify, refund, payment status event | identity |
| engagement | content_posts, notifications, templates, device_tokens | send notification (template+payload), feed | identity |
| support | support_tickets, support_messages | ticket CRUD | identity |
| platform | clinics, app_settings, audit_logs, sync_meta | settings/toggles, audit write, backup/sync | — |
| utilities (F-010/F-011/F-012) | own tables only if synced | standalone | identity only |

### Isolation rules
1. **No cross-module table writes.** A module writes only its own tables; reads others only via contract/API/view, never joins into another module's internals in app code. Cross-module FKs are ids only (patient_id, doctor_id), no cascading business logic in DB triggers across modules.
2. **Events, not calls, for side effects.** `appointment.booked`, `order.placed`, `payment.captured`, `prescription.verified` -> engagement sends notifications, platform writes audit. Publisher does not know subscribers.
3. **Shared kernel is tiny:** ids, timestamps, money (paise), error format, auth context. Nothing else is shared; duplication of a small helper beats coupling.
4. **Feature flags per module** in app_settings (e.g. consultation_online_payment_enabled, pharmacy_enabled, feed_enabled): disable/replace a feature without deploy-time surgery.
5. **Versioned contracts:** API/RPC per module versioned (v1); internal refactor must keep contract or bump version with both supported during transition.
6. **DB migrations per module**, numbered, additive-first (add column/table -> backfill -> switch -> drop later). No migration touches two modules' tables.
7. **Frontend mirrors modules:** src/features/<module>/ in web + mobile, shared only design system + auth + navigation shell. Screen of one feature never imports another feature's internals; navigation passes ids.
8. **Tests per module** incl. contract tests: module passes alone with other modules mocked/stubbed; RLS tests per module.
9. **Removal test:** deleting utilities/feed/support must compile and run with only flag-off + nav entry removed. If it doesn't, coupling has leaked.

## 13. DB audit — break-ins, vulnerabilities, gaps (2026-12-19)

### Critical break-in paths
1. **Duplicate identity store**: custom `users` + Supabase `auth.users` can drift; if RLS keys off custom table and app writes it, attacker self-assigns staff/doctor row. Fix: `users.id = auth.users.id`, profile rows created only by server trigger/function, role assignment admin-only RPC.
2. **RLS recursion / SECURITY DEFINER functions** without `search_path` pinning = classic Postgres privilege escalation. Fix: pin search_path, least-privilege owner, review every definer function.
3. **Realtime subscriptions** leak rows if RLS not applied to publication tables; enable RLS + replica identity checks, test with anon key.
4. **Storage policies separate from table RLS**: file_url row protected but bucket object readable = prescription leak. Fix: bucket policies mirror table ownership, path = patient_id/uuid, no guessable names.
5. **Service-role key in Edge Functions env shared across functions** -> one compromised function = full DB. Fix: per-function secrets, RLS-respecting client where possible.
6. **app_settings writable by staff role** -> flip payment toggle / feature flags / delivery fee. Fix: owner-only write, audit every change, two-person for payment toggles.
7. **audit_logs before/after JSON contains PHI** and is readable by admin role broadly; also local SQLite copy. Fix: redact sensitive fields, restrict read, hash-chain rows (prev_hash) to detect tampering.

### Integrity gaps (data can become wrong without attack)
8. `payments` both order_id and appointment_id nullable -> orphan/double-linked payments. Fix: CHECK exactly one non-null (or polymorphic ref with FK per type).
9. `appointments` no constraint slot_end > slot_start, token_number uniqueness per doctor/day, overlapping schedules for same doctor, schedule_exceptions overlapping template. Fix: check + exclusion constraints (btree_gist) on doctor time ranges.
10. `max_patients_per_slot > 1` breaks unique slot index assumption — decide: 1 patient/slot (index) or count-based (transaction + advisory lock). Currently ambiguous = double-booking risk.
11. No `prescription verification` fields (verified_by, verified_at, status) though Rx gate depends on it. Add.
12. Medicines missing regulatory fields: schedule (H/H1/X), storage/cold-chain flag, GST rate/HSN for invoice, manufacturer licence. Selling Schedule H without Rx = legal breach, not just bug.
13. No purchase orders/suppliers/GRN tables though EOQ reorder + stock ledger reference purchases. Add suppliers, purchase_orders, purchase_items, goods_receipts.
14. No returns/exchange flow tables (order status has returned, nothing behind it): return_requests, return_items, restock eligibility (opened/cold-chain = never restock).
15. No delivery assignment (courier, OTP-on-delivery, proof): delivery_assignments, delivery_otp_hash. "Call courier" UI exists, no data behind it.
16. No coupons/discounts table but orders have discount_paise -> discount source unauditable. Add coupons + redemptions or remove discount.
17. No price history: sale_price changes make old orders/revenue reports unexplainable (snapshot helps orders, not catalogue audit). Add medicine_price_history.
18. Batch recall: no recall flag/workflow to find patients who got a batch. Add batch_recalls + query order_items by batch (already possible) + notification job.
19. `fitness_daily`/`vitals` no unique (patient, date/type, source) -> duplicate sync rows. Add unique constraints.
20. Soft-delete undefined per table + unique phone vs deleted user re-register conflict. Decide per table; partial unique indexes WHERE deleted_at IS NULL.
21. DPDP erasure vs audit/medical retention conflict: patient deletion request vs prescription/audit retention law. Need retention policy table + anonymise-not-delete path.
22. Consent is one timestamp: no consent version/purpose granularity (treatment vs marketing vs data sharing). Add consents table (purpose, version, granted/revoked).
23. No waitlist / no-show / late-cancel policy data; token queue order undefined when walk-ins mix with booked.
24. Notifications payload JSON may contain PHI sent to WhatsApp/push logs; template variables only, no diagnosis/medicine names in push.
25. Idempotency keys never expire -> table growth + replay window forever. TTL 24-48h + cleanup job.
26. Reservation expiry sweeper single point: if job dies, stock locked forever. Add expires_at check in availability computation itself (lazy expiry), sweeper only cleans.
27. SQLite sync credentials: sync job needs read access to operational tables = high-value credential on clinic PC. Fix: dedicated read-only DB role scoped to synced tables/views, IP allowlist if possible, rotate.
28. Clock: slot_start timestamptz with IST clinic — schedule template in local time + DST-free India is fine, but exception dates vs UTC boundaries must be tested.
29. `roles.permissions` JSONB unvalidated -> typo silently grants/denies. Fix: permission catalogue table or check constraint + admin UI from fixed list.
30. No API rate-limit / abuse tables (otp attempts exist, checkout/reservation abuse counters don't). Add abuse_events or rely on gateway + counters in Redis/Edge.

## 14. Second-pass thorough audit (2026-12-19)

### A. Attack trees (how a break-in actually chains)
1. Anon key (in app, public) -> PostgREST -> any table with RLS off or permissive policy (USING true) -> full read. Defence: RLS on + deny-by-default + CI test enumerating pg_policies for every public table.
2. Patient account -> update own patients row -> set user_id/role-adjacent fields if UPDATE policy lacks column restriction (RLS is row-level, not column-level) -> privilege fields must live in tables patients cannot update, or use column privileges / triggers. Same for appointments.status (patient marks completed/refunded), orders.total, payments.status.
3. Patient -> insert appointment for another patient_id if INSERT policy WITH CHECK missing (SELECT policy present, INSERT forgotten is common). Every verb needs its own policy test.
4. Staff reception -> read payments via join/view that bypasses RLS (views run as owner by default; security_invoker needed) -> financial leak. Audit every view/RPC.
5. Doctor -> prescriptions for patients never seen (no appointment link required) -> Rx fraud. Require appointment_id or recorded reason + audit.
6. Pharmacist -> adjust stock + approve own adjustment if two-person check is app-level only. Enforce approver != requester in DB trigger/constraint.
7. Webhook endpoint -> replay/forged amount -> order confirmed unpaid. Signature + idempotency + amount match + server fetch (already noted, test with replay).
8. Upload -> SVG/HTML prescription file -> stored XSS when staff opens. Allowlist pdf/jpg/png, content-type sniff, serve with Content-Disposition + CSP, AV scan.
9. Search -> PostgREST filter injection / ilike wildcard DoS (%_% patterns) -> escape, limit, index trigram.
10. Local SQLite PC -> theft/malware -> full operational DB + sync credential -> SQLCipher, OS disk encryption, read-only scoped sync role, remote wipe policy, auto-lock.

### B. Table-by-table gaps
- users: phone format constraint (+91 E.164 check), email unique partial, status enum, failed_login counters, merged-account handling.
- patients: dob not future, blood_group enum, address structured vs jsonb decision, duplicate patient detection (same phone new account after SIM recycle).
- doctors: registration number (medical council) missing — legal display requirement; fee change history.
- doctor_schedules: overlap exclusion, slot_minutes divisor of window, break times, effective_from/to for schedule changes (else past appointments reinterpreted).
- appointments: booked_by (self/staff/walkin actor), cancellation policy fields (cancelled_by, fee), reschedule chain (rescheduled_from_id), reminder sent flags -> notifications link.
- medicines: barcode/sku unique, pack splitting (strip vs tablet sale), substitute_of, storage condition, manufacturer licence, GST/HSN (noted), schedule (noted).
- inventory_batches: supplier/GRN link, cost price per batch (margin/EOQ holding cost), quarantine status, recall flag (noted).
- orders: address snapshot vs address book, delivery slot, invoice number/GST invoice fields, channel attribution, COD collected_by/amount reconciliation.
- payments: gateway order id vs payment id both stored, webhook raw payload archive, settlement/reconciliation id, partial payment support.
- prescriptions: verification fields (noted), digital signature/doctor registration on Rx, refill count.
- health_records: file size/mime/hash, source lab, shared_with doctor grants + expiry.
- notifications: provider message id, delivery webhook status, opt-out per channel (DPDP/marketing consent), quiet hours.
- content_posts: author, approval workflow, medical disclaimer flag, quiz answers not shipped to client (answer leakage).
- support: SLA fields, attachments policy, patient-visible internal notes separation (is_internal flag) — classic leak.
- audit_logs: hash chain, actor role snapshot, request id correlation, retention/archive policy.
- app_settings: typed values + validation, change history (who flipped toggle when).
- device_tokens: token rotation, stale cleanup, one user many devices policy.

### C. Concurrency & correctness proofs needed
- Last slot: 100 parallel bookings -> exactly capacity succeed (test).
- Last unit: 100 parallel checkouts -> exactly stock succeed, reserved never negative (test).
- Reservation expiry vs payment webhook race: paid after expiry -> auto-refund or re-reserve path defined, never paid-but-no-stock silent state.
- Appointment payment hold expiry vs webhook race: same.
- Order cancel vs dispatch race: status transition guard (allowed-from states enforced in DB trigger/RPC, not app).
- Status machines: appointments/orders/payments transitions enumerated; illegal transitions rejected server-side.
- Idempotency: same key different payload -> reject (request_hash mismatch), not return wrong order.
- Money rounding: paise integers everywhere incl. discount/delivery/GST split; invoice totals reconcile to payment amount exactly.

### D. Privacy / DPDP specifics
- Purpose limitation per table documented; marketing consent separate from treatment consent.
- Data principal rights: access/export (patient data dump job), correction, erasure with retention exceptions, grievance contact.
- Breach notification runbook (72h), access log review cadence.
- Minors: age gate / guardian consent if dob < 18 (no family module -> who books for child? gap).
- Data residency: Supabase region selection (Mumbai ap-south-1) recorded.
- Subprocessors list: Supabase, WhatsApp/Meta, SMS, gateway, push — consent/notice text.

### E. Operational gaps
- Migration/rollback plan, seed data (roles, categories, settings) as code.
- Observability: slow query, RLS policy performance (indexes on policy columns: patient_id, user_id, doctor_id), connection pooling (Supavisor) limits at 50k MAU.
- Backup restore drill incl. Storage objects + Auth users (PITR restores DB; auth/storage restore path separate).
- Key rotation: anon/service keys, webhook secrets, sync credential, SQLite encryption key.
- Environment separation: dev/staging/prod Supabase projects; never test on prod patient data; staging PITR/backup cost decision.
- Load profile: clinic peak (morning booking rush) vs MAU average; compute sizing trigger points.

## 15. Third-pass audit (2026-12-19) — residual & second-order

### Remaining break-in / abuse paths
1. **Anon-key catalogue scraping**: medicines/prices/doctor list readable by anon for website -> competitor scraping + stock inference. Decide public fields view (name/price/availability band only, no exact stock, no batch/cost).
2. **Enumeration**: OTP endpoint reveals registered vs unregistered phone; appointment token/order number sequential (CF-8924) guessable -> status lookup must require auth + ownership, never order-number-only tracking links without signed token.
3. **Signed URL forwarding**: patient shares prescription link -> anyone reads until expiry. Short expiry (5 min), watermark viewer, audit downloads.
4. **Push token hijack / notification content**: lock-screen PHI; generic push text only ("Your order updated"), details in-app after auth.
5. **Deep link / QR**: appointment QR check-in replay (screenshot reuse) -> rotating/one-time token, staff scan marks used.
6. **Walk-in impersonation**: reception books under existing patient phone without verification -> walk-in bookings flagged source=walkin, patient notified, mismatch dispute path.
7. **Price/stock API timing**: availability band cache 30-60s can promise stock just sold; checkout re-check is authoritative, UI wording "subject to confirmation" for grade C.
8. **Coupon/discount + refund combo**: refund full amount incl. discount never paid -> refund capped at captured (noted), coupon clawback on return.
9. **GST invoice fraud**: invoice regeneration with altered totals -> immutable invoice table, sequential numbering, credit notes for corrections.
10. **Admin owner single account**: owner compromise = everything. Hardware-key MFA for owner, second owner break-glass, alerts on role/setting changes.
11. **Edge Function SSRF / webhook fetch**: server-to-server payment fetch with user-supplied URL -> allowlist provider hosts only.
12. **CSV/report export**: staff exports patient list -> export permission separate, watermark, audit, row cap. Reports are exfiltration path.
13. **Search index / logs**: Postgres logs contain query literals (phone, names) -> log retention + access, parameterised queries reduce.
14. **Time-of-check race on Rx validity**: prescription expires between reservation and dispatch -> re-verify at dispatch for grade A.
15. **Duplicate accounts**: same person, two phones -> merged records problem for prescriptions/orders history; admin merge tool with audit, phone-change flow with OTP on both numbers.

### Data-quality / lifecycle gaps
16. Address book vs snapshot (noted): delivery address changes must not rewrite past orders (snapshot already), but repeat-order needs saved addresses table.
17. Doctor leave after bookings exist: cascade cancel/reschedule workflow + patient notification, not just exception row.
18. Medicine discontinued with active reservations/orders: fulfil-or-refund path.
19. Patient deceased/inactive: account closure, record retention, order/appointment auto-cancel policy.
20. Staff exit: deactivate login same day, reassign support tickets, revoke device tokens/sessions, audit last actions.
21. Clinic holiday emergency closure: bulk cancel + notify + refund queue.
22. Currency/tax changes: GST rate change effective-dated (price history noted).
23. Multi-language content: notification templates per language (EN/HI), patient language preference column.
24. Accessibility/consent artefacts: terms version accepted per user (consents table noted).

## 16. Auth mechanism (recommended, 2026-12-19)

**Base: Supabase Auth** (do not build custom auth). `auth.users` is identity source; app `users.id = auth.users.id`; profile/role rows server-created.

### Patients: phone OTP, WhatsApp-first
- Login = mobile number + OTP via WhatsApp template, SMS fallback (costed already: WhatsApp ~₹0.136 vs SMS ₹0.19-0.30).
- Supabase Auth phone provider with custom SMS hook -> WhatsApp/SMS provider (MSG91 etc.), DLT-registered sender.
- OTP: 6 digits, 5-min expiry, max 5 attempts, resend cooldown 30s, per-phone/IP/device rate limits + CAPTCHA after threshold (SMS pumping defence).
- Session: short-lived access JWT (1h) + rotating refresh token, reuse detection, revoke on logout-all/device change. Biometric unlock in app gates refresh-token use locally (Face ID/fingerprint) — convenience, not identity.
- Step-up re-OTP for sensitive actions: phone change, address change on prepaid order, refund destination, record export/deletion.
- Guest/walk-in: no account; booking by reception under patient phone creates claimable account (OTP claim later), flagged unverified until claimed.

### Staff / doctor / admin: email + password + MFA
- No OTP-only for privileged roles (SIM swap = clinic takeover). Email + strong password + TOTP MFA mandatory for admin/owner/pharmacist; doctor/reception MFA strongly recommended, owner hardware key if possible.
- Admin invites staff (no self-signup); role assigned server-side; deactivation revokes sessions immediately.
- Idle timeout on web portals (15 min), absolute session cap, login alerts to owner for admin accounts.

### Authorisation (after authentication)
- JWT carries only auth uid (+ role claim set server-side via custom claims hook, refreshed on role change — stale claim window documented).
- RLS policies resolve patient/staff/doctor from DB by auth.uid(), never trust client-sent ids/roles.
- Column-level protection: patients cannot update status/total/payment fields (separate tables or column privileges + triggers).
- Service-role key: server/Edge only, never in app/web bundle; anon key public with RLS deny-by-default.

### Why not alternatives
- Custom auth tables (password_hash in users): reinventing session/OTP/MFA badly; remove password_hash from draft users table.
- Social login (Google/Apple): extra identity linking complexity, phone is the clinic's real identifier; Apple sign-in may be required by App Store only if other social logins offered — avoid offering any.
- Password for patients: forgotten-password support load + credential stuffing; OTP matches Indian clinic user behaviour.

## 17. Hardened schema — Round 1 fixes applied to design (normative; supersedes earlier sections where they conflict)

### 17.1 Identity
- `users.id = auth.users.id` (FK to auth schema, ON DELETE RESTRICT). No password_hash anywhere in app schema.
- Profile/role rows (`patients`, `staff_members`, `doctors`) created ONLY by server trigger/RPC (`SECURITY DEFINER`, pinned `search_path=''`, owner = migration role, EXECUTE revoked from anon/authenticated except intended RPCs). Clients have no INSERT/UPDATE on staff_members/roles/doctors fee/schedule fields.
- Phone CHECK E.164 `^\+91[6-9][0-9]{9}$`; email partial-unique WHERE deleted_at IS NULL; status enum; failed_login_count, locked_until.
- Minors: patients.dob < 18y requires guardian_name + guardian_phone + guardian_consent_at (CHECK); account holder is guardian, patient is minor — no family module, one minor per account v1, documented limitation.
- Consents table: id, user_id, purpose (treatment/marketing/data_sharing/record_export), version, granted_at, revoked_at. consent_dpdp_at on patients deprecated in favour of consents.
- Account merge: admin-only RPC, audit, phone-change requires OTP on both numbers.

### 17.2 Column-level protection & status guards
- Patients may UPDATE only: patients(full_name, address, emergency_contact, language_pref). No client UPDATE on appointments.status/payment_status, medicine_orders.status/total_*, payments.*, inventory_*, audit_logs. All status changes via RPCs that check actor role + allowed transition.
- Status transition tables enforced in RPC + trigger: appointments booked→confirmed→checked_in→completed; booked/confirmed→cancelled/no_show; orders placed→confirmed→packed→dispatched→out_for_delivery→delivered; placed/confirmed→cancelled; delivered→return_requested→returned. Illegal transition raises.
- Two-person rule in DB: stock_adjustments(requested_by, approved_by CHECK approved_by <> requested_by), refunds above threshold likewise, app_settings payment toggles owner-only + audit.

### 17.3 RLS policy matrix (deny-by-default; every table RLS enabled; CI enumerates pg_policies)
Legend: — none, own = own rows, role = by permission, all = unrestricted within role.
| Table | anon | patient | doctor | reception | pharmacist | admin/owner |
|---|---|---|---|---|---|---|
| users | — | select own, update none | select own | select own | select own | select all |
| patients | — | select/update own (cols §17.2) | select own-appointment patients | select all, update contact cols | select all (name/phone) | all |
| staff_members/roles | — | — | select own | select own | select own | all (owner writes roles) |
| doctors/schedules | select public view | select | select all, update none | select | select | all |
| appointments | — | select/insert own, cancel own via RPC | select/update-status own | select/insert/update all | — | all |
| medicines/categories | select public view (band only) | select | select | select | select/insert/update | all |
| inventory_batches/movements | — | — | — | select availability view | all | all |
| reservations/orders/items | — | select/insert own, cancel RPC | — | select all, update status RPC | select/update status RPC | all |
| prescriptions/items | — | select own, insert upload (unverified) | select/insert own patients | select metadata | select, verify RPC | all |
| health_records/vitals/fitness | — | select/insert own | select own patients | — | — | break-glass select (reason+audit) |
| payments/refunds | — | select own | select own consult summary if enabled | insert COD collection only | select order payments | all |
| notifications/device_tokens | — | select/update-read own | own | own | own | all |
| content_posts | select published | select | select | select | select | all |
| support tickets/messages | — | own (is_internal=false) | — | all | all | all |
| audit_logs | — | — | — | — | — | select owner/admin; insert server only; update/delete nobody |
| app_settings/clinics | select public subset view | select flags view | select | select | select | owner write |
| consents | — | select/insert/revoke own | — | select | select | all |
| idempotency_keys/outbox/abuse_events | — | — | — | — | — | server only |
INSERT policies carry WITH CHECK ownership (patient_id = current patient) on every patient-writable table. All views `security_invoker=true`. Realtime only on notifications + order/appointment status with RLS; replica identity default.
Storage buckets: prescriptions, health-records, medicine-images(public), exports. Private buckets policy: object path prefix = patient_id, access only if row ownership matches; signed URLs 5-min; upload allowlist pdf/jpg/png, max 10MB, mime sniff + AV scan queue, Content-Disposition attachment.

### 17.4 Scheduling integrity
- Slot capacity DECISION: 1 patient/slot default; unique partial index as designed. Count-based capacity only if app_settings.slot_capacity_enabled: booking RPC takes advisory xact lock on (doctor_id, slot_start), counts active, rejects at capacity; unique index dropped in that migration — never both ambiguous.
- CHECK slot_end>slot_start; token_number unique per (doctor_id, slot date) partial where not null; doctor_schedules overlap exclusion constraint (doctor_id, weekday, time range) via btree_gist; effective_from/to on schedules; breaks as exception rows.
- appointments: booked_by_user_id, cancelled_by, rescheduled_from_id, checkin_token_hash (one-time, rotating QR), reminder_notification_id.
- Doctor leave cascade: exception insert triggers job listing affected appointments -> staff queue cancel/reschedule + notify + refund if prepaid. Emergency closure same bulk path.

### 17.5 Pharmacy / commerce tables added
- medicines += sku/barcode unique, schedule (none/H/H1/X), gst_rate, hsn_code, cold_chain bool, storage_condition, substitute_of_id, pack_unit (strip/tablet), is_discontinued.
- suppliers, purchase_orders, purchase_items, goods_receipts (batch cost price, quarantine status on batches: available/quarantine/recalled/expired).
- batch_recalls: batch_id, reason, initiated_by, status; job finds order_items by batch -> notify patients.
- return_requests/return_items: reason, condition (sealed/opened/cold_chain_broken), restock_eligible (opened/cold-chain => false enforced CHECK), refund link.
- delivery_assignments: order_id, courier_name/phone, delivery_otp_hash, delivered_at, proof; COD cash: collected_by, collected_amount, reconciled_at.
- coupons + coupon_redemptions (single-use per patient CHECK unique(coupon_id,patient_id) where single_use; server-validated, discount source auditable).
- medicine_price_history: medicine_id, old/new price, changed_by, effective_at.
- saved_addresses: patient_id, label, address jsonb, is_default; orders keep snapshot.
- invoices: immutable, sequential invoice_number unique, order/appointment FK, gst breakup jsonb, total; corrections via credit_notes only. No UPDATE/DELETE grants.
- inventory_reservations: lazy expiry — availability = on_hand - SUM(reserved WHERE expires_at>now AND status='active'); sweeper is cleanup only. Max active reservations per patient (app_settings, default 3); grade A TTL 5 min, others 10.
- idempotency_keys: key unique, user_id, request_hash, response, expires_at (48h), cleanup job; same key + different hash => reject.
- abuse_events + counters: otp/checkout/reservation velocity per phone/IP/device; COD abuse score on patients (cod_refusals, prepaid_only bool).
- outbox_events: id, aggregate, event_type, payload (no PHI), published_at; written in same transaction as state change; idempotent consumers keyed by event id.
- Rx verification: prescriptions += verification_status (pending/verified/rejected), verified_by, verified_at; grade A dispatch re-checks valid_until + qty_dispensed <= prescribed.

### 17.6 Platform
- audit_logs: prev_hash/row_hash hash-chain, actor_role snapshot, request_id, before/after redacted (no phone/full address/file urls; field allowlist). Append-only grants; export with backup.
- Sync: dedicated DB role `sqlite_sync_ro` SELECT only on sync views (operational core + audit 2-day view), no table grants; credential rotation; SQLite SQLCipher + OS disk encryption; sync_meta checksum verified before atomic swap.
- Exports: export_jobs table, permission `data.export` separate, row cap, watermark, audit, signed URL 5-min, owner notified.
- Rate limits at Edge/API + DB counters for OTP; search ilike escaped + trigram index + limit.
- app_settings typed validation via settings catalogue (key, type, allowed roles); change history in audit.
- Staff exit workflow: deactivate -> revoke sessions/tokens, reassign tickets, audit review; doctor earnings visibility flag default off.
- Data lifecycle: export-my-data job, erasure = anonymise PII retaining prescriptions/audit per retention policy table; region ap-south-1 (Mumbai) recorded; subprocessors listed in consent notice.

## 18. Round 2 — adversarial re-audit of hardened design + fixes

Attacked §17 as: anon with public key, malicious patient, reception, pharmacist, doctor, compromised Edge Function, stolen clinic PC.
Found & fixed in design:
1. Public doctor/medicine views could leak consultation fee changes/stock exact via band thresholds -> bands coarse (In/Low/Out), fee public by design (website), no batch/cost columns in view definition (allowlist columns).
2. Patient INSERT appointment with slot in past / far future / other doctor inactive -> booking RPC validates slot >= now, <= 90 days, doctor active, schedule exists; direct table INSERT revoked, RPC only. Same pattern: orders, uploads, support (RPC-only writes for stateful tables; direct writes only profile cols, consents, device tokens, saved addresses).
3. Cancel-own RPC abuse: cancel/reschedule loop to block slots (book-cancel griefing) -> abuse_events counter, cooldown after N cancels/day, no-show/cancel policy fields.
4. Pharmacist verifies own uploaded Rx for self as patient (dual account) -> verifier != patient user CHECK in verify RPC; staff-as-patient orders flagged.
5. Reception COD collection skim: collected_amount vs order total mismatch -> reconciliation report daily, variance alert, collector cannot reconcile own collections.
6. Coupon + return + refund chain -> refund capped at captured minus coupon value clawback; redemption reversed on full return.
7. Outbox payload PHI leak -> payload allowlist ids only; consumers fetch via RLS-scoped service.
8. Hash-chain audit: attacker with admin could rewrite chain from genesis -> daily chain head exported to local SQLite + offsite; mismatch alert.
9. Sync views: audit 2-day view includes actor ids -> accepted, redacted fields only; sync role cannot read payments/health_records/vitals (not in sync scope) — verified view list.
10. Edge Function compromise: per-function secrets + RLS-respecting client default; service-role only in payment-webhook + sync + export functions, listed explicitly.
11. OTP: phone enumeration via timing/response differences -> uniform response + constant-ish timing; CAPTCHA after 3 requests/hour/phone.
12. Signed URL in notification payload -> prohibited; notifications carry ids, app fetches after auth.
Residual after round 2: no high-risk design item open; mediums: griefing cooldown tuning, band inference, dual-account Rx (mitigated), export misuse by owner (accepted, audited).

## 19. Round 3 — final sweep
Re-checked: identity drift, column escalation, INSERT ownership, view bypass, storage, realtime, settings flip, slot race, stock race, reservation squatting, payment spoof/replay, refund fraud, Rx reuse/forgery, insider adjustment, export exfiltration, sync credential, owner compromise, enumeration, QR replay, upload XSS, coupon/refund chain, audit tamper.
Result: each has a named mechanism in §17/§18 or is residual below. No new high-risk found. Remaining are operational (must implement/test as designed): RLS policy tests per verb in CI, last-slot/last-unit load tests, webhook replay test, restore drill (DB+Auth+Storage), secret scanning, MFA enrolment enforcement, restore-tested SQLite sync.

## 20. Screening log & high-risk register (2026-12-19)

| Round | Found | Fixed in design | Residual |
|---|---|---|---|
| 1 | §11/13/14/15 items as lists only | §17 normative schema: identity, RLS matrix, column protection, new tables, constraints, outbox, sync role, hash-chain audit | implementation/test duties |
| 2 | 12 attack paths vs hardened design (§18) | RPC-only stateful writes, anti-griefing, dual-account Rx check, COD reconciliation, outbox PHI ban, audit head export, uniform OTP response | mediums listed §18 |
| 3 | Final sweep, no new high-risk | — | accepted residuals below |

| Risk | Status | Mechanism |
|---|---|---|
| Identity/role self-assignment | eliminated (design) | auth.users id, server-created profiles, admin-only role RPC |
| Column-level escalation (status/total) | eliminated | column privileges + RPC-only transitions |
| IDOR / INSERT for others | eliminated | RLS matrix per verb + WITH CHECK ownership |
| View/Realtime/Storage bypass | eliminated | security_invoker, RLS realtime, bucket policies mirror ownership |
| Service-role leakage impact | mitigated | server-only, per-function secrets, listed functions |
| Slot double-booking | eliminated | 1/slot unique index (count mode = advisory lock, exclusive choice) |
| Oversell / phantom stock | eliminated | reservations + locks + lazy expiry + ledger reconciliation |
| Double orders | eliminated | idempotency keys + hash mismatch reject + TTL |
| Payment spoof/replay | eliminated | signature + idempotent webhook + amount match + server fetch |
| Refund/coupon fraud | eliminated | source-only, capped at captured, clawback, approval threshold |
| Rx forgery/reuse | mitigated | verification fields/workflow, qty dispensed, dispatch re-check, verifier!=patient |
| Insider stock theft | mitigated | ledger, two-person DB check, variance freeze, batch scan |
| Audit tampering/PHI | mitigated | append-only, redaction, hash-chain + daily head export |
| Export exfiltration | mitigated | separate permission, cap, watermark, audit, owner notify |
| Sync credential / SQLite theft | mitigated | read-only scoped role/views, SQLCipher, disk encryption |
| OTP brute force/SMS pumping | mitigated | caps, cooldown, CAPTCHA, uniform response, spend alerts |
| SIM swap / WhatsApp takeover | accepted residual | step-up OTP, device binding, new-device alerts; cannot eliminate carrier risk |
| Owner account compromise | accepted residual | MFA/hardware key, break-glass second owner, change alerts |
| Supabase outage / data loss | accepted residual | PITR RPO ~2min + local SQLite operational snapshot (2-day audit) |
| Staff snooping | mitigated | least privilege, read audit, break-glass reason |
| Upload XSS/malware | mitigated | allowlist, sniff, AV scan, attachment disposition |

## 21. Local auth storage on app — tamper-resistant design (2026-12-19)

Honest premise: a client device can never be made fully tamper-proof. Rooted/jailbroken device + skilled attacker can eventually extract or abuse anything the app can use. Goal is therefore: store almost nothing, bind what is stored to hardware + biometry + device identity, detect tampering, and make the server never trust the client.

### What is stored locally (and what never is)
- Store ONLY: refresh token (rotating), device_id, device keypair private key reference (non-exportable, hardware-backed).
- NEVER store: OTP, password, access JWT on disk (memory only), PHI/clinical data, payment data, service-role or any server secret. Anon key is public by design and protected by RLS, not secrecy.
- Offline cache (if any): non-sensitive only (medicine catalogue bands, content), encrypted, TTL, wiped on logout. No prescriptions/reports cached to disk; view via short-lived signed URL in memory.

### Platform secure storage
- iOS: Keychain, `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`, access control `.biometryCurrentSet` (enrolling a new finger/face invalidates), Secure Enclave-backed key for device keypair where available. Excluded from iCloud/device backup.
- Android: Keystore, StrongBox where available (fallback TEE), AES-256-GCM key with `setUserAuthenticationRequired(true)` + biometric, `setInvalidatedByBiometricEnrollment(true)`; refresh token encrypted with that key (EncryptedSharedPreferences equivalent via react-native-keychain with accessControl). `android:allowBackup="false"`, no Auto Backup of auth material.
- React Native: react-native-keychain (Keychain/Keystore backed) — never AsyncStorage/MMKV-plain for tokens. Pin library version, audit native module.

### Device binding & session
- First login: generate device keypair in hardware; register public key + device_id server-side (user_devices table: user_id, device_id, public_key, platform, integrity verdict, last_seen, revoked_at).
- Refresh: rotating refresh token + proof-of-possession — server challenge signed by device private key; token reuse (old token presented) revokes whole token family + all devices notified.
- New device login: OTP step-up + notification to existing devices; patient max devices policy (e.g. 2), staff/doctor 1 active mobile + web session rules.
- Revocation: logout wipes Keychain/Keystore entry + server revoke; password/MFA change, staff deactivation, owner action revoke all device keys immediately.
- Access JWT 1h memory-only; app background >15 min (staff) / biometric re-gate before refresh use (patient configurable, default on for records/orders).

### Tamper detection & attestation
- Play Integrity (Android) + App Attest / DeviceCheck (iOS): attestation verified server-side at login, refresh, and before sensitive actions (record export, refund, Rx upload, payment). Fail verdict = step-up OTP or block by risk tier; never client-reported boolean.
- Root/jailbreak/emulator/debugger checks as risk signals only (bypassable) — feed abuse_events, combine with attestation + velocity; do not hard-block solely on them (false positives on clinic devices).
- Certificate pinning for API domain with backup pin + rotation plan (pinning without rotation plan = self-inflicted outage).
- Code obfuscation/minification raises cost only; no secrets in binary to protect. Screenshot/screen-record block on OTP, records, prescription screens (FLAG_SECURE / iOS capture detection); clipboard ban for OTP fields; autofill only via OS SMS/WhatsApp code APIs where supported.
- Web portals: httpOnly Secure SameSite cookies via server session or Supabase auth with short TTL; no refresh token in localStorage for staff/admin.

### Residual
Stolen unlocked phone with enrolled biometry coerced/observed, malware with accessibility abuse, and carrier SIM swap remain. Mitigations: step-up OTP for sensitive actions, new-device alerts, remote revoke by clinic, short sessions for privileged roles.

## 22. E-commerce blast radius — strict check (2026-12-19)

Method: assume worst actor per scenario, trace reach through RLS matrix (§17.3), RPC-only writes, module isolation (§12). Blast radius = data reachable + money movable + stock corruptible + detection time.

### Scenario A: pharmacy module code fully compromised (bug/backdoor in pharmacy RPCs/Edge Function)
- Can reach: medicines, batches, reservations, orders/items, coupons, delivery — within pharmacy tables and only via its DB role/grants.
- Cannot reach: health_records/vitals/fitness (no grant), appointments write (no grant), users/roles/settings write, audit update/delete (append-only, insert only via platform function), payments capture/refund directly (payments module RPC with own checks), other modules' tables (module DB roles: each module's functions run under role with grants only on own tables + contract views).
- Cap: even compromised pharmacy cannot mint money (payments server-verified), cannot confirm unpaid order as paid (payment_status owned by payments module), cannot alter price history/audit/invoices (immutable grants).
- Kill switch: app_settings.pharmacy_enabled=false + checkout_freeze flag stops new orders/reservations in minutes without taking appointments/clinic down; existing orders readable.

### Scenario B: malicious insider pharmacist
- Reach: catalogue, stock, order status, Rx verification — legitimate scope, abuse is within-scope.
- Cannot: verify own Rx (verifier!=patient), approve own stock adjustment (DB two-person), refund above threshold alone, export patient list (separate permission), read clinical records beyond prescriptions needed, change settings/fees, delete audit.
- Financial cap: refund approval threshold + daily refund cap per actor; discount/coupon creation admin-only; price changes audited + price history + variance alert if margin negative.
- Inventory cap: adjustment qty/value caps per day per actor, grade A two-person, SKU auto-freeze on ledger drift, batch scan at dispatch, expiry write-off evidence.
- Detection: nightly ledger/payment/COD reconciliation, variance reports, audit hash-chain; detection <=24h for stock/money drift, immediate alerts for threshold breaches.

### Scenario C: compromised patient accounts at scale (credential stuffing/SIM swap batch)
- Reach per account: own orders/appointments/records only (RLS). No cross-patient, no catalogue write, no stock write except own reservations.
- Aggregate abuse: reservation squatting, COD fraud, coupon farming. Caps: max active reservations/patient, checkout velocity per device/IP/payment instrument, coupon single-use per patient+device+phone, COD prepaid-only after refusals, grade A Rx gate.
- Circuit breaker: anomaly thresholds (orders/hour, reservation expiry rate, COD refusal rate, refund rate) auto-pause checkout or COD, alert owner; manual kill switches per payment method.
- Worst case: lost delivery fees + reserved-stock hours, not data breach of others, not inventory corruption (ledger intact).

### Scenario D: compromised reception / doctor (adjacent modules, e-commerce spillover)
- Reception: can see orders, collect COD — cannot verify Rx, adjust stock, refund, read health records. COD skim caught by collector!=reconciler + daily variance.
- Doctor: no pharmacy write at all (RLS matrix: orders —), prescriptions own patients only; cannot self-dispense or alter stock/prices.

### Scenario E: payment webhook / gateway compromise
- Forged/replayed webhooks rejected (signature, idempotency, amount match, server fetch). Gateway outage: orders stay pending-payment, reservations expire lazily, COD path flag-controlled. No order ships on client-claimed payment.

### Controls added by this check
1. Per-module DB roles/grants (pharmacy functions cannot write outside pharmacy tables; payments owns payment_status).
2. Kill switches: pharmacy_enabled, checkout_freeze, cod_enabled, per-payment-method disable — owner/admin only, audited, tested.
3. Circuit breakers with thresholds in app_settings (typed, owner-write): order velocity, refund rate/value, reservation expiry rate, adjustment value/day.
4. Caps: refund threshold + daily actor cap, discount cap %, adjustment qty/value cap, export row cap (already), order value cap for COD/first order.
5. Detection SLAs: immediate alerts (threshold, kill-switch flip, audit chain mismatch), nightly reconciliation (ledger, payments, COD, coupons), weekly access review (roles, exports, break-glass).
6. Incident playbook: freeze checkout -> preserve audit/outbox -> identify actor scope via audit -> revoke devices/roles -> reconcile ledger/payments -> patient notification if data affected (DPDP breach runbook).

### Worst-case quantification (qualitative)
- Data: single-patient scope per compromised account; insider pharmacist sees names/phones/orders/prescriptions in scope (necessary), not full clinical history.
- Money: bounded by refund/discount caps + approval thresholds; cannot create captured payments or alter invoices.
- Stock: bounded by adjustment caps + two-person + ledger; corruption detectable <=24h and reversible from ledger.
- Availability: pharmacy can be frozen independently; appointments/clinic operations continue.
Conclusion: e-commerce blast radius is contained to pharmacy scope with financial/inventory caps and independent kill switch; it cannot take down clinic core or expose clinical records if §17 grants/RLS and §22 module roles are implemented as designed.
