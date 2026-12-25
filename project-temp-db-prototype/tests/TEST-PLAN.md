# Test plan (prototype — run on throwaway Supabase project only)

## RLS per verb × role
Create test users: patient A, patient B, doctor, reception, pharmacist, admin (Supabase Auth),
with matching profile rows. For each matrix row (draft §17.3) attempt select/insert/update/delete
as each role via PostgREST with that user's JWT. Must-pass: B cannot read/update A's
appointments/orders/records; patient cannot update status/total/payment columns; reception
cannot read payments/clinical; anon sees only medicines_public bands + published content.

## Concurrency
- Last slot: 20 parallel book_appointment same doctor/slot → exactly 1 succeeds.
- Last unit: batch qty 1, 20 parallel create_reservation → exactly 1 succeeds, reserved never negative.
- Reservation expiry: short TTL, wait, available_qty restored (lazy expiry), sweeper releases.

## Payments / idempotency
- Webhook replay: same provider_payment_id twice → same payment id, order confirmed once.
- Amount mismatch → rejected. Refund > captured → rejected. Same idempotency key + different
  payload → rejected (implement key check in checkout Edge Function; table in 0005).

## Status guards
Illegal transitions raise: delivered→placed, cancelled→confirmed, completed→cancelled.

## Restore / snapshot
PITR restore to new project; SQLite export views (sync_*) row counts + checksum; audit 2-day view.

## Not yet automated
These are checklists/scripts for manual/SQL-editor runs. CI automation (pgTAP or API tests)
is production work, out of prototype scope.

## Migration 0010 (new UI features)
- Allergies/history: patient A CRUD own; B cannot read/update/delete A's; duplicate
  allergy differing only by case/spacing rejected; severity/status checks enforced;
  reception cannot read, pharmacist/admin can read allergies, treating doctor reads both.
- Onboarding: patient updates own dob/gender/blood_group/onboarded_at/profile_completed;
  cannot update another patient or cod_refusals/prepaid_only columns.
- Lectures: signed-in user lists upcoming/live/ended but cannot select join_url column;
  lecture_join_url raises before window/unregistered, returns URL registered in window;
  duplicate registration rejected; patient cannot create/edit lectures, admin can.
- Support chat: patient creates own ticket (forced open/unassigned by insert guard),
  cannot assign/resolve own ticket (guard raises), may reopen/close; staff assign,
  reply (status replied), resolve (resolved_at set), reopen clears resolved_at;
  internal notes invisible to patient; read_at/delivered_at update only.
- Guest claim: guest ticket/appointment (service-role created) invisible to anon and
  other patients; after OTP login with same +91 phone, claim_guest_records() binds
  both and clears claim hash; different phone claims nothing.
- Settings: public_settings() includes help_agent_enabled + daily_activity_enabled;
  toggling help_agent_enabled is owner/admin-write only.

## Migration 0011 (app requests / offline)
- Tier1 queued offline rejected (submit + check constraint); Tier2 offline booking/order expires 30 min after client_created_at; decide after expiry -> expired.
- Idempotency: same idempotency_key/client_request_id resubmit returns same row, no duplicate execution.
- Privilege: patient reads own only; reception cannot decide Tier1; admin/owner/pharmacist can; staff decide Tier2; privilege rechecked at decision.
- Batch hydration: list_app_requests limit >50 capped at 50; cursor pages without overlap/gap; status/action filters.
- Retention: cleanup_app_requests deletes only >1 day, batched; app_requests absent from sync_* snapshot views.
- Payload: only 64-hex payload_hash stored, no PHI columns.

## Migration 0012 (foundation auth helpers)
- Suspended staff (users.status='suspended', valid JWT): current_staff_role() null;
  staff-scoped RLS reads return nothing; is_admin() false for suspended admin.
- Closed/deleted user (status='closed' or deleted_at set): same as suspended.
- Suspended patient: current_patient_id() null; own-scoped reads return nothing.
- Active staff/patient unaffected (role/patient id resolve as before).
- Reactivation (status back to 'active') restores access without new login role rows.

## Migration 0013 + scripts (2026-12-25)
- create_patient_profile: fresh OTP user creates profile once; repeat call
  same patient id; staff account rejected; name/language validation; no
  role/staff row created; profile.created audit row present.
- audit_write: non-allowlisted action/entity rejected; settings.* by
  non-owner rejected; payload >2000 chars rejected.
- setting_bool/setting_int: anon + authenticated execute denied;
  public_settings() returns allowlisted keys to anon.
- app_settings: owner direct insert/update/delete via PostgREST denied;
  admin-settings Edge Function still updates allowlisted keys incl.
  help_agent_enabled/daily_activity_enabled.
- consents: patient insert own (granted_at server time), update revoked_at
  only, cannot update purpose/version/granted_at, cannot delete; admin
  cannot delete.
- scripts: validate.sh passes; deploy.sh/purge.sh dry-run print plan and
  change nothing; purge --execute without PURGE_CONFIRM_REF/typed confirm
  refuses; on throwaway project purge --all empties public tables incl.
  seed, schema/RLS intact, re-seed works.
