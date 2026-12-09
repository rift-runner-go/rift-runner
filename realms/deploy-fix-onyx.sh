#!/usr/bin/env bash
# Rift Runner: deploy evolution (clean key), riftrank3, riftreplay (ranked replays) and riftdrops (community drops) if not live yet.
# riftdrops: the key that deploys it becomes its admin.
# Onyx TESTNET (onyx-1) only.   Usage (WSL, inside the realms folder):   bash deploy-fix-onyx.sh gs-onyx-test
# - gnokey asks for your key password. Never paste your recovery phrase or password anywhere else.
set -euo pipefail
KEY="${1:-gs-onyx-test}"
REMOTE="https://rpc.onyx.testnets.gno.land"; CHAIN="onyx-1"
cd "$(dirname "$0")"
NET=$(curl -s "$REMOTE/status" | tr -d ' \n\r' | grep -o '"network":"[^"]*"' | head -1 || true)
[ "$NET" = "\"network\":\"$CHAIN\"" ] || { echo "STOP: not $CHAIN ($NET)"; exit 1; }
ADDR=$(gnokey list | grep -E "\. $KEY " | grep -o 'g1[0-9a-z]\{38\}' | head -1 || true)
[ -n "$ADDR" ] || { echo "STOP: key '$KEY' not found"; exit 1; }
echo "key address: $ADDR"
[ "$ADDR" != "g18c4h2v6pa78pqk2kyvcrm633lty2fxddem4mz6" ] || { echo "STOP: this is the exposed old wallet - do not use it"; exit 1; }
[ "$ADDR" = "g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4" ] || echo "NOTE: the game expects g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4 - tell Claude the address above."

deploy(){ R=$1; PROBE=$2; PKG="gno.land/r/$ADDR/$R"
  echo "== $R"
  printf 'module = "%s"\ngno = "0.9"\n' "$PKG" > "$R/gnomod.toml"
  if ! (cd "$R" && gno test -v . > "/tmp/$R-test.log" 2>&1); then tail -30 "/tmp/$R-test.log"; echo "STOP: $R tests failed - nothing deployed"; exit 1; fi
  echo "   tests passed: $(grep -c '^--- PASS' "/tmp/$R-test.log")"
  if gnokey query vm/qeval -remote "$REMOTE" -data "$PKG.$PROBE" >/dev/null 2>&1; then echo "   already deployed - skipping"; else
    gnokey maketx addpkg -pkgdir "$R" -pkgpath "$PKG" -gas-fee 3000000ugnot -gas-wanted 60000000 -broadcast -chainid "$CHAIN" -remote "$REMOTE" "$KEY"
  fi; }
deploy evolution 'CanEvolve("pulsar_lance",10,"prism_lens",8)'
deploy riftrank3 'Count()'
deploy riftreplay 'Today()'
deploy riftdrops 'Admin()'
echo "== check (10s)"; sleep 10
for P in 'evolution.CanEvolve("pulsar_lance",10,"prism_lens",8)' 'riftrank3.Count()' 'riftreplay.Today()' 'riftdrops.Admin()'; do
  echo "   $P -> $(gnokey query vm/qeval -remote "$REMOTE" -data "gno.land/r/$ADDR/$P" 2>&1 | grep -o '(.*)' | head -1 || echo NOT callable)"; done
echo "Done. Tell Claude: 배포했어 (send only the lines above - never passwords or recovery phrases)"
