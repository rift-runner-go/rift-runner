/* ===== Ze: 출격 버튼 두 개 — 랭킹전 / 게스트 =====
   랭킹전: 지갑(또는 구글) 연결 필요 · 랭킹 자동 등록 · 에어드랍(GA 쿠폰) · G 코인 적립
   게스트: 랭킹·에어드랍(GA 쿠폰)만 없음 · G 코인·골드·해금은 그대로 */
window.zeGuest=null;
{const s=document.createElement('style');s.textContent=`#golaunch .zedesc{display:block;text-align:center;font-size:12.5px;color:#e7d6b0;margin:5px 0 0}
#golaunch button.zeguest{margin-top:12px!important;min-height:70px!important;background:linear-gradient(90deg,#14110ef2 0,#14110ecc 45%,#14110e66 100%),var(--zzbay) right center/cover #15100c!important;border:1px solid #9a8a70!important;filter:saturate(.45);animation:none!important}#golaunch button.zeguest:hover{filter:saturate(.8)}#golaunch .zereq{font-style:normal;font-size:12px;font-weight:800;color:#1a1406;background:#ffd76a;border-radius:999px;padding:2px 9px;margin-left:8px;vertical-align:middle;white-space:nowrap}
#golaunch button.zeguest:hover{border-color:#cdbf9f}#golaunch button.zeguest .zei{font-size:22px}#golaunch button.zeguest .zea{margin-left:auto;opacity:.7}#golaunch button.zeguest small{display:block;font-weight:400;font-size:12px;color:#bfae8c;margin-top:2px}`;document.head.append(s)}
function zeNeed(go,ev){const d=modal('🏆 '+L('랭킹전 출격','Ranked sortie'),L('랭킹전은 지갑이나 구글을 연결해야 해요.','A ranked sortie needs a wallet or Google.'));const row=document.createElement('div');row.className='zjnav';$('pop').append(row);
  button(row,L('지갑 연결','Connect wallet'),()=>{close();try{gwPick()}catch{walletConnect(false)}},'go');button(row,L('구글 연결','Link Google'),()=>{close();gConnect()});
  button(row,L('게스트로 출격','Fly as guest'),()=>{close();window.zeGuest=true;launch(false)});button(row,L('취소','Cancel'),()=>close())}
function zeLaunchUI(){const g=$('golaunch');if(!g)return;const go=g.querySelector('button.lgo');if(!go)return;
  if(!go._ze){go._ze=1;const f=go.onclick;go.onclick=ev=>{if(!acct.addr){ev&&ev.preventDefault&&ev.preventDefault();return zeNeed(go,ev)}window.zeGuest=false;return f&&f.call(go,ev)}}
  const sm=go.querySelector('.ltxt small'),b=go.querySelector('.ltxt b');if(sm&&sm.textContent!=='🏆 '+L('랭킹전','Ranked'))sm.textContent='🏆 '+L('랭킹전','Ranked');const t=L('랭킹전으로 출격하기','Ranked sortie');if(b&&!b.querySelector('.zereq')){b.innerHTML=`${t} <em class="zereq">${L('지갑 연결 필수','Wallet required')}</em>`}
  for(const x of g.querySelectorAll(':scope>small'))x.remove();
  let d1=g.querySelector('.zedesc.r');if(!d1){d1=document.createElement('span');d1.className='zedesc r';go.after(d1)}{const t=L('에어드랍이 가능하고 데이터도 저장돼요','Airdrops on, progress saved');if(d1.textContent!==t)d1.textContent=t}
  let gb=g.querySelector('button.zeguest');if(!gb){gb=document.createElement('button');gb.type='button';gb.className='go lgo zeguest';gb.onclick=()=>{window.zeGuest=true;launch(false)};d1.after(gb)}
  const img=go.querySelector('.lship img'),src=img?img.getAttribute('src'):'';const gh=`<span class="lship">${src?`<img class="icon" alt="" src="${src}" style="object-fit:contain;background:#081123;border-radius:10px;padding:5px">`:''}<i class="flame"></i></span><span class="ltxt"><small>👤 ${L('게스트 모드','Guest mode')}</small><b>${L('게스트 모드로 출격하기','Fly as a guest')}</b></span><span class="larr">▶</span>`;if(gb.dataset.h!==gh){gb.dataset.h=gh;gb.innerHTML=gh}
  let d2=g.querySelector('.zedesc.g');if(!d2){d2=document.createElement('span');d2.className='zedesc g';gb.after(d2)}{const t=L('랭킹에 기록되지 않고, 에어드랍이 불가능해요.','Not ranked, and no airdrops.');if(d2.textContent!==t)d2.textContent=t}}
{const base=home;home=function(...a){const r=base(...a);try{zeLaunchUI()}catch(e){console.error(e)}return r}}
setInterval(()=>{try{if(mode==='home')zeLaunchUI()}catch{}},1500);
{const base=launch;launch=function(training,...a){const res=base(training,...a);try{if(R&&R.t<1&&!training){R.guest=!acct.addr||window.zeGuest===true;if(R.guest)setTimeout(()=>{try{qBanner('👤 '+L('게스트 모드','Guest mode'),L('랭킹에 기록되지 않고, 에어드랍이 불가능해요','Not ranked, no airdrops'),'#cdbf9f',3)}catch{}},1200)}}catch{}return res}}

{const base=finish;finish=function(win,...a){try{const r=R;if(r&&r.guest&&!r.lbDone){r.lbDone=true;r.zwDone=true}}catch{}const res=base(win,...a);try{const r=R,d=$('pop');if(r&&r.guest&&r.ended&&d&&!d.querySelector('.zegnote')){const p=document.createElement('p');p.className='zegnote';p.style.cssText='font-size:13px;color:#cdbf9f';p.textContent='👤 '+L('게스트 모드라 이 판은 랭킹에 기록되지 않았어요.','Guest mode: this run was not ranked.');d.append(p)}}catch{}return res}}
