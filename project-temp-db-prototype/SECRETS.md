# Secrets handling — PROJECT-TEMP prototype

**Rule: no secret values in this repo, in the app/web bundle, in logs, or in chat.**
`supabase/.env.example` lists names only. `.env` / `.env.local` are gitignored.

## Where each secret lives
| Secret | Where set | Used by | Notes |
|---|---|---|---|
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Edge secrets + app config (anon key is public by design, RLS protects data) | all functions, app | Anon key in app is OK; service-role never is |
| `SUPABASE_SERVICE_ROLE_KEY` | Edge Function secrets only (`supabase secrets set`) | webhook, checkout idempotency, dispatch, export, auth guard role lookup | Bypasses RLS — narrow uses only, see `_shared/clients.ts` |
| `SEND_SMS_HOOK_SECRET` | Dashboard Auth hook + Edge secrets | otp-send | Verify hook signature (prototype TODO) |
| `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_OTP_TEMPLATE` | Edge secrets | otp-send, notifications (prod) | Meta system-user token, least scope |
| `MSG91_AUTH_KEY`, `MSG91_OTP_TEMPLATE_ID` | Edge secrets | otp-send fallback | DLT-registered sender/template |
| `RAZORPAY_KEY_ID` | Edge secrets (id also returned to client at payment-create) | payment-create | Public identifier |
| `RAZORPAY_KEY_SECRET` | Edge secrets only | payment-create, refund (prod) | Never client-side |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay dashboard + Edge secrets | payment-webhook | HMAC over raw body; rotate on suspicion |
| `CRON_SHARED_SECRET` | Edge secrets + cron caller (pg_cron/Vault) | notifications-dispatch | Or invoke with service-role JWT instead |
| `SQLITE_SYNC_SHARED_SECRET` | Edge secrets + clinic sync machine | snapshot export (prod) | Plus dedicated read-only DB role scoped to sync views |
| SQLite encryption key (SQLCipher) | Clinic machine keychain/TPM only — **never** in Supabase/repo | local snapshot viewer | Separate from sync secret; loss = snapshot unreadable (by design) |
| DB password / connection string | Supabase Vault / dashboard only | migrations, PITR, sync role | Never in functions unless a direct-PG job truly needs it |
| Staff/owner MFA seeds, hardware keys | Authenticator / hardware, per person | portal login | Owner hardware key + break-glass second owner |

## Per-function least privilege
Supabase Edge secrets are project-wide (every function can read every secret) — that is a
known blast-radius limit. Mitigations: keep secret count small, prefer provider keys scoped
to one capability, split projects (prod vs staging) so prototype keys never touch real data,
and move high-value keys behind a single-purpose function if the threat model grows.
DB-side, service-role use is limited to the call sites in `_shared/clients.ts` comments;
ordinary user actions go through the RLS user client.

## Rotation & incident
- Rotate immediately on: staff exit with access, suspected leak, provider alert, repo exposure.
- Webhook/hook secrets: rotate in provider dashboard + `supabase secrets set`, expect a brief
  dual-accept window if provider supports it; replay protection is idempotency, not secrecy alone.
- Service-role key rotation invalidates it everywhere at once — schedule, update Edge secrets,
  verify functions, then confirm old key rejected.
- Quarterly review: list secrets (`supabase secrets list` shows names/digests), delete unused.

## Deploy / purge scripts
`SUPABASE_PROJECT_REF`, `DATABASE_URL`, `PURGE_CONFIRM_REF` are env-only
(names in `.env.example`). DATABASE_URL contains the DB password — shell
session / secret manager only, never repo, logs, or chat. purge.sh checks
the URL contains the project ref before any delete.

## Local development
`cp supabase/.env.example supabase/.env.local`, fill throwaway-project values,
`supabase functions serve --env-file supabase/.env.local`. Never use production values locally.
Secret scanning in CI before any real deploy (draft §11/17).
