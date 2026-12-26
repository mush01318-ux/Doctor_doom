# PROJECT-TEMP — Project Guide

Healthcare & clinic management ecosystem: patient app (Android & iOS), admin
web portal, staff web portal, and website sync, all powered by a single
central database. Source proposal: `PROJECT-TEMP-Draft_Final.pptx`
(transcribed in `DECK.md`); pricing/evaluation notes in `HANDOFF.md`.
Provider named in the deck: Firm xyz. Final product branding is undecided
(supplied screens use CareFlow / CareFlow Pro).

This file is the single source of truth for how this project is planned, built,
tracked, and deployed. Keep it updated as work progresses — a stale checkbox or
an unlogged bug is worse than none.

**Rules for maintaining this file**

- Every feature gets a unique **feature code** (`F-001`, `F-002`, …). Codes are
  never reused, even if a feature is dropped.
- Tick a feature's checkbox only when it is built **and verified working**, not
  when the code is merely written.
- Every bug is logged with a bug code (`BUG-001`, …) and linked to the feature
  code it belongs to.
- Dates are written as `YYYY-MM-DD`. Costs are written in ₹.
- Never write secrets, API keys, passwords, or card details in this file — only
  the *names* of environment variables.
- Rows marked _example_ are placeholders. Replace them with real entries.
- Work is assigned through the Google Form → Google Sheet instruction queue,
  read by agents as a mirrored published CSV (Section 8). Validation lives
  only in the Sheet (dropdown or custom text), never in the form. Results are
  summarized in **Updates** (Section 9) and `data/updates.csv`.

---

## 1. Workflow

How a piece of work moves from idea to done:

1. **Idea** — write it down in the feature list below and give it the next
   feature code.
2. **Plan** — note what "done" means for it (acceptance criteria) before
   writing code.
3. **Build** — implement it and push directly to `main`. Do not create additional branches unless the maintainer explicitly tells you to (maintainer rule, 2026-12-15)
   code, e.g. `feat/F-001-login`.
4. **Test** — verify it works, including the edge cases in its acceptance
   criteria.
5. **Checkpoint** — if it completes a milestone, record a checkpoint
   (Section 2).
6. **Deploy** — ship it using the deployment template (Section 7) and log the
   deployment.
7. **Bugs** — anything found broken after that goes in the bug log
   (Section 5), linked to the feature code.

### Alp release workflow — careflow-0.1.0-alp (2026-12-24)

Alp (alpha) release `careflow-0.1.0-alp` started **2026-12-24**. Slow,
gradual, **human-monitored, feature-by-feature** with testing alongside, to
keep the blast radius of a bad commit at minimum:

1. **Analyse** one feature only.
2. **Test** alongside (local validation + vulnerability screening).
3. **Audit draft** prepared; approval + performance matrix updated for that feature.
4. **User approval** before any push.
5. **Small commit** to `alp` with release/version tracking.
6. **Verify** by read-back; record commit in `RELEASE.md` tracking table.
7. Next feature only after the previous one is verified.

Sequence: foundation **done** 2026-12-24 (commit `b14a2ba`, head `15ccac1`
after version rename) → scheduling → clinical → pharmacy → payments →
support → engagement → app_requests/offline. All after foundation are
**pending user approval**, one at a time.

Instruction queue monitor is on **standby** until the user asks to monitor
again. Daily build screening prepares audit drafts locally for approval to
push to `docs/reports/audits/` on `alp` only (never `main`, whose `docs/`
is public GitHub Pages).

### Features

Status key: `Planned` → `In progress` → `In review` → `Done` (or `Dropped`).

| Done | Code | Feature | Priority | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| - [ ] | F-001 | Patient app: mobile + OTP login, isolated personal records | High | Planned | Android & iOS, React Native preferred |
| - [ ] | F-002 | Appointments: real-time slots, status tracking, automated reminders | High | Planned | Slot locking shared with website |
| - [ ] | F-003 | Medicine orders: catalogue, Rx upload, COD/online pay, 7-stage tracking | High | Planned | Stock locking shared with website |
| - [ ] | F-004 | My Care hub: clinic Rx PDFs, report uploads, treatment history | High | Planned | |
| - [ ] | F-005 | Live lectures, health tips, quizzes, first-aid safety guide | Medium | Planned | YouTube Live assumed free in costing |
| - [ ] | F-006 | Fitness sync: Health Connect & HealthKit steps/calories | Medium | Planned | Non-diagnostic only |
| - [ ] | F-007 | Admin portal: RBAC, staff roles/permissions, schedules, inventory, reports, audit logs | High | Planned | Full owner control |
| - [ ] | F-008 | Staff portal: reception check-ins, order packing, support queues | High | Planned | Financials & admin settings strictly hidden |
| - [ ] | F-009 | Website sync: web bookings/orders into same central DB, live slot & stock locking | High | Planned | Scope TBD: full website vs booking widget/API |
| - [ ] | F-010 | Non-health utilities: 9 calculators, notes, to-do, calendar, reminders, timer/stopwatch, weather, world clock, nearby places/map search | Low | Planned | Daily-retention tools; v1 vs phase 2 TBD |
| - [ ] | F-011 | Government portal links: DigiLocker, Passport Seva, IRCTC | Low | Planned | External links |
| - [ ] | F-012 | Optional vault: PIN/biometric document locker & QR/barcode scanner | Low | Planned | Sprint 1 inclusion undecided (deck sign-off item 3) |

### Per-feature checklist

Copy this block under a feature when it is big enough to need sub-steps:

```markdown
#### F-00X — <feature name>

- [ ] Acceptance criteria written
- [ ] UI / design ready
- [ ] Backend / API ready
- [ ] Frontend wired up
- [ ] Tested (happy path + edge cases)
- [ ] Deployed
- [ ] Verified live
```

---

## 2. Checkpoints

A checkpoint is a milestone that has been reached and verified — a point the
project can safely roll back to or build on.

| Code | Date | Checkpoint | Exit criteria (how we know it's done) | Status |
| --- | --- | --- | --- | --- |
| CP-01 | | Prototype sign-off & DB sync audit | Stakeholder sign-off recorded (architecture, hosting, optional modules); DB sync design audited | Pending |
| CP-02 | | Core backend, RBAC & slot/order APIs | APIs working with RBAC; slot/order locking verified | Pending |
| CP-03 | | Patient app + health SDKs + utilities | React Native app builds on Android & iOS; Health Connect/HealthKit sync verified | Pending |
| CP-04 | | Admin/staff portals & live sync | Portals working against same DB; website sync conflict-free | Pending |
| CP-05 | | Preflight testing (end of week 3) | Smoke & build verification passed before QA lock | Pending |
| CP-06 | | Mandatory QA & real-device testing (weeks 4–5) | QA complete on real devices; no open Critical/High bugs | Pending |
| CP-07 | | Store publishing & code handover (end of week 5) | Apps submitted/published; code and docs handed over | Pending |

Checkpoint entry template:

```markdown
### CP-0X — <checkpoint name> (YYYY-MM-DD)

- **Goal:**
- **Exit criteria:**
- **Verified by / how:**
- **Commit / tag:**
- **Notes:**
```

---

## 3. Gantt Chart for Project

Replace the example phases and dates with the real plan. GitHub renders the
Mermaid chart below automatically.

```mermaid
gantt
    title PROJECT-TEMP — 5-Week Handover Timeline (start date TBD)
    dateFormat YYYY-MM-DD
    axisFormat %d %b

    section Week 1
    Prototype sign-off & DB sync audit   :a1, 2027-01-04, 7d
    section Weeks 1.5-2.5
    Core backend, RBAC & slot/order APIs :a2, after a1, 7d
    React Native app + health SDKs       :a3, after a1, 10d
    Web admin/staff portals & live sync  :a4, after a1, 10d
    section Week 3
    Preflight testing                    :a5, after a3, 4d
    section Weeks 4-5
    Mandatory QA & real-device testing   :a6, after a5, 14d
    Store publishing & code handover     :milestone, after a6, 0d
```

Dates above are illustrative placeholders anchored to a Monday start; shift
them once kickoff is fixed. The deck timeline is **zero float**: weeks 4–5
are a locked QA period, and post-week-3 scope changes shift launch
day-for-day.

Same plan as a table (easier to edit quickly):

| Phase | Start | End | Depends on | Status |
| --- | --- | --- | --- | --- |
| Prototype sign-off & DB sync audit | Week 1 | Week 1 | Stakeholder sign-off | Pending |
| Core backend, RBAC & slot/order APIs | Week 1.5 | Week 2 | CP-01 | Pending |
| React Native app + health SDKs + utilities | Week 2 | Week 2.5 | CP-02 | Pending |
| Web admin/staff portals & live sync | Week 2 | Week 2.5 | CP-02 | Pending |
| Preflight testing (smoke & build verification) | End of week 3 | End of week 3 | CP-03, CP-04 | Pending |
| Mandatory QA & real-device testing | Week 4 | Week 5 | CP-05 | Pending |
| Store publishing & code handover | End of week 5 | End of week 5 | CP-06 | Pending |

#### Alp release track — careflow-0.1.0-alp (actual start 2026-12-24)

Alongside the deck timeline above, the alp release runs feature-by-feature,
human-monitored; durations are not fixed — each feature starts only after
the previous is tested, audited, approved, pushed and verified.

```mermaid
gantt
    title careflow-0.1.0-alp — feature-by-feature (human-monitored)
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Alp release
    Release start                    :milestone, 2026-12-24, 0d
    Foundation                       :done, 2026-12-24, 1d
    Scheduling                       :alp2, after 2026-12-24, 7d
    Clinical                         :alp3, after alp2, 7d
    Pharmacy                         :alp4, after alp3, 7d
    Payments                         :alp5, after alp4, 7d
    Support                          :alp6, after alp5, 7d
    Engagement                       :alp7, after alp6, 7d
    app_requests / offline           :alp8, after alp7, 7d
```

| Alp feature | Status | Commit |
| --- | --- | --- |
| Foundation | Done 2026-12-24 | `b14a2ba` (head `15ccac1`) |
| Scheduling | Pending approval | — |
| Clinical | Pending approval | — |
| Pharmacy | Pending approval | — |
| Payments | Pending approval | — |
| Support | Pending approval | — |
| Engagement | Pending approval | — |
| app_requests / offline | Pending approval | — |

---

## 4. Build Diagram

Replace the placeholder boxes with the actual stack as it is decided.

```mermaid
flowchart LR
    Patient([Patient app<br/>React Native, Android & iOS]) --> API[Central backend / API<br/>RBAC, slot & stock locking]
    Admin([Admin web portal<br/>React/Next.js]) --> API
    Staff([Staff web portal<br/>task-scoped, no financials]) --> API
    Web([Website sync<br/>bookings & orders]) --> API
    API --> DB[(Central database<br/>single source of truth)]
    API --> EXT[External services<br/>WhatsApp OTP, payments, YouTube Live, maps/weather]
    Patient -. Health Connect / HealthKit .-> HEALTH[On-device health data<br/>non-diagnostic]
    API -. deployed on .-> HOST[Supabase free tier<br/>Postgres/Storage/Edge only]
```

**Stack decisions from the deck**

- Mobile: **React Native (JS/TS) preferred** over Flutter/Dart — OTA JS fixes,
  native UI components, 60–70% logic/type sharing with React/Next.js web
  portals, larger hiring pool.
- Architecture: Patient-Centric vs Clinic-Centric vs **Hybrid** — undecided;
  deck pricing is based on Hybrid (5 weeks, zero float; the other two are
  quoted at 4 weeks accelerated). Hybrid: decoupled, tiered SQL + blob,
  isolated scaling/vaults, unified API gateway, multi-branch capable,
  offline local cache + sync.
- Backend hosting (decided on `revised_demonstration_stack`, superseding the
  deck's Cloud VPS vs BaaS comparison): **Supabase free tier** for
  **Postgres / Storage / Edge Functions only** — no paid Supabase plan.
  **Auth is custom, not Supabase Auth:** patients sign in with **WhatsApp OTP
  only** (no SMS, no email login); staff/admin are invited-only
  email+password+MFA verified by our own backend; we issue, rotate and
  revoke our own session/token pair (short-lived access token in memory,
  rotating refresh token in Keychain/Keystore on mobile, server-side
  revocation). Free-tier limits (as of 2026-12-27, re-verify before launch):
  2 active projects, 500 MB database per project (shared CPU, 500 MB RAM),
  1 GB file storage (50 MB max upload), 5 GB egress + 5 GB cached egress,
  500k Edge Function invocations/mo, 1-day log retention. Free projects are
  **paused after ~1 week of low activity**, and there are **no PITR and no
  daily/automatic backups** — backups are our own scheduled exports
  (DB dump + Storage copy held off Supabase) plus the local SQLite snapshot.
  **Upgrade trigger:** move to a paid tier or a VPS (and re-price) before any
  of — approaching the 500 MB DB / 1 GB storage / egress / Edge limits,
  needing a third active project, pausing risk becoming unacceptable for a
  live clinic, or needing automatic backups/PITR or longer log retention.
- Sign-off still open (deck Section 09): selected architecture, backend
  hosting, QR scanner & document locker in sprint 1, stakeholder opt-out
  features, feedback, sign-off name/date.

### Build & run commands

Fill in once the stack is set up. `TBD` until then.

| Task | Command |
| --- | --- |
| Install dependencies | `TBD` |
| Run locally (dev) | `TBD` |
| Production build | `TBD` |
| Run tests | `TBD` |
| Lint / format | `TBD` |

---

## 5. Bugs

Status key: `Open` → `Fixing` → `Fixed` → `Verified` (or `Won't fix`, with a
reason). A bug is closed only after the fix is verified, not just committed.

| Code | Date found | Feature | Bug | Severity | Status | Fixed in (commit) |
| --- | --- | --- | --- | --- | --- | --- |
| BUG-001 | 2026-12-15 | F-001 | Supplied .tsx screens reference a companion `index.css` that was not supplied; they do not render correctly styled alone | Medium | Fixed 2026-12-15 | Theme reconstructed from splash/login HTML into `src/index.css` (Tailwind v4); `npm run build` passes |
| BUG-002 | 2026-12-15 | F-001 | Screen mock content was US-oriented (CareFlow, +1 numbers, $42.50, DPDP, Oct 2024, inconsistent names) | Low | Fixed 2026-12-15 | Localised: ClinicCare placeholder brand, +91 numbers, ₹ totals, DPDP wording, Dec 2026 dates, consistent patient Aarav Sharma / Dr. Priya Nair / receptionist Sneha Kulkarni |
| BUG-003 | 2026-12-15 | F-002 | Several screen interactions were placeholder `alert()` calls; no backend/API integration yet | Medium | Partly fixed 2026-12-15 | Alerts replaced with inline status/error messages; backend wiring still pending |

Severity key: **Critical** (app unusable / data loss) · **High** (core feature
broken) · **Medium** (feature impaired, workaround exists) · **Low** (cosmetic).

Bug report template:

```markdown
### BUG-00X — <short title>

- **Feature code:** F-00X
- **Date found:** YYYY-MM-DD
- **Severity:** Critical / High / Medium / Low
- **Status:** Open
- **Steps to reproduce:**
  1.
  2.
- **Expected:**
- **Actual:**
- **Environment:** (browser / device / URL)
- **Fix:** (what was changed + commit)
- **Verified:** (how, and by whom)
```

---

## 6. Templates

Copy-paste blocks for adding new entries. (Feature, checkpoint, and bug
templates also live in their own sections above.)

New feature row:

```markdown
| - [ ] | F-00X | <feature name> | High / Medium / Low | Planned | <notes> |
```

New checkpoint row:

```markdown
| CP-0X | YYYY-MM-DD | <checkpoint name> | <exit criteria> | Pending |
```

New bug row:

```markdown
| BUG-00X | YYYY-MM-DD | F-00X | <bug summary> | Medium | Open | |
```

New deployment log entry:

```markdown
| YYYY-MM-DD | <environment> | <branch / commit> | <deployed by> | <notes> |
```

New instruction row (Section 8):

```markdown
| - [ ] | YYYY-MM-DD HH:MM IST | INS-00X | <label> | Muse | <what to do> | <how success is validated> | ⏳ Pending | attempt=1; <params> |
```

New update entry (Section 9, newest at the top):

```markdown
| YYYY-MM-DD HH:MM IST | INS-00X | 1 | <summary of what the instruction resulted in> | <validation result> | <commit / link> | <next step> |
```

---

## 7. Deployment and Development Cost

### Deployment

| Item | Details |
| --- | --- |
| Environment | production / staging (TBD) |
| Platform | Supabase free tier (Postgres/Storage/Edge Functions only, no paid plan) + custom auth backend (WhatsApp OTP patients; invited email+password+MFA staff/admin; own session/token handling — not Supabase Auth) |
| Live URL | TBD |
| Branch deployed | `main` |
| Build command | `TBD` |
| Deploy trigger | TBD |
| Environment variables (names only) | e.g. `DATABASE_URL`, WhatsApp OTP provider keys, custom-auth token signing keys, payment keys — never the values |
| Rollback steps | TBD once hosting is chosen |
| Store publishing | Google Play Console + Apple Developer Program; store approval risk noted in deck (HealthKit scrutiny) |
| Pre-launch setup | DLT SMS registration, SSL, server setup (₹17,100 one-time in deck) |

Deployment checklist:

- [ ] All features in this release are ticked **Done** in Section 1
- [ ] No open Critical/High bugs in Section 5
- [ ] Environment variables set on the hosting platform
- [ ] Build passes locally
- [ ] Deployed
- [ ] Live URL checked end-to-end after deploy
- [ ] Deployment logged below

Deployment log:

| Date | Environment | Branch / commit | Deployed by | Notes |
| --- | --- | --- | --- | --- |
| | | | | |

### Development cost

Record every cost the project carries — one-time and recurring — so the real
monthly/yearly spend is always known. Update a row whenever a plan changes;
never delete history, mark it `Cancelled` instead.

Costs are tracked in three tables: **Initial estimate** (as quoted in the
deck, never edited), **Current** (the live figures — starts identical to the
initial estimate), and **Revision 1** (blank, for the first repricing; copy
it for later revisions and promote the agreed revision into Current).

#### Initial estimate (from deck)


| Item | Category | One-time / Recurring | Cost (₹) | Billing cycle | Renewal date | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UI/UX prototype + React Native apps + web portals + backend | Build | One-time | 3,65,000 | — | — | Quoted | Deck: "raw internal engineering outlay" (Hybrid); margin/GST treatment unclear |
| Google Play Console | Store | One-time | ~2,300 | Lifetime | — | Quoted | $25 |
| Apple Developer Program | Store | Recurring | ~8,700 | Yearly | | Quoted | $99/yr |
| Deployment setup (DLT SMS + SSL + server) | Setup | One-time | 17,100 | — | — | Quoted | Pre-launch |
| Cloud, DB, SMS/OTP & maintenance allocation | Hosting/Ops | Recurring | ~12,200 | Monthly | | Quoted | Deck claims 15k–50k MAU; YouTube Live free. Tight at 15k MAU with SMS OTP/reminders, likely insufficient at 50k — see HANDOFF.md |

#### Current

| Item | Category | One-time / Recurring | Cost (₹) | Billing cycle | Renewal date | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UI/UX prototype + React Native apps + web portals + backend | Build | One-time | 3,65,000 | — | — | Quoted | Same as initial estimate until revised |
| Google Play Console | Store | One-time | ~2,300 | Lifetime | — | Quoted | $25 |
| Apple Developer Program | Store | Recurring | ~8,700 | Yearly | | Quoted | $99/yr |
| Deployment setup (DLT SMS + SSL + server) | Setup | One-time | 17,100 | — | — | Quoted | Pre-launch |
| Cloud, DB, SMS/OTP & maintenance allocation | Hosting/Ops | Recurring | ~12,200 | Monthly | | Quoted | 15k–50k MAU claimed |

#### Revision 1

| Item | Category | One-time / Recurring | Cost (₹) | Billing cycle | Renewal date | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UI/UX prototype + React Native apps + web portals + backend | Build | One-time | | | | | |
| Google Play Console | Store | One-time | | | | | |
| Apple Developer Program | Store | Recurring | | | | | |
| Deployment setup (DLT SMS + SSL + server) | Setup | One-time | | | | | |
| Cloud, DB, SMS/OTP & maintenance allocation | Hosting/Ops | Recurring | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

Cost summary (keep updated, from Current):

| Total | Amount (₹) |
| --- | --- |
| One-time costs so far | 3,84,400 quoted (3,65,000 + 2,300 + 17,100) |
| Recurring — per month | ~12,200 quoted |
| Recurring — per year | ~1,55,100 quoted (12,200×12 + 8,700) |

Unpriced/unclear in the deck: GST, payment-gateway fees, legal/DPDP work,
security testing, training, content entry, data migration, support hours/SLA,
backup/disaster recovery, IP/source-code handover terms. See `HANDOFF.md`
for the full pricing evaluation (lean MVP est. ₹5–8 lakh / 8–12 weeks;
small-agency production est. ₹8–14 lakh / 12–16 weeks).

Cost rules:

- Free tiers are recorded too, with cost `0` and the free-tier limit noted —
  so a surprise upgrade is never a surprise.
- Note the renewal date for anything yearly, so it is never missed.
- No card details, account passwords, or API keys in this file, ever.

---

## 8. Instructions

The live work queue is the Google Form → Google Sheet queue, read by agents
as a mirrored published CSV of the Instructions worksheet (no direct
CLAUDE.md↔Google sync). Instructions are entered via the form (Label,
Assigned agent, Instruction, Execution params); **Validation is not a form
question** — it lives only in the Sheet as a dropdown/custom-text column,
filled by the human after submission. A row with blank/`none` Validation is
not ready and must not be executed. This table is the legacy/reference copy;
INS-001 below is historical. Agents: `pishach` executes only rows assigned
to `pishach`/`Muse (pishach)`; generic `Muse` rows belong to the other
Muse. All work is pushed directly to `main` — do not create additional
branches or PRs unless the maintainer explicitly tells you to (maintainer
rule, 2026-12-15, superseding the earlier branch + auto-merge flow).
Blocked/ambiguous work is never pushed; report it instead.

| Done | Timestamp | Instruction code | Label | Assigned agent | Instruction | Validation | Status (checked by human) | Execution params |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| - [x] | 2026-12-14 16:50 IST | INS-001 | docs / setup | Muse | Add the Instructions table (this section) and the Updates section below it to CLAUDE.md, and start repeatedly monitoring rows assigned to Muse. | Both sections present with all requested columns; recurring monitor active; result summarized in Updates. | ✅ Good | attempt=1; branch=main; monitor=every 30m |
| - [ ] | | INS-002 | | | | | | attempt=1; |

### How each column works

- **Done** — checkbox. The assigned agent ticks it (`- [x]`) only after the
  instruction is executed **and** its validation passes.
- **Timestamp** — when the instruction was added, `YYYY-MM-DD HH:MM IST`.
- **Instruction code** — unique ID (`INS-001`, `INS-002`, …), never reused.
- **Label** — short category tag, e.g. `feature`, `bugfix`, `docs`, `deploy`.
- **Assigned agent** — who must execute it: `Muse`, `Human`, or another
  named agent. Muse only executes rows assigned to `Muse`.
- **Instruction** — what to do, specific enough to execute without guessing.
- **Validation** — how success is checked (test, visual check, read-back,
  live URL, …). The agent records the validation result in Updates.
- **Status (checked by human)** — set **only by the human** after checking
  the result: `⏳ Pending` (not checked yet), `✅ Good` (accepted — closed,
  never re-executed), or `❌ Bad` (not accepted — must be re-executed).
  The agent never marks its own work Good or Bad.
- **Execution params** — parameters for execution, written next to Status:
  branch, files in scope, constraints, and the attempt number
  (`attempt=1`, `attempt=2`, …). When marking a row `❌ Bad`, the human
  writes here what must change on re-execution.

### Scheduled instruction — backend-sourced data (added 2026-12-21)

**To be implemented later, when the backend is wired — do not implement
against mock data now.** Fetch locations, team data etc. from
database/backend entries instead of hardcoded frontend content, once the
`alp` Supabase free-tier backend is connected (Postgres/Storage/Edge
Functions only; auth stays custom — WhatsApp OTP + own session/token
handling, not Supabase Auth). Data to source from the backend:
clinic/location details, medical team / doctors, services, pricing,
medicine catalogue, and website/app content (digest posts, promotions).
Until then these remain mock/local in the frontend. When implementing:
read via our own API/Edge Functions against Supabase Postgres
(RLS-scoped, public views for website data; files in Supabase Storage), keep
initials avatars (no external portrait photos), and remove the hardcoded
copies so admin edits reflect everywhere.
**Also scheduled (2026-12-21):** replace placeholder app-store URLs
(`src/utils/appStore.ts` — Play `com.careflowpro`, App Store
`id0000000000`) with real listings when published; phone visitors to the
website/selector are redirected to their store, desktop opens the app
demo. Full website/app i18n (EN/HI) later — currently the language pill
persists and translates key labels only.

### Architecture decision + scheduled adaptation — bifurcated React, sensitive sections to native post-alpha (added 2026-12-21, timing corrected 2026-12-21)

**Target architecture (decided 2026-12-21): bifurcated React.**
- **Shared logic, one TypeScript package:** API client, auth/session,
  booking/order state, validation, types generated from the Supabase
  schema, i18n strings. Web and app consume it; business rules must not
  diverge between surfaces or creep into screens.
- **Separate UI per surface:** React web (public / admin / staff),
  React Native app. UI divergence between surfaces is fine and expected.
- **Native modules for sensitive sections only:** Swift (iOS) / Kotlin
  (Android) behind typed interfaces — credentials, biometrics, health
  data, attestation. Everything else stays React/shared logic.
- **LTS posture:** pin React Native + Xcode versions, one deliberate
  upgrade a year (not per iOS release), periodic Cloud Mac testing tied
  to iOS update/patch cycles. Flutter and full-native (SwiftUI/Kotlin)
  rewrites were reviewed 2026-12-21 and **not adopted** — cost without
  proportional gain at this scope; Ruby/CocoaPods remains build-machine
  only and never ships in the app.
- No conflict with the `alp` backend/DB design (Postgres RLS/RPCs on the
  Supabase free tier are client-agnostic; Supabase Auth is not used) or the
  custom auth design (our own backend issues/rotates/revokes the
  session/token pair; refresh token in Keychain/Keystore + device key). Current UI is
  mock/pre-wiring; extract the shared logic package when wiring the
  backend.

**Scheduled adaptation — post-alpha (alpha→beta transition):** after
the alpha release, cautiously move sensitive sections to the safer native end in
phases. No big-bang; each phase ships with a typed interface, a
fallback, and tests before the next begins.
- **Phase 1 — credentials:** refresh token + device private key in
  iOS Keychain / Android Keystore (hardware-backed, non-exportable),
  biometric gate (Face ID/fingerprint, user toggle in App Preferences),
  secure wipe on logout/revocation. Access JWT in memory only.
- **Phase 2 — health + trust:** HealthKit / Health Connect native
  module (per-type permission), App Attest / Play Integrity attestation
  verified server-side, step-up auth (fresh OTP/biometric) for phone
  change, record export, refunds.
- **Phase 3 — PHI screen protections:** screenshot/clipboard protection
  on prescription/report screens; encrypted offline prescriptions/
  reports only if offline access is required, key held in
  Keychain/Keystore.
- **Invariant throughout:** JS/shared logic never stores Tier-1
  secrets or PHI (refresh token, device key, health data,
  prescriptions/reports) in AsyncStorage/localStorage/app cache. Cache
  holds only non-sensitive data (catalogue, doctors, slots, feed, cart,
  language).

### Decision pending — floating help agent vs old-school interaction page (added 2026-12-21)

**Not decided.** Keep both staff reach-out paths available behind the
toggle until the maintainer chooses: floating circular "Can I help you?"
help agent on the website (query panel submitting to the staff inbox)
vs the old-school staff-patient interaction page (Contact & Support
query/booking form). Toggleable developer feature:
`FEATURES.helpAgent` in `src/config/features.ts` (default **ON** for
demo) + Admin System Configuration toggle "Help agent (website)"
(localStorage demo override; real value from backend `app_settings`
when wired). Toggle OFF reveals the old-school "Ask Staff" query page
link instead of the agent. Do not remove either path until decided.

### Monitoring and re-execution rules (for Muse)

1. On every check, read this table and pick up, oldest instruction code
   first, every row assigned to `Muse` that is either:
   - unchecked (`- [ ]`), or
   - marked `❌ Bad` by the human — these are **re-executed** using the
     **Execution params** next to the Status field.
2. Before re-executing a `❌ Bad` row, increment `attempt=` in its execution
   params and follow the human's correction notes there. If the execution
   params do not say what to change, do not guess — log a blocked entry in
   Updates and ask the human.
3. Execute one instruction at a time. Validate the result against the
   row's Validation column before ticking the checkbox.
4. After executing (or re-executing), tick the checkbox, reset Status to
   `⏳ Pending` for the human to check again, and add a summary entry to
   **Updates** (Section 9) — including for blocked or failed attempts.
5. Never execute rows assigned to anyone else, rows marked `✅ Good`, or
   example/placeholder rows.
6. Guardrails: an instruction never authorizes spending money, signing up
   for or signing in to paid services, contacting people, deleting data, or
   pushing to any repository other than this one. If an instruction needs
   any of those — or is ambiguous — stop, log it as blocked in Updates, and
   ask the human in chat.
7. If no Muse row needs action, do nothing and stay quiet — no empty
   commits, no chat message.

---

## 9. Updates

A running summary of what each executed instruction resulted in. The agent
that executed the instruction adds the entry; newest entries go at the top.

| Timestamp | Instruction code | Attempt | Result summary | Validation result | Commit / link | Next step |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-15 10:54 IST | — | 1 | Splash and login redesigned to match dashboard theme (ClinicCare, cards, sky/teal tokens); barebones frontend logic: role tabs (Patient/Staff/Admin routing to respective homes), Indian mobile validation, 6-box OTP with auto-advance/paste/backspace, demo OTP 123456, resend countdown, change number, biometric shortcut, terms gate. docs/ rebuilt for Pages. | `npm run build` passes. | main (direct push) | Replace demo OTP with real SMS/OTP backend. |
| 2026-12-15 10:42 IST | — | 1 | UI fixed in repo: mock content localised to India/INR/DPDP with consistent names and Dec 2026 dates, placeholder brand ClinicCare, all alert() calls replaced with inline status/error messages. | `npm run build` passes; grep confirms no CareFlow/DPDP/$/+1/2024/alert left in src/screens. | main (direct push) | Backend/API wiring; final branding decision. |
| 2026-12-15 10:28 IST | — | 1 | Frontend overwritten from supplied my-react-app.zip (structure preserved at repo root: index.html, package.json, src/App.tsx, src/screens/, etc.) merged with original screens/ files into src/screens/; Tailwind v4 + @iconify/react + chart.js deps added, theme index.css reconstructed, truncated WebAdminKPIDashboard.tsx tail repaired, .gitignore added (node_modules, dist, env, logs). | `npm run build` (tsc + vite) passes; dist ~481 kB JS / 35 kB CSS. | main (direct push) | Localise US mock content (BUG-002), replace alert() placeholders (BUG-003). |
| 2026-12-15 10:07 IST | — | 1 | Maintainer rule: push directly to main, no additional branches unless explicitly told; all existing branches (ins/INS-003-test-run, docs/update-claude-from-ppt, docs/cost-initial-current-revision1) already merged into main via PRs #1–#3, no open PRs. Cost tables split into Initial estimate / Current / blank Revision 1. | Branch/PR list checked on GitHub; main verified by read-back. | main (direct push) | Fill Revision 1 when repricing. |
| 2026-12-15 10:00 IST | — | 1 | Updated CLAUDE.md from the PROJECT-TEMP deck (DECK.md transcription of the .pptx): project overview, feature list F-001–F-012, checkpoints CP-01–CP-07, 5-week zero-float Gantt, build diagram/stack decisions, known screen bugs, deployment and deck costs, CSV-queue rules. | Sections verified against DECK.md after commit; open sign-off decisions left explicitly undecided. | PR (this branch), auto-merged | Human to record sign-off decisions: architecture, hosting, optional modules, branding. |
| 2026-12-15 09:55 IST | INS-003 | 1 | Created test.md in repo root (TEST RUN via Form → Sheet → mirrored CSV queue, assigned to Pishach). | File present at repo root on branch ins/INS-003-test-run, verified by read-back; no test suite exists in repo, output attached in PR/report. | PR (this branch) | Human to review PR, merge, then tick Done and mark Status ✅ Good or ❌ Bad in the Sheet. |
| 2026-12-14 16:50 IST | INS-001 | 1 | Added Section 8 (Instructions) with timestamp, instruction code, label, assigned agent, checkbox, validation, human-checked Good/Bad status, and execution params next to Status; added this Updates section below it; recurring monitoring of Muse-assigned rows started (every 30 minutes), including re-execution of rows marked Bad using their execution params. | Sections and all requested columns verified in CLAUDE.md after commit; monitor schedule confirmed active. | CLAUDE.md (this commit) | Human to check INS-001 and mark Status ✅ Good or ❌ Bad (with correction notes in Execution params if Bad). |

Update entry rules:

- One entry per execution attempt — re-executions get their own entry with
  the incremented attempt number, so the full history stays visible.
- The summary says what actually resulted (what changed, what was verified,
  what is still open), not just "done".
- Blocked or failed attempts are logged too, with the reason and what is
  needed to unblock them.

### Scheduled instruction — app request log + offline support (added 2026-12-21)

**Request gateway (DB migration 0011 on `alp`):** every write/sensitive
action is first logged in `app_requests`, then decided by user +
privileges before execution. Tier 1 (payments, refunds, Rx, exports,
config, role changes) always log+decide synchronously, online only.
Tier 2 (booking, order intent, query) may arrive from the offline queue.
Tier 3 reads are not logged. Payload hash only, never PHI payload.
**Retention 1 day:** entries older than 1 day are cleared (batched
cleanup, hourly pg_cron); the hash-chained audit log remains the
long-term record. No PITR and no daily/automatic backups on the Supabase
free tier — recovery relies on our own scheduled exports (DB dump + Storage
copy held off Supabase) and the local SQLite snapshot. **Excluded from SQLite snapshot sync** — sync stays
operational-core only, never import the entire database each cycle.
**Batch hydration:** dashboards/queues read via cursor pagination
(`list_app_requests`, limit hard-capped 50, status/action filters) —
never hydrate the full table.

**Offline support for short internet outages (implement when wiring
backend):** patient app keeps an encrypted read cache (catalogue,
doctors, slots snapshot, own appointments/orders/Rx index) with a
"Data as of … IST" staleness banner; writes queue locally encrypted
with idempotency key + client timestamp, shown as Pending, auto-retry
with backoff on reconnect. Server rechecks slot/stock/privilege at
execution (freeze-at-checkout stays server-side); conflicts notify the
user with alternatives, never silent double-book/oversell. No offline
payment (order intent held, payment on reconnect) and no Tier 1
offline. Queued booking/order intent expires after 30 minutes.
Queries/chat queue in order with guided state preserved. Staff/admin
use the SQLite snapshot (read-only operational core, appointments
priority, staleness banner); outage actions recorded locally and
conflict-checked on return.

### App is phone-only (recorded 2026-12-24)

The patient app is **phone-only** (not phone-first, not tablet/desktop):
web demo constrains app surfaces to a phone-width frame (max 430px) even
on desktop, fluid down to 320px with safe padding, wrapping text and no
horizontal overflow; sheets (e.g. Active Allergies / Medical History) are
phone-frame width minus padding, large height as % of viewport, never
desktop-wide. Native RN is phone only. Web Public / Admin / Staff remain
responsive tablet/desktop as before.


> **GitHub Pages source is `ui-enhanced` branch `/docs`** (recorded 2026-12-24), not `main`. Live demo https://mush01318-ux.github.io/Doctor_doom/ serves ui-enhanced docs; frontend pushes to main/demonstration do not change live site until ui-enhanced docs rebuild.
- 2026-12-24 cart/vaccination: Cart sections Items / Prescription required / Delivery (address+slot) / Payment (COD/online demo) / Recommended add-ons / Summary (subtotal, MRP savings, coupon CARE10, delivery free >=₹499 else ₹49, GST included, total), sticky checkout bar above navbar. Vaccination Record screen `#/app/vaccination` (Profile section, cart hidden): doses due/completed, certificate download/share, DigiLocker import, reminders. DigiLocker import ONLY on Profile (removed from Reports/Scans/Prescriptions/Allergies/History/Vaccination/Cart). HIPAA references removed everywhere, DPDP wording. Medicine qty stepper (- qty +) white/blue replacing Add in store+cart, decrease to 0 removes. Home Medicine Order Status / Track Live reuses existing Active Order Tracker in My Orders; duplicate order-status screen removed.
- 2026-12-25 app version/updates (dev/testing): bottom of Profile (web+RN, EN/HI) shows version `careflow-0.1.0-alp`, build/channel `dev-testing`, Check for updates, simulate None/Optional/Forced toggle; update popup flags forced (blocking, Update now only) vs optional (Later dismiss). Mock manifest in `src/config/features.ts` / `mobile/src/config/appVersion.ts` (`UPDATE_MANIFEST`, latest `careflow-0.1.1-alp`); real manifest from backend app_settings/store release when alp wired. For testing & debugging.
- 2026-12-27 notifications rule (`revised_demonstration_stack`): except OTP and order confirmation (both WhatsApp), all notifications are app push only — appointment/medication reminders, order status updates, alerts and summaries are never sent by WhatsApp, SMS or email. Patient Settings (web+RN) push-only copy, Email Summaries removed; Admin System Configuration: WhatsApp OTP + WhatsApp Order Confirmation toggles, reminders/order-status push-only; Staff config alerts in-portal/app-push, notifications read-only row; order-placed chat copy (web+RN) states WhatsApp confirmation + push for all other updates.
- 2026-12-27 removals (`revised_demonstration_stack`): Ask Staff button removed from Article detail (web+RN; Ask Staff elsewhere kept); Reports & Scans feature removed entirely — Reports/Scans screens deleted, routes/nav/Profile entries and i18n removed (web+RN), feature-claim copy scrubbed from web home/pricing/services and onboarding.
- 2026-12-27 custom auth + Supabase free tier (`revised_demonstration_stack`): no paid Supabase plan; Supabase is Postgres/Storage/Edge Functions only on the free tier (2 active projects, 500 MB DB/project, 1 GB storage, 5 GB + 5 GB cached egress, 500k Edge invocations/mo, 1-day logs; projects pause after ~1 week of low activity; no PITR, no daily/automatic backups — own scheduled exports + SQLite snapshot instead; upgrade trigger recorded in §4/MAINTENANCE §5). Auth is custom, not Supabase Auth: patients WhatsApp OTP only (login copy web+RN changed from email to WhatsApp OTP/mobile number, OTP screens state WhatsApp delivery), staff/admin invited email+password+MFA verified by our own backend, own session/token issuance/rotation/revocation. `docs/` rebuilt, old hashed assets kept.
