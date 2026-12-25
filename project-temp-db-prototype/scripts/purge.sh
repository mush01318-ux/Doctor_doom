#!/usr/bin/env bash
# ============================================================================
# purge.sh — clear ALL data (incl. seed) from throwaway alp Supabase DB.
# Same structure as deploy.sh (.env-driven, phases, step markers);
# structure adapted from user-supplied example, no data/values copied.
# DRY-RUN BY DEFAULT. Separate from deploy.sh --clean (local only).
# Never production, never real patient data. Schema/migrations/RLS/
# functions stay; only rows are deleted.
#
# Usage:
#   bash scripts/purge.sh --all                 dry-run (default): plan
#                                               + table list if reachable
#   bash scripts/purge.sh --all --execute       interactive: typed
#                                               "PURGE <ref>" confirmation
#   bash scripts/purge.sh --all --execute --yes CI/non-interactive: no
#                                               prompts, no .env creation;
#                                               requires PURGE_CONFIRM_REF=<ref>
#                                               AND PURGE_CONFIRM="PURGE <ref>"
#                                               in .env/environment
#   bash scripts/purge.sh --all --auth --execute     + delete auth.users
#   bash scripts/purge.sh --all --storage --execute  + storage.objects rows
#   bash scripts/purge.sh --clean               LOCAL state only
#                                               (.purge-state/, CLI link
#                                               marker); .env/DB untouched.
#                                               Needed to purge again after
#                                               a completed purge (markers).
#
# Phases: 1 target checks (ref, DATABASE_URL contains ref, reachable,
# table inventory) · 2 confirmation · 3 truncate public tables ·
# 4 storage (opt-in) · 5 auth (opt-in) · 6 verify zero rows + checklist.
# Markers in .purge-state/ let a failed purge resume without redoing
# finished phases; they also block accidental re-purge until --clean.
# .env/.purge-state/ gitignored. Never commit .env.
# ============================================================================
set -euo pipefail
cd "$(dirname "$0")/.."
ALL=false; EXECUTE=false; YES=false; CLEAN=false; AUTH=false; STORAGE=false
for arg in "$@"; do
  case "$arg" in
    --all) ALL=true ;;
    --execute) EXECUTE=true ;;
    --yes|-y) YES=true ;;
    --clean) CLEAN=true ;;
    --auth) AUTH=true ;;
    --storage) STORAGE=true ;;
    --dry-run) EXECUTE=false ;;
    -h|--help) sed -n '2,36p' "$0"; exit 0 ;;
    *) echo "ERROR: unknown argument: $arg (try --help)" >&2; exit 2 ;;
  esac
done
if [ "$CLEAN" = true ] && [ "$ALL" != true ] && [ "$EXECUTE" != true ]; then
  echo "Cleaning local purge state..."
  if [ -d .purge-state ]; then rm -rf .purge-state; echo "  removed .purge-state/"; fi
  if [ -f supabase/.temp/project-ref ]; then rm -f supabase/.temp/project-ref; echo "  removed supabase/.temp/project-ref"; fi
  echo "  kept .env; DB untouched"; exit 0
fi
[ "$ALL" = true ] || { echo "refusing: pass --all to purge everything (or --clean for local state)" >&2; exit 2; }
if [ "$CLEAN" = true ]; then
  if [ -d .purge-state ]; then rm -rf .purge-state; echo "  --clean: removed .purge-state/ (local only)"; fi
  if [ -f supabase/.temp/project-ref ]; then rm -f supabase/.temp/project-ref; echo "  --clean: removed CLI link marker"; fi
  echo "  --clean: kept .env; DB untouched by clean itself"
fi
step_done() { [ -f ".purge-state/$1.done" ]; }
mark_done() { mkdir -p .purge-state; printf '%s %s\n' "$SUPABASE_PROJECT_REF" "$(date -u +%FT%TZ)" > ".purge-state/$1.done"; }

# --- .env (same pattern as deploy.sh) ---------------------------------------
if [ ! -f .env ] && [ "$EXECUTE" = true ] && [ "$YES" != true ]; then
  [ -f .env.example ] || { echo "ERROR: .env.example missing" >&2; exit 1; }
  cp .env.example .env; chmod 600 .env
  echo "Created .env from .env.example. Fill SUPABASE_PROJECT_REF +"
  echo "SUPABASE_DB_PASSWORD (or DATABASE_URL) + PURGE_CONFIRM_REF."
  EDITOR_CMD="${EDITOR:-nano}"
  command -v "$EDITOR_CMD" >/dev/null 2>&1 || { echo "ERROR: '$EDITOR_CMD' not installed; fill .env by hand." >&2; exit 1; }
  "$EDITOR_CMD" .env
fi
if [ -f .env ]; then set -a; source .env; set +a; fi
touch .gitignore
for entry in .env .purge-state/ .deploy-state/; do
  grep -qxF "$entry" .gitignore 2>/dev/null || echo "$entry" >> .gitignore
done

if [ -z "${SUPABASE_PROJECT_REF:-}" ]; then
  if [ "$EXECUTE" != true ]; then
    echo "DRY-RUN plan: set SUPABASE_PROJECT_REF (+ SUPABASE_DB_PASSWORD or"
    echo "DATABASE_URL) in .env, then: bash scripts/purge.sh --all"
    echo "Phases: 1 checks/inventory · 2 confirmation · 3 truncate public"
    echo "  4 storage (opt-in) · 5 auth (opt-in) · 6 verify zero rows"
    echo "Nothing deleted."; exit 0
  fi
  echo "ERROR: SUPABASE_PROJECT_REF empty in .env/environment." >&2; exit 1
fi
if [ -z "${DATABASE_URL:-}" ] && [ -n "${SUPABASE_DB_PASSWORD:-}" ]; then
  command -v python3 >/dev/null 2>&1 || { echo "ERROR: set DATABASE_URL (or install python3 to derive)." >&2; exit 1; }
  ENC_PW=$(SUPABASE_DB_PASSWORD="$SUPABASE_DB_PASSWORD" python3 -c 'import os,urllib.parse;print(urllib.parse.quote(os.environ["SUPABASE_DB_PASSWORD"],safe=""))')
  DATABASE_URL="postgresql://postgres:${ENC_PW}@db.${SUPABASE_PROJECT_REF}.supabase.co:5432/postgres?sslmode=require"
fi
[ -n "${DATABASE_URL:-}" ] || { echo "ERROR: DATABASE_URL or SUPABASE_DB_PASSWORD required." >&2; exit 1; }
case "$DATABASE_URL" in *"$SUPABASE_PROJECT_REF"*) : ;;
  *) echo "refusing: DATABASE_URL does not contain SUPABASE_PROJECT_REF" >&2; exit 1 ;; esac
command -v psql >/dev/null 2>&1 || { echo "ERROR: psql not installed." >&2; exit 1; }

echo "== Phase 1: target checks =="
echo "Target project ref : $SUPABASE_PROJECT_REF (throwaway only)"
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -Atqc "select 'reachable: '||current_database()" || {
  echo "ERROR: DB not reachable with DATABASE_URL." >&2; exit 1; }
echo "Public tables (all truncated incl. seed):"
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -Atqc \
  "select '  '||tablename from pg_tables where schemaname='public' order by tablename"
[ "$STORAGE" = true ] && echo "Also: storage.objects metadata (all buckets; files until lifecycle cleanup)"
[ "$AUTH" = true ] && echo "Also: auth.users (ALL logins deleted)"
if [ "$EXECUTE" != true ]; then
  echo "DRY-RUN: nothing deleted. Execute: bash scripts/purge.sh --all --execute"
  echo "  CI: add --yes with PURGE_CONFIRM_REF=<ref> and PURGE_CONFIRM=\"PURGE <ref>\""
  exit 0
fi
if step_done "verify"; then
  echo "refusing: purge already completed for this state (.purge-state/)."
  echo "Re-seeded and sure? Run: bash scripts/purge.sh --clean  then purge again." >&2; exit 1
fi

echo ""; echo "== Phase 2: confirmation =="
[ "${PURGE_CONFIRM_REF:-}" = "$SUPABASE_PROJECT_REF" ] || {
  echo "refusing: set PURGE_CONFIRM_REF=$SUPABASE_PROJECT_REF in .env/environment." >&2; exit 1; }
if [ "$YES" = true ]; then
  [ "${PURGE_CONFIRM:-}" = "PURGE $SUPABASE_PROJECT_REF" ] || {
    echo "refusing: --yes requires PURGE_CONFIRM=\"PURGE $SUPABASE_PROJECT_REF\"." >&2; exit 1; }
  echo "  OK: non-interactive confirmation matched"
else
  printf 'Type PURGE %s to continue: ' "$SUPABASE_PROJECT_REF"; read -r reply
  [ "$reply" = "PURGE $SUPABASE_PROJECT_REF" ] || { echo "aborted" >&2; exit 1; }
fi

echo ""; echo "== Phase 3: truncate public tables =="
if ! step_done "truncate-public"; then
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -q <<'SQL'
begin;
do $$
declare stmt text;
begin
  select 'truncate table ' || string_agg(format('public.%I', tablename), ', ')
         || ' restart identity cascade'
    into stmt from pg_tables where schemaname = 'public';
  if stmt is not null then execute stmt; end if;
end $$;
commit;
SQL
  mark_done "truncate-public"; echo "  OK: public tables truncated (seed included)"
else echo "  skip (marker)"; fi

echo ""; echo "== Phase 4: storage =="
if [ "$STORAGE" = true ] && ! step_done "storage"; then
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -c "delete from storage.objects;"
  mark_done "storage"; echo "  OK: storage.objects metadata deleted"
else echo "  skip$([ "$STORAGE" = true ] && echo ' (marker)' || echo ' (not requested)')"; fi

echo ""; echo "== Phase 5: auth =="
if [ "$AUTH" = true ] && ! step_done "auth"; then
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -c "delete from auth.users;"
  mark_done "auth"; echo "  OK: auth.users deleted"
else echo "  skip$([ "$AUTH" = true ] && echo ' (marker)' || echo ' (not requested)')"; fi

echo ""; echo "== Phase 6: verify =="
REMAINING=$(psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -Atqc "
select coalesce(sum((xpath('/row/c/text()',
  query_to_xml(format('select count(*) as c from public.%I', tablename),
  false, true, '')))[1]::text::bigint),0)
from pg_tables where schemaname='public';")
echo "  public rows remaining: $REMAINING"
[ "$REMAINING" = "0" ] || { echo "FAILED: rows remain after purge." >&2; exit 1; }
mark_done "verify"
echo ""; echo "================ PURGE FINISHED ================"
echo "Schema/migrations/RLS/functions intact. Re-seed: bash scripts/deploy.sh"
echo "(deploy step markers may skip seed — seed runs every deploy; or psql"
echo " seed/0001_seed_reference.sql). Purge again later: purge.sh --clean first."
