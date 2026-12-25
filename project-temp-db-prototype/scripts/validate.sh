#!/usr/bin/env bash
# validate.sh -- local static checks only. No DB, no network, no secrets.
set -euo pipefail
cd "$(dirname "$0")/.."
bash -n scripts/deploy.sh scripts/purge.sh scripts/validate.sh
echo "shell syntax ok"
# Migrations present and ordered 0001..0013
ls supabase/migrations/*.sql | sed 's#.*/##' | sort
test "$(ls supabase/migrations/*.sql | wc -l)" -ge 13
# No secret values: .env.example lines must be NAME= with empty value
for ex in supabase/.env.example .env.example; do
  if grep -Ev '^(#.*|[A-Z0-9_]+=[[:space:]]*)$' "$ex"; then
    echo "FAIL: non-empty value in $ex" >&2; exit 1
  fi
done
grep -qxF '.env' .gitignore && grep -qxF '.deploy-state/' .gitignore && grep -qxF '.purge-state/' .gitignore || { echo 'FAIL: .gitignore missing .env/.deploy-state/' >&2; exit 1; }
bash scripts/deploy.sh --dry-run >/dev/null && bash scripts/deploy.sh --help >/dev/null || { echo 'FAIL: deploy dry-run/help' >&2; exit 1; }
bash scripts/purge.sh --all >/dev/null && bash scripts/purge.sh --help >/dev/null || { echo 'FAIL: purge dry-run/help' >&2; exit 1; }
# Obvious secret patterns in tracked text (names-only references are fine)
if grep -RInE '(sk_live|rzp_live|service_role[[:space:]]*[:=][[:space:]]*eyJ|-----BEGIN [A-Z ]*PRIVATE KEY)' \
     --exclude-dir=raw --exclude=validate.sh . ; then
  echo "FAIL: possible secret value in repo" >&2; exit 1
fi
# 0002 token index must use the immutable IST expression
grep -q "slot_start at time zone 'Asia/Kolkata'" supabase/migrations/0002_scheduling.sql
echo "static checks ok (SQL execution + real-JWT RLS need throwaway project)"
