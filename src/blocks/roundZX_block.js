/* ===== ZX: 구글 연결 = 랭킹용 게임 지갑 자동 + 테스트 GNOT 받기 가이드 + 출격 전 체크 =====
   - 구글만 연결하고 지갑이 없으면: 게임 지갑을 자동으로 만들고 열쇠를 그 구글 계정의 앱 전용 폴더(appDataFolder)에 백업.
     다른 기기에서 같은 구글로 연결하면 같은 게임 지갑을 되살림. Onyx 테스트넷 전용 · 현금 가치 없음.
   - 랭킹 등록에는 수수료(테스트 GNOT)가 들어서, 처음 한 번 faucet에서 받는 방법을 단계별로 안내. */
const ZX_FILE='rift-runner-gamewallet.json',ZX_FAUCET='https://faucet.gno.land/',ZX_SEEN='rift.guideSeen';
async function zxFind(){const r=await gApi(`https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${encodeURIComponent(`name='${ZX_FILE}'`)}&fields=files(id)&pageSize=5`);return ((await r.json()).files||[])[0]||null}
async function zxGet(){const f=await zxFind();if(!f)return null;const r=await gApi(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`);try{const o=JSON.parse(await r.text());return o&&/^[0-9a-f]{64}$/.test(o.priv)&&/^g1[0-9a-z]{38}$/.test(o.addr)?o:null}catch{return null}}
async function zxPut(o){const f=await zxFind(),meta={name:ZX_FILE,mimeType:'application/json'};if(!f)meta.parents=['appDataFolder'];const bd='zxb'+Math.random().toString(36).slice(2),data=`--${bd}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${bd}\r\nContent-Type: application/json\r\n\r\n${JSON.stringify({priv:o.priv,addr:o.addr,at:Date.now(),note:'Rift Runner game wallet · Onyx testnet only'})}\r\n--${bd}--`;
  await gApi(f?`https://www.googleapis.com/upload/drive/v3/files/${f.id}?uploadType=multipart`:'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',{method:f?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+bd},body:data})}
/* 구글 연결 직후: Adena·휴대폰 키가 없을 때만 게임 지갑을 붙임 */
async function zxAutoWallet(){if(!P.gLinked||acct.addr||(window.adena&&(window.adena.__phone)))return;
  try{let o=await zxGet(),made=false;
    if(o){GW={priv:o.priv,addr:o.addr,at:Date.now()}}
    else if(GW){await zxPut(GW)}
    else{const G=await gwLoad(),m=G.newMnemonic(),k=await G.fromMnemonic(m);GW={priv:k.priv,addr:k.addr,at:Date.now()};await zxPut(GW);made=true}
    gwStore();await gwUse();zxBal=null;
    const d=modal(made?L('🎮 랭킹용 게임 지갑을 만들었어요','🎮 Your ranking wallet is ready'):L('🎮 게임 지갑을 연결했어요','🎮 Game wallet connected'),
      L('구글 계정에 안전하게 백업돼서, 다른 기기에서도 같은 구글로 연결하면 그대로 이어집니다. 이제 출격하면 랭킹에 자동 등록돼요.','It is backed up to your Google account, so the same Google login brings it back on any device. Your runs are now ranked automatically.'));
    d.insertAdjacentHTML('beforeend',`<div class="gwaddr">${gwEsc(GW.addr)}</div><p class="zxwarn">⚠ ${L('랭킹 등록에는 수수료로 <b>테스트 GNOT</b>가 조금 필요해요 (무료 · 현금 가치 없음). 처음 한 번만 받으면 됩니다.','Ranking needs a little <b>test GNOT</b> for fees (free, no cash value). You only need to get it once.')}</p>`);
    button(d,'🚰 '+L('테스트 GNOT 받는 방법 보기','How to get test GNOT'),()=>zxFaucet(),'go');button(d,L('나중에','Later'),()=>{close();if(mode==='home')home()})}
  catch(e){console.error(e)}}
{const base=gConnect;gConnect=async function(...a){const res=await base(...a);try{if(P.gLinked)await zxAutoWallet()}catch{}return res}}
/* 잔액 (테스트 GNOT, ugnot) */
let zxBal=null,zxBalAt=0;
async function zxBalance(force){const a=acct.addr||(GW&&GW.addr);if(!a)return null;if(!force&&zxBal!=null&&Date.now()-zxBalAt<60000)return zxBal;try{const G=await gpLoad();zxBal=Number(await G.balance(shopRpc(),a));zxBalAt=Date.now()}catch{}return zxBal}
const zxEnough=()=>zxBal!=null&&zxBal>=2e6;
/* 테스트 GNOT 받는 방법 가이드 */
function zxFaucet(){const a=acct.addr||(GW&&GW.addr)||'';const d=modal('🚰 '+L('테스트 GNOT 받는 방법','How to get test GNOT'),L('무료입니다 · Onyx 테스트넷 전용 · 현금 가치 없음. 랭킹에 오르는 한 판(출격 기록 + 등록)에 약 2 GNOT가 수수료로 쓰이고, 한 번에 100 GNOT(약 50판)를 받을 수 있어요.','Free · Onyx testnet only · no cash value. A ranked run (open + submit) costs about 2 GNOT in fees; one request gives 100 GNOT (about 50 runs).'));
  const st=[[L('내 지갑 주소 복사','Copy my wallet address'),a?`<div class="gwaddr">${gwEsc(a)}</div>`:L('먼저 지갑이나 구글을 연결하세요','Connect a wallet or Google first')],
    [L('Faucet 열기','Open the faucet'),`<a href="${ZX_FAUCET}" target="_blank" rel="noopener">faucet.gno.land ↗</a> ${L('→ <b>Onyx Faucet</b> 카드를 누르세요','→ tap the <b>Onyx Faucet</b> card')}`],
    [L('주소 붙여넣기','Paste the address'),L('"Enter your wallet address" 칸에 붙여넣기 · 금액은 <b>100 $GNOT</b> 그대로','Paste into "Enter your wallet address" · keep <b>100 $GNOT</b>')],
    [L('로봇 확인 → Request drip','Robot check → Request drip'),L('"로봇이 아닙니다"를 체크하고 <b>Request drip</b>을 누르세요','Tick the robot check, then press <b>Request drip</b>')],
    [L('돌아와서 잔액 확인','Come back and check'),L('보통 1분 안에 들어와요. 아래 [잔액 확인]을 누르세요','Usually arrives within a minute. Press [Check balance] below')]];
  d.insertAdjacentHTML('beforeend',`<ol class="zxsteps">${st.map((s,i)=>`<li><b>${i+1}. ${s[0]}</b><div>${s[1]}</div></li>`).join('')}</ol><p class="zxbal"></p>`);
  const pop=$('pop'),row=document.createElement('div');row.className='zjnav';pop.append(row);
  if(a)button(row,'📋 '+L('주소 복사','Copy address'),async ev=>{try{await navigator.clipboard.writeText(a);ev.target.textContent='✅ '+L('복사됨','Copied')}catch{prompt(L('주소를 복사하세요','Copy the address'),a)}});
  button(row,'🚰 '+L('Faucet 열기','Open faucet'),()=>{try{if(a)navigator.clipboard.writeText(a)}catch{}open(ZX_FAUCET,'_blank','noopener')},'go');
  if(a)button(row,'🔄 '+L('잔액 확인','Check balance'),async()=>{const p=pop.querySelector('.zxbal');p.textContent='⏳';const b=await zxBalance(true);p.innerHTML=b==null?'⚠ '+L('잔액을 읽지 못했어요. 잠시 뒤 다시 눌러 주세요','Could not read the balance; try again shortly'):(b>=2e6?'✅ ':'⏳ ')+L(`잔액 <b>${(b/1e6).toFixed(2)} GNOT</b>`,`Balance <b>${(b/1e6).toFixed(2)} GNOT</b>`)+(b>=2e6?' · '+L('준비 완료! 출격하면 랭킹에 올라가요','Ready! Your runs will be ranked'):' · '+L('아직 안 들어왔어요','Not yet arrived'))});
  button(row,L('닫기','Close'),()=>{close();if(mode==='home')home()})}
/* 메뉴바: 🚰 테스트 GNOT */
{const s=document.createElement('style');s.textContent=`#gtopFaucet{border-color:#4ff0d0!important;color:#bffff1!important;font-weight:700}
.zxsteps{margin:10px 0;padding-left:0;list-style:none}.zxsteps li{margin:0 0 8px;padding:8px 10px;border:1px solid #2a4a6a;border-radius:10px;background:#0b1a2c}.zxsteps li div{font-size:13px;color:#b8cbe6;margin-top:3px}.zxsteps a{color:#4ff0d0;font-weight:700}.zxwarn{color:#ffd99a;font-size:13px}.zxbal{font-size:14px}
#zxpre{margin:10px 0 4px;padding:12px 14px;border-radius:16px;border:2px solid #ffd76a;background:linear-gradient(135deg,#2a2208,#132036 60%);box-shadow:0 0 18px #ffd76a33}
#zxpre .zxh{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}#zxpre .zxh b{font-size:17px;color:#ffe9a8}#zxpre .zxh small{color:#c9d6ee}
#zxpre .zxr{display:flex;align-items:center;gap:12px;width:100%;margin:6px 0;padding:12px 14px;border-radius:12px;border:1px solid #ffffff22;background:#0e1c30;color:#fff;text-align:left;cursor:pointer;font-size:15px}
#zxpre .zxr .zxn{flex:0 0 34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;background:#ffd76a;color:#1a1406}
#zxpre .zxr.ok{opacity:.6}#zxpre .zxr.ok .zxn{background:#3fd29a;color:#04140c}#zxpre .zxr .zxt{flex:1}#zxpre .zxr .zxt small{display:block;color:#a9bbd8;font-size:12px;margin-top:2px}
#zxpre .zxr .zxa{font-size:20px;color:#ffd76a}#zxpre .zxr.cur{border:2px solid #ffd76a;background:linear-gradient(90deg,#3a2e0a,#0e1c30);animation:zxpulse 1.6s ease-in-out infinite}
@keyframes zxpulse{0%,100%{box-shadow:0 0 0 0 #ffd76a66}50%{box-shadow:0 0 0 7px #ffd76a00}}#zxpre.done{border-color:#3fd29a;box-shadow:none}`;document.head.append(s)}
function zxTop(){try{const g=$('gtopGuide');if(!g||$('gtopFaucet'))return;const b=document.createElement('button');b.id='gtopFaucet';b.type='button';b.textContent='🚰 '+L('테스트 GNOT','Test GNOT');b.title=L('랭킹 등록 수수료용 무료 테스트 GNOT 받는 방법','How to get free test GNOT for ranking fees');b.onclick=()=>zxFaucet();g.after(b)}catch(e){console.error(e)}}
/* 출격 전 체크: 출격 버튼 바로 아래, 눌러야 할 것처럼 크게 */
const zxSeen=()=>{try{return localStorage.getItem(ZX_SEEN)==='1'}catch{return false}};
{const g0=zjGuide;zjGuide=function(...a){try{localStorage.setItem(ZX_SEEN,'1')}catch{}return g0(...a)}}
function zxPre(){const h=$('home'),gl=h&&h.querySelector('#golaunch');if(!gl)return;let box=h.querySelector('#zxpre');if(!box){box=document.createElement('div');box.id='zxpre';gl.after(box)}
  const has=!!acct.addr,rows=[
    {ok:zxSeen(),t:L('가이드 영상 보기','Watch the guide'),s:L('1분이면 조작법과 목표를 알 수 있어요','Learn the controls and goal in a minute'),go:()=>zjGuide('vid',0)},
    {ok:has,t:L('지갑 또는 구글 연결','Connect a wallet or Google'),s:has?shortA(acct.addr):L('연결해야 랭킹에 자동 등록돼요 · 구글만 연결해도 지갑이 자동으로 생겨요','Needed for ranking · Google alone creates a wallet for you'),go:()=>{if(P.gLinked&&!acct.addr)zxAutoWallet();else if(window.adena&&!window.adena.__game&&!COARSE)walletConnect(false).then(()=>home());else{try{gwPick()}catch{gConnect()}}}},
    {ok:has&&zxEnough(),t:L('테스트 GNOT 받기 (무료)','Get free test GNOT'),s:zxBal!=null&&has?L(`잔액 ${(zxBal/1e6).toFixed(2)} GNOT · 랭킹 등록 수수료용`,`Balance ${(zxBal/1e6).toFixed(2)} GNOT · for ranking fees`):L('랭킹 등록 수수료용 · 한 번 받으면 약 50판','For ranking fees · one request covers about 50 runs'),go:()=>zxFaucet()}];
  const cur=rows.findIndex(r=>!r.ok),all=cur<0;box.classList.toggle('done',all);
  box.innerHTML=`<div class="zxh"><b>✅ ${L('출격 전 체크','Pre-flight checklist')}</b><small>${all?L('모두 준비됨 · 랭킹 자동 등록 중','All set · ranked automatically'):L(`${rows.filter(r=>r.ok).length}/3 완료 · 랭킹에 오르려면 눌러서 진행`,`${rows.filter(r=>r.ok).length}/3 done · tap to continue`)}</small></div>`;
  rows.forEach((r,i)=>{const b=document.createElement('button');b.type='button';b.className='zxr'+(r.ok?' ok':'')+(i===cur?' cur':'');b.innerHTML=`<span class="zxn">${r.ok?'✓':i+1}</span><span class="zxt"><b>${r.t}</b><small>${r.s}</small></span><span class="zxa">${r.ok?'':'▶'}</span>`;b.onclick=r.go;box.append(b)});
  if(all){box.querySelectorAll('.zxr').forEach(b=>b.style.display='none');const t=document.createElement('button');t.type='button';t.className='zxr ok';t.innerHTML=`<span class="zxn">✓</span><span class="zxt"><b>${L('준비 끝! 위의 출격 버튼을 누르세요','All set! Press the launch button above')}</b><small>${L('다시 보기','Show again')}</small></span>`;t.onclick=()=>{box.querySelectorAll('.zxr').forEach(b=>b.style.display='');t.remove()};box.append(t)}}
{const base=home;home=function(...a){const res=base(...a);try{zxTop();zxPre();if(acct.addr&&(zxBal==null||Date.now()-zxBalAt>60000))zxBalance().then(()=>{if(mode==='home')zxPre()})}catch(e){console.error(e)}return res}}
/* 구글은 연결돼 있는데 지갑이 없는 채로 다시 들어온 경우: 조용히 게임 지갑 복구 */
setTimeout(()=>{try{if(P.gLinked&&!acct.addr&&GW)gwUse()}catch{}},3000);
