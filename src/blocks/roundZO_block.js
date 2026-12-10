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
const drStr=raw=>{const t=String(raw).trim();if(/^\(\s*string\)$/.test(t))return '';const m=/^\("([\s\S]*)" string\)$/.exec(t);if(!m)return '';let v;try{v=JSON.parse('"'+m[1].replace(/\\x([0-9a-fA-F]{2})/g,'\\u00$1')+'"')}catch{return ''}
  if(/[\u0080-\u00ff]/.test(v)&&!/[^\u0000-\u00ff]/.test(v)){try{v=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(v,ch=>ch.charCodeAt(0)))}catch{}}return v};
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
const drEligible=()=>{try{return !!(acct.addr&&P.gLinked)&&!(R&&R.guest)}catch{return false}};
const drCanDrop=()=>{if(!R||R.chicken||R.chickenDrop||drill||(window.RR&&RR.on))return false;if(!DR.live)return null;if(!drEligible())return false;const el=DR.acts.filter(d=>!DR.mine[d.id]&&!drLocalHas(d.id)&&drAvail(d)>0);return el.length?el:false};
function drRoll(e,mult){const el=drCanDrop();if(!el)return;for(const d of el){if(Math.random()<(drPeriod(d.id)?(mult>=500?.015:mult>=60?.0001:.000001):Math.min(.5,d.chance/1e6*mult))){R.chickenDrop=true;R.pendDrop=d.id;const c=drCat(d.id);lootInfo[8][0]=c.ic;lootInfo[8][1]=c.col;lootInfo[8][2]='GA 쿠폰 · '+c.ko;lootInfo[8][3]='GA coupon · '+c.en;drop(e.x-10,e.y,8);return}}}
{const g0=gDrops,r0=rareDrop;
  gDrops=function(e,boss){const ok=drCanDrop();if(ok===null&&drEligible())return g0(e,boss);if(boss){for(let i=0;i<3;i++)drop(e.x+(i-1)*14,e.y+8,7)}else drop(e.x+10,e.y,7);
    if(ok)drRoll(e,boss?500:e.m?60:1)};
  rareDrop=function(e){const ok=drCanDrop();if(ok===null&&drEligible())return r0(e);if(Math.random()<.0015)drop(e.x+10,e.y,7);if(ok)drRoll(e,1)}}
{const p0=chickenPick;chickenPick=function(){p0();const it=DR.live&&R&&(DR.list.find(x=>x.id===R.pendDrop)||DR.act);if(it){R.dropId=it.id;R.notice=L(`${drLabel(it)} 발견! 결과 화면에서 수령`,`${drLabel(it)} found! Claim it on the result screen`)}}}
{const c0=chickenClaimUI;chickenClaimUI=function(d){if(!DR.live||!R||!R.dropId)return c0(d);const it=DR.list.find(x=>x.id===R.dropId)||DR.act;const box=document.createElement('div');box.className='gnobox';d.append(box);
  const draw=msg=>{box.innerHTML=`<b>${gwEsc(drLabel(it))} ${L('발견','found')}</b> · ${L(`남은 수량 ${it.supply-it.claimed}/${it.supply} · 1인 1개`,`${it.supply-it.claimed}/${it.supply} left · one per person`)}<br><small>${L('수량과 1인 1개 규칙은 realm(체인)이 판정합니다. 실제 전달은 커뮤니티 관리자가 확인 후 진행해요.','Supply and one-per-person are enforced by the realm. The community admin checks claims before sending the reward.')}</small><p>${msg||''}</p>`;
    if(R.chickenClaimed)return;
    if(!acct.addr){button(box,L('지갑 연결하고 수령하기','Connect a wallet to claim'),()=>{try{gwPick()}catch{walletConnect(false)}});return}
    const c=button(box,L('GA 쿠폰 Claim','Claim GA coupon'),async()=>{if(typeof zyForm==='function'){zyForm(it,{claim:true,box,cancel:()=>draw(L('개인정보 수집에 동의해야 받을 수 있어요. 다시 누를 수 있어요.','Consent is needed to receive it. You can press again.')),done:()=>{R.chickenClaimed=true;DR.mine[it.id]=true;setTimeout(()=>draw('✅ '+L('수령 완료 · 관리자가 확인 후 보내 드려요','Claimed · the admin will send it after checking')),1800)}});return}c.disabled=true;draw(L('지갑 승인 대기…','Waiting for the wallet…'));let msg;
      try{await drTx('ClaimDrop',[it.id]);if(!await chainWait(async()=>drBool(await drQ(`Has(${qs(it.id)},${qs(acct.addr)})`))))throw Error('NOT_CONFIRMED');R.chickenClaimed=true;DR.mine[it.id]=true;try{localStorage.setItem('gnome.rift.drop.'+it.id,'1')}catch{}
        msg='✅ '+L('수령 기록 완료 (체인) · 관리자가 확인 후 전달합니다. 지갑 주소를 커뮤니티에 알려 주세요.','Claim recorded on-chain · the admin will deliver after checking. Share your wallet address with the community.')}
      catch(e){const m=String(e.message||e);msg='⚠ '+(/already claimed/.test(m)?L('이미 받은 보상이에요 (1인 1개).','Already claimed (one per person).'):/all of this drop/.test(m)?L('방금 전부 소진됐어요.','Just ran out.'):/verified account/.test(m)?L('인증된 지갑만 받을 수 있어요. 관리자에게 지갑 주소를 보내 인증받은 뒤 다시 눌러 주세요: ','Verified wallets only. Get verified by the admin, then try again: ')+acct.addr:m)}
      await drLoad();draw(msg)},'go');c.disabled=it.claimed>=it.supply};draw()}}
/* ===== 관리자 화면 (?admin=1) ===== */
if(new URLSearchParams(location.search).get('admin')){setTimeout(()=>drAdmin(),1500)}
{const st=document.createElement('style');st.textContent=`.adm .sec{margin:12px 0;padding:12px;border-radius:12px;border:1px solid #8f6f3e59;background:#0f0c09cc}.adm .sec>h4{margin:0 0 10px;font-size:15px;color:#ffe9a8}
.adm .chip{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12.5px;font-weight:700}.adm .ok{background:#123d2c;color:#8ff0c2}.adm .no{background:#3a1a1a;color:#ffb0b0}.adm .off{background:#2a2a2a;color:#bbb}
.adm table{width:100%;border-collapse:collapse;font-size:13.5px}.adm th{text-align:left;color:#cdbf9f;font-weight:600;padding:4px 6px;border-bottom:1px solid #ffffff1a}.adm td{padding:7px 6px;border-bottom:1px solid #ffffff0f;vertical-align:middle}.adm td button{font-size:12px;padding:4px 9px;margin:2px}
.adm .mk{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.adm .mk select,.adm .mk input{padding:7px 8px;border-radius:8px;border:1px solid #8f6f3e80;background:#1a1410;color:#fff;font-size:14px}.adm .mk input[type=number]{width:70px}.adm .hint{font-size:12px;color:#bfae8c;margin-top:8px}`;document.head.append(st)}
async function drAdmin(msg){const d=modal('🛠 '+L('관리자','Admin'),'');const pp=d.querySelector('p');if(pp&&!pp.textContent.trim())pp.remove();
  const pop=$('pop'),out=document.createElement('div');out.className='adm';pop.append(out);
  let adm='';try{adm=drStr(await drQ('Admin()'))}catch(e){out.innerHTML=`<p>${L('쿠폰 기능(riftdrops)을 불러오지 못했어요.','Could not load the coupon realm.')}</p>`;button(pop,L('닫기','Close'),()=>close());return}
  const me=acct.addr||'',isA=!!me&&me===adm;
  const head=document.createElement('div');head.innerHTML=isA?`<span class="chip ok">✅ ${L('관리자 지갑 연결됨','Admin wallet connected')}</span>`:me?`<span class="chip no">⛔ ${L('관리자 지갑이 아니에요','Not the admin wallet')}</span>`:`<span class="chip no">${L('지갑 연결 필요','Connect a wallet')}</span> `;out.append(head);
  if(!me)button(head,L('지갑 연결','Connect wallet'),()=>{try{gwPick()}catch{walletConnect(false)}const t=setInterval(()=>{if(acct.addr){clearInterval(t);drAdmin()}},800);setTimeout(()=>clearInterval(t),120000)},'go');
  if(msg){const p=document.createElement('p');p.innerHTML=msg;out.append(p)}
  const run=(label,fn)=>async()=>{try{await fn();await new Promise(r=>setTimeout(r,2500));drAdmin('✅ '+label)}catch(e){drAdmin('⚠ '+gwEsc(e.message||e))}};
  await drLoad();
  const s1=document.createElement('div');s1.className='sec';s1.innerHTML=`<h4>🎁 ${L('쿠폰','Coupons')}</h4>`;out.append(s1);
  if(!DR.list.length)s1.insertAdjacentHTML('beforeend',`<p>${L('아직 없어요. 아래에서 만들어 주세요.','None yet. Make one below.')}</p>`);
  else{const t=document.createElement('table');t.innerHTML=`<tr><th>${L('쿠폰','Coupon')}</th><th>${L('기간','Period')}</th><th>${L('남음','Left')}</th><th>${L('상태','Status')}</th><th></th></tr>`;s1.append(t);
    for(const x of DR.list){const p=drPeriod(x.id),tr=document.createElement('tr');const live=x.active&&(!p||(Date.now()>=p.s&&Date.now()<=p.e));
      tr.innerHTML=`<td>${gwEsc(drLabel(x))}</td><td>${p?p.txt:'-'}</td><td>${x.supply-x.claimed} / ${x.supply}</td><td>${!x.active?`<span class="chip off">${L('꺼짐','Off')}</span>`:live?`<span class="chip ok">${L('진행 중','Live')}</span>`:`<span class="chip off">${L('기간 아님','Not in period')}</span>`}${x.verify?` <span class="chip no" title="${L('수량 바꾸기를 한 번 누르면 풀려요','Press Edit once to unlock')}">${L('잠김','Locked')}</span>`:''}</td>`;
      const td=document.createElement('td');tr.append(td);t.append(tr);
      button(td,L('받은 사람','Winners'),()=>drClaims(x,isA));
      if(isA){button(td,x.active?L('끄기','Off'):L('켜기','On'),run(L('바꿨어요','Updated'),()=>drTx('SetDrop',[x.id,String(x.supply),String(x.chance),x.active?'false':'true','false'])));
        button(td,L('수량','Amount'),()=>{const v=prompt(L('전체 수량','Total pieces'),x.supply);if(v==null)return;run(L('바꿨어요','Updated'),()=>drTx('SetDrop',[x.id,String(Math.max(0,parseInt(v)||0)),String(x.chance),x.active?'true':'false','false']))()})}}}
  if(isA){const f=document.createElement('div');f.className='sec';out.append(f);
    f.innerHTML=`<h4>＋ ${L('쿠폰 만들기','New coupon')}</h4><div class="mk"><select id=drcat><option value=chicken>🍗 ${L('치킨','Chicken')}</option><option value=coffee>☕ ${L('커피','Coffee')}</option></select><input id=drs type=date value="2027-01-01"> ~ <input id=dre type=date value="2027-12-31"><input id=drsp type=number value=10 min=1> ${L('개','pcs')}</div><div class="hint">${L('지갑 + 구글 연결한 사람에게만 · 아주 낮은 확률로 떨어져요','Only wallet + Google players · very low chance')}</div>`;
    button(f.querySelector('.mk'),L('만들기','Create'),()=>{const cat=$('drcat').value,cc=DR_CATS[cat],sv=$('drs').value,ev=$('dre').value;if(!sv||!ev)return alert(L('기간을 고르세요','Pick the dates'));const md=v=>v.slice(5,7)+v.slice(8,10);let id=cat+'_'+md(sv)+md(ev),k=0;while(DR.list.some(x=>x.id===id)&&k<20)id=cat+'_'+md(sv)+md(ev)+'abcdefghijklmnopqrst'[k++];
      const sp=parseInt($('drsp').value)||0;if(sp<1)return alert(L('수량을 1개 이상 넣으세요','At least 1 piece'));run(L('만들었어요','Created'),()=>drTx('AddDrop',[id,'GA 쿠폰 · '+cc.ko,String(sp),'1000000','false']))()},'go');
    const g=document.createElement('div');g.className='sec';g.id='drcash';let open=false,reqs='';try{open=drBool(await drQ('CashoutOpen()'));reqs=drStr(await drQ('Requests()'))}catch{}
    g.innerHTML=`<h4>G ${L('출금','cash-out')}</h4><div style="font-size:13.5px;line-height:1.7">${L('G는 게임에서 획득할 수 있는 GNOT 입니다.<br>추후 출금 지원 예정<br>실시간 지급이 아닌 수동확인 후 지급예정','G is GNOT you can earn in the game.<br>Withdrawals are planned.<br>Paid after a manual check, not instantly.')}</div>`;
    button(g,open?L('출금 신청 닫기','Stop requests'):L('출금 신청 받기','Take requests'),run(L('바꿨어요','Updated'),()=>drTx('SetCashout',[open?'false':'true'])));
    for(const l of reqs.trim()?reqs.trim().split('\n'):[]){const[id,addr,ug,,paid]=l.split('|');const r=document.createElement('div');r.innerHTML=`#${id} <code>${addr.slice(0,10)}…</code> ${(ug/1e6).toFixed(3)} G ${paid==='1'?'✅':''}`;g.append(r);
      if(paid!=='1')button(r,L('내 지갑에서 지급','Pay from my wallet'),()=>{if(confirm(L(`${(ug/1e6).toFixed(3)} 테스트 GNOT를 관리자 지갑에서 보냅니다. 계속할까요?`,`Send ${(ug/1e6).toFixed(3)} test GNOT from the admin wallet?`)))run(L('지급됨','Paid'),()=>drTx('PayCashout',[id],ug+'ugnot'))()})}
    out.append(g)}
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
