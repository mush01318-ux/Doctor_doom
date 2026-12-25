# Approval matrix — alp release careflow-0.1.0-alp

Growing feature-by-feature: each feature adds its section after audit + user approval. Foundation section below.


Legend: ✅ allowed · ❌ denied · ⚠️ allowed but flagged in foundation audit ·
— not applicable. Source: 0001/0007/0009 policies+grants, Edge Functions.
"Approve" = who must sign off before the action takes effect.

| Foundation action | Anon | Patient | Reception | Support | Pharmacist | Doctor | Admin | Owner | Service-role |
|---|---|---|---|---|---|---|---|---|---|
| Request OTP (via Supabase Auth hook) | ✅ rate-limited | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Read own user profile | ❌ | ✅ | ✅ own | ✅ own | ✅ own | ✅ own | ✅ all | ✅ all | ✅ |
| Create user/patient profile | ❌ | ✅ own via create_patient_profile (0013) | ❌ | ❌ | ❌ | ❌ | ❌ staff invite service-role only | ❌ | ✅ staff invite |
| Update own patient profile columns | ❌ | ✅ column-grant | — | — | — | — | ❌ | ❌ | ✅ |
| Read all patients | ❌ | ❌ | ✅ ⚠️ broad PHI | ❌ | ✅ ⚠️ | own-appt only | ✅ | ✅ | ✅ |
| Assign/change staff role | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ no path yet ⚠️ | ❌ | ✅ only route |
| Suspend user (effective) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | manual DB only ⚠️ | manual | ✅ (RLS gap: HIGH #1) |
| Read roles/permissions | ❌ | ✅ ⚠️ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Record/revoke consent | ❌ | ✅ append-only (0013) | ❌ | ❌ | ❌ | ❌ | ❌ read only | ❌ read only | ✅ |
| Register device token | ❌ | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ |
| Read app_settings (raw) | ❌ setting_* revoked (0013) | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Read public settings allowlist | ✅ RPC | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Change settings/kill switches | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ owner-only | ✅ Edge allowlist only (0013) | ✅ |
| Write audit log | ❌ | ⚠️ allowlisted only (0013) | ⚠️ allowlisted | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ✅ settings.* owner | ✅ |
| Read audit log | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Emit/claim outbox | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Rate-limit check | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Request data export | ❌ | ❌ no path | ❌ | ❌ | ❌ | ❌ | ❌ no path | ❌ | ✅ |

## Approval rules (proposed, awaiting user sign-off)
- Role assignment, suspension, settings/kill-switch change: owner approves;
  admin may propose. Two-person rule above refund threshold already seeded
  (`refund_approval_threshold_paise`) — payments feature, not foundation.
- Profile creation: patient self-signup auto-approved after OTP; staff/doctor
  accounts admin-invited only, owner approves doctor/admin/owner roles.
- Every ⚠️ cell is an audit-draft finding; matrix re-issued after fixes land.

Sign-off: Mushashi __________ Date __________

## Queued (2026-12-24, pending approval, not implemented)
- Allergy/history removal: patient requests with reason + validating document;
  staff approve/reject; entry visible until approved. Add: document submitted
  → staff verification.
- Rx medicines: prescription upload validated by staff before dispatch.
- DigiLocker import: patient consent, issuer-verified source status.

## Backend build setup (2026-12-25)
- Deploy/purge operator-only scripts, dry-run default, typed confirmation;
  purge --all truncates all public tables incl. seed (--auth/--storage opt-in).
- Secrets names only in repo; values via `supabase secrets set`.
