# Performance matrix — alp release careflow-0.1.0-alp

Growing feature-by-feature: each feature adds its section after audit + user approval. Foundation section below.


No live measurements exist yet (no Supabase project, local PG runner tooling
unavailable this session). Targets are proposed; "measured" column fills in
during throwaway-project testing, feature by feature.

| Path | Target (proposed) | Basis / risk | Measured |
|---|---|---|---|
| `current_patient_id()` / `current_staff_role()` in RLS | <1 ms, index-only | PK/unique indexes exist (`patients.user_id`, `staff_members.user_id` unique); called per policy per row — watch plans on list queries | — |
| RLS list query (patients, reception) | p95 <100 ms @ 50k patients | Policy helper + role check per row; add pagination cap | — |
| OTP send (hook → WhatsApp/SMS) | p95 <2 s provider call; rate-limit check <10 ms | External provider dominates; limiter count over `abuse_events` window — index is `(kind, created_at)`, count filters hashed `device_id` too: consider `(kind, device_id, created_at)` | — |
| OTP abuse caps | 5/hr/phone, 30/hr/IP (in code) | Add global daily cap + spend alert (audit LOW #10) | code-verified |
| `audit_write` | <5 ms; serialised by `audit_chain` advisory lock | Single-lock chain = throughput ceiling (~hundreds/s); fine at clinic scale, measure under concurrent staff actions | — |
| Outbox claim (batch ≤200) | <50 ms, skip-locked | Partial index on unpublished exists | — |
| `public_settings()` | <5 ms, cacheable client-side | Allowlist scan of tiny table | — |
| `requireActor` (Edge) | p95 <150 ms | 3 parallel DB reads + Auth getUser; every Edge call pays it | — |
| Settings change | <200 ms incl. audit | Single update + audit RPC | — |
| MAU tiers | 15k / 50k MAU design tiers (cost docs) | Foundation tables small; growth tables are appointments/orders (later features) | — |
| Retention | abuse_events/audit growth bounded | audit append-only forever (PITR); abuse_events needs cleanup job (rate-limit windows ≤24h) | gap noted |

## Load-test plan (throwaway Supabase, before any production claim)
1. Seed 50k patients, 200 staff; EXPLAIN ANALYZE top RLS list queries per role.
2. Concurrent audit_write ×50 clients: measure lock wait, chain integrity.
3. OTP hook load: limiter correctness under parallel hits (no cap overshoot).
4. requireActor latency under 100 concurrent Edge invocations.
5. Pass criteria: targets above met; no seq scans on foundation hot paths;
   results recorded here with date + project size, then user sign-off.

Sign-off: Mushashi __________ Date __________

## Queued (2026-12-24, pending approval, not measured)
- Cart operations, report/scan list+viewer, order detail/status: targets to
  be set when each feature is approved and built.

## Backend build setup (2026-12-25)
| Path | Target | Basis | Measured |
|---|---|---|---|
| create_patient_profile | <50 ms idempotent | PK lookups + inserts + audit | — |
| deploy/purge scripts | dry-run default | purge single TRUNCATE txn | dry-run verified |
