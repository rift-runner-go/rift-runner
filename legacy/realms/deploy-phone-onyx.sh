#!/usr/bin/env bash
# GNOME SURVIVAL v2 realms (phone delegate keys): gnomeshop2, riftrank2, riftreward2 -> Onyx TESTNET (onyx-1) only.
# Usage (inside WSL, in the realms folder):   bash deploy-phone-onyx.sh gs-onyx-test [reward pool GNOT, default 50]
# - gnokey asks for your key password 4 times (3 deploys + 1 reward pool funding).
# - Never paste your recovery phrase or password anywhere except gnokey's own prompt.
set -euo pipefail
KEY="${1:-gs-onyx-test}"; POOL="${2:-50}"
REMOTE="https://rpc.onyx.testnets.gno.land"; CHAIN="onyx-1"
cd "$(dirname "$0")"

echo "== 1/4 network check"
NET=$(curl -s "$REMOTE/status" | tr -d ' \n\r' | grep -o '"network":"[^"]*"' | head -1 || true)
echo "   $NET"
[ "$NET" = "\"network\":\"$CHAIN\"" ] || { echo "STOP: not $CHAIN"; exit 1; }

echo "== 2/4 key address"
ADDR=$(gnokey list | grep -E "\. $KEY " | grep -o 'g1[0-9a-z]\{38\}' | head -1 || true)
[ -n "$ADDR" ] || { echo "STOP: key '$KEY' not found"; exit 1; }
echo "   $ADDR"

echo "== 3/4 tests for all three realms (nothing is deployed unless every test passes)"
for R in gnomeshop2 riftrank2 riftreward2; do
  PKG="gno.land/r/$ADDR/$R"
  printf 'module = "%s"\ngno = "0.9"\n' "$PKG" > "$R/gnomod.toml"
  if ! (cd "$R" && gno test -v . > "/tmp/$R-test.log" 2>&1); then tail -25 "/tmp/$R-test.log"; echo "STOP: $R tests failed - nothing was deployed"; exit 1; fi
  echo "   $R: $(grep -c '^--- PASS' "/tmp/$R-test.log") tests passed"
done

echo "== 4/4 deploy (gnokey will ask for your key password each time)"
for R in gnomeshop2 riftrank2 riftreward2; do
  PKG="gno.land/r/$ADDR/$R"
  if gnokey query vm/qeval -remote "$REMOTE" -data "$PKG.PhoneOf(\"x\")" >/dev/null 2>&1; then echo "   $R is already deployed - skipping"; continue; fi
  echo "   deploying $PKG"
  gnokey maketx addpkg -pkgdir "$R" -pkgpath "$PKG" -gas-fee 3000000ugnot -gas-wanted 60000000 \
    -broadcast -chainid "$CHAIN" -remote "$REMOTE" "$KEY"
  sleep 6
done

echo "== reward pool: sending $POOL test GNOT to riftreward2"
echo "   (waiting 25s so the node has the new realm ready)"; sleep 25
gnokey maketx call -pkgpath "gno.land/r/$ADDR/riftreward2" -func Fund -send "${POOL}000000ugnot" \
  -gas-fee 1000000ugnot -gas-wanted 20000000 -broadcast -chainid "$CHAIN" -remote "$REMOTE" "$KEY"

echo "== check (waiting 8s; three lines with values mean all three are callable)"
sleep 8
for R in gnomeshop2 riftrank2 riftreward2; do
  gnokey query vm/qeval -remote "$REMOTE" -data "gno.land/r/$ADDR/$R.PhoneOf(\"x\")" 2>&1 | grep -E "data|string" | head -1 || echo "   $R: NOT callable yet"
done
gnokey query vm/qeval -remote "$REMOTE" -data "gno.land/r/$ADDR/riftreward2.Pool()" 2>&1 | grep -E "data|int64" | head -1 || true
echo
echo "Done. Tell Claude: 배포했어  (send only the lines above - never passwords or recovery phrases)"
