#!/usr/bin/env bash
# Runs M1 migration + RLS tests + rollback on a throwaway local Postgres.
# Never touches Lovable Cloud: all PG* env vars are cleared and only a private unix socket is used.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
for b in initdb pg_ctl psql; do
  command -v "$b" >/dev/null || { echo "SKIPPED: '$b' not found; PostgreSQL binaries are required. Tests NOT run." >&2; exit 2; }
done
D="$(mktemp -d)"; chmod 0777 "$D"
AS=()  # Postgres refuses to run as root; drop to an unprivileged user when needed.
if [ "$(id -u)" = 0 ]; then
  command -v runuser >/dev/null || { echo "SKIPPED: running as root without runuser. Tests NOT run." >&2; exit 2; }
  AS=(runuser -u nobody --)
fi
cleanup() { "${AS[@]}" env -i PATH="$PATH" pg_ctl -D "$D/data" stop -m fast >/dev/null 2>&1 || true; rm -rf "$D"; }
trap cleanup EXIT
PORT="$(python3 -c 'import socket;s=socket.socket();s.bind(("127.0.0.1",0));print(s.getsockname()[1]);s.close()' 2>/dev/null || echo $((40000 + RANDOM % 20000)))"
pg() { "${AS[@]}" env -i PATH="$PATH" HOME="$D" "$@"; }
pg initdb -D "$D/data" -U postgres -A trust >"$D/initdb.log" 2>&1 || { cat "$D/initdb.log" >&2; echo "FAILED: initdb" >&2; exit 1; }
pg pg_ctl -D "$D/data" -w -o "-k $D -p $PORT -c listen_addresses=''" -l "$D/server.log" start >/dev/null || { cat "$D/server.log" >&2; echo "FAILED: server start" >&2; exit 1; }
run() { pg psql -X -q -v ON_ERROR_STOP=1 -h "$D" -p "$PORT" -U postgres -d postgres "$@"; }
run -f "$ROOT/tests/sql/m1_supabase_stub.sql"
run -f "$ROOT/supabase/pending/m1_tenancy.sql"
run -f "$ROOT/tests/sql/m1_tenancy_rls.sql"
run -f "$ROOT/supabase/pending/m1_tenancy_rollback.sql"
left="$(run -tAc "SELECT count(*) FROM pg_tables WHERE schemaname='public'")"
fns="$(run -tAc "SELECT count(*) FROM pg_proc WHERE pronamespace='public'::regnamespace")"
[ "$left" = 0 ] && [ "$fns" = 0 ] || { echo "FAILED: rollback left $left tables, $fns functions" >&2; exit 1; }
echo "ROLLBACK OK"
