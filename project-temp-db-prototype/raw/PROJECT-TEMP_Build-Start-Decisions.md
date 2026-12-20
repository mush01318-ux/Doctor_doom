# PROJECT-TEMP — Build-start decision sheet

**Date:** 2026-12-20 · Prepared from DB Final Report §10 + Draft v0.3 (§1–22)
**Status:** Recommendations only — nothing here is decided until you say so.

The DB design closed last night as final-for-build. Seven items were left open.
Four of them block the first migrations; three don't. Below: a recommended
default for each, why, and what it costs to reverse later.

## Blocking the first build — recommended defaults

| # | Decision | Recommended default | Why | Cost to reverse |
|---|---|---|---|---|
| 1 | Cart: server-synced or local-only | **Local-only v1** (draft §72/117 already leans this way) | Reservations are server-side at checkout anyway; a server cart adds a table, RLS surface and sync conflicts for zero v1 benefit (single device per patient is the norm). | Low — add `carts`/`cart_items` later; checkout RPC unchanged. |
| 2 | Consultation payment hold | **15 min**, auto-release | Matches checkout reservation TTL logic (5/10 min pharmacy); long enough for UPI app-switch + retry, short enough that a squatted slot frees within one clinic hour. | Trivial — one `app_settings` value. |
| 3 | Doctor earnings visibility | **Off** (flag exists, default off per draft §449) | Fee is admin-managed; showing earnings before the clinic agrees the split invites disputes the software can't settle. Turning it on later is a flag flip + one read policy. | Trivial. |
| 4 | SQLite snapshot sync cycle | **Hourly in clinic hours + nightly full** | Outage fallback only needs today's appointments fresh; hourly bounds staleness to ≤1h with negligible load. The "Data as of … IST" banner makes the bound visible to staff. | Trivial — scheduler config. |

## Not blocking — can wait

| # | Decision | Note |
|---|---|---|
| 5 | Old backup script push | **Superseded.** It was built for the no-PITR decision; PITR + SQLite snapshot replaced it. Recommendation: don't push it — it would confuse the other Muse. Keep local as reference only. |
| 6 | DB draft/report push to repo | Only you can call this — it hands the other Muse the full design. If yes: `docs/db-structure.md` + final report on `main`, pricing/deck content stays out. |
| 7 | Quotation correction (PITR ~₹9,000/mo + reminders line) | Figures are known to be understated; correction direction is yours. Not repeated here beyond this line. |

## Suggested build order once 1–4 are set

1. **Identity + platform first** — `users` (= `auth.users.id`), roles, `app_settings`, audit hash-chain, outbox, idempotency. Everything else depends on RLS resolving role from DB.
2. **Scheduling** — doctors/schedules/appointments + slot unique index; prove 100-parallel-last-slot test before any UI wiring.
3. **Payments** — exactly-one-FK payments/refunds, webhook verification, consultation toggle + 15-min hold.
4. **Pharmacy** — medicines/batches/ledger/reservations; 100-parallel-last-unit test; kill switches wired from day one, not retrofitted.
5. **Clinical + engagement + support** — prescriptions, records, notifications.
6. **Snapshot sync + restore drill** — PITR + SQLite + Auth/Storage paths drilled before go-live, per Final Report §9.

Each step lands with its §9 tests (RLS matrix per table × verb × role in CI)
before the next module starts — that's what keeps "eliminated in design"
eliminated in code.

## The one decision needed

Accept defaults 1–4 as written, or change any of them. Everything else
above can wait without blocking the build.
