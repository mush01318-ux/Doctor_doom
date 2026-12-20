# PROJECT-TEMP — Database & Security Final Report

**Date:** 2026-12-19 · **Status:** Design final for build start (v0.3 hardened + §21–22)
**Sources:** DB Structure Draft §1–22, ER Diagram · **Not pushed to repo**

---

## 1. Executive summary

Single-clinic healthcare platform (patient app, admin/staff/doctor portals, website sync, medicine e-commerce) on **Supabase PostgreSQL** with modular feature isolation. Schema, auth, inventory integrity, backup, and security design have been through **three adversarial screening rounds**. High-risk design vulnerabilities are eliminated or mitigated; three residuals are explicitly accepted (SIM swap, owner compromise, Supabase outage) with named mitigations. Remaining risk is now **implementation fidelity** — the design is safe only if RLS, RPC-only writes, constraints, and tests are built exactly as specified.

Headline properties:
- Double-booking and overselling are prevented at database level, not app level.
- E-commerce is blast-radius contained: pharmacy compromise cannot reach clinical records, appointments, settings, audit, or mint payments; it can be frozen independently.
- Local device stores almost nothing (rotating refresh token + hardware device key), biometric-gated and attestation-checked; server never trusts client.
- Recovery: PITR (RPO ≤ ~2 min) + local SQLite operational snapshot with timestamped sync for outage continuity.

## 2. Decisions locked

| Decision | Choice |
|---|---|
| Backend | Supabase (Postgres + Auth + Storage + RLS), region Mumbai (ap-south-1) |
| Clinic model | Single clinic v1; no branches, no family members (one login = one patient; minor = guardian account) |
| Consultation payment | Backend toggle (`consultation_online_payment_enabled`); off = pay-at-clinic, on = slot hold pending payment, auto-release |
| Doctor | Admin-managed profile/schedule/fee; own login, own appointments/prescriptions only |
| Slot capacity | 1 patient/slot (unique index); count mode only via advisory lock, exclusive choice |
| Inventory freeze | At checkout only, never on browse; TTL 5 min Grade A / 10 min others, lazy expiry |
| Backup | PITR ~$100/mo primary + local SQLite snapshot synced on cycles; audit local retention 2 days |
| Auth | Patients phone OTP WhatsApp-first; staff/doctor/admin email+password+MFA |
| Architecture | Feature modules isolated by contracts/events/flags; removal test |

## 3. Architecture & modules

Modules own their tables, expose contracts, depend only via ids/events: **identity, scheduling, pharmacy, clinical, payments, engagement, support, platform, utilities**. Rules: no cross-module table writes; side effects via outbox events (no PHI in payload); tiny shared kernel (ids, time, paise, auth context); per-module feature flags, versioned contracts, per-module migrations and DB roles/grants; frontend mirrors `src/features/<module>/`; CI import-boundary lint + removal test. Money/stock/slot paths stay transactional; only notifications/audit are async.

## 4. Schema summary

~35 tables. Core: `users` (= `auth.users.id`), `patients`, `staff_members`, `roles`, `doctors`, `doctor_schedules/exceptions`, `appointments` + history; `medicines` (schedule H/H1/X, GST/HSN, cold-chain, EOQ/reorder/safety stock, enforcement grade A/B/C), `inventory_batches`, append-only `stock_movements` ledger, `inventory_reservations`, `medicine_orders/items` + history, suppliers/purchase/goods-receipts, returns, delivery assignments, coupons/redemptions, price history, batch recalls; `prescriptions/items` with verification workflow, `health_records`, `vitals`, `fitness_daily`; `payments/refunds` (exactly-one FK), immutable `invoices/credit_notes`; `consents`, `notifications/templates`, `support`, hash-chained append-only `audit_logs`, `app_settings` (typed, owner-write), `outbox_events`, `idempotency_keys` (48h TTL), `abuse_events`, `export_jobs`, `saved_addresses`, `user_devices`.

Key constraints: slot unique partial index; stock non-negative/reserved checks; phone E.164; token unique per doctor/day; schedule overlap exclusion; two-person checks (`approver <> requester`); refund ≤ captured; coupon single-use; status-transition guards in RPCs.

## 5. Auth mechanism

**Supabase Auth only; no custom auth, no app password hash.**
- **Patients:** mobile + 6-digit OTP, WhatsApp-first/SMS fallback, 5-min expiry, 5 attempts, cooldown, rate limits + CAPTCHA, uniform anti-enumeration response. Step-up OTP for phone change, refund, export/deletion. Walk-in = claimable unverified account.
- **Staff/doctor/admin:** admin-invited, email + strong password + MFA (mandatory admin/owner/pharmacist; owner hardware key), idle timeout, instant revocation on deactivation. No OTP-only privileged login.
- **Authorisation:** JWT carries uid; RLS resolves role/patient/doctor from DB; column-level protection (patients cannot write status/total/payment fields); RPC-only stateful writes; service-role server-only, per-function secrets.

### 5.1 Local auth storage (tamper-resistant)

Premise stated plainly: **no client is fully tamper-proof**; design minimises stored material and makes server distrust client.
- Store only rotating refresh token + device_id + non-exportable hardware device key. Access JWT memory-only. Never store OTP, password, PHI, payment data, server secrets. No prescription/report disk cache.
- iOS Keychain `WhenUnlockedThisDeviceOnly` + `.biometryCurrentSet`, Secure Enclave key where available, backup-excluded. Android Keystore StrongBox/TEE, AES-GCM biometric-bound key, invalidated on biometric enrolment, `allowBackup=false`. RN via react-native-keychain; never AsyncStorage for tokens.
- Device binding: hardware keypair registered server-side (`user_devices`); refresh requires proof-of-possession signature; reuse revokes token family; new device = step-up OTP + alerts; logout/deactivation wipes local + server revoke.
- Attestation: Play Integrity / App Attest verified server-side at login/refresh/sensitive actions. Root/jailbreak checks are risk signals only. Certificate pinning with backup pin/rotation. Screenshot block + clipboard ban on sensitive screens. Web staff: httpOnly cookies, no refresh in localStorage.

## 6. E-commerce integrity

Freeze at checkout (reservations, FEFO, row locks, lazy expiry); availability bands on browse. EOQ/reorder/safety-stock recomputed nightly; Grade A hard enforcement + pharmacist approval + two-person dispatch, B hard stock + consent substitution, C soft backorder with consent. Ledger-not-counters with nightly reconciliation and SKU auto-freeze on drift. Idempotency keys prevent double orders. Server-side pricing; payment only via signed webhook + amount match + server fetch; Rx gate with verification, dispense tracking, dispatch re-check; velocity/COD-abuse controls.

### 6.1 Blast radius (strict check)

Assumed worst actors traced through RLS/grants:
- **Pharmacy code compromised:** reaches pharmacy tables only; cannot read clinical records, write appointments/settings/audit, or mark unpaid orders paid (payments module owns payment status). Kill switch freezes checkout without affecting clinic.
- **Malicious pharmacist:** within-scope abuse capped — cannot verify own Rx, approve own adjustment, refund above threshold/daily cap, export patients, or read full clinical history. Detection ≤24h via ledger/payment/COD reconciliation.
- **Patient accounts compromised at scale:** own-data only per account; aggregate squatting/COD/coupon abuse capped by reservation/velocity/single-use limits and circuit breakers. Worst case delivery fees + reserved hours, not others' data or stock corruption.
- **Reception/doctor spillover:** reception cannot verify Rx/adjust stock/refund/read records; doctor has no pharmacy write.
- **Gateway/webhook attack:** forged/replayed rejected; outage leaves orders pending, reservations expire, COD flag-controlled.
- Controls added: per-module DB roles, kill switches (`pharmacy_enabled`, `checkout_freeze`, `cod_enabled`, per-method disable), circuit-breaker thresholds, refund/discount/adjustment caps, detection SLAs, incident playbook. **Conclusion: contained to pharmacy scope; cannot take down clinic core or expose clinical records if implemented as designed.**

## 7. Backup, PITR, local SQLite

PITR primary (~$100/mo, 7-day, WAL archive 2-min → RPO ≤ ~2 min; restore to any second for bad migration/delete). Local SQLite operational snapshot (appointments priority, patients, doctors/schedules, orders/items, prescription index, inventory availability, audit 2-day) synced on cycles via read-only scoped DB role/views, SQLCipher + disk encryption, atomic swap with checksum/row counts, `sync_meta` timestamps and “Data as of … IST” staleness banner. Read-only outage fallback, not failover writes; offline bookings reconciled on return. Storage objects and Auth restore paths drilled separately (PITR is DB-only).

## 8. Vulnerability screening results

Three rounds: (1) apply fixes to schema, (2) adversarial re-audit as anon/patient/reception/pharmacist/doctor/compromised function/stolen PC — 12 more paths fixed, (3) final sweep — no new high-risk. Plus §21 local-auth and §22 blast-radius checks.

**Eliminated in design (9):** identity/role self-assignment, column escalation, IDOR/INSERT-for-others, view/Realtime/Storage bypass, double-booking, oversell/phantom stock, double orders, payment spoof/replay, refund/coupon fraud.
**Mitigated (9+):** service-key impact, Rx forgery/reuse, insider stock theft, audit tamper/PHI, export exfiltration, sync credential/SQLite theft, OTP abuse/SMS pumping, staff snooping, upload XSS/malware, reservation squatting, enumeration, QR replay.
**Accepted residuals (3):** SIM swap/WhatsApp takeover (step-up, device binding, alerts); owner compromise (MFA/hardware key, break-glass, alerts); Supabase outage/data loss (PITR + SQLite snapshot).

## 9. Implementation & test checklist (non-negotiable)

- [ ] RLS enabled every table; policy tests per table × verb × role in CI; enumerate `pg_policies`
- [ ] Column privileges + RPC-only writes verified; views `security_invoker`; storage bucket policies tested
- [ ] Load tests: 100 parallel last-slot bookings, 100 parallel last-unit checkouts
- [ ] Webhook replay/forgery/amount-mismatch tests; idempotency hash-mismatch test
- [ ] OTP rate-limit/CAPTCHA/SMS-pumping spend alerts; MFA enrolment enforced
- [ ] Device attestation (Play Integrity/App Attest) server verification; refresh reuse revocation test
- [ ] Restore drill: PITR + Auth + Storage + SQLite sync; audit hash-chain head export verified
- [ ] Secret scanning; per-function secrets; service-role inventory listed
- [ ] Kill switches + circuit breakers tested; reconciliation jobs + alerts live
- [ ] DPDP: consents, export/erasure jobs, breach runbook, subprocessor notice, region recorded
- [ ] Environments separated (dev/staging/prod); no prod data in staging

## 10. Open decisions

1. Cart server-synced or local-only?
2. Payment hold duration (default 15 min) and reservation TTL confirmation
3. Doctor earnings visibility (default off)
4. SQLite sync cycle (recommend hourly clinic hours + nightly)
5. Snapshot/backup script push to repo vs local (earlier script superseded by PITR+SQLite design)
6. DB draft/report push to repo for other Muse, or keep local
7. Quotation update: PITR adds ~₹9,000/mo to BaaS figures; reminders/order-updates inconsistency (₹2,450 @15k vs ₹13,500 @50k) still uncorrected

---

*Design safety ≠ shipped safety. Every “eliminated” above means eliminated in design; CI tests in §9 are what keep it eliminated in code.*
