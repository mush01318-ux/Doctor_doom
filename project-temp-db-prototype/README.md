# PROJECT-TEMP — Prototype Database Functions

**Status: PRELIMINARY PROTOTYPE — NOT ready for deploy, NOT production.**
**Target: Supabase exclusively.** Assumes Supabase `auth` schema (`auth.users`, `auth.uid()`),
Supabase roles (`anon` / `authenticated` / `service_role`), Supabase Storage buckets/policies,
and RLS. No plain-Postgres/VPS compatibility is intended or tested.

> Apply only to a **throwaway Supabase project**. Never production, never a project with real patient data.

Translated 2026-12-20 from DB draft v0.3 (§1–22, screening rounds 1–3). Raw inputs in `raw/`,
history in `revisions/REVISIONS.md`. Build-start defaults (local cart, 15-min hold, doctor
earnings off, hourly SQLite sync) were **proposed, not accepted** by the user — marked proposed in seed/settings.

## Layout
```
supabase/migrations/   0001 platform+identity · 0002 scheduling · 0003 clinical · 0004 pharmacy
                       0005 payments · 0006 engagement/support · 0007 RLS+storage · 0008 functions/RPCs
                       0009 backend screening fixes · 0010 new UI features (allergies/history,
                       onboarding, live lectures, guided support chat, guest claim, help-agent flag)
                       0011 app request log + offline queue (tiered privilege decision,
                       1-day retention, cursor-batched reads, sync-excluded)
                       0012 foundation auth helpers (suspended/closed users lose RLS role)
                       0013 foundation hardening (profile creation RPC, audit
                       allowlist, settings/consents tightening)
seed/                  reference seed + sample/mock seed (never production)
raw/                   source artifacts used to produce this (+ SOURCES.md)
revisions/             REVISIONS.md — design history + decision log
tests/                 SQL checks + concurrency/webhook test plan
supabase/functions/    Edge Functions (Deno): otp-send, checkout, payment-create,
                       payment-webhook, refund, notifications-dispatch,
                       sqlite-snapshot-export, admin-settings, health + _shared/
supabase/config.toml   per-function verify_jwt settings
scripts/               deploy.sh (.env-driven; --yes/--clean/--dry-run) ·
                       purge.sh (--all, separate) · validate.sh
.env.example           deploy .env template, NAMES only (values never committed)
supabase/.env.example  function secret NAMES only
SECRETS.md             secrets model, placement, rotation
```

## Backend build setup (2026-12-25)
Scripts only — nothing here has been run against a live DB by the agent.
`deploy.sh` is .env-driven (pattern adapted from a user-supplied example;
no values/accounts/functions copied): interactive first run creates `.env`
from `.env.example` and opens nano; `--yes` is CI mode (no prompts, no
`.env` creation, **no secret generation** — generatable long-lived secrets
`CRON_SHARED_SECRET`/`SQLITE_SYNC_SHARED_SECRET` are made once locally,
saved to `.env`, copied into CI secrets). Phases: reachable+link →
staged migrations 0001-0013 (hold-back + trap restore) → functions →
secrets from `.env` (non-empty only, never printed) → reference seed
twice (idempotence) → smoke checks + manual checklist. Finished steps
recorded in `.deploy-state/` and skipped on re-run; `.env` +
`.deploy-state/` gitignored.
```bash
bash scripts/validate.sh            # static checks, no DB/network
bash scripts/deploy.sh --dry-run    # plan only, nothing changed
bash scripts/deploy.sh              # interactive deploy (throwaway only)
bash scripts/deploy.sh --yes        # CI/non-interactive (all values set)
bash scripts/deploy.sh --clean      # LOCAL residues only (.deploy-state/,
                                    # CLI link marker); .env + DB untouched
bash scripts/deploy.sh --seed-sample --skip-functions   # options
bash scripts/purge.sh --all         # SEPARATE data purge, dry-run default
bash scripts/purge.sh --all --execute       # interactive typed PURGE <ref>
bash scripts/purge.sh --all --execute --yes # CI: needs PURGE_CONFIRM_REF=<ref>
                                    # + PURGE_CONFIRM="PURGE <ref>" in .env
bash scripts/purge.sh --clean       # local .purge-state/link only, DB untouched
# purge phases: checks/inventory -> confirmation -> truncate public ->
# storage/auth (opt-in --storage/--auth) -> verify zero rows; markers in
# .purge-state/ resume failed purge + block re-purge until --clean
```
**`--clean` changed 2026-12-25:** it no longer purges data (previous
meaning); clearing data is `purge.sh --all` only, with its own guards.
Note: Supabase CLI may require timestamp-prefixed migration filenames; if
`db push` rejects `0001_…` names, rename copies to `<timestamp>_0001_….sql`
in order (content unchanged) — recorded as a setup step, not done in repo
so SQL-editor apply order stays readable.

## Apply (throwaway Supabase project only)
Option A — Supabase CLI: copy `supabase/migrations/` into your Supabase project's
`supabase/migrations/` (rename with timestamps if CLI requires), then `supabase db push`
against the throwaway project. Then run `seed/0001_seed_reference.sql` in SQL editor;
`seed/0002_seed_sample_mock.sql` only for demo data.
Option B — SQL editor: paste migrations 0001→0013 in order, then seed.
Do NOT stop at 0008/0009 — 0009 carries screening authorisation fixes, 0010 the new-UI schema, 0011 the request log, 0012 the suspended-user RLS fix, 0013 foundation hardening.

## Release
Alp release `careflow-0.1.0-alp` started 2026-12-24, feature-by-feature, human-monitored.
See `RELEASE.md` for version/commit tracking, `docs/release/` for approval + performance
matrices, `docs/reports/audits/` for per-feature audit reports.

Backend functions: `supabase functions deploy <name>` per function (throwaway project),
set secrets per SECRETS.md (`supabase secrets set`), local serve with `.env.local` copy of
`.env.example`. Provider integrations (WhatsApp/MSG91/Razorpay) are stubs until keys set.
Auth setup (manual, dashboard): phone OTP provider (WhatsApp-first hook), staff email+password+MFA,
region ap-south-1 (Mumbai) to record, PITR add-on decision per draft. Storage buckets are created
in 0007; verify policies in dashboard after applying.

## Module map (feature isolation, draft §12)
identity (users/patients/staff/roles/consents) · scheduling (doctors/appointments) ·
clinical (prescriptions/records/vitals) · pharmacy (medicines/batches/ledger/reservations/orders) ·
payments (payments/refunds/invoices/idempotency) · engagement (content/notifications) ·
support (tickets/chat) · lectures · platform (clinics/settings/audit/outbox). Stateful writes via RPCs (0008);
side effects via outbox; kill switches in app_settings.

## Safety checklist pointer
Before anything beyond a throwaway project: RLS tests per verb/role in CI, last-slot/last-unit
concurrency tests, webhook replay test, restore drill (DB+Auth+Storage), secret scanning,
MFA enforcement, storage policy verification. See `tests/` and raw final report §9.
Design verdict stands: safe blueprint; safety depends on implementation/tests.
