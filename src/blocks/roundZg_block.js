/* ===== Zg: 휴대폰 발열·배터리 줄이기 · 화면 흔들림(깜빡임) 정리 · 결투 중 비콘 안내 멈춤 · 미니게임 순서 무작위 ===== */
const ZG_MOB=COARSE||/iPhone|iPad|Android/i.test(navigator.userAgent);
/* 1) 화면 그리기 횟수 제한: 전투는 초당 60번까지(120Hz 휴대폰도 60), 대기 화면·선택 창에서는 거의 그리지 않음 */
{const base=frame;let zgLast=0;frame=function(now){const play=mode==='play';const gap=play?(ZG_MOB?15.5:0):(mode==='home'?250:ZG_MOB?66:33);
  if(gap&&now-zgLast<gap){requestAnimationFrame(frame);return}zgLast=now;return base(now)}}
/* 휴대폰은 처음부터 조금 낮은 해상도로 (느려지면 기존처럼 더 낮춤) */
try{if(ZG_MOB&&QK>1.25)QK=1.25}catch{}
/* 2) 휴대폰에서 계속 반짝이는 장식 애니메이션 끄기 · 흐림 효과 끄기 (발열 원인) */
{const s=document.createElement('style');s.textContent=`
@media (pointer:coarse){
 #golaunch button.lgo,.lgo .lship,.lgo .flame,.lgo .larr,.lgo .shine,#ships .shipgo,#zxpre .zxr.cur,#launch button.zdrank,#fsbtn.need,#iosfs .ic,.mcard .mget.can{animation:none!important}
 *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
 #ships.hulls{-webkit-mask-image:none!important;mask-image:none!important}
}
#golaunch button.zeguest,#golaunch button.zeguest *{animation:none!important}
/* 기체 칸: 화면 폭과 상관없이 항상 위(그림)·아래(글자) 배치, 높이가 잘리지 않게 */
#ships.cards.hulls{grid-auto-rows:auto!important;align-items:stretch!important}
#ships.cards.hulls .card{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;text-align:center!important;height:auto!important;min-height:132px;max-height:none!important;overflow:hidden}
#ships.cards.hulls .card>span{width:100%;text-align:center!important;padding-right:0!important;flex:0 1 auto}
#ships.cards.hulls .card .icon{margin:0 auto!important;flex:0 0 auto}
#ships .card .hwp{top:10px!important;right:auto!important;left:calc(50% + 24px)!important;transform:none!important;width:24px!important;height:34px!important}
#ships .card .hwp img,#ships .card .hwp .icon,#ships .card .hwp svg{max-width:24px!important;max-height:34px!important}
/* 전광판이 위 아이콘보다 위에 · 가로 화면 안내가 떠 있을 때 전체 화면 아이콘 숨김 */
#zwtick{z-index:70!important}
.zzicons>#fsbtn{position:relative!important;z-index:auto!important;transition:none!important;animation:none!important}
body.fsgo #fsbtn{visibility:hidden!important}
#fsbtn{transition:none!important}`;document.head.append(s)}
/* 3) 지휘관 1:1 결투 중에는 비콘 안내(화살표·거리·임무)를 잠시 멈춤 */
const zgDuel=()=>{const r=R;return !!(r&&r.zbD&&r.zbD.on)};
{const b=rtGuide;rtGuide=function(r,...a){if(zgDuel()){r.rtBoost=0;r.rtPrev={x:r.p.x,y:r.p.y};return}return b(r,...a)}}
{const b=rtGuideHud;rtGuideHud=function(...a){if(zgDuel())return;return b(...a)}}
{const b=questGuide;questGuide=function(...a){if(zgDuel())return;return b(...a)}}
{const b=routeTick;routeTick=function(...a){if(zgDuel())return;return b(...a)}}
/* 4) 레이스 · 테트리스 · 운석 지대: 출격마다 순서를 섞음 (랭킹전은 모두 같은 순서) */
const ZG_MINI_DEF=MINI_AT.map(x=>x.slice()),ZG_MET_DEF=EV_TIMES.met.slice(),ZG_SLOTS=[180,390,600];
const ZG_KIND={race:[`race`,['🏁 몬스터 레이스','🏁 Monster race']],tetris:[`tetris`,['🧩 몬스터 테트리스','🧩 Monster Tetris']]};
{const base=launch;launch=function(...a){const res=base(...a);try{const r=R;if(r&&r.t<1){MINI_AT.length=0;
      if(typeof RR!=='undefined'&&RR.on){ZG_MINI_DEF.forEach(x=>MINI_AT.push(x.slice()));EV_TIMES.met=ZG_MET_DEF.slice()}
      else{const o=['race','tetris','met'];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
        r.zgOrder=o;o.forEach((k,i)=>{if(k==='met')EV_TIMES.met=[ZG_SLOTS[i]];else MINI_AT.push([ZG_SLOTS[i],...ZG_KIND[k]])})}}}catch(e){console.error(e)}return res}}
