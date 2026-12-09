/* ===== ZV: G코인 하루 파밍 한도 =====
   - 한국 시간 기준 하루에 게임에서 모을 수 있는 G는 최대 G_DAY_CAP (3 G = G 코인 30개).
   - 한도에 닿으면 G 코인은 계속 보이지만 주워도 0 G. 자정(KST)에 다시 열림.
   - 리플레이·랭킹 판정에는 영향 없음 (드롭과 난수는 그대로, 지급액만 0). 훈련·데모 출격은 원래 저장 안 함. */
const G_DAY_CAP=3e6;
const zvDay=()=>{const d=new Date(Date.now()+9*36e5);return d.getUTCFullYear()*1e4+(d.getUTCMonth()+1)*100+d.getUTCDate()};
function zvToday(){const t=zvDay();if(!P.gDay||typeof P.gDay!=='object'||P.gDay.d!==t||!(P.gDay.u>=0))P.gDay={d:t,u:0};return P.gDay}
const zvLeft=()=>Math.max(0,G_DAY_CAP-zvToday().u);
/* 요청한 만큼 중 오늘 남은 한도 안에서만 허락. 허락한 양을 돌려줌 */
function zvFarm(u){const g=zvToday(),ok=Math.max(0,Math.min(u,G_DAY_CAP-g.u));g.u+=ok;if(!ok&&R&&!R.zvTold){R.zvTold=true;R.notice=L('오늘 G 파밍 한도(3 G) 도달 · 자정에 다시 열려요','Daily G limit (3 G) reached · resets at midnight KST');R.until=R.t+3}return ok}
gcoinPick=function(){const r=R;const u=drill?G_COIN_U:zvFarm(G_COIN_U);r.gRun=(r.gRun||0)+(u?1:0);r.gRunU=(r.gRunU||0)+u;
  if(!drill&&u){P.gGuest=(P.gGuest||0)+1;P.gLocalU=(P.gLocalU||0)+u}if(!drill)save();
  if(u){r.notice=L(`G 코인 +${fmtG(u)} · 오늘 ${fmtG(zvToday().u)} / ${fmtG(G_DAY_CAP)}`,`G coin +${fmtG(u)} · today ${fmtG(zvToday().u)} / ${fmtG(G_DAY_CAP)}`);r.until=r.t+2}sfx('coin')};
{const re0=resultExtra;resultExtra=function(d){re0(d);if(!R||drill)return;const p=document.createElement('p');p.style.fontSize='13px';
  p.innerHTML=`🪙 ${L('오늘 모은 G','G farmed today')}: <b>${fmtG(zvToday().u)} / ${fmtG(G_DAY_CAP)}</b>${zvLeft()?'':' · '+L('한도 도달, 자정(한국 시간)에 다시 열려요','limit reached, resets at midnight KST')}`;d.append(p)}}
