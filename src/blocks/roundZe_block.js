/* ===== Ze: 출격 버튼 두 개 — 랭킹전 / 게스트 =====
   랭킹전: 지갑(또는 구글) 연결 필요 · 랭킹 자동 등록 · 에어드랍(GA 쿠폰) · G 코인 적립
   게스트: 랭킹·에어드랍·G 코인 없음 */
window.zeGuest=null;
{const s=document.createElement('style');s.textContent=`#golaunch .zedesc{display:block;text-align:center;font-size:12.5px;color:#e7d6b0;margin:5px 0 0}
#golaunch button.zeguest{display:flex;align-items:center;gap:12px;width:100%;margin:10px 0 0;padding:12px 16px;border-radius:14px;border:1px solid #ffffff2e;background:#16120ee6;color:#e9e1d2;text-align:left;font:700 15.5px Pretendard,system-ui;cursor:pointer;min-height:0}
#golaunch button.zeguest:hover{border-color:#cdbf9f}#golaunch button.zeguest .zei{font-size:22px}#golaunch button.zeguest .zea{margin-left:auto;opacity:.7}#golaunch button.zeguest small{display:block;font-weight:400;font-size:12px;color:#bfae8c;margin-top:2px}`;document.head.append(s)}
function zeNeed(go,ev){const d=modal('🏆 '+L('랭킹전 출격','Ranked sortie'),L('랭킹전은 지갑이나 구글을 연결해야 해요.','A ranked sortie needs a wallet or Google.'));const row=document.createElement('div');row.className='zjnav';$('pop').append(row);
  button(row,L('지갑 연결','Connect wallet'),()=>{close();try{gwPick()}catch{walletConnect(false)}},'go');button(row,L('구글 연결','Link Google'),()=>{close();gConnect()});
  button(row,L('게스트로 출격','Fly as guest'),()=>{close();window.zeGuest=true;launch(false)});button(row,L('취소','Cancel'),()=>close())}
function zeLaunchUI(){const g=$('golaunch');if(!g)return;const go=g.querySelector('button.lgo');if(!go)return;
  if(!go._ze){go._ze=1;const f=go.onclick;go.onclick=ev=>{if(!acct.addr){ev&&ev.preventDefault&&ev.preventDefault();return zeNeed(go,ev)}window.zeGuest=false;return f&&f.call(go,ev)}}
  const sm=go.querySelector('.ltxt small'),b=go.querySelector('.ltxt b');if(sm&&sm.textContent!=='🏆 '+L('랭킹전','Ranked'))sm.textContent='🏆 '+L('랭킹전','Ranked');const t=L('랭킹전으로 출격하기','Ranked sortie');if(b&&b.textContent!==t)b.textContent=t;
  for(const x of g.querySelectorAll(':scope>small'))x.remove();
  let d1=g.querySelector('.zedesc.r');if(!d1){d1=document.createElement('span');d1.className='zedesc r';go.after(d1)}d1.textContent=L('에어드랍 및 데이터가 저장되어 G코인 획득 가능','Airdrops on · progress saved · earn G coins');
  let gb=g.querySelector('button.zeguest');if(!gb){gb=document.createElement('button');gb.type='button';gb.className='zeguest';gb.onclick=()=>{window.zeGuest=true;launch(false)};d1.after(gb)}
  const gh=`<span class="zei">👤</span><span>${L('게스트 모드로 출격하기 (랭킹 집계 X)','Fly in guest mode (not ranked)')}<small>${L('데이터가 저장되지 않는 게스트 모드입니다. (에어드랍 불가)','Guest mode: progress is not saved. (No airdrops)')}</small></span><span class="zea">▶</span>`;if(gb.dataset.h!==gh){gb.dataset.h=gh;gb.innerHTML=gh}}
{const base=home;home=function(...a){const r=base(...a);try{zeLaunchUI()}catch(e){console.error(e)}return r}}
setInterval(()=>{try{if(mode==='home')zeLaunchUI()}catch{}},1500);
{const base=launch;launch=function(training,...a){const res=base(training,...a);try{if(R&&R.t<1&&!training){R.guest=!acct.addr||window.zeGuest===true;if(R.guest)setTimeout(()=>{try{qBanner('👤 '+L('게스트 모드','Guest mode'),L('랭킹 · 에어드랍 · G 코인이 없는 연습 비행이에요','Practice flight: no ranking, airdrops or G coins'),'#cdbf9f',3)}catch{}},1200)}}catch{}return res}}
{const base=zvFarm;zvFarm=function(u){if(R&&R.guest)return 0;return base(u)}}
{const base=gcoinPick;gcoinPick=function(...a){const r=R;if(r&&r.guest){if(!r.zeG){r.zeG=1;r.notice=L('👤 게스트 모드 · G 코인은 랭킹전에서만 모여요','👤 Guest mode · G coins only count in ranked sorties');r.until=r.t+2.6}try{sfx('coin')}catch{}return}return base(...a)}}
