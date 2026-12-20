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
