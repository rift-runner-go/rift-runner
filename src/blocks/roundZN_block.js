/* ===== ZN: 랭크 균열 화면 — 시작 · 체인 등록(리플레이 포함) · 오늘의 순위 · 리플레이 검증 ===== */
const RP_REALM='gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreplay';
const RP_ON=!!RRQ.get('ranked');
let RP_VER={};
async function rpQ(expr,ms=10000){return await rpcGet('vm/qeval',`${RP_REALM}.${expr}`,ms)}
const rpStr=raw=>{const t=String(raw).trim();if(/^\(\s*string\)$/.test(t))return '';const m=/^\("([\s\S]*)" string\)$/.exec(t);return m?JSON.parse('"'+m[1]+'"'):''};
const rpInt=raw=>{const m=/^\((-?\d+)/.exec(String(raw).trim());return m?+m[1]:0};
async function rpTx(func,args,gas=20000000){if(!window.adena||!acct.addr)throw Error('NO_WALLET');if(acct.chain==='gnoland-1')throw Error('MAINNET');
  const r=await adena.DoContract({messages:[{type:'/vm.m_call',value:{caller:acct.addr,send:'',pkg_path:RP_REALM,func,args}}],gasFee:1000000,gasWanted:gas});
  if(!r||r.status!=='success')throw Error(r&&/REJECT/i.test((r.type||'')+(r.message||''))?'REJECTED':(r&&(r.message||r.type))||'TX_FAILED');return r}
async function rpLive(){try{await rpQ('Today()',6000);return true}catch{return false}}
function rpName(){try{const p=JSON.parse(localStorage.getItem('gnome.rift.v6')||'{}');return String(p.name||'').slice(0,16)||'Pilot'}catch{return 'Pilot'}}
async function rpLoadVer(){try{const r=await fetch('./verify/verified.json?'+Date.now(),{cache:'no-store'});if(r.ok)RP_VER=await r.json()}catch{}}
const rpFmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* 일반 화면: 랭크 균열 입구 */
{const base=home;home=function(...a){const res=base(...a);try{const nav=$('home').querySelector('#launch');if(!nav)return res;
  if(!RP_ON&&!nav.querySelector('.rpgo')){const b=button(nav,`<span class="tic">🏁</span><span class="tt"><b>${L('랭크 균열','Ranked Rift')}</b><small><i class="sep"> · </i>${L('같은 시드 · 리플레이로 검증되는 점수','same seed · replay-verified scores')}</small></span>`,()=>{location.href=location.pathname+'?ranked=1'},'rpgo z6t hot');const f=nav.querySelector('.zjg');if(f)f.after(b)}
  if(RP_ON&&!$('home').querySelector('.rpbar')){const d=document.createElement('div');d.className='rpbar';d.innerHTML=`<b>🏁 ${L('랭크 균열','Ranked Rift')}</b> · ${L('오늘의 시드','Today’s seed')} <code>${rrSeedOf(rrDay())}</code><br><small>${L('모두 같은 시드 · 기본 기체 · 영구 강화 없음 · 미니게임·G 이어하기 없음. 판이 끝나면 점수가 입력 기록(리플레이)과 함께 체인에 저장되고, 누구나 다시 돌려 같은 점수가 나오는지 확인할 수 있어요. 이 화면의 진행은 내 일반 세이브에 저장되지 않습니다.','Same seed for everyone · starter ship · no permanent upgrades · no mini-games or G continues. When the run ends the score is stored on-chain with its input recording (replay), and anyone can re-run it to check the score. Nothing here touches your normal save.')}</small>`;
    nav.before(d);const row=document.createElement('div');row.className='zjnav';d.append(row);
    button(row,'▶ '+L('랭크 출격','Start ranked run'),()=>rpStart(),'primary');button(row,'🏆 '+L('오늘의 순위','Today’s board'),()=>rpBoard());button(row,'↩ '+L('일반 게임으로','Back to the game'),()=>{location.href=location.pathname})}
  }catch(e){console.error(e)}return res}}
{const s=document.createElement('style');s.textContent=`.rpbar{grid-column:1/-1;border:1px solid #6b5cff;background:linear-gradient(180deg,#1a1440,#0d1230);border-radius:12px;padding:10px 12px;margin:0 0 10px;line-height:1.45}.rpbar code{color:#ffd76a}.rptab{width:100%;border-collapse:collapse;font-size:13px}.rptab td,.rptab th{padding:4px 6px;border-bottom:1px solid #22305a;text-align:left}.rpok{color:#6dffb0}.rpbad{color:#ff8a7a}`;document.head.append(s)}
if(RP_ON){try{const go=()=>{const b=document.querySelector('#launch .lgo');if(b&&!b.dataset.rp){b.dataset.rp='1';b.onclick=e=>{e.preventDefault();e.stopPropagation();rpStart()}}};setInterval(go,700)}catch{}}
async function rpStart(){let ranked=false;
  if(acct.addr&&window.adena){if(await rpLive()){const d=modal(L('랭크 출격 준비','Opening a ranked run'),L('지갑에서 출격 기록(StartRun)을 승인해 주세요. 체인 시간으로 판의 길이를 확인합니다.','Approve StartRun in your wallet. The chain uses it to check the length of the run.'));
      try{const before=rpInt(await rpQ(`RunOf(${JSON.stringify(acct.addr)})`)).valueOf();await rpTx('StartRun',[]);let ok=false;for(let k=0;k<12&&!ok;k++){await new Promise(r=>setTimeout(r,k<3?1500:2500));try{const n=rpInt(await rpQ(`RunOf(${JSON.stringify(acct.addr)})`));ok=n>0&&n!==before}catch{}}if(!ok)throw Error('NOT_CONFIRMED');ranked=true}
      catch(e){close();if(!confirm(L('출격 기록을 열지 못했어요 ('+(e.message||e)+'). 등록 없이 연습으로 할까요?','Could not open the run ('+(e.message||e)+'). Play as practice without submitting?')))return}}
    else if(!confirm(L('랭크 realm이 아직 배포되지 않았어요. 연습으로 할까요? (리플레이 검증은 그대로 됩니다)','The ranked realm is not live yet. Play as practice? (replay checking still works)')))return}
  else if(!confirm(L('지갑이 연결되지 않아 연습 판이 됩니다 (등록 안 됨). 계속할까요?','No wallet connected: this will be a practice run (not submitted). Continue?')))return;
  RR.rankedTx=ranked;try{close()}catch{}rrBegin()}
rrOnDone=function(){try{const blob=rrPack();window.__rrLast=blob;let k=0;const iv=setInterval(()=>{k++;const pop=$('pop'),dl=$('dlg');if(k>60){clearInterval(iv);return}if(dl&&dl.open&&pop&&pop.querySelector('button')&&!pop.querySelector('.rpres')&&k>3){rpAfter(blob)}if(pop&&pop.querySelector('.rpres')&&k>12)clearInterval(iv)},250)}catch(e){console.error(e)}};
function rpAfter(blob){const pop=$('pop');if(!pop)return;const d=RR.done;const box=document.createElement('div');box.className='rpbar rpres';
  box.innerHTML=`<b>🏁 ${L('랭크 기록','Ranked result')}</b> · ${L('시간','time')} ${rpFmt(d.t)} · ${L('처치','kills')} ${d.kills}${d.boss?` · ${L('보스','boss')} ${rpFmt(d.boss)}`:''}<br><small>${L('리플레이','replay')} ${(blob.length/1024).toFixed(1)} KB · ${d.steps.toLocaleString()} ${L('틱','ticks')}</small>`;pop.prepend(box);
  const row=document.createElement('div');row.className='zjnav';box.append(row);
  if(RR.rankedTx&&blob.length<=24000){const b=button(row,'⛓ '+L('리플레이와 함께 등록','Submit with replay'),async()=>{b.disabled=true;b.textContent=L('지갑 승인 대기…','Waiting for the wallet…');
      try{await rpTx('SubmitRanked',[rpName(),String(RR.hdr.day),String(Math.floor(d.t)),String(d.kills),String(Math.min(Math.floor(d.t),Math.round(d.boss))),d.win?'true':'false',blob],120000000);b.textContent='✔ '+L('등록됨 — 오늘의 순위에서 확인','Submitted — see today’s board')}
      catch(e){b.disabled=false;b.textContent='⛓ '+L('다시 시도','Try again');alert(L('등록 실패: ','Submit failed: ')+(e.message||e))}},'primary')}
  else if(RR.rankedTx)row.append(Object.assign(document.createElement('small'),{textContent:L('리플레이가 너무 커서 등록할 수 없어요 (24 KB 초과)','Replay too large to submit (over 24 KB)')}));
  for(const x of pop.querySelectorAll('button'))if(/한 판 더|again|retry/i.test(x.textContent)&&!x.closest('.rpres')){x.onclick=e=>{e.preventDefault();e.stopPropagation();location.href=location.pathname+'?ranked=1'}}
  button(row,'🔁 '+L('여기서 다시 돌려 확인','Re-run it here'),()=>rpVerifyBlob(blob));
  button(row,'📋 '+L('리플레이 복사','Copy replay'),()=>{try{navigator.clipboard.writeText(blob)}catch{}})}
async function rpBoard(){const day=rrDay();const d=modal(L('🏆 오늘의 랭크 균열','🏆 Today’s Ranked Rift'),L(`${day} (UTC) · 시드 ${rrSeedOf(day)} · ✔ = 공개 검증기가 리플레이를 다시 돌려 같은 점수를 확인함`,`${day} (UTC) · seed ${rrSeedOf(day)} · ✔ = the public verifier re-ran the replay and got the same score`));
  const pop=$('pop'),wrap=document.createElement('div');wrap.textContent=L('불러오는 중…','Loading…');pop.append(wrap);button(pop,L('닫기','Close'),()=>close());
  await rpLoadVer();let txt='';try{txt=rpStr(await rpQ(`Top(${day},20)`))}catch(e){wrap.textContent=L('순위를 불러오지 못했어요 (realm 배포 전이거나 네트워크 문제)','Could not load the board (realm not deployed yet, or a network problem)');return}
  const rows=txt.trim()?txt.trim().split('\n').map(l=>l.split('|')):[];if(!rows.length){wrap.textContent=L('아직 오늘 등록된 기록이 없어요. 첫 기록의 주인공이 되어 보세요!','No runs yet today. Be the first!');return}
  const t=document.createElement('table');t.className='rptab';t.innerHTML=`<tr><th>#</th><th>${L('조종사','Pilot')}</th><th>${L('보스','Boss')}</th><th>${L('시간','Time')}</th><th>${L('처치','Kills')}</th><th>${L('검증','Check')}</th></tr>`;
  for(const r of rows){const [rk,addr,name,,sec,kills,,boss]=r;const v=RP_VER[day+':'+addr];const tr=document.createElement('tr');
    tr.innerHTML=`<td>${rk}</td><td>${gwEsc(name)}<br><small>${addr.slice(0,8)}…</small></td><td>${+boss?rpFmt(+boss):'-'}</td><td>${rpFmt(+sec)}</td><td>${kills}</td><td>${v?(v.ok?'<span class="rpok">✔</span>':'<span class="rpbad">✖</span>'):'…'}</td>`;
    const td=document.createElement('td');tr.append(td);button(td,L('직접 확인','Check'),()=>{location.href=location.pathname+`?ranked=1&verify=${day}:${addr}`});t.append(tr)}
  wrap.textContent='';wrap.append(t)}
async function rpVerifyBlob(blob){const o=rrUnpack(blob);if(o.W!==W){location.href=location.pathname+`?ranked=1&rw=${o.W}&blob=1`;try{sessionStorage.setItem('rift.rp.blob',blob)}catch{}return}
  const d=modal(L('🔁 리플레이 다시 돌리는 중','🔁 Re-running the replay'),L('같은 시드와 같은 입력으로 시뮬레이션을 처음부터 다시 돌립니다. 판 길이에 따라 10~60초 걸려요.','Running the same simulation again from the start with the same seed and inputs. Takes 10–60 s depending on the run.'));
  const p=document.createElement('p');$('pop').append(p);const iv=setInterval(()=>{p.textContent=L(`진행: ${RR.s.toLocaleString()} / ${o.res.steps.toLocaleString()} 틱`,`Progress: ${RR.s.toLocaleString()} / ${o.res.steps.toLocaleString()} ticks`)},300);
  let res;try{res=await rrReplay(o,{maxSteps:o.res.steps+5})}finally{clearInterval(iv)}
  const g=res.got||{},w=res.want||{};modal(res.ok?L('✔ 같은 점수가 재현됐어요','✔ The score was reproduced'):L('✖ 점수가 재현되지 않았어요','✖ The score did not reproduce'),
    L(`등록된 기록: ${rpFmt(w.t)} · 처치 ${w.kills}${w.boss?' · 보스 '+rpFmt(w.boss):''} → 다시 돌린 결과: ${g.t!=null?rpFmt(g.t)+' · 처치 '+g.kills+(g.boss?' · 보스 '+rpFmt(g.boss):''):'끝까지 가지 못함'}`,`Claimed: ${rpFmt(w.t)} · ${w.kills} kills${w.boss?' · boss '+rpFmt(w.boss):''} → Re-run: ${g.t!=null?rpFmt(g.t)+' · '+g.kills+' kills'+(g.boss?' · boss '+rpFmt(g.boss):''):'did not reach the end'}`));
  button($('pop'),L('랭크 화면으로','Back to Ranked Rift'),()=>{location.href=location.pathname+'?ranked=1'},'primary');window.__rpResult=res;return res}
async function rpVerifyFromChain(day,addr){const d=modal(L('리플레이 불러오는 중','Loading the replay'),`${day} · ${addr}`);let blob='';try{blob=rpStr(await rpQ(`ReplayOf(${+day},${JSON.stringify(addr)})`,20000))}catch(e){}
  if(!blob){modal(L('리플레이를 찾지 못했어요','Replay not found'),'');button($('pop'),L('닫기','Close'),()=>close());return}return rpVerifyBlob(blob)}
if(RP_ON){setTimeout(()=>{try{const v=RRQ.get('verify');if(v){const[day,addr]=v.split(':');if(/^\d{8}$/.test(day)&&/^g1[0-9a-z]{38}$/.test(addr))rpVerifyFromChain(day,addr)}else if(RRQ.get('blob')){const b=sessionStorage.getItem('rift.rp.blob');if(b)rpVerifyBlob(b)}}catch(e){console.error(e)}},1200)}
window.rpVerifyBlob=rpVerifyBlob;
