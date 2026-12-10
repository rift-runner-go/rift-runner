/* ===== ZW: 랭킹 자동 집계 · 내 랭킹 확인 · 홈 전광판 =====
   - 게스트(지갑 없음): 체인 랭킹에 집계 안 함 (이 기기 기록만).
   - 지갑 연결(Adena · 게임 지갑) 상태로 일반 출격하면 체크박스 없이 자동으로 온체인 도전:
     출격 때 StartRun, 끝나면 Submit 자동 요청. Adena는 승인 창 2번, 게임 지갑은 승인 창 없음.
   - 구글만 연결: 체인에 서명할 열쇠가 없어서 체인 랭킹에는 못 올라감 (안내 문구로 표시). */
const zwCan=()=>{try{return !!(acct.addr&&window.adena&&acct.chain!=='gnoland-1')}catch{return false}};
const zwRanked=()=>{try{return !!(window.RR&&RR.on)||!!new URLSearchParams(location.search).get('ranked')}catch{return false}};
/* 게임 지갑은 휴대폰에서도 서명 가능 → 휴대폰 게임 지갑도 랭킹 UI 허용 */
walletUI=function(){return !!window.adena&&(!COARSE||!!window.adena.__phone||!!window.adena.__game)};
{const base=launch;launch=function(training,...a){try{if(!training&&!zwRanked())OPTS.chainRun=zwCan()&&!window.zzQuick&&!window.zeGuest}catch{}return base(training,...a)}}
/* 끝나면 등록 버튼을 사람이 누르지 않아도 자동으로 */
{const base=finish;finish=function(win,...a){const res=base(win,...a);try{const r=R;if(r&&r.ended&&!drill&&!r.zwDone){r.zwDone=true;
  setTimeout(()=>{try{const w=document.querySelector('#pop .rk-end');if(!w)return;
    if(r.chainRun&&acct.addr){const b=[...w.querySelectorAll('button')].find(x=>/온체인 랭킹 등록|Submit on-chain/.test(x.textContent));if(b&&!b.disabled){b.textContent=L('⛓ 랭킹 자동 등록 중…','⛓ Auto-submitting…');b.click();const iv=setInterval(()=>{const m=w.querySelector('.rk-m');if(!document.body.contains(b))return clearInterval(iv);if(m&&/✅/.test(m.textContent)){b.remove();clearInterval(iv);zwTick(true)}else if(!b.disabled){b.textContent=L('⛓ 다시 등록하기','⛓ Submit again');clearInterval(iv)}},700)}}
    else if(!acct.addr)w.insertAdjacentHTML('beforeend',`<br><small>👤 ${L('게스트 기록은 랭킹에 집계되지 않아요. <b>지갑을 연결하고 출격</b>하면 끝날 때 자동으로 랭킹보드에 올라갑니다.','Guest runs are not ranked. <b>Connect a wallet and fly</b> to be ranked automatically.')}</small>`);
    button(w,L('🏅 내 랭킹 확인하기','🏅 Check my rank'),()=>zwMine())}catch{}},400)}}catch{}return res}}
/* 내 랭킹 확인하기 */
async function zwMine(){const d=modal(L('🏅 내 랭킹','🏅 My rank'),'');const pop=$('pop');const out=document.createElement('div');pop.append(out);
  if(!acct.addr){out.innerHTML=`<p>${L('게스트는 랭킹에 집계되지 않아요. 지갑을 연결하고 출격하면 끝날 때 자동으로 랭킹보드에 올라갑니다.','Guests are not ranked. Connect a wallet and fly to be ranked automatically.')}${P.gLinked?'<br><small>'+L('구글 연결은 기록 백업용이에요. 체인 랭킹에는 지갑(서명할 열쇠)이 필요해요.','Google is for backup. The on-chain board needs a wallet that can sign.')+'</small>':''}</p>`;
    button(out,L('지갑 연결','Connect wallet'),()=>{close();try{gwPick()}catch{walletConnect(false)}},'go')}
  else{out.innerHTML=`<p>⏳ ${L('체인에서 읽는 중…','Reading from chain…')}</p>`;try{const[me,top]=await Promise.all([lbMine(acct.addr).catch(()=>null),lbTop()]);
      out.innerHTML=(me?`<p class="zwme">${L('내 순위','My rank')} <b>#${me.r}</b> · ${lbSum(me)}</p>`:`<p>${L('아직 체인에 등록된 기록이 없어요. 지갑을 연결한 채로 한 판 끝내면 자동으로 올라갑니다.','No on-chain record yet. Finish a run with your wallet connected.')}</p>`)+lbTable(top,acct.addr)}
    catch(e){out.innerHTML=`<p>⚠ ${lbEsc(lbWhy(e))}</p>`}}
  button(pop,L('닫기','Close'),()=>close())}
/* 홈: 체크박스 대신 상태 안내 + 내 랭킹 버튼 */
{const st=document.createElement('style');st.textContent=`.chalt{display:none!important}.zwnote{margin:6px 0 2px;font-size:12px;color:#a9c3e6}.zwnote b{color:#4ff0d0}.zwnote button{margin-left:6px;font-size:12px;padding:3px 9px}
#zwtick{position:sticky;top:0;z-index:30;overflow:hidden;white-space:nowrap;height:28px;line-height:28px;background:linear-gradient(90deg,#08121f,#10233a,#08121f);border-bottom:1px solid #2f5a7a;font-size:13px;color:#d8e8ff;cursor:pointer}
#zwtick .zwrun{display:inline-block;padding-left:100%;animation:zwmv var(--zwd,40s) linear infinite}#zwtick:hover .zwrun{animation-play-state:paused}#zwtick .zwi{margin-right:34px}#zwtick b{color:#ffd76a}#zwtick .zwh{color:#4ff0d0;font-weight:700;margin-right:24px}
@keyframes zwmv{from{transform:translateX(0)}to{transform:translateX(-100%)}}.zwme{font-size:15px}.zwme b{color:#ffd76a;font-size:20px}`;document.head.append(st)}
{const base=home;home=function(...a){const res=base(...a);try{const h=$('home'),gl=h&&h.querySelector('#golaunch');if(gl&&!h.querySelector('.zwnote')){const n=document.createElement('div');n.className='zwnote';
  n.innerHTML=acct.addr?`⛓ ${L('지갑 연결됨 · 출격하면 <b>랭킹 자동 등록</b>','Wallet linked · runs are <b>ranked automatically</b>')}${window.adena&&window.adena.__game?'':' <small>('+L('Adena 승인 2번','2 Adena approvals')+')</small>'}`:`👤 ${L('게스트 플레이 · 랭킹 미집계 (지갑·구글 연결 시 자동 등록)','Guest play · not ranked (connect a wallet to be ranked)')}`;
  button(n,L('🏅 내 랭킹 확인하기','🏅 My rank'),()=>zwMine());gl.after(n)}}catch{}try{zwTick()}catch{}return res}}
/* 전광판: 홈 화면 맨 위에 TOP 10이 흘러감 (출격 중에는 숨김) */
let zwRows=null,zwAt=0;
function zwVis(t){const on=mode==='home';if(t.style.display)t.style.display='';const v=on?'':'hidden';if(t.style.visibility!==v){t.style.visibility=v;t.style.pointerEvents=on?'':'none'}const run=t.querySelector('.zwrun');if(run){const ps=on?'':'paused';if(run.style.animationPlayState!==ps)run.style.animationPlayState=ps}}
async function zwTick(force){let t=$('zwtick');if(!t){t=document.createElement('div');t.id='zwtick';t.title=L('눌러서 내 랭킹 보기','Tap to see my rank');t.onclick=()=>zwMine();document.body.prepend(t)}
  zwVis(t);
  if(force||!zwRows||Date.now()-zwAt>60000){zwAt=Date.now();try{zwRows=await lbTop()}catch{zwRows=zwRows||[]}}
  const items=(zwRows||[]).map((x,i)=>`<span class="zwi">${i<3?['🥇','🥈','🥉'][i]:'#'+(i+1)} <b>${lbEsc(x.n||'Pilot')}</b> · ${x.b>0?L('보스 ','Boss ')+lbClk(x.b):L('버팀 ','Survived ')+lbClk(x.t|0)} · ${L('처치','Kills')} ${((x.k|0)+(x.m|0)).toLocaleString()}</span>`).join('');
  const html=`<span class="zwrun"><span class="zwh">🏆 ${L('실시간 랭킹 TOP 10','Live TOP 10')}</span>${items||`<span class="zwi">${L('아직 기록이 없어요 · 지갑을 연결하고 출격하면 첫 주인공!','No records yet · connect a wallet and fly to be first!')}</span>`}<span class="zwi">🏅 ${L('눌러서 내 랭킹 확인하기','Tap to check my rank')}</span></span>`;
  if(t.dataset.h!==html){t.dataset.h=html;t.innerHTML=html;t.style.setProperty('--zwd',Math.max(25,(zwRows||[]).length*6+18)+'s')}}
setInterval(()=>{try{const t=$('zwtick');if(t)zwVis(t);if(mode==='home')zwTick()}catch{}},5000);
setTimeout(()=>{try{zwTick(true)}catch{}},2500);
