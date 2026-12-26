# MAINTENANCE.md — Doctor_doom / PROJECT-TEMP

Maintenance guide for a single small team. Dated 2026-12-21. Companion to
`CLAUDE.md` (decisions + scheduled instructions). If this guide and
`CLAUDE.md` disagree, `CLAUDE.md` wins and this file gets fixed.

## 1. Architecture (what you are maintaining)

**Bifurcated React.** Shared TypeScript logic package (API client,
auth/session, booking/order state, validation, types generated from the
Supabase schema, i18n strings); separate UI per surface (React web:
public / admin / staff; React Native patient app). Sensitive sections
move to a **tiny native shell** — Swift on iOS, Kotlin on Android — in
the scheduled **post-alpha** adaptation (alpha→beta transition), in
cautious phases, each with a typed interface, fallback and tests:

1. Credentials: refresh token + device key in Keychain/Keystore,
   biometric gate, secure wipe on logout/revocation.
2. HealthKit / Health Connect, attestation (App Attest / Play
   Integrity), step-up auth for sensitive actions.
3. PHI screen protections: screenshot/clipboard guards, encrypted
   offline prescriptions/reports if ever needed.

Rules that do not bend:

- **Safety buffer over update convenience.** A breach is the failure
  that matters; an annual OS-upgrade test cycle is acceptable pain.
  Expo was reviewed and **not adopted**: it moves risk into dependency
  supply chain, EAS and OTA update channel in the credential path.
  Flutter / full-native rewrite likewise reviewed, not adopted.
- JS never stores Tier-1 secrets or PHI. Access JWT in memory only;
  refresh token only in Keychain/Keystore; app cache holds Tier-3 data
  only (catalogue, doctors, slots, cart, language).
- Backend is authoritative: price recomputed server-side, stock frozen
  at checkout (never browse), slot uniqueness in the database, payment
  confirmed only by verified webhook.
- Current UI is mock/local state, not wired to the `alp` backend yet.
  Real auth is **custom, not Supabase Auth**: patients sign in with phone
  OTP on WhatsApp only (no SMS, no email login); staff/admin are
  invited-only email+password+MFA verified by our own backend. Our backend
  issues, rotates and revokes our own session/token pair (short-lived
  access token in memory; rotating refresh token in Keychain/Keystore on
  mobile; server-side revocation on logout/compromise). Supabase is the
  **free tier** and provides Postgres/Storage/Edge Functions only — no
  paid Supabase plan. Notifications app push only except WhatsApp OTP and
  WhatsApp order confirmation; enforcement = backend RBAC/RLS, never UI
  hiding alone.

## 2. Branches and publishing

| Branch | Holds | Rules |
|---|---|---|
| `main` | Frontend (web + RN), `docs/` Pages build, project docs | Push directly; no extra branches/PRs unless explicitly directed |
| `alp` | Supabase free-tier DB/backend prototype (`project-temp-db-prototype/`) — Postgres/Storage/Edge only, custom auth (not Supabase Auth) | Throwaway-project only, not production; changes via directed pushes/PRs |
| `demonstration` | Frozen demo snapshot of `main` | Push only when directed; keep identical to `main` when both are pushed |

- GitHub Pages serves **`main`/`docs`** — not `demonstration`. The demo
  link follows `main`; freeze `main` before a demo or the live build
  drifts from the snapshot. Pages is public to anyone with the link:
  no pricing/deck content in `docs/`, ever. Repo stays private.
- Every frontend push to `main` (or `demonstration`): rebuild into
  `docs/`, delete stale hashed assets, verify read-back of
  `docs/index.html`. Pages CDN can lag minutes — hard-refresh before
  judging; repo `docs/index.html` is the source of truth.
- Supplied sample UI is converted **exactly** (content/branding
  included, no localisation unless directed); converted code only in
  repo, no sample HTML. No dev screen-switcher inside surfaces;
  screens stitch through their own buttons. Root selector options:
  Web Public / Web Admin (Tablet/Desktop only) / Web Staff
  (Tablet/Desktop only) / App.
- GitHub connector pushes text only; binary files (mobile template
  jars/keystores/icons) are pushed by the maintainer directly.

## 3. Standing automations

- **Daily build screening** (~9 AM IST): checks `main` + `alp` deltas,
  screens adversarially, re-runs build/typecheck/SQL validation,
  reports only new findings/failures, quiet on unchanged clean days.
  Scheduled run makes **no pushes** — fixes wait for the maintainer's
  word.
- **Instruction-queue monitor** (every 30 min): acts only on rows
  assigned to `pishach` / `Muse (pishach)`; generic `Muse` rows belong
  to the other Muse. Validation is set only in the Sheet (never a form
  question); blank/`none` Validation = not ready, do not execute.
  Blocked/ambiguous work is reported, never guessed or pushed.
- Results of queue work go to `CLAUDE.md` Updates + `data/updates.csv`;
  the Sheet CSV mirrors are read-only (cache-bust on fetch; they lag).

## 4. Upgrade cycle (LTS posture)

Pin React Native, Xcode and key libraries. Upgrade **deliberately once
a year**, not per iOS release:

1. Read RN/Xcode release notes; bump in a scratch copy first.
2. Periodic Cloud Mac testing tied to iOS update/patch cycles
   (~6 days/yr in costing) — native compile is not done on Linux.
3. Native-module checklist after any OS/RN bump: Keychain/Keystore
   read/write + biometric gate (on and off), secure wipe, HealthKit /
   Health Connect permissions + anchored queries, attestation,
   notifications, OTP flow, payment gateway flow, screenshot guards.
4. Web: `tsc && vite build`; RN: typecheck + Metro bundles both
   platforms. A passing build proves compile, not looks — screenshot
   check selector + one screen per surface before release.
5. Ruby/CocoaPods is iOS build-machine tooling only; it never ships.

## 5. Supabase free-tier operations (`alp` prototype → production)

- **Plan: free tier only, no paid Supabase plan.** Supabase provides
  Postgres / Storage / Edge Functions only; auth is custom (WhatsApp OTP
  for patients, invited email+password+MFA for staff/admin, own
  session/token issuance/rotation/revocation) — Supabase Auth is not used,
  so its user/session tables and settings stay untouched.
- **Free-tier limits (as of 2026-12-27, re-verify before launch):**
  2 active projects; 500 MB database per project (shared CPU, 500 MB RAM);
  1 GB file storage, 50 MB max upload; 5 GB egress + 5 GB cached egress;
  500k Edge Function invocations/mo; API/DB logs kept 1 day.
- **Pausing:** free projects are paused after ~1 week of low activity.
  Watch for the pause-warning emails, keep real daily database activity,
  and resume from the dashboard if paused — never assume the project is
  simply always up. A paused project is an outage for the clinic.
- **No PITR, no daily/automatic backups** on the free tier. Recovery
  depends entirely on our own scheduled exports (DB dump + Storage copy
  held off Supabase) and the local SQLite snapshot below — if the export
  job is broken, there is no provider backup to fall back on.
- **Upgrade trigger:** move to a paid tier or a VPS (and re-price) before
  any of — approaching the 500 MB DB / 1 GB storage / egress / Edge
  invocation limits, needing a third active project, pausing risk
  becoming unacceptable for a live clinic, or needing automatic
  backups/PITR or log retention beyond 1 day. Do not wait for a limit to
  be hit in production.

- Migrations apply in order **0001→0009** (0009 carries screening
  authorisation/grant fixes — never stop at 0008). Apply to a
  throwaway project first; run `tests/` (RLS per verb, last-slot /
  last-unit concurrency, webhook replay, idempotency, reservation
  expiry) before any production apply.
- **Pending fixes, awaiting maintainer decision (do not apply
  silently):** (a) prototype README still says apply 0001→0008 —
  corrected docs prepared locally; (b) `0002` `appointments_token_uq`
  on `(slot_start::date)` is not immutable and fails on Supabase —
  verified fix `((slot_start at time zone 'Asia/Kolkata')::date)`
  prepared locally. Both tracked by daily screening, not re-reported.
- Backups: **our own scheduled exports** (DB dump + Storage copy held off
  Supabase, on a cadence the clinic can afford to lose data back to; the
  free tier has no PITR and no daily/automatic backups) + **local SQLite
  snapshot** of the operational core
  (appointments first), timestamped `sync_meta`, "Data as of … IST"
  staleness banner, audit logs in snapshot with **2-day** local
  retention. Snapshot is a read-only outage fallback, not failover:
  no concurrent writes, no slot/stock locking during outage.
- Restore drill: rehearse restore from our own export — DB + custom-auth
  data (user/session tables, token signing keys from secrets) + Storage —
  before launch and after major schema change; there is no provider
  backup to restore from, and a backup never restored is a hope.
- Secrets: names only in repo (`.env.example`); values in Edge Function
  secrets / Vault / dashboard per `SECRETS.md`. Service-role key is
  server-only. Custom-auth token signing keys and WhatsApp OTP provider
  keys live in the same secret store; rotating a signing key invalidates
  outstanding sessions by design. Rotate on staff exit, suspected leak, and at least
  annually; rotation steps in `SECRETS.md`.
- Kill switches (owner-only, audited): `pharmacy_enabled`,
  `checkout_freeze`, `cod_enabled`, consultation online-payment
  toggle. Clinic core must keep running with pharmacy frozen.

## 6. Security maintenance

- Dependency updates monthly (patch) / at annual upgrade (major);
  secret scanning on repo; never commit `.env*` values.
- RLS tests per table per verb in CI once wired; two accounts per role
  trying to read/write each other's rows catches what reviews miss.
- Webhook replay + amount-mismatch tests after any payment change;
  refunds capped at captured amount, two-person approval above
  threshold.
- OTP abuse monitoring: rate limits, cooldowns, message-pumping spend
  alerts (WhatsApp OTP only, no SMS fallback; all other notifications
  app push only, except WhatsApp order confirmation).
- Custom-auth upkeep (we own it, no provider does it for us): OTP expiry
  and attempt caps, password hashing server-side (argon2/bcrypt), MFA
  secrets encrypted at rest, session/token rotation + revocation lists
  tested, and auth-table access locked to the backend role only.
- Audit log review weekly; append-only hash chain verified; exports
  owner-approved and logged.
- Stock integrity: append-only ledger, nightly projection
  reconciliation vs orders/payments/goods receipts, physical cycle
  counts — Grade A weekly, B monthly, C quarterly. Mismatch freezes
  the item and raises a discrepancy; never edit history away.

## 7. Release checklist

Web/portals: build + `docs/` rebuild + stale-asset deletion, selector
routes, admin/staff login gates + separate sessions, privilege matrix
spot-check (staff sees no financials/accounts/catalogue/dashboard;
System Configuration limited to workspace alert preferences + read-only
clinic config, owner controls admin-only), EN/HI pill,
initials avatars (no external portrait URLs).

App: typecheck + bundles, OTP 6-box flow, biometric toggle default ON
and honoured when off, header only on Home, no back button on
bottom-nav screens, allergies popup, store redirect on phone.

Scheduled wiring items (from `CLAUDE.md` §8, implement when backend is
connected): fetch locations, team/doctors, services, pricing,
catalogue and content from database/backend instead of mock data;
replace placeholder Play/App Store listing URLs with real ones; full
i18n beyond current Home-label translation.

## 8. Incident playbook

- **Pharmacy compromise/abuse:** set `checkout_freeze`, then
  `pharmacy_enabled=false` if needed; clinic core continues. Reconcile
  ledger vs orders/payments before re-enabling.
- **COD abuse:** `cod_enabled=false`; review velocity caps.
- **Suspected account takeover:** revoke sessions/refresh-token family,
  force OTP re-login, check audit log for exports/refunds.
- **Secret leak:** rotate the secret first, then investigate; service
  role, webhook secret and provider keys per `SECRETS.md`.
- **Supabase outage or paused free-tier project:** if paused for
  inactivity, resume it from the dashboard first; switch staff to SQLite
  snapshot read-only mode, show staleness banner, record outage bookings
  on paper/in-app queue, conflict-check slots/stock when service returns.
  For data corruption/loss, restore from our latest own export (the free
  tier has no PITR and no daily/automatic backups to restore from).
- **Bad deploy:** revert the commit on `main`, rebuild `docs/`,
  hard-refresh check; app fixes ship via store release (no OTA by
  design).

## 9. Cadence

| Cadence | Task | Owner |
|---|---|---|
| Daily | Build screening report review; queue monitor exceptions; OTP/payment failure glance | Agent screens, maintainer decides |
| Weekly | Audit log review; Grade A stock cycle count; outbox/notification failures | Staff + maintainer |
| Monthly | Dependency patches; Grade B count; secrets/access review; cost vs budget check | Maintainer |
| Quarterly | Grade C count; restore-drill rehearsal; privilege matrix re-check | Maintainer |
| Annual | RN/Xcode/OS deliberate upgrade + Cloud Mac test; secret rotation; architecture/LTS review | Maintainer |

Keep this guide short enough to actually use. Update it in the same
change whenever a rule above changes.
