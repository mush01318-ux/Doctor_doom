# Approval matrix — alp release careflow-0.1.0-alp

Growing feature-by-feature: each feature adds its section after audit + user approval. Foundation section below.


Legend: ✅ allowed · ❌ denied · ⚠️ allowed but flagged in foundation audit ·
— not applicable. Source: 0001/0007/0009 policies+grants, Edge Functions.
"Approve" = who must sign off before the action takes effect.

| Foundation action | Anon | Patient | Reception | Support | Pharmacist | Doctor | Admin | Owner | Service-role |
|---|---|---|---|---|---|---|---|---|---|
| Request OTP (via Supabase Auth hook) | ✅ rate-limited | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Read own user profile | ❌ | ✅ | ✅ own | ✅ own | ✅ own | ✅ own | ✅ all | ✅ all | ✅ |
| Create user/patient profile | ❌ | ❌ no path yet ⚠️ | ❌ | ❌ | ❌ | ❌ | ❌ no path yet ⚠️ | ❌ | ✅ only route |
| Update own patient profile columns | ❌ | ✅ column-grant | — | — | — | — | ❌ | ❌ | ✅ |
| Read all patients | ❌ | ❌ | ✅ ⚠️ broad PHI | ❌ | ✅ ⚠️ | own-appt only | ✅ | ✅ | ✅ |
| Assign/change staff role | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ no path yet ⚠️ | ❌ | ✅ only route |
| Suspend user (effective) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | manual DB only ⚠️ | manual | ✅ (RLS gap: HIGH #1) |
| Read roles/permissions | ❌ | ✅ ⚠️ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Record/revoke consent | ❌ | ✅ ⚠️ mutable history | ❌ | ❌ | ❌ | ❌ | delete ⚠️ | delete ⚠️ | ✅ |
| Register device token | ❌ | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ own | ✅ |
| Read app_settings (raw) | ⚠️ via setting_* RPC | ⚠️ via setting_* | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ✅ | ✅ | ✅ |
| Read public settings allowlist | ✅ RPC | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Change settings/kill switches | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ owner-only | ✅ Edge allowlist + ⚠️ direct table | ✅ |
| Write audit log | ❌ | ⚠️ audit_write granted | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ✅ |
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
