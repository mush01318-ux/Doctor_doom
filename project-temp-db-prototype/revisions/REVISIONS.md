# Revision history & decision log

## Design revisions (source artifacts)
- **v0.1 (2026-12-19)** — initial DB draft: identity, scheduling, pharmacy, clinical, payments, engagement; slot/stock locking.
- **v0.2 (2026-12-19)** — decisions locked: Supabase; single clinic (branches removed); no family members; consultation online-payment backend toggle with hold; doctor admin-managed profile + own login.
- **E-commerce design (2026-12-19)** — freeze at checkout not browse; EOQ + enforcement grades A/B/C; append-only stock ledger; idempotency; anti-spoofing layers.
- **Backup reversal (2026-12-19)** — first: no PITR, local dump. Then reversed by user: **PITR + local SQLite snapshot** synced on cycles, operational core (appointments priority), timestamped sync_meta + staleness banner, audit logs local retention **2 days** (user: outage won't be long; 30-day compromise rejected).
- **Feature isolation (2026-12-19)** — modules own tables, contracts/events/outbox, flags, removal test.
- **Screening rounds 1–3 (2026-12-19)** — audits §11/13/14/15 → hardened §17 (RLS matrix, column protection, new tables) → adversarial §18 (12 fixes) → final sweep §19. Register §20: 9 eliminated, 9 mitigated, 3 accepted residuals (SIM swap, owner compromise, Supabase outage).
- **§21–22 (2026-12-19)** — local auth storage (Keychain/Keystore, refresh-only, device binding); e-commerce blast radius contained to pharmacy, kill switches.
- **Final report (2026-12-19)** — verdict: safe design; safety depends on implementation/tests.
- **Build-start defaults proposed (2026-12-20)** — local-only cart, 15-min hold, doctor earnings off, hourly SQLite sync. **User said "not now" — NOT accepted/locked.** Marked proposed wherever used.

## Prototype revisions
- **prototype-0.1 (2026-12-20)** — this directory: migrations 0001–0008, seed reference+mock, raw sources, tests checklist. Preliminary SQL translated from v0.3 draft; pushed to GitHub branch `alp` (9f5b8b0), no Supabase project created.
- **prototype-0.2 (2026-12-20)** — backend Edge Functions + secrets handling: _shared (clients/auth/ratelimit/audit/env fail-closed), otp-send (WhatsApp-first/MSG91 stub), checkout (idempotency + server pricing), payment-create/webhook (HMAC, replay-safe), refund, notifications-dispatch (outbox), sqlite-snapshot-export (timestamped sync_meta, audit 2-day), admin-settings (owner-only kill switches), health. `config.toml` verify_jwt per function, `.env.example` names-only, `SECRETS.md`, `.gitignore` for env files. Supabase-only, preliminary, throwaway project.

## Decision log (locked vs proposed)
Locked: Supabase (Mumbai region to record), single clinic, no family, payment toggle, doctor login, PITR+SQLite, audit 2-day local, 1 patient/slot, freeze-at-checkout, grades, feature isolation, auth (patient WhatsApp OTP; staff email+password+MFA).
Proposed/unaccepted: cart local-only, 15-min hold, doctor earnings off, SQLite hourly sync, reservation TTL A=5/other=10 (from draft §17.5).
Open: repo push of draft/report, quotation PITR +~₹9,000/mo correction.
- **prototype-0.3 (2026-12-20)** — backend iterative security screening (BACKEND-SCREENING-REPORT.md): 6 high + 11 medium found and neutralised in code (OTP hook signature fail-closed, cron secret fail-closed + outbox claim, checkout claim-first idempotency + release, RPC internal authorisation, payment amount/linkage validation, atomic hashed rate limiter, RLS/policy tightening, input/CORS/method guards). Migration 0009 added. Delivered via PR into `alp`, merged per user direction, screening branch deleted.
