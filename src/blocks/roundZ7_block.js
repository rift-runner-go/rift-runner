
/* ===== ROUND Z7 : 휴대폰 패스 — PC의 Adena가 체인에 남긴 증명을 QR로 넘겨, 휴대폰에서 지갑 계정을 읽기 전용으로 연결 ===== */
/* 원리: PC가 무작위 열쇠 k를 만들고 sha256(k)만 지갑 세이브(gnomeshop.Save)에 넣어 서명 → QR 링크에 주소와 k를 담음 → 휴대폰이 체인의 SaveOf(주소)에서 해시를 대조.
   세이브는 그 주소의 지갑만 쓸 수 있으므로, 대조가 맞으면 'QR을 만든 사람이 지갑 주인'임이 체인으로 증명됨. 휴대폰은 서명을 못 하므로 읽기 전용. */
/* ---- QR 생성기 (바이트 모드 · 오류정정 L · 버전 1~9) ---- */
const QR_CAP=[0,17,32,53,78,106,134,154,192,230],QR_ECB=[0,[19,7,1],[34,10,1],[55,15,1],[80,20,1],[108,26,1],[68,18,2],[78,20,2],[97,24,2],[116,30,2]],QR_AL=[0,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46]];
function qrMatrix(text){const bytes=[...new TextEncoder().encode(text)];let v=1;while(v<=9&&QR_CAP[v]<bytes.length)v++;if(v>9)throw Error('QR_TOO_LONG');
  const [dcw,ecw,nb]=QR_ECB[v],total=dcw*nb;let bits=[];const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>i)&1)};put(4,4);put(bytes.length,8);for(const b of bytes)put(b,8);
  for(let i=0;i<4&&bits.length<total*8;i++)bits.push(0);while(bits.length%8)bits.push(0);const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));for(let p=0;data.length<total;p^=1)data.push(p?0x11:0xEC);
  /* Reed–Solomon (GF 256, 0x11d) */
  const EXP=[],LOG=[];for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}const mul=(a,b)=>a&&b?EXP[(LOG[a]+LOG[b])%255]:0;
  let gen=[1];for(let i=0;i<ecw;i++){const ng=Array(gen.length+1).fill(0);for(let j=0;j<gen.length;j++){ng[j]^=gen[j];ng[j+1]^=mul(gen[j],EXP[i])}gen=ng}
  const rs=d=>{const r=Array(ecw).fill(0);for(const b of d){const f=b^r.shift();r.push(0);for(let j=0;j<ecw;j++)r[j]^=mul(gen[j+1],f)}return r};
  const blocks=[];for(let b=0;b<nb;b++){const d=data.slice(b*dcw,(b+1)*dcw);blocks.push([d,rs(d)])}
  const cw=[];for(let i=0;i<dcw;i++)for(const b of blocks)cw.push(b[0][i]);for(let i=0;i<ecw;i++)for(const b of blocks)cw.push(b[1][i]);
  const n=17+4*v,M=Array.from({length:n},()=>Array(n).fill(0)),F=Array.from({length:n},()=>Array(n).fill(false)),set=(x,y,d)=>{M[y][x]=d?1:0;F[y][x]=true};
  const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=n||y>=n)continue;const d=Math.max(Math.abs(dx),Math.abs(dy));set(x,y,d!==2&&d!==4)}};
  finder(3,3);finder(n-4,3);finder(3,n-4);
  const al=QR_AL[v];for(const ay of al)for(const ax of al){if((ax===6&&ay===6)||(ax===6&&ay===n-7)||(ax===n-7&&ay===6))continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(ax+dx,ay+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
  for(let i=8;i<n-8;i++){if(!F[6][i])set(i,6,i%2===0);if(!F[i][6])set(6,i,i%2===0)}
  /* 형식 정보 자리 예약 */for(let i=0;i<9;i++){if(!F[8][i])set(i,8,0);if(!F[i][8])set(8,i,0)}for(let i=0;i<8;i++){set(n-1-i,8,0);set(8,n-1-i,0)}set(8,n-8,1);
  if(v>=7){let rem=v;for(let i=0;i<12;i++)rem=(rem<<1)^((rem>>>11)*0x1F25);const vb=(v<<12)|rem;for(let i=0;i<18;i++){const bit=(vb>>>i)&1,a=n-11+i%3,b=Math.floor(i/3);set(a,b,bit);set(b,a,bit)}}
  /* 데이터 배치 */let k=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!F[y][x]&&k<cw.length*8){M[y][x]=(cw[k>>3]>>>(7-(k&7)))&1;k++}}}
  /* 마스크 8종 중 벌점이 가장 낮은 것 */
  const MASK=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
  const fmt=(m,T2)=>{const d=(1<<3)|m;let rem=d;for(let i=0;i<10;i++)rem=(rem<<1)^((rem>>>9)*0x537);const fb=((d<<10)|rem)^0x5412,bit=i=>(fb>>>i)&1,s=(x,y,b)=>{T2[y][x]=b};
    for(let i=0;i<=5;i++)s(8,i,bit(i));s(8,7,bit(6));s(8,8,bit(7));s(7,8,bit(8));for(let i=9;i<15;i++)s(14-i,8,bit(i));for(let i=0;i<8;i++)s(n-1-i,8,bit(i));for(let i=8;i<15;i++)s(8,n-15+i,bit(i));T2[n-8][8]=1};
  let best=null,bp=1e9;for(let m=0;m<8;m++){const T2=M.map(r=>r.slice());for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&MASK[m](x,y))T2[y][x]^=1;fmt(m,T2);
    let pen=0,dark=0;for(let y=0;y<n;y++){let run=1;for(let x=0;x<n;x++){dark+=T2[y][x];if(x&&T2[y][x]===T2[y][x-1]){run++;if(run===5)pen+=3;else if(run>5)pen++}else run=1}}
    for(let x=0;x<n;x++){let run=1;for(let y=1;y<n;y++){if(T2[y][x]===T2[y-1][x]){run++;if(run===5)pen+=3;else if(run>5)pen++}else run=1}}
    for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){const c0=T2[y][x];if(c0===T2[y][x+1]&&c0===T2[y+1][x]&&c0===T2[y+1][x+1])pen+=3}
    pen+=Math.floor(Math.abs(dark*20/(n*n)-10))*10;if(pen<bp){bp=pen;best=T2}}
  return best}
function qrCanvas(text,px=6){const m=qrMatrix(text),n=m.length,q=4,cv=document.createElement('canvas');cv.width=cv.height=(n+q*2)*px;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.fillStyle='#000';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])g.fillRect((x+q)*px,(y+q)*px,px,px);cv.className='qrcv';return cv}
/* ---- 패스 상태 (이 기기) ---- */
const PASS_KEY='gnome.rift.pass';let PASS=null;try{const p=JSON.parse(localStorage.getItem(PASS_KEY)||'null');if(p&&/^g1[0-9a-z]{38}$/.test(p.addr))PASS=p}catch{}
const passSave=()=>{try{PASS?localStorage.setItem(PASS_KEY,JSON.stringify(PASS)):localStorage.removeItem(PASS_KEY)}catch{}window.__passOwn=!!(PASS&&PASS.own)};window.__passOwn=!!(PASS&&PASS.own);
const sha256hex=async s=>{if(!(window.crypto&&crypto.subtle))throw Error('NO_CRYPTO');const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const passQ=async(realm,expr)=>rpcGet('vm/qeval',`${realm}.${expr}`);
const chainSave=async addr=>{const raw=await passQ(SHOP.onyx.realm,`SaveOf(${qs(addr)})`);const m=/^\("([\s\S]*)" string\)/.exec(String(raw).trim());return m?JSON.parse('"'+m[1]+'"'):''};
/* PC: 열쇠 해시를 지갑 세이브에 넣어 서명 → QR */
async function passMake(msg){if(!window.adena||!acct.addr)throw Error('NO_WALLET');const k=[...crypto.getRandomValues(new Uint8Array(10))].map(x=>x.toString(16).padStart(2,'0')).join(''),h=await sha256hex(k);
  const body=JSON.parse(walletText());body.link=h;const t=JSON.stringify(body);if(t.length>24000)throw Error(L('기록이 너무 커요','Save too large'));
  const sa=()=>qeval(`SavedAt(${qs(acct.addr)})`).then(asInt),before=await sa().catch(()=>0);msg(L('지갑 승인 대기…','Waiting for wallet approval…'));await shopTx('Save',[t]);msg(L('체인 기록 확인 중…','Confirming on chain…'));
  if(!await chainWait(async()=>(await sa())>before))throw Error('NOT_CONFIRMED');P.walletAt=Date.now();P.backupAt=P.walletAt;save();return location.origin+location.pathname+'#pass='+acct.addr+'.'+k}
/* 휴대폰: 링크의 열쇠를 체인 기록과 대조 */
async function passClaim(addr,k){if(!/^g1[0-9a-z]{38}$/.test(addr)||!/^[0-9a-f]{20}$/.test(k))throw Error(L('패스 링크 형식이 올바르지 않아요','Malformed pass link'));
  const t=await chainSave(addr);if(!t)throw Error(L('이 주소의 체인 기록이 없어요','No on-chain record for this address'));let b;try{b=JSON.parse(t)}catch{throw Error('BAD_SAVE')}
  if(b.link!==await sha256hex(k))throw Error(L('체인의 증명과 맞지 않아요 — PC에서 QR을 다시 만들어 주세요','Proof does not match the chain — make a new QR on the PC'));
  PASS={addr,at:Date.now(),own:false};passSave();await passRefresh();return t}
async function passRefresh(){if(!PASS)return null;const a=qs(PASS.addr),S=SHOP.onyx.realm,out={};
  const safe=async(f,d)=>{try{return await f()}catch{return d}};
  [out.own,out.dep,out.rank,out.earn]=await Promise.all([safe(async()=>asBool(await passQ(S,`Owns(${a},"prism_vault")`)),null),safe(async()=>asInt(await passQ(S,`DepositOf(${a})`)),null),safe(async()=>asStr(await passQ(LB_V2,`RankOf(${a})`)),null),safe(async()=>asInt(await passQ(RW_REALM,`EarnedOf(${a})`)),null)]);
  if(out.own!==null){PASS.own=out.own;passSave()}PASS.info=out;return out}
/* ---- 화면 ---- */
const shortA=a=>a.slice(0,6)+'…'+a.slice(-4);
function passUI(note){const d=modal(L('📱 휴대폰 패스','📱 Mobile Pass'),L('PC의 Adena 지갑이 체인에 남긴 증명으로, 휴대폰에서 지갑 계정을 읽기 전용으로 연결합니다.','Link your wallet account to a phone, read-only, using a proof your PC wallet writes on-chain.'));
  const box=document.createElement('div');box.className='passbox';d.append(box);const st=document.createElement('p');st.className='why';st.textContent=note||'';
  const row=(k,v)=>`<div class="prow"><span>${k}</span><b>${v}</b></div>`;
  if(PASS&&!acct.addr){const i=PASS.info||{};box.innerHTML=`<p class="pok">🔗 ${L('연결된 지갑','Linked wallet')} <code>${shortA(PASS.addr)}</code> <small>${L('읽기 전용 · 체인 증명 확인됨','read-only · proof verified on-chain')}</small></p>`+
      row(L('프리즘 금고선','Prism Vault hull'),i.own==null?'…':i.own?L('보유 ✔ 이 기기에서도 출격 가능','owned ✔ usable on this device'):L('미보유','not owned'))+row(L('온체인 랭킹','On-chain rank'),i.rank==null?'…':(i.rank||L('기록 없음','no entry')))+
      row(L('플레이 보상 적립','Play rewards earned'),i.earn==null?'…':fmtG(i.earn))+row(L('상점 입금 잔액','Shop deposit'),i.dep==null?'…':fmtG(i.dep))+
      `<small class="pnote">${L('휴대폰에서는 서명을 할 수 없어 입금·구매·랭킹 등록·출금은 PC의 Adena에서만 됩니다.','Phones cannot sign: deposits, purchases, rank submits and withdrawals stay on the PC wallet.')}</small>`;
    d.append(st);button(d,L('⬇ PC가 저장한 체인 기록 불러오기','⬇ Load the on-chain save from PC'),async()=>{try{st.textContent=L('체인에서 읽는 중…','Reading from chain…');const t=await chainSave(PASS.addr);if(!t)throw Error(L('체인 기록이 없어요','No on-chain save'));if(!confirm(L('이 기기의 기록을 체인 기록으로 바꿀까요?','Replace this device’s progress with the on-chain save?'))){st.textContent='';return}close();applySave(t);r_toast(L('✅ 체인 기록을 불러왔어요','✅ On-chain save loaded'))}catch(e){st.textContent='⚠ '+(e.message||e)}},'go');
    button(d,L('새로 고침','Refresh'),async()=>{st.textContent=L('체인 조회 중…','Querying chain…');await passRefresh();passUI()});button(d,L('연결 해제','Unlink'),()=>{if(confirm(L('이 기기에서 패스를 지울까요?','Remove the pass from this device?'))){PASS=null;passSave();passUI()}});
    if(!PASS.info)passRefresh().then(()=>{if($('dlg').open&&$('pop').querySelector('.passbox'))passUI()})}
  else if(window.adena&&!COARSE){box.innerHTML=`<ol class="psteps"><li>${L('아래 버튼을 누르고 Adena에서 <b>한 번 승인</b>합니다 (지금 기록도 함께 체인에 저장).','Press the button and <b>approve once</b> in Adena (your progress is saved on-chain too).')}</li><li>${L('나타난 <b>QR을 휴대폰 카메라로</b> 찍습니다.','Scan the <b>QR with your phone camera</b>.')}</li><li>${L('휴대폰에서 게임이 열리며 지갑 계정이 연결됩니다.','The game opens on the phone with your wallet account linked.')}</li></ol><div class="pqr"></div>`;d.append(st);
    const go=button(d,acct.addr?L('QR 만들기 · 지갑 승인 1번','Make QR · one wallet approval'):L('지갑 연결 후 QR 만들기','Connect wallet, then make QR'),async()=>{go.disabled=true;try{if(!acct.addr){st.textContent=L('지갑 연결 중…','Connecting wallet…');await walletConnect(false);if(!acct.addr)throw Error(acct.err||'NO_WALLET')}
        const url=await passMake(s=>st.textContent=s),q=box.querySelector('.pqr');q.innerHTML='';q.append(qrCanvas(url,4));const inp=document.createElement('input');inp.readOnly=true;inp.value=url;inp.onclick=()=>inp.select();q.append(inp);
        button(q,L('링크 복사','Copy link'),async()=>{try{await navigator.clipboard.writeText(url);st.textContent=L('복사했어요 — 메신저로 휴대폰에 보내도 됩니다','Copied — you can also send it to your phone')}catch{inp.select()}});
        st.textContent=L('✅ 체인에 증명을 남겼어요. 휴대폰 카메라로 QR을 찍으세요. (이 QR은 본인만 쓰세요)','✅ Proof written on-chain. Scan the QR with your phone. (Keep this QR to yourself)');go.remove()}catch(e){st.textContent='⚠ '+(typeof shopErr==='function'?shopErr(e):(e.message||e));go.disabled=false}},'go')}
  else{box.innerHTML=`<p>${L('Adena는 PC 크롬 확장 프로그램이라 휴대폰 브라우저에는 지갑이 없습니다. 대신 이렇게 연결하세요:','Adena is a desktop Chrome extension, so phone browsers have no wallet. Link this way instead:')}</p><ol class="psteps"><li>${L('<b>PC 크롬</b>에서 이 게임을 열고 Adena 지갑을 연결','Open this game in <b>desktop Chrome</b> and connect Adena')}</li><li>${L('격납고의 <b>📱 휴대폰 패스 → QR 만들기</b>','In the hangar: <b>📱 Mobile Pass → Make QR</b>')}</li><li>${L('그 QR을 <b>이 휴대폰 카메라</b>로 찍기','Scan that QR with <b>this phone’s camera</b>')}</li></ol><small class="pnote">${L('연결되면 금고선 보유·랭킹·보상 적립을 휴대폰에서 보고, PC가 저장한 기록을 불러올 수 있습니다. 서명이 필요한 일(입금·구매·랭킹 등록)은 PC에서만 됩니다.','Once linked you can see hull ownership, rank and rewards on the phone and load the save from PC. Anything that needs a signature stays on the PC.')}</small>`;d.append(st)}
  button(d,L('닫기','Close'),()=>{close();if(mode==='home')home()})}
/* 링크로 들어왔을 때 */
async function passFromHash(){const m=/^#pass=(g1[0-9a-z]{38})\.([0-9a-f]{20})$/.exec(location.hash||'');if(!m)return;try{history.replaceState(null,'',location.pathname+location.search)}catch{}
  if(mode!=='home')return;passUI(L('체인에서 증명 확인 중…','Verifying the proof on chain…'));try{await passClaim(m[1],m[2]);passUI(L('✅ 지갑 계정이 연결됐어요','✅ Wallet account linked'))}catch(e){passUI('⚠ '+(e.message||e))}}
addEventListener('hashchange',()=>{passFromHash()});setTimeout(()=>{passFromHash();if(PASS)passRefresh().catch(()=>{})},600);
/* 격납고 타일 + 위쪽 지갑 버튼 */
{const base=home;home=function(...a){const res=base(...a);try{const nav=$('home').querySelector('#launch');if(nav&&!nav.querySelector('.passt')){const sub=PASS&&!acct.addr?L(`연결됨 ${shortA(PASS.addr)}`,`linked ${shortA(PASS.addr)}`):(window.adena&&!COARSE)?L('QR로 휴대폰에 지갑 연결','link your wallet to a phone by QR'):L('PC 지갑 계정 연결','link your PC wallet account');
      button(nav,`<span class="tic">📱</span><span class="tt"><b>${L('휴대폰 패스','Mobile Pass')}</b><small><i class="sep"> · </i>${sub}</small></span>`,()=>passUI(),'passt z6t')}
    const w=$('wtop');if(w&&!acct.addr&&!window.adena&&COARSE&&!w.dataset.pass){w.dataset.pass='1';w.onclick=()=>passUI()}if(w&&PASS&&!acct.addr)w.innerHTML='<i></i>🔗 '+shortA(PASS.addr)}catch(err){console.error(err)}return res}}
{const st=document.createElement('style');st.textContent=`.passbox{margin:8px 0}.passbox .pok{margin:0 0 8px}.passbox code{background:#0c1830;border:1px solid #3d5a8a;border-radius:8px;padding:2px 8px}.prow{display:flex;justify-content:space-between;gap:12px;padding:7px 10px;border:1px solid #2b3f63;border-radius:10px;margin:5px 0;background:#0c1830}.prow span{color:#a9c3e6}.pnote{display:block;color:#a9c3e6;margin-top:8px;line-height:1.5}.psteps{margin:6px 0 10px 20px;line-height:1.8}.pqr{display:grid;justify-items:center;gap:8px;margin:8px 0}.pqr .qrcv{border-radius:10px;width:240px;max-width:100%;height:auto;image-rendering:pixelated}.pqr input{width:100%;font-size:11px;padding:6px 8px;border-radius:8px;border:1px solid #3d5a8a;background:#0c1830;color:#cfe0ff}`;document.head.append(st)}
