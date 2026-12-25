#!/usr/bin/env bash
# deploy.sh -- set up the alp backend on a THROWAWAY Supabase project.
# DRY-RUN BY DEFAULT: prints the plan. Add --execute to actually run.
# Never production, never a project with real patient data.
#
# Usage:
#   SUPABASE_PROJECT_REF=<ref> ./scripts/deploy.sh              # dry-run plan
#   SUPABASE_PROJECT_REF=<ref> ./scripts/deploy.sh --execute    # link, db push,
#                                                               # seed reference,
#                                                               # deploy functions
#   ... --execute --clean     # FIRST purge all data incl. seed (scripts/purge.sh
#                             # guards apply), then deploy fresh
#   ... --execute --seed-sample   # also load sample/mock seed (demo only)
#   ... --execute --skip-functions
#
# Secrets: set beforehand with `supabase secrets set` (names in
# supabase/.env.example, model in SECRETS.md). This script never reads,
# prints, or commits secret values.
set -euo pipefail
cd "$(dirname "$0")/.."

EXECUTE=0; CLEAN=0; SEED_SAMPLE=0; SKIP_FUNCTIONS=0
for arg in "$@"; do
  case "$arg" in
    --execute) EXECUTE=1 ;;
    --clean) CLEAN=1 ;;
    --seed-sample) SEED_SAMPLE=1 ;;
    --skip-functions) SKIP_FUNCTIONS=1 ;;
    -h|--help) sed -n '2,20p' "$0"; exit 0 ;;
    *) echo "unknown arg: $arg (try --help)" >&2; exit 2 ;;
  esac
done
: "${SUPABASE_PROJECT_REF:?set SUPABASE_PROJECT_REF to the throwaway project ref}"

FUNCTIONS="otp-send checkout payment-create payment-webhook refund notifications-dispatch sqlite-snapshot-export admin-settings health"
echo "Target project ref : $SUPABASE_PROJECT_REF"
echo "Plan:"
[ "$CLEAN" = 1 ] && echo "  0. CLEAN: purge all data incl. seed (purge.sh guards + confirmation)"
echo "  1. supabase link --project-ref $SUPABASE_PROJECT_REF"
echo "  2. supabase db push   (migrations 0001-0013 in supabase/migrations/)"
echo "  3. seed reference data (seed/0001_seed_reference.sql via psql DATABASE_URL)"
[ "$SEED_SAMPLE" = 1 ] && echo "     + sample/mock seed (seed/0002_seed_sample_mock.sql)"
[ "$SKIP_FUNCTIONS" = 1 ] || echo "  4. supabase functions deploy: $FUNCTIONS"
echo "  5. health check reminder: GET <project>/functions/v1/health"

if [ "$EXECUTE" != 1 ]; then
  echo "DRY-RUN: nothing deployed. Re-run with --execute."
  exit 0
fi
command -v supabase >/dev/null || { echo "supabase CLI not found: https://supabase.com/docs/guides/cli" >&2; exit 1; }
printf 'Type DEPLOY %s to continue: ' "$SUPABASE_PROJECT_REF"
read -r reply
[ "$reply" = "DEPLOY $SUPABASE_PROJECT_REF" ] || { echo "aborted" >&2; exit 1; }

if [ "$CLEAN" = 1 ]; then
  # purge.sh enforces its own --execute, PURGE_CONFIRM_REF and typed confirm.
  ./scripts/purge.sh --all --execute
fi
supabase link --project-ref "$SUPABASE_PROJECT_REF"
supabase db push
: "${DATABASE_URL:?set DATABASE_URL to apply seed (dashboard direct URI; never commit it)}"
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f seed/0001_seed_reference.sql
if [ "$SEED_SAMPLE" = 1 ]; then
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f seed/0002_seed_sample_mock.sql
fi
if [ "$SKIP_FUNCTIONS" != 1 ]; then
  for fn in $FUNCTIONS; do supabase functions deploy "$fn"; done
fi
echo "Deploy complete. Verify: health function, RLS policies, storage buckets,"
echo "auth providers (phone OTP WhatsApp-first, staff email+password+MFA)."
