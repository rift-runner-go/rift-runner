#!/usr/bin/env bash
# Rift Runner realms -> Gno.land MAINNET (gnoland-1).
# Deploys the same six realms that are live on the Onyx testnet, under the same deployer address.
# The game itself keeps running on the testnet; mainnet holds the code only (no shop or reward funding).
#
# Usage (inside WSL, in the realms folder):   bash deploy-mainnet.sh            (all six)
#                                             bash deploy-mainnet.sh gnomeshop2 (only the ones named)
#                                             KEEP_TESTS=1 bash deploy-mainnet.sh riftrank4 riftreplay2   (also upload the *_test.gno files, so gno.land shows the tests)
# - It finds the gnokey key whose address is the deployer address below.
# - gnokey asks for your key password once per realm. Never paste your password or recovery phrase anywhere else.
set -euo pipefail
ADDR_WANT="g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4"
REMOTE="https://rpc.gno.land:443"; CHAIN="gnoland-1"
REALMS="${*:-evolution riftrank3 riftreplay riftdrops riftreward2 gnomeshop2}"
cd "$(dirname "$0")"

echo "== 1/5 network check"
NET=$(curl -s "https://rpc.gno.land/status" | tr -d ' \n\r' | grep -o '"network":"[^"]*"' | head -1 || true)
echo "   $NET"
[ "$NET" = "\"network\":\"$CHAIN\"" ] || { echo "STOP: rpc.gno.land is not $CHAIN"; exit 1; }

echo "== 2/5 key"
LINE=$(gnokey list | grep "$ADDR_WANT" | head -1 || true)
[ -n "$LINE" ] || { echo "STOP: no gnokey key with address $ADDR_WANT (run: gnokey list)"; exit 1; }
KEY=$(echo "$LINE" | sed -E 's/^[0-9]+\. *//; s/ .*$//')
echo "   key '$KEY' -> $ADDR_WANT"

echo "== 3/5 balance before"
gnokey query bank/balances/$ADDR_WANT -remote "$REMOTE" 2>&1 | grep -i data || true

echo "== 4/5 tests (nothing is deployed unless every test passes)"
for R in $REALMS; do
  if ! (cd "$R" && gno test . > "/tmp/main-$R-test.log" 2>&1); then tail -30 "/tmp/main-$R-test.log"; echo "STOP: $R tests failed - nothing was deployed"; exit 1; fi
  echo "   $R: tests passed"
done

echo "== 5/5 deploy (code only, test files left out to keep the storage deposit small)"
OUT=/tmp/rift-mainnet; rm -rf "$OUT"; mkdir -p "$OUT"
for R in $REALMS; do
  PKG="gno.land/r/$ADDR_WANT/$R"
  if gnokey query vm/qfile -remote "$REMOTE" -data "$PKG" 2>/dev/null | grep -q "\.gno"; then echo "   $R is already on mainnet - skipping"; continue; fi
  if curl -s "https://gpas.gno.land/?path=$PKG" | grep -q "in review queue\|passed"; then echo "   $R is already deployed and waiting for review - skipping"; continue; fi
  mkdir -p "$OUT/$R"; cp "$R"/*.gno "$OUT/$R/"; [ "${KEEP_TESTS:-0}" = 1 ] || rm -f "$OUT/$R"/*_test.gno
  printf 'module = "%s"\ngno = "0.9"\n' "$PKG" > "$OUT/$R/gnomod.toml"
  echo "   -> $R (password prompt)"
  gnokey maketx addpkg -pkgdir "$OUT/$R" -pkgpath "$PKG" -gas-fee 200000ugnot -gas-wanted 100000000 \
    -broadcast -chainid "$CHAIN" -remote "$REMOTE" "$KEY" || { echo "STOP: $R deploy failed (send Claude the lines above)"; exit 1; }
  sleep 6
done

echo "== check"
for R in $REALMS; do
  PKG="gno.land/r/$ADDR_WANT/$R"
  if gnokey query vm/qfile -remote "$REMOTE" -data "$PKG" 2>/dev/null | grep -q "\.gno"; then echo "   LIVE  https://gno.land/r/$ADDR_WANT/$R"; else echo "   $R: deployed, waiting for review - status: https://gpas.gno.land/?path=$PKG"; fi
done
echo "== balance after"
gnokey query bank/balances/$ADDR_WANT -remote "$REMOTE" 2>&1 | grep -i data || true
echo
echo "Done. Tell Claude: 메인넷 배포했어  (send only the lines above - never passwords or recovery phrases)"
