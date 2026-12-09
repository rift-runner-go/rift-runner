#!/usr/bin/env bash
# GNOME SURVIVAL leaderboard v3 (riftrank3) -> Onyx TESTNET (onyx-1) only.
# Ranking: 1) boss clear time  2) survival time  3) kills + mini-game points. Revived runs can be submitted.
# Usage (inside WSL, in the realms folder):   bash deploy-rank3-onyx.sh gs-onyx-test
# - gnokey asks for your key password once.
# - Never paste your recovery phrase or password anywhere except gnokey's own prompt.
set -euo pipefail
KEY="${1:-gs-onyx-test}"
REMOTE="https://rpc.onyx.testnets.gno.land"; CHAIN="onyx-1"; R=riftrank3
cd "$(dirname "$0")"

echo "== 1/4 network check"
NET=$(curl -s "$REMOTE/status" | tr -d ' \n\r' | grep -o '"network":"[^"]*"' | head -1 || true)
echo "   $NET"
[ "$NET" = "\"network\":\"$CHAIN\"" ] || { echo "STOP: not $CHAIN"; exit 1; }

echo "== 2/4 key address"
ADDR=$(gnokey list | grep -E "\. $KEY " | grep -o 'g1[0-9a-z]\{38\}' | head -1 || true)
[ -n "$ADDR" ] || { echo "STOP: key '$KEY' not found"; exit 1; }
echo "   $ADDR"
[ "$ADDR" = "g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4" ] || echo "   NOTE: the game looks for riftrank3 under g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4 - tell Claude the address above."

echo "== 3/4 tests (nothing is deployed unless every test passes)"
PKG="gno.land/r/$ADDR/$R"
printf 'module = "%s"\ngno = "0.9"\n' "$PKG" > "$R/gnomod.toml"
if ! (cd "$R" && gno test -v . > "/tmp/$R-test.log" 2>&1); then tail -30 "/tmp/$R-test.log"; echo "STOP: $R tests failed - nothing was deployed"; exit 1; fi
echo "   $R: $(grep -c '^--- PASS' "/tmp/$R-test.log") tests passed"

echo "== 4/4 deploy (gnokey will ask for your key password)"
if gnokey query vm/qeval -remote "$REMOTE" -data "$PKG.Count()" >/dev/null 2>&1; then echo "   $R is already deployed - skipping"; else
  gnokey maketx addpkg -pkgdir "$R" -pkgpath "$PKG" -gas-fee 3000000ugnot -gas-wanted 60000000 \
    -broadcast -chainid "$CHAIN" -remote "$REMOTE" "$KEY"
fi
echo "== check (waiting 10s)"
sleep 10
gnokey query vm/qeval -remote "$REMOTE" -data "$PKG.Count()" 2>&1 | grep -E "data|int" | head -1 || echo "   $R: NOT callable yet"
echo
echo "Done. Tell Claude: 랭킹 배포했어  (send only the lines above - never passwords or recovery phrases)"
