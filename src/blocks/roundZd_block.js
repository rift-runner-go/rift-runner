/* ===== Zd: 홈 메뉴 다듬기 =====
   - 테스트 비행 · 오늘의 도전 · 앱 설치는 "예/아니오"를 먼저 물어봄
   - 앱 설치 메뉴는 사라지지 않음 (설치 창을 못 띄우는 브라우저면 직접 설치하는 법 안내)
   - 랭킹 보드: 누르면 화면이 바뀌지 않고 순위 창이 열림
   - 설계도를 열어도 대기화면 음악이 끊기지 않음
   - 파일럿 닉네임: 출격 전에 꼭 정하고, 다른 사람이 쓰는 이름은 못 씀 */
function zdAsk(title,text,yes,yesLabel){const d=modal(title,text||'');const row=document.createElement('div');row.className='zjnav';$('pop').append(row);
  button(row,yesLabel||L('예','Yes'),()=>{close();setTimeout(()=>yes(),30)},'go');button(row,L('아니오','No'),()=>{close();try{if(mode!=='play')home()}catch{}})}
const zdStandalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch{return false}};
function zdInstall(){if(zdStandalone())return zdAsk(L('📲 앱으로 실행 중','📲 Running as an app'),L('이미 홈 화면 앱으로 실행 중이에요.','You are already running the app.'),()=>{},L('확인','OK'));
  zdAsk(L('📲 홈 화면에 앱으로 설치','📲 Install as an app'),L('홈 화면에 Rift Runner 앱을 설치할까요?','Install Rift Runner on your home screen?'),async()=>{
    if(pwaEvt){const e=pwaEvt;try{e.prompt();const ch=await e.userChoice;if(ch&&ch.outcome==='accepted')pwaEvt=null}catch{}return}
    const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent);modal(L('📲 직접 설치하는 법','📲 How to install'),ios?L('Safari 아래쪽 공유 버튼 → "홈 화면에 추가"를 누르세요.','In Safari tap Share → "Add to Home Screen".'):L('브라우저 오른쪽 위 ⋮ 메뉴 → "앱 설치" 또는 "홈 화면에 추가"를 누르세요. 이미 설치했다면 홈 화면의 Rift Runner 아이콘으로 여세요.','Open the browser ⋮ menu → "Install app" or "Add to Home screen". If installed already, open the Rift Runner icon.'));button($('pop'),L('확인','OK'),()=>{close();home()})})}
async function zdRank(){const d=modal('🏆 '+L('랭킹 보드','Leaderboard'),'');const p0=d.querySelector('p');if(p0&&!p0.textContent.trim())p0.remove();const pop=$('pop'),out=document.createElement('div');pop.append(out);out.innerHTML='⏳';
  try{const top=await lbTop();out.innerHTML=(acct.addr?'':`<p style="font-size:13px;color:#cdbf9f">👤 ${L('게스트는 랭킹에 올라가지 않아요 · 지갑이나 구글을 연결하고 출격하면 자동 등록','Guests are not ranked · link a wallet or Google to be ranked automatically')}</p>`)+lbTable(top,acct.addr)}catch(e){out.innerHTML=`<p>⚠ ${lbEsc(lbWhy(e))}</p>`}
  const row=document.createElement('div');row.className='zjnav';pop.append(row);
  if(acct.addr)button(row,'🏅 '+L('내 순위','My rank'),()=>zwMine());
  button(row,'🎯 '+L('오늘의 랭킹전 (모두 같은 맵)','Daily ranked run (same map for all)'),()=>zdAsk(L('오늘의 랭킹전','Daily ranked run'),L('모두 같은 맵·같은 기체로 겨루는 랭킹전 화면으로 갈까요?','Go to the daily ranked run, where everyone flies the same map and hull?'),()=>{location.href=location.pathname+'?ranked=1'}));
  button(row,L('닫기','Close'),()=>{close();home()})}
function zdMenu(){const nav=$('launch');if(!nav)return;
  for(const b of nav.querySelectorAll('button')){if(b._zd)continue;const t=(b.querySelector('.tt b')||b).textContent.replace(/\s+/g,' ').trim(),f=b.onclick;
    if(/테스트 비행|Test flight/.test(t)&&f){b._zd=1;b.onclick=ev=>zdAsk('🎯 '+L('테스트 비행','Test flight'),L('테스트 비행에 참가하시겠습니까? (90초 연습 · 기록에 남지 않아요)','Start a test flight? (90-second practice · not recorded)'),()=>f.call(b,ev))}
    else if(/오늘의 도전|Daily challenge/.test(t)&&f){b._zd=1;b.onclick=ev=>zdAsk('🌀 '+L('오늘의 도전','Daily challenge'),L('오늘의 도전에 도전하시겠습니까?','Take on today’s challenge?'),()=>f.call(b,ev))}
    else if(/랭킹 보드|Leaderboard/.test(t)){b._zd=1;b.onclick=e=>{e.preventDefault();zdRank()}}
    else if(/홈 화면에|앱으로 설치|Install/.test(t)){b._zd=1;b.onclick=e=>{e.preventDefault();zdInstall()}}}
  if(!nav.querySelector('button.zdpwa')&&![...nav.querySelectorAll('button')].some(b=>/홈 화면에|앱으로 설치|Install/.test(b.textContent))){const b=button(nav,`<span class="tic">📲</span><span class="tt"><b>${L('홈 화면에<br>앱으로 설치','Install<br>as an app')}</b></span>`,()=>zdInstall(),'zdpwa');b._zd=1}}
/* 랭킹 보드 칸은 ?ranked=1 화면에서도 메뉴에 남겨 둠 */
{const base=home;home=function(...a){const r=base(...a);try{zdMenu();zdNameField()}catch(e){console.error(e)}return r}}
setInterval(()=>{try{if(mode==='home')zdMenu()}catch{}},1500);
/* 설계도(guide)를 홈에서 열면 대기화면 음악 유지 */
{const base=musicSync;musicSync=function(...a){if(mode==='guide'&&typeof backMode!=='undefined'&&backMode==='home'){mode='home';try{return base(...a)}finally{mode='guide'}}return base(...a)}}
/* ---------- 닉네임 ---------- */
const ZD_API=(/vercel\.app$/.test(location.hostname)?'':'https://rift-runner-go.vercel.app')+'/api/coupon';
const zdOk=n=>/^[0-9A-Za-z가-힣_]{2,12}$/.test(n||'')&&!/^pilot$/i.test(n);
async function zdTaken(n){const owner=acct.addr||zyDev();try{const r=await fetch(ZD_API+'?action=name',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n,owner,prev:P.name&&P.name!==n?P.name:''})});
    if(r.status===409)return true;if(r.ok)return false}catch{}
  try{const s=lbStr(await lbQ('Top(50)'));for(const l of s.split('\n')){const f=l.split('|');if(f[2]&&f[2].trim().toLowerCase()===n.toLowerCase()&&f[1]!==acct.addr)return true}}catch{}return false}
function zdNameAsk(then){const d=modal('✍ '+L('파일럿 이름을 정해 주세요','Choose your pilot name'),L('랭킹에 표시돼요 · 2~12자 (한글·영문·숫자·_) · 다른 사람이 쓰는 이름은 못 써요','Shown on the leaderboard · 2–12 letters, numbers or _ · must be unique'));const pop=$('pop');
  const i=document.createElement('input');i.maxLength=12;i.placeholder=L('예: 노움에이스','e.g. GnomeAce');i.value=zdOk(P.name)?P.name:'';i.style.cssText='width:100%;padding:10px;font-size:16px;border-radius:10px;border:1px solid #8f6f3e;background:#1a1410;color:#fff;margin:6px 0';pop.append(i);setTimeout(()=>i.focus(),50);
  const row=document.createElement('div');row.className='zjnav';pop.append(row);
  const ok=button(row,L('이 이름으로 시작','Use this name'),async()=>{const n=i.value.trim();if(!zdOk(n))return gwMsg(pop,L('2~12자, 한글·영문·숫자·_ 만 쓸 수 있어요','2–12 letters, numbers or _ only'),'err');ok.disabled=true;gwMsg(pop,L('이름 확인 중…','Checking…'));
    if(await zdTaken(n)){ok.disabled=false;return gwMsg(pop,L('이미 다른 파일럿이 쓰는 이름이에요. 다른 이름을 골라 주세요','That name is taken. Pick another'),'err')}
    P.name=n;save();const pi=$('pilot');if(pi)pi.value=n;close();setTimeout(()=>then&&then(),30)},'go');
  i.onkeydown=e=>{if(e.key==='Enter')ok.click()};button(row,L('취소','Cancel'),()=>{close();home()})}
function zdNameField(){const pi=$('pilot');if(!pi||pi._zd)return;pi._zd=1;pi.maxLength=12;pi.placeholder=L('이름을 정해 주세요','Choose a name');
  pi.dataset.ok=zdOk(P.name)?P.name:'';pi.addEventListener('change',async()=>{const n=pi.value.trim(),old=pi.dataset.ok||'';if(n===old)return;if(!zdOk(n)||await zdTaken(n)){alert(zdOk(n)?L('이미 다른 파일럿이 쓰는 이름이에요','That name is taken'):L('2~12자, 한글·영문·숫자·_ 만 쓸 수 있어요','2–12 letters, numbers or _ only'));pi.value=zdOk(old)?old:'';P.name=pi.value;save();return}P.name=n;pi.dataset.ok=n;save()})}
{const base=launch;launch=function(training,...a){try{if(!zdOk(P.name)&&!(typeof RR!=='undefined'&&RR.on)){const q=!!window.zzQuick,dly=typeof Z6D!=='undefined'&&Z6D;zdNameAsk(()=>{if(q)zaQuickGo();else if(dly)dailyGo();else launch(training,...a)});return}}catch(e){console.error(e)}return base(training,...a)}}
/* 랭킹 보드 칸을 눈에 띄게: 메뉴 맨 앞 · 두 칸 너비 · 금색 테두리 · 현재 1위 표시 */
{const s=document.createElement('style');s.textContent=`#launch button.zdrank{grid-column:span 2;order:-1;border:2px solid #ffd76a!important;background:linear-gradient(100deg,#3a2a08f2,#1d160cf2 60%),var(--zztex) center/360px!important;box-shadow:0 0 18px #ffd76a40!important;animation:zdglow 2.4s ease-in-out infinite}
#launch button.zdrank .tic{font-size:22px;background:#2a1f08!important;border-color:#ffd76a!important}#launch button.zdrank .tt b{color:#ffe9a8!important;font-size:16px}#launch button.zdrank .tt small{color:#ffd99a!important}
@keyframes zdglow{0%,100%{box-shadow:0 0 10px #ffd76a30}50%{box-shadow:0 0 22px #ffd76a70}}#launch{display:grid}`;document.head.append(s)}
function zdRankBtn(){const b=[...document.querySelectorAll('#launch button')].find(x=>/랭킹 보드|Leaderboard/.test((x.querySelector('.tt b')||x).textContent));if(!b)return;b.classList.add('zdrank');const ic=b.querySelector('.tic');if(ic&&ic.textContent!=='🏆')ic.textContent='🏆';
  const sm=b.querySelector('.tt small');const top=(typeof zwRows!=='undefined'&&zwRows&&zwRows[0])?zwRows[0]:null;const txt=top?L(`현재 1위 ${top.n||'Pilot'} · 눌러서 전체 순위 보기`,`No.1 now: ${top.n||'Pilot'} · tap for the full board`):L('누가 1위일까요? · 눌러서 순위 보기','Who is No.1? · tap to see the board');if(sm&&sm.textContent!==txt)sm.textContent=txt}
setInterval(()=>{try{if(mode==='home')zdRankBtn()}catch{}},1500);
