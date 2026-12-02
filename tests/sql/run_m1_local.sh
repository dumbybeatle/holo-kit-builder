#!/usr/bin/env bash
# Runs M1 migration + RLS tests on a throwaway local Postgres. Never touches Lovable Cloud.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
D="$(mktemp -d)"; trap 'pg_ctl -D "$D/data" stop -m fast >/dev/null 2>&1 || true; rm -rf "$D"' EXIT
initdb -D "$D/data" -U postgres >/dev/null
pg_ctl -D "$D/data" -o "-k $D -p 54329 -c listen_addresses=''" -l "$D/log" start >/dev/null
run() { env -u PGHOST -u PGUSER -u PGPASSWORD -u PGDATABASE -u PGPORT psql -X -q -v ON_ERROR_STOP=1 -h "$D" -p 54329 -U postgres -d postgres "$@"; }
run -f "$ROOT/tests/sql/m1_supabase_stub.sql"
run -f "$ROOT/supabase/pending/m1_tenancy.sql"
run -f "$ROOT/tests/sql/m1_tenancy_rls.sql"
run -f "$ROOT/supabase/pending/m1_tenancy_rollback.sql"
run -tAc "SELECT count(*) FROM pg_tables WHERE schemaname='public'" | grep -qx 0 && echo "ROLLBACK OK"
