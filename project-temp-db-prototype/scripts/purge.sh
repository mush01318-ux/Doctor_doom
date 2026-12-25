#!/usr/bin/env bash
# purge.sh -- clear ALL data (including seed) from the alp Supabase DB.
# DRY-RUN BY DEFAULT. Nothing is deleted without --execute AND typed
# confirmation AND PURGE_CONFIRM_REF matching SUPABASE_PROJECT_REF.
# Throwaway/alpha project only. NEVER run against production / real data.
#
# Usage:
#   SUPABASE_PROJECT_REF=<ref> ./scripts/purge.sh --all            # dry-run: list tables
#   SUPABASE_PROJECT_REF=<ref> PURGE_CONFIRM_REF=<ref> \
#     ./scripts/purge.sh --all --execute                          # truncate public tables
#   ... --all --auth --execute   # also delete auth.users (all logins)
#   ... --all --storage --execute # also delete storage objects (files remain
#                                 # in bucket storage until lifecycle cleanup;
#                                 # metadata rows are removed)
#
# Connection: uses DATABASE_URL if set (direct Postgres URI from dashboard,
# never commit it), else `supabase db` linked project via psql fallback is
# NOT attempted -- set DATABASE_URL explicitly so the target is unambiguous.
set -euo pipefail

ALL=0; EXECUTE=0; AUTH=0; STORAGE=0
for arg in "$@"; do
  case "$arg" in
    --all) ALL=1 ;;
    --execute) EXECUTE=1 ;;
    --auth) AUTH=1 ;;
    --storage) STORAGE=1 ;;
    -h|--help) sed -n '2,20p' "$0"; exit 0 ;;
    *) echo "unknown arg: $arg (try --help)" >&2; exit 2 ;;
  esac
done
[ "$ALL" = 1 ] || { echo "refusing: pass --all to purge everything" >&2; exit 2; }
: "${SUPABASE_PROJECT_REF:?set SUPABASE_PROJECT_REF to the throwaway project ref}"
: "${DATABASE_URL:?set DATABASE_URL (dashboard direct connection URI; never commit it)}"

# Safety: DATABASE_URL must mention the project ref (pooler/direct hostnames do).
case "$DATABASE_URL" in
  *"$SUPABASE_PROJECT_REF"*) : ;;
  *) echo "refusing: DATABASE_URL does not contain SUPABASE_PROJECT_REF=$SUPABASE_PROJECT_REF" >&2; exit 1 ;;
esac

TABLES_SQL="select tablename from pg_tables where schemaname='public' order by tablename"
echo "Target project ref : $SUPABASE_PROJECT_REF"
echo "Public tables: (all tables in schema public, seed included)"
if command -v psql >/dev/null; then
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -Atc "$TABLES_SQL" | sed 's/^/  /' || echo "  (could not list: connection failed)"
fi
[ "$AUTH" = 1 ] && echo "Also: auth.users (ALL logins deleted)"
[ "$STORAGE" = 1 ] && echo "Also: storage.objects metadata (all buckets)"

if [ "$EXECUTE" != 1 ]; then
  echo "DRY-RUN: nothing deleted. Re-run with --execute + PURGE_CONFIRM_REF to purge."
  exit 0
fi
command -v psql >/dev/null || { echo "psql not found" >&2; exit 1; }
[ "${PURGE_CONFIRM_REF:-}" = "$SUPABASE_PROJECT_REF" ] || {
  echo "refusing: set PURGE_CONFIRM_REF=$SUPABASE_PROJECT_REF to confirm" >&2; exit 1; }
printf 'Type PURGE %s to continue: ' "$SUPABASE_PROJECT_REF"
read -r reply
[ "$reply" = "PURGE $SUPABASE_PROJECT_REF" ] || { echo "aborted" >&2; exit 1; }

# One transaction: truncate every public table (seed included), restart
# identities, cascade FKs. Schema, migrations history, RLS, functions stay.
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 <<'SQL'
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
if [ "$STORAGE" = 1 ]; then
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -c "delete from storage.objects;"
fi
if [ "$AUTH" = 1 ]; then
  # public.users FK is ON DELETE RESTRICT; public tables already truncated.
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -c "delete from auth.users;"
fi
echo "Purge complete. Re-seed with seed/0001_seed_reference.sql if wanted."
