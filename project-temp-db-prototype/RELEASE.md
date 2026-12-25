# Release — careflow-0.1.0-alp

| Field | Value |
|---|---|
| Release | `careflow-0.1.0-alp` |
| Release start | 2026-12-24 |
| Branch | `alp` only (backend prototype; audits never on `main` — its `docs/` is public GitHub Pages) |
| Status | **Alpha prototype — NOT production, NOT ready for deploy** |
| Target | **Throwaway Supabase project only.** Never production, never real patient data |
| Process | Feature-by-feature, testing alongside, human-monitored: one feature → test/audit → user approval → one small commit → verify. Minimum blast radius per commit. |

## Version / commit tracking

One row per feature commit. The commit hash of the row's own commit cannot be
written inside that same commit (self-reference); the foundation row therefore
reads "this commit" and is backfilled with the verified hash in the next
feature commit. Every later row records the previous feature's verified hash
plus its own as "this commit".

| Feature | Version | Commit | Date | Audit |
|---|---|---|---|---|
| Foundation (platform/identity) — migration 0012 suspended-user RLS fix | careflow-0.1.0-alp | b14a2bab82f0c01bd069f983acf2c4c40c49b755 | 2026-12-24 | [docs/reports/audits/2026-12-24-foundation-audit.md](docs/reports/audits/2026-12-24-foundation-audit.md) |
| Backend build setup — 0013 hardening, 0002 fix, deploy/purge/validate scripts | careflow-0.1.0-alp | 60c7342662f419d104240dcfb471684f674d657f | 2026-12-25 | foundation audit MEDIUM #2–#6 + LOW #13 addressed in 0013/admin-settings |
| Deploy script .env-driven adaptation (--yes/--clean local-only/--dry-run, staged migrations, seed x2, smoke) | careflow-0.1.0-alp | fb7b713fe60e4832ee6eee816b9a24232cd0e616 | 2026-12-25 | static validate + dry-run/help only; no live deploy |
| Purge script same structure (.env, --all/--yes safeguards/--clean local, phases, markers, verify) | careflow-0.1.0-alp | this commit (backfill hash next commit) | 2026-12-25 | bash -n + dry-run/help/clean only; nothing purged |

Base before release start: `alp` `e004eb7` (migrations 0001–0011, 2026-12-21).

## Documents
- `docs/release/APPROVAL-MATRIX.md` — role × action approvals, growing per feature
- `docs/release/PERFORMANCE-MATRIX.md` — targets/measured, growing per feature
- `docs/reports/audits/` — per-feature audit reports + index
- `revisions/REVISIONS.md` — design history + decision log

## Validation state
Local PostgreSQL 16 + Supabase stubs (2026-12-21): 322/323 statements,
63 tables, 68 policies, 0 tables without RLS; sole failure `0002` token index
— fix now in repo (2026-12-25, IST expression), re-run pending. 0013 +
scripts static-validated only. Not executed on
live Supabase; real-JWT RLS, auth hook, Edge Functions unproven until
throwaway-project tests. Build-start defaults remain proposed, not accepted.

## Queued feature structure (2026-12-24, docs only — no schema/migration yet)

From cart/clinical UI batch on main/demonstration/ui-enhanced. Each item is a
separate feature in sequence, pending user approval before any code/schema:
foundation done; then scheduling → clinical → pharmacy → payments →
support/chat → engagement → app_requests/offline.

- Cart state: server cart vs local-only v1 (proposed default, not accepted),
  floating-cart visibility is client-only.
- Medicine classification: Rx / Specific / OTC stamp per catalogue item;
  Rx prescription gate at cart/checkout, Specific special-handling flag.
- Reports/lab + X-Ray/scan storage and viewer: upload, validating-document
  link, radiologist impression, download/share, DigiLocker import
  (OAuth consent → issuer fetch → stored copy + verification status).
- Allergy/medical-history verification workflow: add/removal with validating
  document + reason, entry stays visible pending staff approval, audit trail,
  no instant delete.
- Order detail/status: items+stamps, amounts, status timeline, invoice.
