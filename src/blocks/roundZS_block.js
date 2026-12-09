/* ===== ZS: 홈 버튼 이름 정리 + '잠긴 세이브' (본인만 불러올 수 있음) =====
   이름: 랭크 균열 → 랭킹 보드(플레이어 랭킹) · 훈련 → 테스트 비행 · 오늘의 균열 → 오늘의 도전 · 균열 도감 → 계약 컬렉션
   세이브 파일: 내보낼 때 지갑 주소 + 구글 계정 + PIN으로 잠금(PBKDF2-SHA256 → AES-GCM).
   불러올 때 같은 지갑이 연결돼 있고, 같은 구글 계정이고, PIN이 맞아야만 열림. 잠기지 않은 예전 파일은 불러오지 않음.
   (랭킹 보드는 원래 새 프로필로만 뛰고 리플레이로 검증하므로, 세이브를 공유해도 랭킹에는 영향이 없음) */
const ZS_NAMES=[[/^랭크 균열$|^Ranked Rift$/,'랭킹 보드','Leaderboard','플레이어 랭킹','player rankings'],[/^훈련$|^Training$/,'테스트 비행','Test flight',null,null],[/^오늘의 균열$|^Daily Rift$/,'오늘의 도전','Daily challenge',null,null],[/^균열 도감$|^Rift Codex$|^계약 컬렉션$/,'악마와의 계약',"Devil's Pacts",null,null]];
function zsRename(){try{for(const b of document.querySelectorAll('#launch button')){const t=b.querySelector('.tt b')||b.querySelector('b');if(!t)continue;const s=t.textContent.trim();for(const [re,ko,en,sko,sen] of ZS_NAMES){if(re.test(s)){t.textContent=L(ko,en);if(sko){const sm=b.querySelector('.tt small');if(sm)sm.innerHTML=`<i class="sep"> · </i>${L(sko,sen)}`}}}
    if(/^(세이브 불러오기|Import save)/.test(b.textContent.trim())&&!b.dataset.zs){b.dataset.zs=1;b.onclick=e=>{e.preventDefault();zsImport()}}
    if(/^(세이브 내보내기|Export save)/.test(b.textContent.trim())&&!b.dataset.zs){b.dataset.zs=1;b.onclick=e=>{e.preventDefault();zsExport()}}}
  const rb=document.querySelector('.rpbar b');if(rb&&/랭크 균열|Ranked Rift/.test(rb.textContent))rb.textContent='🏁 '+L('랭킹 보드','Leaderboard')}catch(e){console.error(e)}}
{const base=home;home=function(...a){const r=base(...a);zsRename();return r}}setInterval(zsRename,1200);
/* ---- 잠긴 세이브 ---- */
const ZS_ITER=300000;
function zsPin(set){return new Promise(done=>{const ov=document.createElement('div');ov.className='pinov';
  ov.innerHTML=`<div class="pinbox"><h3>${set?L('세이브 PIN 정하기','Set a save PIN'):L('세이브 PIN 입력','Enter the save PIN')}</h3><p>${set?L('이 파일은 <b>지금 지갑 + 지금 구글 계정 + 이 PIN</b>이 모두 맞아야 열립니다. 다른 사람에게 보내도 열 수 없어요.<br><b>PIN을 잊으면 이 파일은 열 수 없습니다.</b>','This file opens only with <b>this wallet + this Google account + this PIN</b>. Nobody else can open it.<br><b>If you forget the PIN, the file cannot be opened.</b>'):L('파일을 만들 때 정한 PIN을 입력하세요.','Enter the PIN you set when you exported the file.')}</p>
    <input class="pin1" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="${L('숫자 6~12자리','6–12 digits')}">${set?`<input class="pin2" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="${L('한 번 더 입력','Enter again')}">`:''}<p class="pinmsg"></p><div class="pinbtn"></div></div>`;
  ($('dlg').open?$('dlg'):document.body).append(ov);const i1=ov.querySelector('.pin1'),i2=ov.querySelector('.pin2'),msg=ov.querySelector('.pinmsg'),bx=ov.querySelector('.pinbtn');setTimeout(()=>i1.focus(),30);
  const end=v=>{ov.remove();done(v)},ok=()=>{const a=i1.value.trim();if(!/^\d{6,12}$/.test(a)){msg.textContent=L('숫자 6~12자리로 입력해 주세요','Use 6–12 digits');return}if(set&&a!==i2.value.trim()){msg.textContent=L('두 번 입력한 PIN이 달라요','The two PINs differ');return}end(a)};
  for(const el of [i1,i2].filter(Boolean))el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')ok()});button(bx,L('확인','OK'),ok,'go');button(bx,L('취소','Cancel'),()=>end(null))})}
async function zsGoogleId(){if(!gOk())await gAuth(true);const r=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(permissionId)',{headers:{Authorization:'Bearer '+gTok}});if(!r.ok)throw Error('GOOGLE');const j=await r.json();const id=j&&j.user&&j.user.permissionId;if(!id)throw Error('GOOGLE');return id}
const zsHex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function zsKey(pin,gid,addr,salt,iter){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode('rift-runner-save|'+gid+'|'+addr+'|'+pin),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:iter},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
function zsNeed(){const miss=[];if(!acct.addr)miss.push(L('지갑 연결','wallet'));if(!P.gLinked&&!gOk())miss.push(L('구글 연결','Google'));return miss}
function zsInfo(title,text){modal(title,text);button($('pop'),L('닫기','Close'),()=>close())}
async function zsExport(){const miss=zsNeed();if(miss.length){zsInfo(L('세이브 내보내기','Export save'),L(`세이브 파일은 본인만 열 수 있게 잠가서 만들어요. 먼저 ${miss.join(' · ')}을(를) 해 주세요.`,`Save files are locked to you. Please connect: ${miss.join(' · ')}.`));return}
  try{const gid=await zsGoogleId();const pin=await zsPin(true);if(!pin)return;
    const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await zsKey(pin,gid,acct.addr,salt,ZS_ITER);
    const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(cloudText()));
    const f={game:'rift-runner-locked',v:1,w:acct.addr,g:await zsHex('g|'+gid),at:Date.now(),sum:saveSummary().slice(0,100),enc:{alg:'PBKDF2-SHA256/AES-GCM',iter:ZS_ITER,salt:b64e(salt),iv:b64e(iv),ct:b64e(ct)}};
    const url=URL.createObjectURL(new Blob([JSON.stringify(f)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='rift-runner-save-locked.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);P.backupAt=Date.now();save();
    zsInfo(L('✅ 잠긴 세이브를 만들었어요','✅ Locked save exported'),L('같은 지갑 + 같은 구글 계정 + PIN이 있어야 불러올 수 있어요.','It opens only with the same wallet, the same Google account and the PIN.'))}
  catch(e){zsInfo(L('내보내기 실패','Export failed'),String(e.message||e))}}
function zsImport(){const inp=document.createElement('input');inp.type='file';inp.accept='.json';inp.onchange=async()=>{try{const file=inp.files[0];if(!file)return;if(file.size>4000000)throw Error(L('파일이 너무 커요','File too large'));const f=JSON.parse(await file.text());
    if(!f||f.game!=='rift-runner-locked'){zsInfo(L('불러올 수 없는 파일','Cannot import this file'),L('랭킹 공정성을 위해 잠기지 않은 세이브 파일은 불러오지 않아요. 내 기기에서 "세이브 내보내기"로 만든 잠긴 파일만 불러올 수 있습니다. (구글·지갑 저장은 그대로 쓸 수 있어요)','For fair rankings, unlocked save files cannot be imported. Only locked files made with "Export save" can be loaded. (Google and wallet backups still work.)'));return}
    const miss=zsNeed();if(miss.length){zsInfo(L('먼저 연결해 주세요','Connect first'),L(`이 파일을 열려면 ${miss.join(' · ')}이(가) 필요해요.`,`To open this file you need: ${miss.join(' · ')}.`));return}
    if(f.w!==acct.addr){zsInfo(L('지갑이 달라요','Different wallet'),L(`이 파일은 ${f.w.slice(0,10)}… 지갑으로 만든 세이브예요. 같은 지갑을 연결해야 열 수 있어요.`,`This save was made with wallet ${f.w.slice(0,10)}…. Connect that wallet to open it.`));return}
    const gid=await zsGoogleId();if(await zsHex('g|'+gid)!==f.g){zsInfo(L('구글 계정이 달라요','Different Google account'),L('이 파일을 만들 때 연결한 구글 계정으로 연결해야 열 수 있어요.','Connect the Google account used when this file was made.'));return}
    for(let t=0;t<5;t++){const pin=await zsPin(false);if(!pin)return;try{const e=f.enc,k=await zsKey(pin,gid,acct.addr,b64d(e.salt),e.iter);const pt=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(e.iv)},k,b64d(e.ct)));
        if(!confirm(L(`이 세이브로 바꿀까요?\n${f.sum||''}`,`Replace progress with this save?\n${f.sum||''}`)))return;applySave(pt);zsInfo(L('✅ 불러왔어요','✅ Loaded'),f.sum||'');return}catch{alert(L('PIN이 맞지 않아요','Wrong PIN'))}}}
  catch(e){zsInfo(L('불러오기 실패','Import failed'),String(e.message||e))}};inp.click()}
/* 메신저 공유도 잠긴 파일로 */
shareSave=async function(){zsExport()};
exportGame=zsExport;importGame=zsImport;
