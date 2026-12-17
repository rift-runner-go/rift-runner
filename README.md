# Rift Runner

> **v2 realms (live on mainnet since 2026-12-16 UTC, passed GPAS):** [`riftrank4`](https://gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank4) · [`riftreplay2`](https://gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreplay2) · [`gnomeshop3`](https://gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/gnomeshop3) (deployer `g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4`). Source and tests are deployed together, so gno.land shows the `*_test.gno` files too.
>
> | Realm | What it does | Tests |
> |---|---|---|
> | [`riftrank4`](realms/riftrank4) | Ranking board **and the weekly prize on chain**: anyone funds the week (`FundWeek`), the realm keeps each wallet's best run of the week, anyone can `Challenge` a run, the admin can `Void` one only until 24 h after the week ends (reason shown on the page), then **anyone calls `Payout`** and the realm pays the top 10 (25/20/15/10/7.5/7.5/5/5/2.5/2.5 %). Boss time must be 13:00 or later (the boss appears at 780 s). | 13 |
> | [`riftreplay2`](realms/riftreplay2) | Daily seed made on chain; `StartRun` → `SubmitRanked`. The replay must **start** with the day's seed header and its result block (`"res"`) must equal the submitted time, kills, boss time and win flag, so the stored replay is bound to the score. The tick-by-tick re-run is done in the browser (**Check**); if it disagrees, anyone `Challenge`s and the admin can `Void` within 7 days, in public. | 12 |
> | [`gnomeshop3`](realms/gnomeshop3) | Account shop: deposit / buy / revive, daily attendance, locked rewards that never unlock to cash, wallet saves, phone-key link. Same rules as `gnomeshop2`, network-neutral page text. | 11 |
> | [`riftdrops`](https://gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftdrops) | Community coupon drops (unchanged, already on mainnet) | 5 |
>
> **How to check it yourself:** `cd realms/<name> && gno test -v .` for each folder; `realms/deploy-mainnet.sh` refuses to deploy unless all tests pass. Attack cases are tests: boss time 1 s is rejected, a seed placed anywhere but the header is rejected, a score that differs from its replay's result is rejected, payout before the dispute window is refused, a voided run drops out of the payout.
>
> **Old versions (kept on mainnet because deployed Gno code cannot be changed or deleted; the game no longer uses them once v2 is live):** `riftrank3`, `riftreplay`, `gnomeshop2` (their pages still show the old testnet wording), `riftreward2` (retired: it paid per run from a pool and could be farmed without playing; it has no admin withdraw, so its ~20 GNOT stays there and the game stops calling it — the weekly prize in `riftrank4` replaces it), `evolution` (a 23-line pure rule, dropped from the flagship list).
>
> **Two builds:** https://rift-runner-go.vercel.app/ is the Onyx testnet build (free test GNOT, default) and https://rift-runner-go.vercel.app/mainnet is the mainnet build (real GNOT). Mainnet has a **weekly ranking**: it ends every Sunday 22:00 KST. The first week (ends 2026-12-20) runs on `riftrank3` and is paid by the admin after the count (each entry is checked against its on-chain `Submit` transaction by `api/weekly.js`, which also rejects a boss time under 13:00). From the week after `riftrank4` is live, the prize is held and paid by the realm. Mirror: add `?net=main` for mainnet.
>
> **Deployment (Gno.land Onyx testnet, deployer `g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4`)**: [evolution](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/evolution) · [gnomeshop2](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/gnomeshop2) · [riftrank3](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank3) · [riftreplay](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreplay) · [riftdrops](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftdrops) · [riftreward2](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreward2) — source in [`realms/`](realms/).


**Play now:** https://rift-runner-go.vercel.app/ · mirror: https://rift-runner-go.github.io/rift-runner/ · Telegram: https://t.me/RiftRunnerGameBot/play (desktop and mobile browsers, Korean / English)

**Demo video (2 min 32 s, English narration + Korean/English subtitles):** https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/d5e81023-c8a1-4037-8265-a0780a59aa87.mp4

**How-to-play guide (1 min 14 s):** https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/3d2a4c54-f593-4e61-bf73-86fb9ace93a5.mp4 · picture guide (PDF, 11 pages): https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/7587a784-52d7-48a0-887c-23e09411a276.pdf · also in the game: **🎬 Guide video** on the home screen

A rift has torn open across space, and the Hollow Legion is pouring through. You are the last **Rift Runner** of the gnome fleet. Survive the swarm, evolve your weapons, follow the beacon route, take down the system boss at 13:00, and hold out until the Terminators arrive at 20:00.

Built for the **Gnome Tavern Hackathon** (Gno.land × DoraHacks).

> ### ⏱ 30-second summary for judges
> - **Play with no wallet, no install** — a full survivors-style shooter (6 systems, bosses, evolutions, mini-games, 15 original tracks). Wallet only when you want trust.
> - **Ranked Rift — replay-verified scores.** Same daily seed for everyone, fixed 60-tick simulation. The score is stored on-chain *with its full input recording*; anyone presses **Check** and the browser re-runs the run tick by tick and must land on the same time and kills. The realm checks the day's seed header, that the replay's result equals the submitted score, that the run was opened on-chain and that the claimed time fits real chain time; disputes are public. Realm: [`realms/riftreplay2`](./realms/riftreplay2) · in game: `?ranked=1`.
> - **GA coupon drops** — any community admin can run limited coupons by type (**🍗 chicken**, **☕ coffee**, each with its own **period and number of pieces**, released evenly over the period, one coupon per run at most, only for players who linked wallet + Google) from one admin page: total supply and **one per person** (optional verified wallets: Telegram ID / phone checked off-chain, only a keyed hash on-chain) are enforced by the realm, so once they are gone nothing more drops. G stays a game balance with **no withdraw function** and a **daily farming cap of 3 G** (30 G coins, resets at midnight KST); cash-out only happens if the admin opens it and pays from the admin's own wallet. [`realms/riftdrops`](./realms/riftdrops) · [COMMUNITY.md](./COMMUNITY.md)
> - **Play anywhere** — browser, Telegram Mini App (`t.me/RiftRunnerGameBot/play`), and TV / PC with a **gamepad** (A fire-confirm, X grenade, Y map, START pause; big-UI mode for TVs).
> - **Ranking without extra steps** — guests are not ranked; with a wallet connected, every normal run is opened and submitted to the on-chain board (`riftrank4`, or `riftrank3` until v2 is live) automatically. Linking only Google creates a game wallet for you, backed up to that Google account's app folder; a step-by-step **🚰 Test GNOT** guide (menu bar and pre-flight checklist) covers the free faucet for fees. A live TOP-10 ticker runs across the home screen, and **🏅 Check my rank** shows your place.
> - **Coupon exchange with abuse checks** — winners file an exchange request (Telegram handle, phone, wallet, consent) that is stored off-chain and accepted only if the realm shows a real claim; the admin sees a spreadsheet with rows sharing an IP, device, Google account, phone or Telegram marked red.
> - **Locked save files** — an exported save opens only with the same wallet, Google account and PIN, so shared files cannot be used to climb the board.
> - **Built to be replayed** — smart auto-upgrade cuts level-up interruptions by about 40%, a 7-minute Quick sortie starts mid-run, mid-run events (gold shower, rift surge, emergency supply) break up minutes 8–12, and the result screen shows the next hull to unlock. A support ship helps a little in the first 3 minutes of sector 1, each commander triggers a 1:1 duel in a ring, and every sector has its own trait and event order.
> - **Phone-friendly update (Dec 10, from real iPhone/Android feedback)** — lighter on battery and heat (battle capped at 60 fps, the home screen barely redraws, glow animations and blur effects off on phones, lower starting resolution), no more flickering text or jumping layout on the home screen, hull cards that no longer get cut off, a clear 3-way auto-upgrade choice (always ask / every 30 s / always auto) that never loops on the "replace gear" window, beacon guidance paused during commander duels, a faster 2nd drone and a 3rd drone that splits in three, and the race / Tetris / meteor field now come in a random order each run (ranked runs keep one fixed order).
> - **One-click game wallet** — create a 12-word wallet in the browser in one tap (or install Adena); phone keys can sign for a PC wallet.
> - **Also on-chain:** account shop + wallet saves with locked rewards (`gnomeshop3`), ranking board with the weekly prize held and paid by the realm (`riftrank4`).
> - **Where to look:** [`/realms`](./realms) (`gno test` in each folder; the v2 realms are deployed with their tests), the **⛓ On-chain** tab in the game, demo video above.

## What the game is

A survivors-style shooter built with plain HTML5 canvas and JavaScript. It needs no install and no build step.

- **6 star systems**, each with its own map, music, and boss
- **Weapons and accessories:** carry up to 6 weapons and 7 accessories, each accessory paired with a weapon
- **Free weapon evolution:** max out a weapon together with its matching accessory, then open a treasure chest to evolve it
- **Beacon route:** follow a glowing route across the map; each beacon opens a random task (recover energy cells, tag drones, hold a zone, hunt marked elites) and lighting beacons back-to-back builds a **route chain** bonus
- **Tension every minute:** a 10-second **horde wave** every minute, and every 5 minutes a new **phase** with new enemy types, a darker sector and faster music
- **Rift Pacts:** at 3:00, 7:00 and 11:00 the rift offers three deals — each boon comes with a price (e.g. +30% damage / −25% max HP), or refuse
- **Gold Runner:** a rare treasure thief that flees dropping coins; catch it within 26 s for a gold-and-vault burst
- **Events:** monster nests, commanders with their own skills, escort freighters, meteor fields, hidden rift sectors, jackpot vaults, and a laser-firing system boss
- **Mini-games that change by stage:** a vertical monster race (6 courses, each with its own rivals, track shape and obstacle mix), a meteor field (rocks that fly straight, weave, hunt you, split or slide by stage) and a 1:1 Tetris duel (a different rival and rule each stage: ion-storm garbage, abyss plunges, crystal rows, faster drops)
- **Original soundtrack:** 15 tracks (6 maps, 6 bosses, hangar, ending, game over) and 84 sound effects for weapons, monsters, bosses, chests, evolution, beacons and meteors
- **Meta progression:** hangar of 25+ ships, maintenance shop, daily missions, pilot ranks, grenades, **race-your-best** pace tracking, the **Daily Rift** (a seeded run with two fixed pacts), and a **Rift Codex** of pacts that unlocks ship trails
- **Mobile:** fullscreen landscape mode, touch joystick, and an adjustable battle camera
- **Saves:** local save with JSON export and import

## How Gno.land is used

Gno.land runs the parts of the game where **trust matters**: evolution rules, the account shop, wallet saves, and the leaderboard. The game itself is fully playable without a wallet. All on-chain code lives in [`/realms`](./realms). In the game, open the **⛓ On-chain** tab to see each realm's live status.

```mermaid
flowchart LR
  P[Player · browser] -->|play, no wallet needed| G[Rift Runner<br/>HTML5 canvas]
  G -->|public RPC query| E[(evolution realm<br/>evolution rules)]
  G -->|Adena wallet tx| S[(gnomeshop realm<br/>deposit · buy · revive · Save)]
  G -->|Adena wallet tx| R[(gnomerank realm<br/>best run per wallet)]
  S -->|SaveOf / Owns| G
  R -->|Top / RankOf| G
  subgraph Onyx testnet · onyx-1
    E
    S
    R
  end
```

| Realm (Onyx testnet) | What it does | Live |
|---|---|---|
| [`.../evolution`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/evolution) | Evolution rule check (pure function, no admin, no state). The game reads it through a public RPC query before it allows the first blueprint evolution. | ✅ deployed (clean deployer key) |
| [`.../gnomeshop`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/gnomeshop) | Account shop: test-GNOT deposit/withdraw, special ship purchase (`Buy`, `Owns`), revive tokens, attendance, and **wallet save** (`Save` / `SaveOf`, each address stores its own save). 1 G = 1,000,000 ugnot. | ✅ deployed · deposit and purchase tested on-chain |
| [`.../riftrank`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank) | Leaderboard v2: runs opened on-chain (`StartRun`), results checked against chain time (`Submit`), best run per wallet (`Top`, `RankOf`). | see in-game ⛓ tab |
| [`.../riftreward`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreward) | Testnet reward pool: `StartRun` → `Claim` (capped by chain time, per-run cap, per-wallet weekly cap, global weekly pool) → `Withdraw` test GNOT above a threshold. Testnet GNOT only, no cash value. | ✅ deployed · pool funded with 150 test GNOT |
| [`.../gnomeshop2`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/gnomeshop2) · [`riftrank2`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank2) · [`riftreward2`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreward2) | v2 of the shop, leaderboard and reward pool with **phone keys**: the owner wallet links one phone key (`Link` / `Unlink`); the phone key plays on the owner's account but cannot withdraw. | ✅ deployed |
| [`.../gnomerank`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/gnomerank) | Leaderboard v1 (fallback): best run per wallet. | ✅ deployed |
| [`.../riftrank3`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank3) | Leaderboard v3: runs opened on-chain, chain-time checks, phone-key accounts. | ✅ deployed |
| [`.../riftreplay`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreplay) | **Ranked Rift**: daily seed derived on-chain (`SeedOf`), `StartRun` → `SubmitRanked` stores the score *with its full replay*; `Top`, `ReplayOf`, `Days`. Anyone can re-run a replay in the game to reproduce the score. | ✅ deployed |
| [`.../riftdrops`](https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftdrops) | **Community drops**: admin-defined limited rewards (supply cap, one per address/person, optional verified wallets with only a keyed hash on-chain), claim list + delivery marks, G with no withdraw function and admin-paid cash-out. See [COMMUNITY.md](./COMMUNITY.md). | ✅ deployed |

- **Wallet:** [Adena](https://adena.app) is a browser extension, so wallet features work in desktop Chrome. On phones the game runs fully without a wallet.
- **Connect your phone (📱 button in the top bar):** phones have no Adena, so each phone gets its own key. The PC wallet signs `gnomeshop2.Link(phone)` once; after that the phone signs its own game transactions on the owner's account. A phone key **can never withdraw**, and the owner can `Unlink` at any time. The key lives in the phone browser and can be backed up to the player's own Google Drive (app data folder), encrypted with a PIN (PBKDF2-SHA256 + AES-GCM), so clearing the browser does not lose it. The PC keeps showing the pairing QR until the phone is linked.
- **Safety:** the default build uses Onyx test GNOT only (no cash value). The separate mainnet build (`/mainnet`) uses real GNOT only for the weekly ranking prize, which the admin pays by hand after checking the top entries.
- **Honesty:** the game never shows a local calculation or a failed query as an on-chain success. Every write waits until the chain confirms it.
- **Leaderboard v2 (`riftrank`):** with *On-chain ranking run* on, the game opens the run on-chain (`StartRun`) at launch. `Submit` is rejected if the claimed survival time is longer than the real chain time (+30 s) or the kill count is impossible. It is not full anti-cheat (the client still reports the score), but it blocks the easy fakes. If `riftrank` is not deployed, the game falls back to v1 `gnomerank`.

## Known limits (honest notes)

- **The score is still produced by the game client.** The chain cannot run the game. v2 binds each score to its full replay and makes disputes public and time-boxed; it does not make cheating impossible. Kill counts are capped by a rate per second of real chain time, not by a per-phase table yet.
- **Admin role.** The admin can only `Void` (inside the window, with a public reason). The admin cannot change scores, move the weekly prize, or stop `Payout`.
- **The game switches to v2 by itself.** On mainnet it checks that `riftrank4` / `riftreplay2` / `gnomeshop3` answer and uses them; if they do not answer it falls back to `riftrank3` / `riftreplay` / `gnomeshop2`. The first weekly ranking (ends 2026-12-20) already runs on v2, and `api/weekly.js` still accepts `riftrank3` entries.
- **Unclaimed prize share rolls over.** If fewer than ten players qualify in a week, the unclaimed share is not lost: it rolls into the prize of the week in progress.
- **Fix planned after judging.** `riftrank5` will add a test that a failed transfer leaves no payout record. We expect the chain to revert the whole transaction, but we have not tested that yet.
- **Usage so far is small.** The first mainnet weekly ranking ends 2026-12-20; a ModuDAO community event on mainnet comes next.

## Tech

- **Client:** a single `index.html` (HTML5 canvas, vanilla JavaScript) plus `/assets` (sprites, music, sound effects, boss videos)
- **Smart contracts:** Gno (`/realms`)
- **Hosting:** Vercel (main) and GitHub Pages (mirror); Telegram Mini App wraps the same page

## Controls

- **PC:** WASD / arrow keys to move, P to pause, G for a grenade. Race: ←→ steer, ↑ gas, Space brake, Shift drift, Ctrl item.
- **Mobile:** touch joystick, on-screen buttons, and a 💣 button.
- **Gamepad (Xbox-style / standard):** left stick or D-pad to move, A confirm, B back, X grenade, Y or SELECT map, START pause. Settings shows a button guide; `?pad=1` opens a pad check.

## Roadmap — if Rift Runner is awarded

- **Telegram community check for GA coupons.** Exchange requests would use *Log in with Telegram* (or the Mini App's signed `initData`) instead of a typed handle, so nobody can submit someone else's handle. The server would verify Telegram's signature and ask the bot (`@RiftRunnerGameBot`, added to the Gno.land Korea group with the community's consent) whether that account is a member of https://t.me/join_gnoland_kr. The admin sheet would show **Group ✅ / ❌**, and the same Telegram account across several wallets would be flagged as possible abuse. The bot token stays in the host's environment settings, never in this repository.

## Credits

- **Design and direction:** Suno
- **Code:** written with Claude (Anthropic)
- **Art and video:** generated with Higgsfield (Nano Banana, Seedance) and Google Gemini for this project
- **Music:** 15 original tracks made with MakeSong
- **Sound effects:** 84 effects made with ElevenLabs

## License

© 2026 Suno. All rights reserved for the game client, art, music and story — public only for playing and judging. The on-chain Gno code in `/realms` is licensed under the GNO Network General Public License — see [realms/LICENSE](./realms/LICENSE). Game client and assets: [LICENSE](./LICENSE).

---

### 한국어 요약

**Rift Runner: 리프트 러너**는 우주에 열린 대균열에서 쏟아지는 공허 군단을 막아내는 노움 비행단의 마지막 조종사 이야기입니다. 브라우저와 휴대폰에서 바로 플레이할 수 있습니다.

- **플레이:** 이동만 하면 무기는 자동 발사됩니다. 비콘 항로와 무작위 과제, 1분마다 대군 몰아치기, 5분마다 단계 고조, 3·7·11분 균열의 계약, 골드 러너 추격, 13분 성계 보스, 20분 터미네이터까지 이어집니다.
- **미니게임·사운드:** 레이스·운석·테트리스가 스테이지마다 코스·참가자·규칙이 바뀝니다. 배경음 15곡(MakeSong), 효과음 84종(ElevenLabs).
- **휴대폰으로 연결:** PC 지갑이 휴대폰 키를 한 번 연결(Link)하면 휴대폰에서도 직접 서명합니다. 휴대폰 키는 출금할 수 없고, 구글 드라이브에 PIN으로 암호화해 백업할 수 있습니다.
- **어디서나 플레이:** 브라우저, 텔레그램 미니앱(t.me/RiftRunnerGameBot/play), 게임패드로 TV·PC (X 폭탄, Y 지도, START 일시정지, TV용 큰 화면 모드).
- **GA 쿠폰 드롭:** 관리자가 종목별(🍗 치킨 · ☕ 커피) 수량·확률을 정하고, 1인 1장·전체 수량을 체인이 지킵니다. G코인은 출금 불가이며 하루 최대 3 G까지만 모을 수 있습니다(한국 시간 자정 초기화).
- **그노랜드 연동:** Onyx 테스트넷에 진화 규칙(evolution), 상점·지갑 세이브(gnomeshop), 랭킹(riftrank·gnomerank), 보상 풀(riftreward, 테스트 GNOT 150개 충전)이 배포되어 있습니다. 테스트 GNOT만 쓰며 현금 가치는 없습니다.
- **지갑:** 지갑 기능은 PC 크롬의 Adena에서 사용합니다. 휴대폰에서는 지갑 없이 모든 플레이가 가능합니다.
- **12/10 휴대폰 개선:** 발열·배터리 줄이기(전투 60fps 제한, 대기 화면은 거의 다시 그리지 않음, 휴대폰에서 반짝임·흐림 효과 끔), 대기 화면 글자 깜빡임·간격 흔들림 수정, 기체 칸 잘림 수정, 자동 강화를 3칸(매번 직접 · 30초마다 직접 · 항상 자동)으로 바꾸고 '교체/그대로 두기' 반복 해결, 지휘관 결투 중 비콘 안내 멈춤, 드론 포획 2번째는 더 빠르게 · 3번째는 세 마리로 분열, 레이스·테트리스·운석 지대 순서를 출격마다 무작위로(랭킹전은 같은 순서)
- **수상 시 적용 계획:** 쿠폰 교환 때 텔레그램 아이디를 직접 적는 대신 '텔레그램으로 인증'을 쓰고, 봇이 그노랜드 한국 텔방(https://t.me/join_gnoland_kr) 가입 여부를 자동 확인해 관리자 표에 텔방 ✅/❌를 표시 (커뮤니티 동의 하에 봇 초대, 토큰은 저장소에 두지 않음)
- **저작권:** © 2026 Suno. 무단 복제와 재배포를 금지합니다.
