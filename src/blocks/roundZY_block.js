/* ===== ZY: 🛠 관리자 버튼 · 🎁 쿠폰 교환 신청 · 관리자용 신청 목록(스프레드시트) + 어뷰징 의심 표시 =====
   - 전화번호·텔레그램은 체인에 올리지 않음. Vercel 서버(/api/coupon)의 비공개 저장소로만 보내고 관리자만 열람.
   - 서버는 체인에서 실제로 쿠폰을 받은 지갑인지(Has) 확인한 뒤에만 신청을 받음. 접속 IP·기기 값은 부정 수령 확인용. */
const ZY_API=(/vercel\.app$/.test(location.hostname)?'':'https://rift-runner-go.vercel.app')+'/api/coupon';
const ZY_TG='https://t.me/join_gnoland_kr',ZY_AK='rift.admkey';
const zyDev=()=>{try{let v=localStorage.getItem('rift.dev');if(!v){v=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(36)).join('').slice(0,20).padEnd(10,'0');localStorage.setItem('rift.dev',v)}return v}catch{return 'nodevice00'}};
let zyAdmin='';(async()=>{for(let i=0;i<5&&!zyAdmin;i++){try{zyAdmin=drStr(await drQ('Admin()'))}catch{}if(!zyAdmin)await new Promise(r=>setTimeout(r,4000))}try{zyTop()}catch{}})();
const zyIsAdmin=()=>!!(zyAdmin&&acct.addr&&acct.addr===zyAdmin);
/* 메뉴바: 🎁 쿠폰 교환 (누구나) · 🛠 관리자 (관리자 지갑일 때만) */
{const s=document.createElement('style');s.textContent=`#gtopCoupon{border-color:#ff9fd0!important;color:#ffd6ec!important;font-weight:700}#gtopAdmin{border-color:#ff6a6a!important;color:#ffd0d0!important;font-weight:800}
.zyform label{display:block;margin:10px 0 4px;font-weight:700}.zyform input[type=text],.zyform input[type=tel]{width:100%;padding:9px 10px;font-size:15px;border-radius:8px;border:1px solid #3a5a86;background:#0b1626;color:#fff}
.zyform .zyc{display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:13px}.zyform small{color:#a9bbd8}.zyform a{color:#4ff0d0;font-weight:700}
.zysheet{max-height:52vh;overflow:auto;border:1px solid #2f5a7a;border-radius:8px;margin:8px 0}.zysheet table{border-collapse:collapse;font-size:12px;min-width:980px;width:100%}
.zysheet th{position:sticky;top:0;background:#14304d;color:#d8fff6;text-align:left}.zysheet th,.zysheet td{border:1px solid #23415f;padding:5px 6px;white-space:nowrap}.zysheet tr.sus td{background:#3a1414}.zysheet .flag{color:#ff9a8a;font-weight:700}
.zysheet td button{font-size:11px;padding:2px 6px;margin:1px}.zysum{font-size:13px;margin:6px 0}`;document.head.append(s)}
function zyTop(){try{const g=$('gtopFaucet')||$('gtopGuide');if(!g)return;
  if(!$('gtopCoupon')){const b=document.createElement('button');b.id='gtopCoupon';b.type='button';b.textContent='🎁 '+L('쿠폰 교환','Coupons');b.onclick=()=>zyMine();g.after(b)}
  let a=$('gtopAdmin');if(zyIsAdmin()){if(!a){a=document.createElement('button');a.id='gtopAdmin';a.type='button';a.textContent='🛠 '+L('관리자','Admin');a.onclick=()=>drAdmin();$('gtopCoupon').after(a)}}else if(a)a.remove()}catch(e){console.error(e)}}
{const base=home;home=function(...a){const r=base(...a);try{zyTop()}catch{}return r}}
setInterval(()=>{try{zyTop()}catch{}},4000);
/* 내 쿠폰 목록 → 교환 신청 */
async function zyMine(){const d=modal('🎁 '+L('내 GA 쿠폰 · 교환 신청','My GA coupons · exchange'),L('게임에서 받은 쿠폰을 실제 쿠폰으로 바꾸려면 교환 신청을 해 주세요. 지갑 + 구글을 연결한 플레이어만 쿠폰이 떨어집니다.','Request an exchange for coupons you won. Coupons drop only for players with wallet + Google linked.'));const pop=$('pop'),out=document.createElement('div');pop.append(out);
  if(!acct.addr){out.innerHTML=`<p>${L('지갑을 먼저 연결해 주세요.','Connect a wallet first.')}</p>`;button(pop,L('닫기','Close'),()=>close());return}
  out.innerHTML='⏳';try{await drLoad()}catch{}const mine=[];for(const x of DR.list){let has=!!DR.mine[x.id];if(!has){try{has=drBool(await drQ(`Has(${qs(x.id)},${qs(acct.addr)})`))}catch{}}if(has)mine.push(x)}
  out.innerHTML=mine.length?'':`<p>${L('아직 받은 쿠폰이 없어요. 지갑 + 구글을 연결하고 출격하면 기간 중에 쿠폰이 떨어질 수 있어요.','No coupons yet. Link wallet + Google and fly during an event period.')}</p>`;
  for(const x of mine){const r=document.createElement('div');r.className='rpbar';r.innerHTML=`<b>${gwEsc(drLabel(x))}</b> <small>${drPeriod(x.id)?drPeriod(x.id).txt:''}</small> `;button(r,L('교환 신청하기','Request exchange'),()=>zyForm(x),'go');out.append(r)}
  button(pop,L('닫기','Close'),()=>close())}
async function zyForm(x){const d=modal('🎁 '+L('쿠폰 교환 신청','Coupon exchange'),`${gwEsc(drLabel(x))}`);const pop=$('pop'),f=document.createElement('div');f.className='zyform';pop.append(f);
  f.innerHTML=`<label>1. ${L('텔레그램 아이디','Telegram handle')}</label><input type=text id=zytg placeholder="@my_handle" autocomplete=off>
  <div class=zyc><input type=checkbox id=zyjoin> <span>${L('그노랜드 한국 텔레그램방에 들어와 있어요 (필수 조건)','I am in the Gno.land Korea Telegram group (required)')} · <a href="${ZY_TG}" target=_blank rel=noopener>${L('텔레그램방 들어가기 ↗','Join the group ↗')}</a></span></div>
  <label>2. ${L('휴대폰 번호','Phone number')}</label><input type=tel id=zyph placeholder="010-1234-5678" autocomplete=off>
  <label>3. ${L('그노랜드 지갑 주소','Gno.land wallet address')}</label><input type=text id=zyad value="${gwEsc(acct.addr)}" readonly>
  <small>${L('쿠폰을 받은 지갑 주소예요 (자동 입력).','The wallet that won the coupon (filled in).')}</small>
  <div class=zyc style="margin-top:10px"><input type=checkbox id=zyok> <span>${L('개인정보 수집·이용에 동의합니다. 항목: 텔레그램 아이디, 휴대폰 번호, 지갑 주소, 접속 IP·기기 식별값 · 목적: 쿠폰 발송과 중복·부정 수령 확인 · 보관: 발송 완료 후 30일 이내 삭제 · 동의하지 않으면 교환할 수 없어요.','I agree to the collection of: Telegram handle, phone, wallet, IP and device id · purpose: sending the coupon and checking duplicate claims · kept until 30 days after delivery.')}</span></div>
  <p class=gwmsg></p>`;
  const row=document.createElement('div');row.className='zjnav';pop.append(row);
  button(row,L('신청하기','Submit'),async ev=>{const bt=ev.target;const msg=t=>gwMsg(pop,t,'err');const tg=$('zytg').value.trim().replace(/^@/,''),ph=$('zyph').value.replace(/[^\d+]/g,'');
    if(!/^[A-Za-z0-9_]{5,32}$/.test(tg))return msg(L('텔레그램 아이디를 확인해 주세요 (영문·숫자·_ 5자 이상)','Check the Telegram handle'));if(!$('zyjoin').checked)return msg(L('그노랜드 텔레그램방에 먼저 들어와 주세요','Join the Gno.land Telegram group first'));
    if(!/^\+?\d{9,15}$/.test(ph))return msg(L('휴대폰 번호를 확인해 주세요','Check the phone number'));if(!$('zyok').checked)return msg(L('개인정보 수집에 동의해야 신청할 수 있어요','Consent is required'));
    bt.disabled=true;gwMsg(pop,L('구글 계정 확인 중…','Checking Google…'));let gid='';try{gid=await zsHex('rift-coupon|'+await zsGoogleId())}catch{bt.disabled=false;return msg(L('구글 연결을 확인하지 못했어요. 위의 "구글 연결"을 먼저 해 주세요','Could not verify Google — link Google first'))}
    gwMsg(pop,L('보내는 중…','Sending…'));try{const r=await fetch(ZY_API+'?action=claim',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({drop:x.id,addr:acct.addr,tg,phone:ph,gid,dev:zyDev(),consent:true,joined:true})});const j=await r.json().catch(()=>({}));
      if(r.ok&&j.ok){try{localStorage.setItem('rift.req.'+x.id,'1')}catch{}f.innerHTML=`<p>✅ ${L('신청 완료! 관리자가 확인한 뒤 텔레그램이나 문자로 쿠폰을 보내 드려요. 정보를 고치려면 다시 신청하면 덮어써집니다.','Done! The admin will send the coupon after checking. Submit again to update your details.')}</p>`;row.remove();button(pop,L('닫기','Close'),()=>close());return}
      bt.disabled=false;msg('⚠ '+({NOT_CONFIGURED:L('교환 신청 서버가 아직 준비되지 않았어요. 관리자에게 알려 주세요','The exchange server is not set up yet'),NOT_CLAIMED_ON_CHAIN:L('체인에 이 쿠폰 수령 기록이 없어요. 결과 화면에서 "수령하기"를 먼저 해 주세요','No on-chain claim for this coupon yet')}[j.error]||j.error||('HTTP '+r.status)))}
    catch(e){bt.disabled=false;msg('⚠ '+(e.message||e))}},'go');
  button(row,L('취소','Cancel'),()=>close())}
/* 결과 화면: 수령이 끝나면 교환 신청 버튼 */
{const c0=chickenClaimUI;chickenClaimUI=function(d){const res=c0(d);try{const iv=setInterval(()=>{const box=d.querySelector('.gnobox');if(!box||!document.body.contains(box))return clearInterval(iv);if(R&&R.chickenClaimed&&!box.querySelector('.zyex')){const it=DR.list.find(x=>x.id===R.dropId);if(it){const b=button(box,'🎁 '+L('쿠폰 교환 신청하기','Request exchange'),()=>zyForm(it),'go');b.classList.add('zyex')}clearInterval(iv)}},600)}catch{}return res}}
/* 관리자 화면: 신청 목록 (스프레드시트) */
{const base=drAdmin;drAdmin=async function(...a){const r=await base(...a);try{const pop=$('pop');if(pop&&zyIsAdmin()&&!pop.querySelector('.zyadm')){const w=document.createElement('div');w.className='rpbar zyadm';pop.append(w);[...pop.children].filter(e=>e.tagName==='BUTTON'&&/^(닫기|Close)$/.test(e.textContent.trim())).forEach(e=>pop.append(e));zyAdm(w)}}catch(e){console.error(e)}return r}}
async function zyAdm(w,msg){let key='';try{key=localStorage.getItem(ZY_AK)||''}catch{}
  w.innerHTML=`<b>📋 ${L('쿠폰 교환 신청 목록','Exchange requests')}</b> ${msg||''}<br><small>${L('같은 IP · 같은 기기 · 같은 구글 · 같은 전화 · 같은 텔레그램이 여러 지갑에서 신청하면 빨간 줄로 표시돼요.','Rows sharing an IP, device, Google account, phone or Telegram across wallets are marked red.')}</small><div class=zyrows></div>`;
  if(!key){const i=document.createElement('input');i.type='password';i.placeholder=L('관리자 비밀번호 (Vercel의 ADMIN_KEY)','Admin password (ADMIN_KEY in Vercel)');i.style.width='60%';w.append(i);button(w,L('열기','Open'),()=>{try{localStorage.setItem(ZY_AK,i.value.trim())}catch{}zyAdm(w)},'go');return}
  const box=w.querySelector('.zyrows');box.textContent='⏳';let rows=[];
  try{const r=await fetch(ZY_API+'?action=list',{headers:{'X-Admin-Key':key},cache:'no-store'});const j=await r.json().catch(()=>({}));
    if(r.status===401){try{localStorage.removeItem(ZY_AK)}catch{}return zyAdm(w,'⚠ '+L('비밀번호가 달라요','Wrong password'))}if(j.error==='NOT_CONFIGURED'){box.innerHTML='⚠ '+L('서버 저장소(Upstash)와 ADMIN_KEY 설정이 필요해요.','Server storage (Upstash) and ADMIN_KEY are not set up yet.');return}if(!r.ok)throw Error(j.error||r.status);rows=j.rows||[]}
  catch(e){box.textContent='⚠ '+(e.message||e);return}
  const keys=['ip','dev','gid','phone','tg'],nm={ip:'IP',dev:L('기기','device'),gid:L('구글','Google'),phone:L('전화','phone'),tg:L('텔레그램','Telegram')};const by={};
  for(const k of keys){by[k]={};for(const x of rows){if(!x[k])continue;(by[k][x[k]]=by[k][x[k]]||new Set()).add(x.addr)}}
  const flags=x=>keys.filter(k=>x[k]&&by[k][x[k]].size>1).map(k=>`${nm[k]} ×${by[k][x[k]].size}`);
  const st={new:L('대기','new'),check:L('확인 중','checking'),sent:L('발송 완료','sent'),reject:L('거절','rejected')};
  const sus=rows.filter(x=>flags(x).length).length;
  box.innerHTML=`<p class=zysum>${L(`신청 ${rows.length}건 · 의심 ${sus}건`,`${rows.length} requests · ${sus} suspicious`)}</p><div class=zysheet><table><tr><th>${L('신청 시각','Time')}</th><th>${L('쿠폰','Coupon')}</th><th>${L('지갑','Wallet')}</th><th>${L('텔레그램','Telegram')}</th><th>${L('전화','Phone')}</th><th>IP</th><th>${L('기기','Device')}</th><th>${L('의심','Flags')}</th><th>${L('상태','Status')}</th><th></th></tr>${rows.map((x,i)=>{const fl=flags(x);return`<tr class="${fl.length?'sus':''}" data-i="${i}"><td>${new Date(x.at).toLocaleString()}</td><td>${gwEsc(x.drop)}</td><td><code>${gwEsc(x.addr)}</code></td><td>${gwEsc(x.tg)}</td><td>${gwEsc(x.phone)}</td><td>${gwEsc(x.ip)}</td><td>${gwEsc(String(x.dev).slice(0,8))}</td><td class=flag>${fl.join(', ')}</td><td>${st[x.status]||x.status}</td><td></td></tr>`}).join('')}</table></div>`;
  box.querySelectorAll('tr[data-i]').forEach(tr=>{const x=rows[+tr.dataset.i],td=tr.lastElementChild;const mk=(lab,s)=>button(td,lab,async()=>{if(s==='delete'&&!confirm(L('이 신청을 지울까요? (개인정보 삭제)','Delete this request (personal data)?')))return;try{const r=await fetch(ZY_API+'?action=mark',{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Key':key},body:JSON.stringify({id:x.id,status:s})});if(!r.ok)throw Error((await r.json().catch(()=>({}))).error||r.status);zyAdm(w)}catch(e){alert(e.message||e)}});
    mk(L('발송','Sent'),'sent');mk(L('확인','Check'),'check');mk(L('거절','Reject'),'reject');mk('🗑','delete')});
  const csv=()=>{const h=['time','coupon','wallet','telegram','phone','ip','device','flags','status'];const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const t='﻿'+[h.join(',')].concat(rows.map(x=>[new Date(x.at).toLocaleString(),x.drop,x.addr,x.tg,x.phone,x.ip,x.dev,flags(x).join(' / '),x.status].map(q).join(','))).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='rift-coupon-requests.csv';a.click()};
  button(w,'⬇️ '+L('엑셀(CSV)로 받기','Download CSV'),csv);button(w,'🔄 '+L('새로고침','Refresh'),()=>zyAdm(w));button(w,L('비밀번호 지우기','Forget password'),()=>{try{localStorage.removeItem(ZY_AK)}catch{}zyAdm(w)})}
