# Rift Runner realms

All six realms below are deployed on the **Gno.land Onyx testnet (chain `onyx-1`)** by `g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4`.
The `.gno` files in each folder are byte-for-byte the code that is live on chain (checked on 2026-12-12 against each realm's `$download` on gnoweb).

| Realm | Live on testnet | What it does |
|---|---|---|
| `evolution` | [gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/evolution](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/evolution) | weapon evolution rules |
| `gnomeshop2` | [gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/gnomeshop2](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/gnomeshop2) | test-GNOT hull shop, wallet saves, phone keys |
| `riftrank3` | [gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank3](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank3) | leaderboard |
| `riftreplay` | [gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreplay](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreplay) | ranked run with replay check |
| `riftdrops` | [gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftdrops](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftdrops) | limited community coupon drops |
| `riftreward2` | [gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreward2](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreward2) | capped play rewards |

**Next versions (code and tests ready, deployed after judging):** `riftrank4` and `riftreplay2` are `riftrank3` / `riftreplay` plus an on-chain boss-time floor (a boss clear before 13:00, when the boss first appears, is rejected) and page text that no longer says "testnet".

Each folder has its own `*_test.gno` tests. Run them inside the folder: `cd realms/<name> && gno test -v .` (41 tests in the six live realms, plus the next versions). The mainnet packages leave the test files out to keep the storage deposit small, so the tests live only here.

Older versions that the game no longer uses are kept in [`legacy/realms`](../legacy/realms) for history only.
