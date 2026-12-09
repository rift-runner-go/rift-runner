# Rift Runner for communities

Rift Runner can be a community's own event game. A Discord server, a Telegram group, a cafe or a meetup can hand out a small number of limited rewards through play, and the rules are enforced on Gno.land rather than by trust in the operator's spreadsheet.

## What the admin can do

Open the game with `?admin=1` and connect the admin wallet (the key that deployed `riftdrops` is the admin; it can hand the role over with `TransferAdmin`).

| Action | Realm function | What it does |
|---|---|---|
| Create a reward | `AddDrop(id, name, supply, chance)` | e.g. `chicken_dec`, "Chicken gifticon", 10 pieces, 0.03% per kill (elite ×60, boss ×500) |
| Change or pause | `SetDrop(id, supply, chance, active)` | supply can never go below what was already claimed |
| See who claimed | `Claims(id)` | address and time of every claim |
| Mark as delivered | `MarkDelivered(id, addr, note)` | e.g. "sent by KakaoTalk" |
| Undo a bad claim | `Revoke(id, addr)` | the slot goes back to the pool |
| Credit G | `CreditG(to, ugnot, creditID)` | each credit id only once |
| Open / close cash-out | `SetCashout(open)` | closed by default |
| Pay a cash-out request | `PayCashout(id)` with coins attached | coins go from the admin wallet straight to the player |

## Rules the chain enforces

- **Fixed supply.** When all pieces are claimed, `ClaimDrop` fails for everyone, and the game stops dropping that reward.
- **One per address.** The same address cannot claim the same reward twice. The game also hides the drop for a player who already has it.
- **Admin only.** Only the admin address can create, change, deliver, revoke, credit or pay.
- **G cannot be withdrawn by players.** The realm has no withdraw function and holds no coins for G. If the community later wants to pay out, the admin opens cash-out, players file requests (the G is taken out of their balance), and each request is paid only when the admin sends the exact amount from the admin's own wallet in `PayCashout`.

## What is honest to say

The drop roll happens in the browser, so a claim is a request, not proof of play. That is why delivery is a separate, visible admin step (`Claims` → `MarkDelivered` / `Revoke`). For scores, the Ranked Rift mode stores full replays so they can be re-run and checked.

## Legal note (Korea)

If rewards have real value (a gifticon, cash-out), check the Game Industry Promotion Act and gambling/prize rules before running it. A common safe shape is a community event that is free to enter, with prizes handed out by the organiser, and no purchase that raises the chance to win. The hackathon build uses Onyx testnet tokens and promises no cash value.

---

# 커뮤니티용 Rift Runner

디스코드·텔레그램 방·카페·모임이 **자기 이벤트 게임**으로 쓸 수 있습니다. 운영자 엑셀이 아니라 Gno.land 체인이 규칙을 지킵니다.

- **관리자 화면:** 게임 주소 뒤에 `?admin=1` → 관리자 지갑 연결 (riftdrops를 배포한 지갑이 관리자)
- **한정 보상 만들기:** 이름·전체 수량·확률 입력 (예: 치킨 기프티콘 10개, 적 1마리당 0.03%, 정예 60배, 보스 500배)
- **정해진 수량이 다 나가면** 체인이 더 이상 수령을 받지 않고, 게임에서도 더는 떨어지지 않음
- **한 사람(지갑 주소)당 하나만.** 이미 받은 사람에게는 드랍도 안 됨
- **수령자 목록 확인 → 전달 완료 표시 / 부정 수령 취소(수량 복구)**
- **G 코인은 출금 불가.** realm에 출금 기능 자체가 없음. 나중에 출금을 지원하려면 관리자가 출금을 열고, 요청 건마다 **관리자 지갑에서 정확한 금액을 보내야만** 지급됨 (지급은 관리자 지갑 → 플레이어로 바로 전달)

**주의:** 기프티콘·출금처럼 실제 가치가 생기면 게임산업법(경품 제공 제한)·사행성 규정을 먼저 확인해야 합니다. 해커톤 버전은 테스트넷 토큰만 쓰며 현금 가치를 약속하지 않습니다.
