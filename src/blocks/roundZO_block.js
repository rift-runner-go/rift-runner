/* ===== ZO: GA 쿠폰 드롭 — 관리자가 realm에서 정한 한정 쿠폰(종목: 치킨 · 커피)만 게임에 떨어짐 =====
   - 종목은 드롭 id 앞부분으로 구분: chicken_… = 치킨, coffee_… = 커피. 종목별로 따로 켜고 끌 수 있고 수량도 따로.
   - 전체 수량·1인 1개는 riftdrops realm이 판정. 다 나가면 게임에서도 더 이상 떨어지지 않음.
   - 관리자 화면: ?admin=1 (관리자 지갑으로 연결해야 버튼이 동작, realm이 관리자만 허용).
   - G는 게임 잔액 · 출금 함수 없음. 관리자가 출금을 열고 자기 지갑에서 보내 줄 때만 지급. */
const DR_REALM='gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftdrops';
let DR={live:false,list:[],act:null,acts:[],mine:{}};
const DR_CATS={chicken:{ko:'치킨',en:'Chicken',ic:'🍗',col:'#ffc45c'},coffee:{ko:'커피',en:'Coffee',ic:'☕',col:'#c89b6d'}};
const drCat=id=>DR_CATS[String(id).split(/[_-]/)[0]]||DR_CATS.chicken;
const drLabel=x=>{const c=drCat(x.id);return `${c.ic} ${x.name||L('GA 쿠폰 · '+c.ko,'GA coupon · '+c.en)}`};
async function drQ(expr,ms=9000){return await rpcGet('vm/qeval',`${DR_REALM}.${expr}`,ms)}
const drStr=raw=>{const t=String(raw).trim();if(/^\(\s*string\)$/.test(t))return '';const m=/^\("([\s\S]*)" string\)$/.exec(t);return m?JSON.parse('"'+m[1]+'"'):''};
const drBool=raw=>/^\(true/.test(String(raw).trim());
async function drTx(func,args,send=''){if(!window.adena||!acct.addr)throw Error('NO_WALLET');if(acct.chain==='gnoland-1')throw Error('MAINNET');
  const r=await adena.DoContract({messages:[{type:'/vm.m_call',value:{caller:acct.addr,send,pkg_path:DR_REALM,func,args}}],gasFee:1000000,gasWanted:30000000});
  if(!r||r.status!=='success')throw Error(r&&/REJECT/i.test((r.type||'')+(r.message||''))?'REJECTED':(r&&(r.message||r.type))||'TX_FAILED');return r}
function drParse(txt){return txt.trim()?txt.trim().split('\n').map(l=>{const[id,name,sup,cl,ch,on,vf]=l.split('|');return{id,name,supply:+sup,claimed:+cl,chance:+ch,active:on==='1',verify:vf==='1'}}):[]}
const drLocalHas=id=>{try{return localStorage.getItem('gnome.rift.drop.'+id)==='1'}catch{return false}};
async function drLoad(){try{DR.list=drParse(drStr(await drQ('Drops()')));DR.live=true;DR.acts=DR.list.filter(d=>d.active&&d.claimed<d.supply);DR.act=DR.acts[0]||null;
    if(acct.addr)for(const a of DR.acts){try{DR.mine[a.id]=drBool(await drQ(`Has(${qs(a.id)},${qs(acct.addr)})`))}catch{}}
    if(typeof chickenLeft!=='undefined')chickenLeft=DR.acts.reduce((n,a)=>n+a.supply-a.claimed,0)}catch{DR.live=false}}
setTimeout(drLoad,1800);setInterval(()=>{if(mode!=='play')drLoad()},60000);
/* 드랍 판정: realm이 살아 있으면 관리자가 정한 드랍만, 다 나갔거나 이미 받은 사람이면 안 떨어짐 */
/* 한 판에 쿠폰은 최대 1장. 종목마다 따로 굴리고, 이미 받은 종목·다 나간 종목은 빠짐 */
/* 기간 드롭: id = 종목_MMDDMMDD (예: chicken_12101212 = 12/10~12/12). 수량이 기간 동안 고르게 풀림 (한국 시간) */
function drPeriod(id){const m=/_(\d{2})(\d{2})(\d{2})(\d{2})/.exec(String(id));if(!m)return null;const K=9*36e5,now=Date.now(),y=new Date(now+K).getUTCFullYear();
  let s=Date.UTC(y,+m[1]-1,+m[2])-K;if(s<now-200*864e5)s=Date.UTC(y+1,+m[1]-1,+m[2])-K;let e=Date.UTC(new Date(s+K).getUTCFullYear(),+m[3]-1,+m[4])-K+864e5-1;if(e<s)e=Date.UTC(new Date(s+K).getUTCFullYear()+1,+m[3]-1,+m[4])-K+864e5-1;return{s,e,txt:`${+m[1]}/${+m[2]}~${+m[3]}/${+m[4]}`}}
function drAvail(d){const p=drPeriod(d.id),now=Date.now();if(!p)return d.supply-d.claimed;if(now<p.s||now>p.e)return 0;const rel=Math.min(d.supply,Math.ceil(d.supply*(now-p.s+1)/(p.e-p.s)));return Math.max(0,rel-d.claimed)}
/* 지갑 + 구글을 모두 연결한 사람에게만 떨어짐 */
const drEligible=()=>{try{return !!(acct.addr&&P.gLinked)}catch{return false}};
const drCanDrop=()=>{if(!R||R.chicken||R.chickenDrop||drill||(window.RR&&RR.on))return false;if(!DR.live)return null;if(!drEligible())return false;const el=DR.acts.filter(d=>!DR.mine[d.id]&&!drLocalHas(d.id)&&drAvail(d)>0);return el.length?el:false};
function drRoll(e,mult){const el=drCanDrop();if(!el)return;for(const d of el){if(Math.random()<(drPeriod(d.id)?(mult>=500?1:mult>=60?.04:.0015):Math.min(.5,d.chance/1e6*mult))){R.chickenDrop=true;R.pendDrop=d.id;const c=drCat(d.id);lootInfo[8][0]=c.ic;lootInfo[8][1]=c.col;lootInfo[8][2]='GA 쿠폰 · '+c.ko;lootInfo[8][3]='GA coupon · '+c.en;drop(e.x-10,e.y,8);return}}}
{const g0=gDrops,r0=rareDrop;
  gDrops=function(e,boss){const ok=drCanDrop();if(ok===null)return g0(e,boss);if(boss){for(let i=0;i<3;i++)drop(e.x+(i-1)*14,e.y+8,7)}else drop(e.x+10,e.y,7);
    if(ok)drRoll(e,boss?500:e.m?60:1)};
  rareDrop=function(e){const ok=drCanDrop();if(ok===null)return r0(e);if(Math.random()<.0015)drop(e.x+10,e.y,7);if(ok)drRoll(e,1)}}
{const p0=chickenPick;chickenPick=function(){p0();const it=DR.live&&R&&(DR.list.find(x=>x.id===R.pendDrop)||DR.act);if(it){R.dropId=it.id;R.notice=L(`${drLabel(it)} 발견! 결과 화면에서 수령`,`${drLabel(it)} found! Claim it on the result screen`)}}}
{const c0=chickenClaimUI;chickenClaimUI=function(d){if(!DR.live||!R||!R.dropId)return c0(d);const it=DR.list.find(x=>x.id===R.dropId)||DR.act;const box=document.createElement('div');box.className='gnobox';d.append(box);
  const draw=msg=>{box.innerHTML=`<b>${gwEsc(drLabel(it))} ${L('발견','found')}</b> · ${L(`남은 수량 ${it.supply-it.claimed}/${it.supply} · 1인 1개`,`${it.supply-it.claimed}/${it.supply} left · one per person`)}<br><small>${L('수량과 1인 1개 규칙은 realm(체인)이 판정합니다. 실제 전달은 커뮤니티 관리자가 확인 후 진행해요.','Supply and one-per-person are enforced by the realm. The community admin checks claims before sending the reward.')}</small><p>${msg||''}</p>`;
    if(R.chickenClaimed)return;
    if(!acct.addr){button(box,L('지갑 연결하고 수령하기','Connect a wallet to claim'),()=>{try{gwPick()}catch{walletConnect(false)}});return}
    const c=button(box,L('수령하기','Claim'),async()=>{c.disabled=true;draw(L('지갑 승인 대기…','Waiting for the wallet…'));let msg;
      try{await drTx('ClaimDrop',[it.id]);if(!await chainWait(async()=>drBool(await drQ(`Has(${qs(it.id)},${qs(acct.addr)})`))))throw Error('NOT_CONFIRMED');R.chickenClaimed=true;DR.mine[it.id]=true;try{localStorage.setItem('gnome.rift.drop.'+it.id,'1')}catch{}
        msg='✅ '+L('수령 기록 완료 (체인) · 관리자가 확인 후 전달합니다. 지갑 주소를 커뮤니티에 알려 주세요.','Claim recorded on-chain · the admin will deliver after checking. Share your wallet address with the community.')}
      catch(e){const m=String(e.message||e);msg='⚠ '+(/already claimed/.test(m)?L('이미 받은 보상이에요 (1인 1개).','Already claimed (one per person).'):/all of this drop/.test(m)?L('방금 전부 소진됐어요.','Just ran out.'):/verified account/.test(m)?L('인증된 지갑만 받을 수 있어요. 관리자에게 지갑 주소를 보내 인증받은 뒤 다시 눌러 주세요: ','Verified wallets only. Get verified by the admin, then try again: ')+acct.addr:m)}
      await drLoad();draw(msg)},'go');c.disabled=it.claimed>=it.supply};draw()}}
/* ===== 관리자 화면 (?admin=1) ===== */
if(new URLSearchParams(location.search).get('admin')){setTimeout(()=>drAdmin(),1500)}
async function drAdmin(msg){const d=modal(L('🛠 GA 쿠폰 드롭 관리자','🛠 GA coupon drops admin'),L('관리자 지갑으로 연결하면 종목별(치킨 · 커피) GA 쿠폰의 기간·수량을 정하고, 수령자 확인·전달 표시, G 출금 요청 지급을 할 수 있어요. 모든 규칙은 realm이 판정합니다.','Connect the admin wallet to create limited rewards (supply · chance), check claimers, mark delivery and pay G cash-out requests. The realm enforces every rule.'));
  const pop=$('pop'),out=document.createElement('div');pop.append(out);if(msg){const p=document.createElement('p');p.innerHTML=msg;out.append(p)}
  let adm='';try{adm=drStr(await drQ('Admin()'))}catch(e){out.append(Object.assign(document.createElement('p'),{textContent:L('riftdrops realm이 아직 배포되지 않았어요.','The riftdrops realm is not deployed yet.')}));button(pop,L('닫기','Close'),()=>close());return}
  const me=acct.addr||'';const isA=me&&me===adm;const st=document.createElement('p');st.innerHTML=`${L('관리자','Admin')}: <code>${adm.slice(0,10)}…</code> · ${L('내 지갑','My wallet')}: ${me?`<code>${me.slice(0,10)}…</code>`:L('연결 안 됨','not connected')} ${isA?'✅':me?'⛔ '+L('관리자 아님','not admin'):''}`;out.append(st);
  if(!me)button(out,L('지갑 연결','Connect wallet'),()=>{try{gwPick()}catch{walletConnect(false)}const t=setInterval(()=>{if(acct.addr){clearInterval(t);drAdmin()}},800);setTimeout(()=>clearInterval(t),120000)},'go');
  const run=(label,fn)=>async()=>{try{await fn();await new Promise(r=>setTimeout(r,2500));drAdmin('✅ '+label)}catch(e){drAdmin('⚠ '+gwEsc(e.message||e))}};
  await drLoad();
  const t=document.createElement('table');t.className='rptab';t.innerHTML=`<tr><th>${L('보상','Reward')}</th><th>${L('남음','Left')}</th><th>${L('기간 · 지금 풀린 수','Period · out now')}</th><th>${L('상태','On')}</th><th></th></tr>`;out.append(t);
  for(const x of DR.list){const tr=document.createElement('tr');tr.innerHTML=`<td>${gwEsc(drLabel(x))}<br><small>${x.id}</small></td><td>${x.supply-x.claimed}/${x.supply}</td><td>${drPeriod(x.id)?drPeriod(x.id).txt+' · '+drAvail(x):(x.chance/1e4).toFixed(2)+'%'}</td><td>${x.active?'ON':'OFF'}${x.verify?' 🔐':''}</td>`;const td=document.createElement('td');tr.append(td);t.append(tr);
    button(td,L('수령자','Claims'),()=>drClaims(x,isA));
    if(isA){button(td,x.active?L('끄기','Turn off'):L('켜기','Turn on'),run(L('변경됨','Updated'),()=>drTx('SetDrop',[x.id,String(x.supply),String(x.chance),x.active?'false':'true',x.verify?'true':'false'])));
      button(td,L('수량 바꾸기','Edit supply'),()=>{const s=prompt(L('전체 수량','Total supply'),x.supply);if(s==null)return;const c=drPeriod(x.id)?x.chance/1e4:prompt(L('적 1마리당 확률 (%) — 보스는 500배, 정예는 60배','Chance per enemy kill (%) — boss ×500, elite ×60'),x.chance/1e4);if(c==null)return;run(L('변경됨','Updated'),()=>drTx('SetDrop',[x.id,String(Math.max(0,parseInt(s)||0)),String(Math.round(parseFloat(c)*1e4)||0),x.active?'true':'false',confirm(L('인증된 지갑만 받게 할까요? (1인 1지갑)','Verified wallets only? (one wallet per person)'))?'true':'false']))()})}}
  if(!DR.list.length)out.append(Object.assign(document.createElement('p'),{textContent:L('아직 만든 보상이 없어요.','No rewards yet.')}));
  if(isA){const f=document.createElement('div');f.className='rpbar';f.innerHTML=`<b>＋ ${L('새 GA 쿠폰','New GA coupon')}</b><br><select id=drcat style="width:26%"><option value=chicken>🍗 ${L('치킨','Chicken')}</option><option value=coffee>☕ ${L('커피','Coffee')}</option></select> <input id=drnm placeholder="${L('이름 (비우면 GA 쿠폰 · 종목)','Name (blank = GA coupon · type)')}" style="width:40%"><br>${L('기간','Period')} <input id=drs type=date style="width:34%"> ~ <input id=dre type=date style="width:34%"><br>${L('기간 동안 나올 수량','Pieces for the period')} <input id=drsp type=number value=10 min=1 style="width:22%"> ${L('개','pcs')}<br><small>${L('수량이 기간 동안 고르게 풀려요 (예: 3일에 10개 → 하루 약 3~4개). 지갑 + 구글을 연결한 플레이어에게만 떨어지고, 보스를 잡으면 확정, 정예·일반 적은 낮은 확률.','Pieces are released evenly over the period. Only players with wallet + Google get drops; a boss kill always drops one, elites and normal foes rarely.')}</small><br><label><input id=drvf type=checkbox> 🔐 ${L('인증된 지갑만 (선택)','Verified wallets only (optional)')}</label>`;out.append(f);
    button(f,L('만들기','Create'),()=>{const cat=$('drcat').value,cc=DR_CATS[cat],sv=$('drs').value,ev=$('dre').value;if(!sv||!ev)return alert(L('시작일과 종료일을 고르세요','Pick start and end dates'));const md=v=>v.slice(5,7)+v.slice(8,10);let id=cat+'_'+md(sv)+md(ev),k=0;while(DR.list.some(x=>x.id===id)&&k<20)id=cat+'_'+md(sv)+md(ev)+'abcdefghijklmnopqrst'[k++];
      const nm=$('drnm').value.trim()||('GA 쿠폰 · '+cc.ko),sp=parseInt($('drsp').value)||0,ch=1000000;if(sp<1)return alert(L('수량을 1개 이상 넣으세요','Enter at least 1 piece'));run(L('만들었어요','Created'),()=>drTx('AddDrop',[id,nm,String(sp),String(ch),$('drvf').checked?'true':'false']))()},'go');
    const v=document.createElement('div');v.className='rpbar';out.append(v);let nv=0;try{nv=+(String(await drQ('Verified()')).match(/\d+/)||[0])[0]}catch{}
    v.innerHTML=`<b>🔐 ${L('지갑 인증 (1인 1지갑)','Wallet verification (one per person)')}</b> · ${L('인증됨','verified')} ${nv}<br><small>${L('텔레그램 아이디·전화번호는 체인에 올라가지 않습니다. 이 브라우저에만 있는 관리자 비밀키로 바꾼 해시(되돌릴 수 없음)만 기록돼요. 같은 사람이 다른 지갑으로 다시 인증하면 거절됩니다.','The Telegram ID / phone number never goes on-chain: only a keyed hash made with an admin secret kept in this browser. The same person cannot verify a second wallet.')}</small><br><input id=dvaddr placeholder="g1… ${L('지갑 주소','wallet')}" style="width:46%"> <input id=dvid placeholder="${L('텔레그램 @아이디 또는 전화번호','Telegram @id or phone')}" style="width:40%">`;
    button(v,L('인증하기','Verify'),async()=>{const a=$('dvaddr').value.trim(),raw=$('dvid').value.trim();if(!/^g1[0-9a-z]{38}$/.test(a)||!raw)return alert(L('지갑 주소와 아이디/번호를 입력하세요','Enter wallet and ID/phone'));const tag=await drTag(raw);if(!tag)return;run(L('인증됨','Verified'),()=>drTx('Verify',[a,tag]))()},'go');
    button(v,L('인증 해제','Unverify'),()=>{const a=$('dvaddr').value.trim();if(/^g1[0-9a-z]{38}$/.test(a))run(L('해제됨','Removed'),()=>drTx('Unverify',[a]))()});
    const g=document.createElement('div');g.className='rpbar';out.append(g);let open=false,reqs='';try{open=drBool(await drQ('CashoutOpen()'));reqs=drStr(await drQ('Requests()'))}catch{}
    g.innerHTML=`<b>G ${L('출금','cash-out')}</b> · ${open?L('열림','open'):L('닫힘 (기본값)','closed (default)')}<br><small>${L('G는 게임 잔액이라 realm에 출금 기능이 없어요. 출금을 열면 플레이어가 요청하고, 관리자가 자기 지갑에서 정확한 금액을 보내야만 지급됩니다.','G is a game balance: the realm has no withdraw function. When open, players file requests and are paid only when the admin sends the exact amount from the admin wallet.')}</small>`;
    button(g,open?L('출금 닫기','Close cash-out'):L('출금 열기','Open cash-out'),run(L('변경됨','Updated'),()=>drTx('SetCashout',[open?'false':'true'])));
    for(const l of reqs.trim()?reqs.trim().split('\n'):[]){const[id,addr,ug,,paid]=l.split('|');const r=document.createElement('div');r.innerHTML=`#${id} <code>${addr.slice(0,10)}…</code> ${(ug/1e6).toFixed(3)} G ${paid==='1'?'✅':''}`;g.append(r);
      if(paid!=='1')button(r,L('내 지갑에서 지급','Pay from my wallet'),()=>{if(confirm(L(`${(ug/1e6).toFixed(3)} 테스트 GNOT를 관리자 지갑에서 보냅니다. 계속할까요?`,`Send ${(ug/1e6).toFixed(3)} test GNOT from the admin wallet?`)))run(L('지급됨','Paid'),()=>drTx('PayCashout',[id],ug+'ugnot'))()})}}
  button(pop,L('닫기','Close'),()=>close())}
async function drClaims(x,isA){const d=modal(drLabel(x),L(`${x.claimed}/${x.supply}명 수령 · 1인 1개`,`${x.claimed}/${x.supply} claimed · one per person`));const pop=$('pop');let txt='';try{txt=drStr(await drQ(`Claims(${qs(x.id)})`))}catch{}
  const t=document.createElement('table');t.className='rptab';pop.append(t);
  for(const l of txt.trim()?txt.trim().split('\n'):[]){const[addr,at,dl,note]=l.split('|');const tr=document.createElement('tr');tr.innerHTML=`<td><code>${addr}</code><br><small>${new Date(+at*1000).toLocaleString()}</small></td><td>${dl==='1'?'✅ '+gwEsc(note||L('전달됨','delivered')):L('대기','pending')}</td>`;const td=document.createElement('td');tr.append(td);t.append(tr);
    if(isA&&dl!=='1'){button(td,L('전달 완료','Delivered'),async()=>{const n=prompt(L('메모 (선택, 예: 카톡 전송)','Note (optional)'),'')||'';try{await drTx('MarkDelivered',[x.id,addr,n]);drClaims(x,isA)}catch(e){alert(e.message||e)}});
      button(td,L('취소(수량 복구)','Revoke'),async()=>{if(!confirm(L('이 수령을 취소하고 수량을 1개 되돌릴까요?','Revoke this claim and return one to the pool?')))return;try{await drTx('Revoke',[x.id,addr]);drClaims(x,isA)}catch(e){alert(e.message||e)}})}}
  if(!txt.trim())pop.append(Object.assign(document.createElement('p'),{textContent:L('아직 수령자가 없어요.','No claims yet.')}));button(pop,L('관리자 화면으로','Back'),()=>drAdmin())}

/* 인증 태그: 아이디/번호를 정규화 → 관리자 비밀키(이 브라우저에만 저장)로 HMAC-SHA256. 비밀키를 잃으면 같은 사람도 다른 태그가 되니 백업 필요 */
async function drTag(raw){let id=String(raw).trim().toLowerCase();if(/^[+\d][\d\s-]{6,}$/.test(id)){id=id.replace(/[^\d]/g,'');if(id.startsWith('82'))id='0'+id.slice(2);id='tel:'+id}else id='tg:'+id.replace(/^@/,'');
  let sec='';try{sec=localStorage.getItem('gnome.rift.admsecret')||''}catch{}
  if(!sec){sec=prompt(L('관리자 비밀키를 정해 주세요 (8자 이상). 이 브라우저에만 저장되고 체인에 올라가지 않습니다. 다른 기기에서 인증하려면 같은 비밀키를 넣어야 하니 따로 적어 두세요.','Choose an admin secret (8+ chars). Stored only in this browser, never on-chain. Write it down: other devices need the same secret.'),'')||'';if(sec.length<8){alert(L('8자 이상이어야 해요','At least 8 characters'));return ''}try{localStorage.setItem('gnome.rift.admsecret',sec)}catch{}}
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(sec),{name:'HMAC',hash:'SHA-256'},false,['sign']);const b=new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode('rift-runner-verify|'+id)));return [...b].map(x=>x.toString(16).padStart(2,'0')).join('')}
