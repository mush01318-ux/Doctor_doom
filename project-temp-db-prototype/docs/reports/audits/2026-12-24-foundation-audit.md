# Alp release careflow-0.1.0-alp — Feature: FOUNDATION audit

Date: 2026-12-24 IST · Scope: `0001_platform_identity.sql`, identity RLS/grants in
`0007`/`0009`, `otp-send` + `_shared/{auth,ratelimit,audit,env}.ts`,
`admin-settings`, `app_settings`/flags, audit/outbox basics.
Status: reviewed by Mushashi 2026-12-24; HIGH #1 fixed in migration 0012 in the same commit as this report. Remaining findings queued feature-by-feature, each awaiting approval.

## Validation run

- Static analysis this run: 0001 = 13 tables, 4 SECURITY DEFINER helpers, all 4
  `search_path=''` pinned; 0007 = 48 policies; 0009 = 17 definer functions, all
  17 search_path pinned; no definer function without pinned search_path found.
- Local PostgreSQL execution NOT re-run this session (pgserver/psycopg2/pglast
  not installed in current environment, no system postgres). Prior recorded
  result stands: 322/323 statements (2026-12-21, PG16 + Supabase stubs), sole
  failure the `0002` token index. Note: local `0002_scheduling.sql:55` already
  carries the Asia/Kolkata fix (unpushed), so a re-run is *expected* 323/323 —
  unverified until re-run.
- Limits: no live Supabase, no real-JWT RLS test, Edge Functions not executed.
  RLS findings below are policy-text analysis, not exploit proof.

## Findings

### HIGH
1. **Suspended staff keep RLS role.** `current_staff_role()` (0001:118-121)
   checks `staff_members.is_active` but not `users.status/deleted_at`.
   `requireActor` (auth.ts:18) fail-closes Edge Functions, but direct
   PostgREST access with a valid JWT bypasses that: a suspended admin/doctor
   retains every RLS grant until token expiry / staff row deactivated.
   Same shape: `current_patient_id()` checks patient `deleted_at`, not user
   suspension. Fix: join `users` and require `status='active' and deleted_at
   is null` in both helpers (one small migration, retest all policies).

### MEDIUM
2. **No profile-creation path (foundation blocker, not a vuln).** `users`,
   `patients`, `staff_members` have no insert policy (0007 identity block) and
   there is no auth hook / invite RPC / onboarding function in the package.
   A fresh Supabase OTP signup creates `auth.users` only; `requireActor`
   then rejects as unknown profile (auth.ts:18). Foundation cannot onboard
   patient or staff until a server-side creation flow exists (auth hook or
   service-role Edge Function; role assignment admin-only inside it).
3. **`audit_write` granted to all authenticated** (0009:417 area grant list).
   Any patient can insert audit rows with arbitrary action/entity/before/after
   (actor is stamped correctly, so not impersonation — but chain pollution,
   forged-looking events, and advisory-lock contention DoS on the single
   `audit_chain` lock, 0009 audit_write). Fix: revoke from authenticated,
   call via service-role/Edge only, or allowlist actions per role.
4. **`setting_bool/setting_int` granted to anon** (0009 grant to anon,
   authenticated). Anyone unauthenticated can read any `app_settings` value by
   key, bypassing the `public_settings()` allowlist (0009:386-392) — e.g.
   thresholds, kill-switch states. Fix: revoke anon; keep authenticated only
   if needed, prefer `public_settings()`.
5. **Owner can bypass settings allowlist via direct table write.**
   `settings_write` policy (0007:145-147) is owner `for all`, so owner JWT
   can insert/delete arbitrary keys via PostgREST, skipping `admin-settings`
   allowlist/type/range checks and its audit call. Owner is trusted, but the
   audit trail then has a hole. Fix: select-only policy + writes only through
   Edge Function, or trigger-audit on `app_settings`.
6. **Consent history mutable by patient.** `consents_own for all` (0007:37-38)
   lets patient insert backdated `granted_at`, update, and delete consent
   rows — consent evidence should be append-only (insert + revoke stamp).
   Admin delete also possible (using-clause includes admin; delete has no
   with-check). Fix: insert/select own + update only `revoked_at` column grant.

### LOW
7. `is_admin()` (0001:123) is not SECURITY DEFINER / no search_path pin —
   safe today (calls pinned definer helper), pin anyway for consistency.
8. `roles_select` exposes `roles.permissions` jsonb to any authenticated
   user (0007:36); `permissions` is also unenforced anywhere (drift risk:
   seed says admin has `settings.write`, code says owner-only). Decide:
   enforce or drop the column from client view.
9. `patients_select` (0007:24-27): reception + pharmacist see ALL patients
   (full row incl. address/emergency/guardian). Broad PHI; consider
   column-limited view for reception.
10. OTP: phone cap 5/hr + IP cap 30/hr (otp-send:22-23), fail-closed limiter,
    signed hook, constant-time-ish compare, uniform-ish response — good.
    Gaps: no global daily spend cap/alert (message-pumping cost), `delivered`
    boolean leaks provider outcome, `otp_challenges` table is dead schema
    (Supabase Auth owns OTP), `failed_login_count/locked_until` unused (no
    lockout logic anywhere).
11. `app_settings.updated_by` has no FK; `users.email` no format check;
    phone unique even after account closure (number recycling blocked);
    `export_jobs` has no policies (server-only, fine) and no expiry job.
12. `device_tokens.fcm_token` plaintext, own-row `for all` — acceptable,
    note token = push-spam capability if leaked.
13. `admin-settings` allowlist lacks `help_agent_enabled`/`daily_activity_enabled`
    (added 0010) — Admin UI toggle cannot persist via this function yet.
    Audit write after update; audit failure only logged (settings change can
    land unaudited).

## What is sound (verified in text)
- Deny-by-default RLS on all 13 foundation tables; `otp_challenges`,
  `outbox_events`, `abuse_events`, `export_jobs` have no policies = server-only.
- No client insert/update on `users`/`staff_members`/`roles` → no role
  self-assignment path in SQL. Role resolved from DB, never JWT claims
  (auth.ts:13-22). Suspended/unknown profile fail-closed in Edge layer.
- Patient column-grant update only (0007:31-32, extended 0010:21);
  `cod_refusals/prepaid_only` not patient-writable.
- Audit append-only for authenticated (0007 revoke insert/update/delete),
  hash-chained with lock; outbox payload IDs-only, allowlisted emit,
  atomic claim with skip-locked; rate limiter atomic + hashed keys + fail-closed.
- OTP hook signature verified before send, fail-closed on missing secret,
  5-min replay window, OTP never logged.

## Recommended foundation fix order (each = one small commit, approval first)
1. Suspended-user check in auth helpers (HIGH #1) + regression test rows.
2. Profile creation flow design (blocker #2) — decide hook vs Edge Function.
3. Grant tightening bundle: `audit_write`, `setting_*` anon, consents
   append-only, settings write path (MEDIUM #3-6).
4. Low items opportunistically; re-run local PG execution once tooling restored.
