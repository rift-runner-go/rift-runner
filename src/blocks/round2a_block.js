/* ===== 2a: 🎁 쿠폰 교환 창 — 지갑이 연결돼 있어도 "지갑을 먼저 연결"이라고 뜨던 문제
   · 창을 열 때 저장된 지갑(Adena · 게임 지갑)을 조용히 다시 연결해 봄 (최대 3초)
   · 지갑 / 구글 연결 상태를 ✅/❌로 보여 주고, 안 된 쪽은 [연결하기] 버튼 → 연결되면 이 창이 다시 열림 */
async function z2aWallet(){if(acct.addr)return true;try{gwFind()}catch{}
  try{const k=localStorage.getItem('gnome.rift.wallet');if(k==='game'&&typeof GW!=='undefined'&&GW)await gwUse();else if(window.adena)await walletConnect(true)}catch{}
  for(let i=0;i<15&&!acct.addr;i++){await new Promise(r=>setTimeout(r,200));if(i===5&&!acct.addr&&window.adena){try{await walletConnect(true)}catch{}}}
  try{walletTopPaint()}catch{}return !!acct.addr}
const z2aG=()=>{try{return !!(P.gLinked||(typeof gOk==='function'&&gOk()))}catch{return !!P.gLinked}};
function z2aWatch(test){const t0=Date.now();const iv=setInterval(()=>{if(Date.now()-t0>120000){clearInterval(iv);return}try{if(test()&&!$('dlg').open&&(mode==='home'||mode==='shop')){clearInterval(iv);zyMine()}}catch{}},700)}
{const base=zyMine;zyMine=async function(...a){
  if(!acct.addr){const d=modal('🎁 '+L('내 GA 쿠폰 · 교환 신청','My GA coupons · exchange'),L('지갑 연결을 확인하는 중…','Checking your wallet…'));await z2aWallet()}
  if(acct.addr&&z2aG())return base(...a);
  const d=modal('🎁 '+L('내 GA 쿠폰 · 교환 신청','My GA coupons · exchange'),L('쿠폰은 지갑과 구글을 둘 다 연결한 플레이어에게만 떨어지고, 교환 신청도 둘 다 연결해야 할 수 있어요.','Coupons drop only for players with both a wallet and Google linked, and exchanging needs both too.'));
  const pop=$('pop'),box=document.createElement('div');box.className='z2a';pop.append(box);
  const row=(ok,title,sub,btn,fn)=>{const r=document.createElement('div');r.className='z2arow'+(ok?' ok':'');r.innerHTML=`<span class="z2ai">${ok?'✅':'❌'}</span><span class="z2at"><b>${title}</b><small>${sub}</small></span>`;if(!ok)button(r,btn,fn,'go');box.append(r)};
  row(!!acct.addr,L('지갑','Wallet'),acct.addr?`${acct.addr.slice(0,8)}…${acct.addr.slice(-4)}`:L('연결되지 않음','Not connected'),L('🦊 지갑 연결하러 가기','🦊 Connect a wallet'),()=>{close();z2aWatch(()=>!!acct.addr);gwPick()});
  row(z2aG(),L('구글','Google'),z2aG()?L('연결됨','Linked'):L('연결되지 않음','Not linked'),L('G 구글 로그인','G Sign in with Google'),async()=>{close();z2aWatch(()=>z2aG());try{await gConnect()}catch(e){console.error(e)}});
  if(acct.addr&&!z2aG())box.insertAdjacentHTML('beforeend',`<p class="z2an">${L('이미 받은 쿠폰이 있다면 구글을 연결한 뒤 교환 신청을 할 수 있어요.','If you already won a coupon, link Google and then request the exchange.')}</p>`);
  button(pop,L('닫기','Close'),()=>close())}}
{const s=document.createElement('style');s.textContent=`.z2a{margin:10px 0}.z2arow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 12px;margin:8px 0;border-radius:12px;border:1px solid #ff8a8a66;background:#2a1414cc}.z2arow.ok{border-color:#7ff5dc66;background:#0f2622cc}
.z2ai{font-size:20px}.z2at{flex:1;min-width:120px}.z2at b{display:block;font-size:15px}.z2at small{color:#cdbf9f;font-size:12.5px;word-break:break-all}.z2arow button{margin:0!important}.z2an{font-size:12.5px;color:#cdbf9f}`;document.head.append(s)}
