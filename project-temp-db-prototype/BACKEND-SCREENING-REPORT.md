# Backend security screening — analysis report

Date: 2026-12-20 · Scope: `supabase/functions/` (Edge Functions), SQL RPCs/RLS
(migrations 0001–0009), `config.toml`, secrets handling. Prototype, Supabase-only,
throwaway project. Method: adversarial rounds, fix in code, re-audit fixes.

## Verdict

Round 1 found **6 high** and **11 medium** issues in the prototype backend.
All high/medium are neutralised in code (migration `0009_backend_screening_fixes.sql`
+ Edge Function patches). Round 2 re-audited the fixes (2 follow-ups fixed:
expired idempotency-key reuse, settings jsonb value type). Round 3 sweep found
no new high. Residuals below are accepted/prototype limits, not open highs.
Safety still depends on live tests on a throwaway Supabase project (checklist).

## Findings

| # | Sev | Finding | Fix (status) |
|---|---|---|---|
| B1 | High | `otp-send` unauthenticated, hook signature unverified: anyone could POST phone+OTP and send via clinic WhatsApp/SMS (pumping, phishing, cost) | Standard Webhooks HMAC verify, fail-closed if secret unset, 5-min replay window, per-phone + per-IP limits — fixed |
| B2 | High | `notifications-dispatch` cron secret optional: unset = open endpoint; non-constant-time compare; concurrent dispatch double-send | Secret required fail-closed, constant-time compare, atomic `claim_outbox` (SKIP LOCKED) — fixed |
| B3 | High | Checkout idempotency claimed *after* order creation; concurrent duplicates = two orders; cross-user key replay; partial reservations leaked on failure; ignored insert errors; DB error leakage | Claim-first unique insert scoped to user, hash covers address/method, expired-key reuse, `cancel_order_release` releases reserved stock, all errors checked, generic errors — fixed |
| B4 | High | RPC authorisation gaps: `create_reservation` no order-ownership/qty check; `transition_appointment` patient could check-in/complete, any doctor any visit; `reschedule` no ownership; `confirm_order`/`process_refund`/`record_stock_movement`/`verify_prescription` weak/no internal checks; `audit_write`/`outbox_emit` spoofable | Internal checks in every RPC (0009): ownership, role matrix, doctor-own-visit, qty/type bounds, adjustment two-person path, audit actor+allowlist+chain lock, outbox allowlist+payload cap — fixed |
| B5 | High | Payment confirm accepted any amount/target: no equality vs order total/fee, replay with different linkage returned existing, both/neither target, no gateway notes linkage at create, payable-status unchecked | RPC: exactly-one target, amount = DB total/fee, replay linkage must match, service-role only; payment-create: status/hold checks, notes linkage, rate limit; webhook: server-to-server fetch verify — fixed |
| B6 | High | Rate limiter count-then-insert race; phone/IP stored raw (PII) | Atomic `rate_limit_hit` RPC (advisory lock), keys SHA-256 hashed, fail-closed — fixed |
| B7 | Med | Auth guard ignored suspended/closed profile + DB errors (fail-open role=null paths) | Profile status checked, errors fail closed 401 — fixed |
| B8 | Med | No CORS allowlist, no method guards, unbounded JSON bodies/arrays/strings, float money, unbounded admin ints | CORS allowlist env (no wildcard), method guards, 64 KB body cap, item/qty/address caps, integer paise, per-key setting ranges — fixed |
| B9 | Med | `admin-settings` wrote `String(value)` into jsonb (typed settings broken), silent no-row update | Native jsonb value, `updated_by`, row-existence check, rate limit — fixed |
| B10 | Med | Snapshot export silently truncated at 10k rows, unaudited PHI export, no rate limit | Truncation = 413 error, export audited, rate-limited, no-store — fixed |
| B11 | Med | RLS/policy leaks: authenticated could read full `medicines` (cost/stock fields) + all `app_settings`; notifications update any column; support tickets patient could reassign; no message-insert policy; exact `available_qty` granted | Staff-only catalogue/settings + `public_settings()` allowlist + `availability_band()`, column grants, message insert policy — fixed |
| B12 | Med | Booking spoofing: arbitrary source/slot length, no schedule alignment, no griefing cap | Source allowlist, 5–60 min, schedule+exception alignment (IST), max 5 active — fixed |
| B13 | Med | `reconcile_stock` reported drift but did not freeze; grade-C partial reservation silent | Drift quarantines batch; partial reserve raises (backorder = explicit flow) — fixed |
| B14 | Med | Refund: float amounts, unbounded reason, no rate limit, DB error leakage | Integer/caps/rate-limit/generic errors; RPC role + captured cap incl. requested — fixed |
| B15 | Med | Payment stub returned 200 when gateway secret missing (silent fake success) | 503 unless `ALLOW_PAYMENT_STUB=true` explicitly — fixed |
| B16 | Med | Webhook: unbounded body, unvalidated note IDs/currency | 256 KB cap, UUID + INR + integer amount validation — fixed |
| B17 | Med | Grants: several RPCs ungranted (refund/audit broken via user client) while dangerous ones relied on absence of grant | Explicit grant matrix in 0009; service-only functions ungranted — fixed |

## Residual / accepted

- Supabase Edge secrets are project-wide (per-function least privilege is
  convention + narrow call sites, not platform enforcement) — documented in SECRETS.md.
- Service-role use in checkout/auth-guard/export remains broad by necessity;
  blast radius bounded by internal checks, kill switches, audit.
- OTP hook signature format assumed Standard Webhooks (`v1,whsec_…`); verify
  against live Supabase hook on throwaway project before trusting.
- Gateway/WhatsApp/MSG91 calls are stubs until provider secrets set; refund
  gateway execution still stub (DB state `approved` ≠ money moved — reconcile).
- SIM swap, owner compromise, Supabase outage: accepted residuals from DB register §20.
- No live runtime test yet: syntax/grammar validated only (below).

## Validation

- TypeScript: esbuild syntax check, all function/shared files pass.
- SQL: `pglast` (real Postgres grammar) parses all migrations/seed/tests, 232 statements.
- Not proven: PL/pgSQL execution, RLS behaviour, hook signature, Deno APIs.

## Test checklist (throwaway Supabase project)

1. Apply migrations 0001–0009 + seed; RLS per-verb × role matrix tests.
2. OTP hook: forged signature rejected; replay >5 min rejected; pumping caps hit.
3. Checkout: concurrent same idempotency key → one order; cross-user key → 409;
   last-unit race; partial-reservation failure releases stock.
4. Webhook: bad HMAC, replay same/different linkage, amount mismatch, expired hold.
5. RPC abuse: patient check-in own appointment, doctor other doctor's visit,
   reserve against other's order, adjustment bypass, audit/outbox spoof.
6. Snapshot export truncation, audit entry present; cron secret unset → 401.
7. Restore drill (DB + Auth + Storage), secret scanning in CI.
