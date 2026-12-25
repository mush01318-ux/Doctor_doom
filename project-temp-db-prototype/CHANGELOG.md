# Changelog — PROJECT-TEMP backend prototype (`alp`)

## 2026-12-25 — purge.sh same structure (careflow-0.1.0-alp)
- .env-driven, `--all` required, dry-run default, `--execute` typed
  confirmation, `--yes` CI safeguards (PURGE_CONFIRM_REF + PURGE_CONFIRM),
  `--clean` local `.purge-state/`/link only, phases checks→confirm→
  truncate→storage/auth opt-in→verify zero rows, step markers.

## 2026-12-25 — deploy.sh .env-driven adaptation (careflow-0.1.0-alp)
- Adapted user-supplied example pattern (no values/accounts/functions copied):
  root `.env.example` names-only, interactive create+nano, `--yes` CI mode
  with no secret generation, generatable secrets saved to `.env`, staged
  migrations 0001-0013 with trap restore, step markers, seed twice, smoke.
- `--clean` now LOCAL residues only (.deploy-state/link); data purge stays
  `purge.sh --all` separate. `.gitignore` += `.deploy-state/`.

## 2026-12-25 — backend build setup (careflow-0.1.0-alp)
- Migration 0013 foundation hardening + create_patient_profile; 0002 IST token-index fix.
- scripts/deploy.sh (--clean), scripts/purge.sh (--all incl. seed, dry-run default), scripts/validate.sh.
- admin-settings allowlist += help_agent_enabled, daily_activity_enabled. Secrets names only.

All notable changes to `project-temp-db-prototype/`. Design history and the
locked-vs-proposed decision log live in `revisions/REVISIONS.md`; this file
is the release-facing summary. This prototype is **not production** —
throwaway Supabase project only.

## [careflow-0.1.0-alp] — 2026-12-24 (release start)

First named alpha cut, packaging prototype-0.1 → prototype-0.5 for
throwaway-project validation. No production deploy; no real patient data.

### Added
- `RELEASE.md` — alpha scope, status, validation state, exit criteria.
- `docs/release/APPROVAL-MATRIX.md` — role × action approvals
  (owner/admin/doctor/staff/pharmacist/patient/guest), Tier 1 / Tier 2
  `app_requests` decision rules, proposed two-person thresholds, blank
  sign-off table.
- `docs/release/PERFORMANCE-MATRIX.md` — p95/throughput targets at
  15k/50k MAU, query/index budgets, RLS overhead budget, batch cap 50,
  `app_requests` 1-day retention, load-test plan with pass/fail gates, and
  the local pre-fix execution numbers (322/323 statements).
- `docs/release/RELEASE-CHECKLIST.md` — gate checklist for this alpha.
- `docs/release/DEPLOYMENT-RUNBOOK.md` — throwaway-project deployment
  steps, secret names only (per `SECRETS.md`), rollback.
- `docs/release/KNOWN-ISSUES.md` — open defects, stubs, and unproven areas.
- README release-status section pointing at the above.

### Carried into this alpha (built 2026-12-20 → 2026-12-21)
- Migrations 0001–0011: platform/identity, scheduling, clinical, pharmacy,
  payments, engagement/support, RLS+storage, RPCs, backend screening fixes
  (0009), new-UI features (0010), `app_requests` offline queue (0011).
- Edge Functions: `otp-send`, `checkout`, `payment-create`,
  `payment-webhook`, `refund`, `notifications-dispatch`,
  `sqlite-snapshot-export`, `admin-settings`, `health` + `_shared/`.
- Reference seed + sample/mock seed (mock never production);
  `tests/TEST-PLAN.md` + SQL schema checks.
- Backend screening fixes: 6 high + 11 medium neutralised in code
  (`BACKEND-SCREENING-REPORT.md`).

### Known limitations at alpha start
- Not executed on live Supabase; real-JWT RLS, auth hook, and Edge Function
  runtime behaviour unproven.
- Local PostgreSQL 16 run (2026-12-21, pre-fix): 322/323 statements,
  63 tables, 68 policies, 0 tables without RLS; the `0002`
  `appointments_token_uq` index expression failed (not immutable). Fix
  prepared locally, **not pushed to `alp`, pending user decision**.
- WhatsApp/MSG91/Razorpay/notification integrations are stubs until keys
  are set in a throwaway project; refund gateway execution is a stub.
- Build-start defaults (local-only cart, 15-min payment hold, doctor
  earnings off, hourly SQLite sync) remain **proposed, not accepted**.

## Prototype history (pre-alpha)

- **prototype-0.5 (2026-12-21)** — migration 0011: `app_requests` tiered
  request log + offline queue (Tier 1 online-only, Tier 2 offline-queueable
  with 30-min expiry for booking/order intent, privilege rechecked at
  decision, payload hash only, cursor-batched reads ≤50, 1-day retention,
  excluded from SQLite snapshot).
- **prototype-0.4 (2026-12-21)** — migration 0010: allergies/medical
  history, onboarding state, live lectures (join URL via RPC only), guided
  support chat, guest claim-after-OTP, help-agent / daily-activity flags.
- **prototype-0.3 (2026-12-20)** — backend iterative security screening:
  6 high + 11 medium neutralised, migration 0009; merged into `alp` via PR
  at the user's direction.
- **prototype-0.2 (2026-12-20)** — Edge Functions + secrets model
  (`SECRETS.md`, names-only `.env.example`, per-function `verify_jwt`).
- **prototype-0.1 (2026-12-20)** — migrations 0001–0008, seed, raw design
  sources, tests checklist, translated from DB draft v0.3.
