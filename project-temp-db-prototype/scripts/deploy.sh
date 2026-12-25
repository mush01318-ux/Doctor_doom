#!/usr/bin/env bash
# ============================================================================
# deploy.sh — deploy careflow-0.1.0-alp backend to a THROWAWAY Supabase
# project, driven by .env (pattern adapted from user-supplied example;
# no values/accounts/functions copied). Project must already exist.
# Never production, never real patient data.
#
# Phases: 1 reachable+link · 2 migrations 0001-0013 staged db push
# (hold-back + trap restore) · 3 Edge Functions · 4 secrets from .env
# (non-empty only, never printed) · 5 reference seed TWICE (idempotence;
# --seed-sample adds demo seed) · 6 smoke checks + manual checklist.
#
# Usage:
#   bash scripts/deploy.sh            interactive (.env created+nano if
#                                     missing, confirmation prompt)
#   bash scripts/deploy.sh --yes      CI: no prompts/.env creation, NO
#                                     secret generation (all set already)
#   bash scripts/deploy.sh --clean    LOCAL residues only (.deploy-state/,
#                                     CLI link marker); .env + remote DB
#                                     untouched. Changed 2026-12-25:
#                                     --clean no longer purges data —
#                                     that is scripts/purge.sh --all only.
#   bash scripts/deploy.sh --dry-run  print plan, change nothing
#   --seed-sample / --skip-functions also supported.
#
# Generatable long-lived secrets (CRON_SHARED_SECRET,
# SQLITE_SYNC_SHARED_SECRET): generated once, saved to .env, reused.
# --yes never generates (CI .env is discarded; regenerated values would
# stop matching live project). Provider keys cannot be generated.
# Finished steps recorded in .deploy-state/, skipped on re-run.
# .env/.deploy-state/ gitignored. Never commit .env.
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")/.."
NONINTERACTIVE=false; CLEAN=false; DRY_RUN=false; SEED_SAMPLE=false; SKIP_FUNCTIONS=false
for arg in "$@"; do
  case "$arg" in
    --yes|-y) NONINTERACTIVE=true ;;
    --clean) CLEAN=true ;;
    --dry-run) DRY_RUN=true ;;
    --seed-sample) SEED_SAMPLE=true ;;
    --skip-functions) SKIP_FUNCTIONS=true ;;
    --execute) : ;;
    -h|--help) sed -n '2,34p' "$0"; exit 0 ;;
    *) echo "ERROR: unknown argument: $arg (try --help)" >&2; exit 2 ;;
  esac
done
FUNCTIONS="otp-send checkout payment-create payment-webhook refund notifications-dispatch sqlite-snapshot-export admin-settings health"
MIGRATIONS="0001_platform_identity.sql 0002_scheduling.sql 0003_clinical.sql 0004_pharmacy.sql 0005_payments.sql 0006_engagement_support.sql 0007_rls_policies.sql 0008_functions.sql 0009_backend_screening_fixes.sql 0010_new_ui_features.sql 0011_app_requests_offline.sql 0012_foundation_auth_helpers.sql 0013_foundation_hardening.sql"
for f in $MIGRATIONS; do
  [ -f "supabase/migrations/$f" ] || { echo "ERROR: migration missing: supabase/migrations/$f" >&2; exit 1; }
done
if [ "$DRY_RUN" = true ]; then
  echo "DRY-RUN plan (nothing changed, no network):"
  [ "$CLEAN" = true ] && echo "  0. --clean: remove .deploy-state/ + supabase/.temp/project-ref (local only; .env kept; DB untouched; purge = scripts/purge.sh --all)"
  echo "  1. load .env (interactive: create from .env.example + nano if missing; --yes: as-is, no generation)"
  echo "  2. generate missing CRON_SHARED_SECRET/SQLITE_SYNC_SHARED_SECRET -> .env (interactive only)"
  echo "  3. Phase 1: auth health + npx supabase link"
  echo "  4. Phase 2: staged db push 0001-0013 (0001-0004, 0005-0008, 0009-0013; trap restores held files)"
  echo "  5. Phase 3: functions deploy: $FUNCTIONS$([ "$SKIP_FUNCTIONS" = true ] && echo ' (SKIPPED)')"
  echo "  6. Phase 4: secrets set from .env (non-empty only, never printed)"
  echo "  7. Phase 5: reference seed twice$([ "$SEED_SAMPLE" = true ] && echo ' + sample seed once')"
  echo "  8. Phase 6: smoke checks + manual checklist; .deploy-state/ markers skip finished steps"
  exit 0
fi
if [ "$CLEAN" = true ]; then
  echo "Cleaning local deploy residues..."
  if [ -d .deploy-state ]; then rm -rf .deploy-state; echo "  removed .deploy-state/"; fi
  if [ -f supabase/.temp/project-ref ]; then rm -f supabase/.temp/project-ref; echo "  removed supabase/.temp/project-ref (will re-link)"; fi
  echo "  kept .env; remote DB untouched (purge: scripts/purge.sh --all)"
fi
TMPDIR="$(mktemp -d)"; HOLD="$TMPDIR/hold"; mkdir -p "$HOLD"
cleanup() { if [ -d "$HOLD" ]; then mv "$HOLD"/*.sql supabase/migrations/ 2>/dev/null || true; fi; rm -rf "$TMPDIR"; }
trap cleanup EXIT
step_done() { [ -f ".deploy-state/$1.done" ]; }
mark_done() { mkdir -p .deploy-state; touch ".deploy-state/$1.done"; }
hold_back() { local f; for f in "$@"; do
  [ -f "supabase/migrations/$f" ] || { echo "ERROR: migration missing: $f" >&2; exit 1; }
  mv "supabase/migrations/$f" "$HOLD"/; done; }
restore_all() { mv "$HOLD"/*.sql supabase/migrations/ 2>/dev/null || true; }
ensure_generated() {
  local var="$1" value="${!1:-}"
  if [ -z "$value" ]; then
    if [ "$NONINTERACTIVE" = true ]; then
      echo "ERROR: $var not set; --yes never generates long-lived secrets." >&2
      echo "Run locally once (saved to .env), copy into CI secrets, retry." >&2; exit 1; fi
    value="$(openssl rand -hex 32)"
    if [ -f .env ]; then grep -v "^$var=" .env > "$TMPDIR/.env.tmp" && mv "$TMPDIR/.env.tmp" .env; fi
    printf "%s='%s'\n" "$var" "$value" >> .env; chmod 600 .env
    export "$var=$value"; echo "  generated $var and saved it to .env"
  fi
}
db_push() { echo "  pushing: $1"
  npx --yes supabase db push --remote --include-all --skip-vault --password "$SUPABASE_DB_PASSWORD"; }
db_push_stage() {
  local label="$1" out rc=0
  out=$(db_push "$label" 2>&1) || rc=$?
  if [ "$rc" -eq 0 ]; then echo "$out"; return 0; fi
  if echo "$out" | grep -q "Remote migration versions not found in local migrations directory"; then
    echo "  NOTE: remote already has later migrations (re-run after --clean); full push."
    restore_all; db_push "all migrations (only pending applied)"
    mark_done "migration-stage-a"; mark_done "migration-stage-b"; mark_done "migration-stage-c"; return 0; fi
  echo "$out" >&2; return "$rc"
}
if [ ! -f .env ]; then
  if [ "$NONINTERACTIVE" = true ]; then echo "No .env — using environment (CI secrets)."
  else
    [ -f .env.example ] || { echo "ERROR: .env.example missing" >&2; exit 1; }
    cp .env.example .env; chmod 600 .env
    echo "Created .env from .env.example. Fill SUPABASE_PROJECT_REF, SUPABASE_ANON_KEY,"
    echo "SUPABASE_SERVICE_ROLE_KEY, SUPABASE_DB_PASSWORD (provider keys may stay blank)."
    EDITOR_CMD="${EDITOR:-nano}"
    command -v "$EDITOR_CMD" >/dev/null 2>&1 || { echo "ERROR: '$EDITOR_CMD' not installed; fill .env by hand, re-run." >&2; exit 1; }
    "$EDITOR_CMD" .env; echo "  OK: .env saved (gitignored — never commit)"
  fi
fi
if [ -f .env ]; then set -a; source .env; set +a; fi
for v in SUPABASE_PROJECT_REF SUPABASE_ANON_KEY SUPABASE_SERVICE_ROLE_KEY SUPABASE_DB_PASSWORD; do
  [ -n "${!v:-}" ] || { echo "ERROR: $v empty in .env/environment." >&2; exit 1; }
done
SUPABASE_URL="${SUPABASE_URL:-https://$SUPABASE_PROJECT_REF.supabase.co}"
export SUPABASE_URL SUPABASE_DB_PASSWORD
echo ""; echo "Deploy careflow-0.1.0-alp to throwaway project: $SUPABASE_PROJECT_REF"
echo "Target: $SUPABASE_URL"
if [ "$NONINTERACTIVE" = true ]; then echo "(--yes: continuing without asking)"
else read -r -p "Continue? [y/N] " answer
  case "$answer" in y|Y) ;; *) echo "Stopped. Nothing changed."; exit 0 ;; esac; fi
for cmd in node npx curl openssl psql; do
  command -v "$cmd" >/dev/null 2>&1 || { echo "ERROR: '$cmd' not installed." >&2; exit 1; }
done
touch .gitignore
for entry in .env .deploy-state/; do grep -qxF "$entry" .gitignore 2>/dev/null || echo "$entry" >> .gitignore; done
echo ""; echo "== Generating missing long-lived secrets (saved to .env) =="
ensure_generated CRON_SHARED_SECRET
ensure_generated SQLITE_SYNC_SHARED_SECRET
echo ""; echo "== Phase 1: checking project =="
code=$(curl -sS -o /dev/null -w "%{http_code}" -H "apikey: $SUPABASE_ANON_KEY" "$SUPABASE_URL/auth/v1/health")
if [ "$code" != "200" ]; then
  echo "ERROR: project did not answer at $SUPABASE_URL (HTTP $code)." >&2
  if [ "$code" = "401" ] || [ "$code" = "403" ]; then echo "Anon key rejected — check SUPABASE_ANON_KEY." >&2; fi
  exit 1; fi
echo "  OK: project reachable"
if [ -f supabase/.temp/project-ref ] && [ "$(cat supabase/.temp/project-ref)" = "$SUPABASE_PROJECT_REF" ]; then
  echo "  OK: CLI already linked"
else echo "Linking CLI..."; npx --yes supabase link --project-ref "$SUPABASE_PROJECT_REF" --skip-pooler; fi
echo ""; echo "== Phase 2: migrations 0001-0013 staged =="
# CLI may require timestamp-prefixed names on some versions; if db push
# rejects 0001_ names rename copies <timestamp>_0001_....sql in order (README).
if ! step_done "migration-stage-a"; then
  hold_back 0005_payments.sql 0006_engagement_support.sql 0007_rls_policies.sql 0008_functions.sql 0009_backend_screening_fixes.sql 0010_new_ui_features.sql 0011_app_requests_offline.sql 0012_foundation_auth_helpers.sql 0013_foundation_hardening.sql
  db_push_stage "0001-0004"; restore_all; mark_done "migration-stage-a"
else echo "  skip stage A"; fi
if ! step_done "migration-stage-b"; then
  hold_back 0009_backend_screening_fixes.sql 0010_new_ui_features.sql 0011_app_requests_offline.sql 0012_foundation_auth_helpers.sql 0013_foundation_hardening.sql
  db_push_stage "0005-0008"; restore_all; mark_done "migration-stage-b"
else echo "  skip stage B"; fi
if ! step_done "migration-stage-c"; then
  db_push_stage "0009-0013"; restore_all; mark_done "migration-stage-c"
else echo "  skip stage C"; fi
if ! step_done "pgrst-reload"; then
  npx --yes supabase db query --remote "NOTIFY pgrst, 'reload schema';" || echo "  NOTE: reload did not run; platform reloads after DDL anyway."
  mark_done "pgrst-reload"; fi
echo ""; echo "== Phase 3: Edge Functions =="
if [ "$SKIP_FUNCTIONS" = true ]; then echo "  skipped (--skip-functions)"
elif ! step_done "functions-deploy"; then npx --yes supabase functions deploy --use-api; mark_done "functions-deploy"
else echo "  skip functions (delete .deploy-state/functions-deploy.done to force)"; fi
echo ""; echo "== Phase 4: secrets from .env (never printed) =="
SECRET_ARGS=("SUPABASE_URL=$SUPABASE_URL" "SUPABASE_ANON_KEY=$SUPABASE_ANON_KEY" "SUPABASE_SERVICE_ROLE_KEY=$SUPABASE_SERVICE_ROLE_KEY" "CRON_SHARED_SECRET=$CRON_SHARED_SECRET" "SQLITE_SYNC_SHARED_SECRET=$SQLITE_SYNC_SHARED_SECRET")
for v in SEND_SMS_HOOK_SECRET WHATSAPP_ACCESS_TOKEN WHATSAPP_PHONE_NUMBER_ID WHATSAPP_OTP_TEMPLATE MSG91_AUTH_KEY MSG91_OTP_TEMPLATE_ID RAZORPAY_KEY_ID RAZORPAY_KEY_SECRET RAZORPAY_WEBHOOK_SECRET ALLOWED_ORIGINS ALLOW_PAYMENT_STUB; do
  if [ -n "${!v:-}" ]; then SECRET_ARGS+=("$v=${!v}"); fi
done
npx --yes supabase secrets set "${SECRET_ARGS[@]}"
echo "  OK: secrets set (${#SECRET_ARGS[@]} names)"
echo ""; echo "== Phase 5: seed reference twice =="
if [ -z "${DATABASE_URL:-}" ]; then
  command -v python3 >/dev/null 2>&1 || { echo "ERROR: set DATABASE_URL in .env (or install python3)." >&2; exit 1; }
  ENC_PW=$(SUPABASE_DB_PASSWORD="$SUPABASE_DB_PASSWORD" python3 -c 'import os,urllib.parse;print(urllib.parse.quote(os.environ["SUPABASE_DB_PASSWORD"],safe=""))')
  DATABASE_URL="postgresql://postgres:${ENC_PW}@db.${SUPABASE_PROJECT_REF}.supabase.co:5432/postgres?sslmode=require"
fi
case "$DATABASE_URL" in *"$SUPABASE_PROJECT_REF"*) : ;; *) echo "ERROR: DATABASE_URL lacks project ref — refusing." >&2; exit 1 ;; esac
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -f seed/0001_seed_reference.sql; echo "  seed run 1 OK"
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -f seed/0001_seed_reference.sql; echo "  seed run 2 OK (idempotent)"
if [ "$SEED_SAMPLE" = true ]; then psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -f seed/0002_seed_sample_mock.sql; echo "  sample seed OK (demo only)"; fi
echo ""; echo "== Phase 6: smoke checks =="
if [ "$SKIP_FUNCTIONS" != true ]; then
  npx --yes supabase functions list > "$TMPDIR/fn-list.txt" 2>&1
  missing=""; for f in $FUNCTIONS; do grep -q "$f" "$TMPDIR/fn-list.txt" || missing="$missing $f"; done
  [ -z "$missing" ] || { echo "FAILED: functions missing:$missing" >&2; exit 1; }
  echo "  OK: all 9 functions live"
  code=$(curl -sS -o /dev/null -w "%{http_code}" -H "apikey: $SUPABASE_ANON_KEY" "$SUPABASE_URL/functions/v1/health")
  [ "$code" = "200" ] || { echo "FAILED: health HTTP $code" >&2; exit 1; }
  echo "  OK: health 200"
fi
code=$(curl -sS -o /dev/null -w "%{http_code}" -X POST -H "apikey: $SUPABASE_ANON_KEY" -H "Content-Type: application/json" -d '{}' "$SUPABASE_URL/rest/v1/rpc/public_settings")
[ "$code" = "200" ] || { echo "FAILED: anon public_settings RPC HTTP $code" >&2; exit 1; }
echo "  OK: anon public_settings RPC 200"
echo ""; echo "================ DEPLOY FINISHED (throwaway) ================"
echo "Manual: 1 Auth phone OTP hook (SEND_SMS_HOOK_SECRET matches dashboard), staff email+password+MFA"
echo "  2 Auth URLs/ALLOWED_ORIGINS  3 Storage buckets/policies (0007)"
echo "  4 Provider keys in .env when live, re-run  5 RLS/concurrency/webhook/restore tests (tests/TEST-PLAN.md)"
echo "Data reset separate+guarded: bash scripts/purge.sh --all"
