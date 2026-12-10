/* ===== ZM: 게임 지갑 — 버튼 한 번으로 브라우저 안에 12단어 지갑 만들기 (Onyx 테스트넷 전용) =====
   - Adena가 없어도(휴대폰·텔레그램 등) 바로 지갑을 만들어 입금·구매·세이브·랭킹을 직접 서명
   - 12단어는 만들 때 한 번 보여 주고, 키는 이 브라우저에만 저장. 서버로 보내지 않음
   - 'Adena 설치하러 가기' 안내는 그대로 둠 */
const GW_URL='https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/55affed3-9f74-478f-8cc2-a09f68590d70.js',GW_SHA='3bab6a159d546e07629312bb0ffcd3dfd495bfb228b7f3ae55f9d1f8d248d6aa';
const GW_KEY='gnome.rift.gamewallet',GW_FAUCET='https://faucet.gno.land/';
let GW=null;try{const k=JSON.parse(localStorage.getItem(GW_KEY)||'null');if(k&&/^[0-9a-f]{64}$/.test(k.priv)&&/^g1[0-9a-z]{38}$/.test(k.addr))GW=k}catch{}
const gwStore=()=>{try{GW?localStorage.setItem(GW_KEY,JSON.stringify(GW)):localStorage.removeItem(GW_KEY)}catch{}};
let gwP=null;function gwLoad(){return gwP||(gwP=(async()=>{if(window.GnoWallet)return window.GnoWallet;const r=await fetch(GW_URL,{cache:'force-cache'});if(!r.ok)throw Error('WALLET_HTTP_'+r.status);
  const buf=await r.arrayBuffer(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',buf))].map(x=>x.toString(16).padStart(2,'0')).join('');if(h!==GW_SHA)throw Error('WALLET_HASH_MISMATCH');
  (0,eval)(new TextDecoder().decode(buf));if(!window.GnoWallet)throw Error('WALLET_LOAD');return window.GnoWallet})().catch(e=>{gwP=null;throw e}))}
/* Adena 확장은 페이지보다 늦게 주입될 수 있어서, 시작할 때 한 번만 보지 않고 10초 동안 계속 찾아서 기억함 */
let gwRealAdena=null;const gwFind=()=>{try{const a=window.adena;if(a&&!a.__phone&&!a.__game)gwRealAdena=a}catch{}return gwRealAdena};
gwFind();{let n=0;const t=setInterval(()=>{if(gwFind()||++n>40)clearInterval(t)},250)}
window.addEventListener('load',()=>{gwFind();setTimeout(gwFind,800)});
function gwShim(){window.adena={__game:true,AddEstablish:async()=>({status:'success'}),GetAccount:async()=>({status:'success',data:{address:GW.addr,chainId:'onyx-1'}}),
  DoContract:async req=>{try{const calls=[];for(const m of req.messages||[]){if(m.type!=='/vm.m_call')throw Error(L('게임 지갑으로는 이 동작을 할 수 없어요','The game wallet cannot do this'));const v=m.value||{};calls.push({pkg_path:v.pkg_path,func:v.func,args:v.args||[],send:v.send||''})}
      const G=await gpLoad(),o={rpc:shopRpc(),calls,gasFee:'1000000ugnot',gasWanted:req.gasWanted||20000000};const r=await G.call(GW.priv,o);return{status:'success',data:{hash:String(r)}}}
    catch(e){const m=String((e&&e.message)||e);return{status:'failure',type:'TX_FAILED',message:/not initialized|insufficient (funds|coins)|unknown address/i.test(m)?L('게임 지갑에 테스트 GNOT가 없어요 — 지갑 창의 "무료 테스트 GNOT 받기"로 먼저 채워 주세요','The game wallet has no test GNOT yet — fill it first with "Get free test GNOT" in the wallet window'):m}}}}}
async function gwUse(){if(!GW)return;gwShim();try{localStorage.setItem('gnome.rift.wallet','game')}catch{}try{await walletConnect(true)}catch{}try{walletTopPaint()}catch{}try{if(typeof shopRefresh==='function')await shopRefresh()}catch{}try{if(mode==='home')home()}catch{}}
async function gwBalance(){if(!GW)return null;try{const G=await gpLoad();return Number(await G.balance(shopRpc(),GW.addr))}catch{return null}}
const gwEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function gwMsg(d,t,cls=''){let p=d.querySelector('.gwmsg');if(!p){p=document.createElement('p');p.className='gwmsg';d.append(p)}p.className='gwmsg '+cls;p.textContent=t}
{const s=document.createElement('style');s.textContent=`.gwgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0}.gwgrid span{background:#0d1630;border:1px solid #2a3a66;border-radius:8px;padding:6px 8px;font:600 14px/1.2 system-ui}.gwgrid i{opacity:.55;font-style:normal;margin-right:6px}
.gwopt{display:flex;flex-direction:column;gap:8px;margin-top:10px}.gwopt button{text-align:left}.gwopt small{display:block;opacity:.75;font-weight:400}.gwwarn{color:#ffb4a0;font-size:13px}.gwmsg{font-size:13px;opacity:.9}.gwmsg.err{color:#ff9a8a}.gwaddr{font:600 12px ui-monospace,monospace;word-break:break-all;background:#0d1630;padding:6px 8px;border-radius:8px}`;document.head.append(s)}
/* 지갑 선택 창 */
function gwPick(){gwFind();const d=modal(L('지갑 연결','Connect a wallet'),L('Onyx 테스트넷 전용입니다. 테스트 GNOT는 현금 가치가 없어요. 지갑 없이도 게임은 그대로 할 수 있습니다.','Onyx testnet only — test GNOT has no cash value. You can play without any wallet.'));
  const box=document.createElement('div');box.className='gwopt';$('pop').append(box);
  if(gwRealAdena)button(box,`🦊 <b>${L('Adena 연결','Connect Adena')}</b><small>${L('PC 크롬 확장 프로그램','Desktop Chrome extension')}</small>`,async()=>{window.adena=gwRealAdena;close();try{await walletConnect(false)}finally{walletTopPaint();if(mode==='home')home()}},'primary');
  if(GW)button(box,`🎮 <b>${L('내 게임 지갑으로 계속','Continue with my game wallet')}</b><small>${shortA(GW.addr)}</small>`,async()=>{close();await gwUse();gwInfo()},gwRealAdena?'':'primary');
  button(box,`✨ <b>${L('게임 지갑 바로 만들기','Create a game wallet')}</b><small>${L('버튼 한 번 · 12단어 · 이 브라우저에 저장','One tap · 12 words · kept in this browser')}</small>`,()=>gwCreate());
  button(box,`🔑 <b>${L('12단어로 복구','Restore with 12 words')}</b><small>${L('예전에 만든 게임 지갑 불러오기','Bring back a game wallet you made before')}</small>`,()=>gwRestore());
  try{if(typeof passUI==='function')button(box,`📱 <b>${L('PC 지갑과 연결 (휴대폰 패스)','Link to my PC wallet (Mobile Pass)')}</b><small>${L('PC의 Adena 계정을 이 기기에서 쓰기','Use your PC Adena account on this device')}</small>`,()=>{close();passUI()})}catch{}
  if(!gwRealAdena)button(box,`⬇️ <b>${L('Adena 지갑 설치하러 가기','Get the Adena wallet')}</b><small>adena.app</small>`,()=>open('https://www.adena.app/','_blank','noopener'));
  button(box,L('닫기','Close'),()=>close())}
async function gwCreate(){const d=modal(L('게임 지갑 만들기','Create a game wallet'),L('만드는 중…','Creating…'));try{const G=await gwLoad();const m=G.newMnemonic();const k=await G.fromMnemonic(m);gwShowWords(m,k)}catch(e){gwMsg($('pop'),L('만들지 못했어요: ','Could not create: ')+(e.message||e),'err');button($('pop'),L('닫기','Close'),()=>close())}}
function gwShowWords(m,k){modal(L('이 12단어를 적어 두세요','Write down these 12 words'),'');const pop=$('pop');
  const w=document.createElement('p');w.className='gwwarn';w.textContent=L('이 단어를 가진 사람은 누구나 이 지갑을 씁니다. 다시 보여 드릴 수 없고, 잃어버리면 복구할 방법이 없어요. 채팅·메신저·스크린샷 공유 금지.','Anyone with these words owns this wallet. They are shown only once and cannot be recovered. Never paste them into chats or share screenshots.');pop.append(w);
  const g=document.createElement('div');g.className='gwgrid';g.innerHTML=m.split(' ').map((x,i)=>`<span><i>${i+1}</i>${gwEsc(x)}</span>`).join('');pop.append(g);
  const a=document.createElement('p');a.innerHTML=`${L('주소','Address')}<div class="gwaddr">${gwEsc(k.addr)}</div>`;pop.append(a);
  const lab=document.createElement('label');lab.style.cssText='display:flex;gap:8px;align-items:center;margin:8px 0';lab.innerHTML=`<input type="checkbox" id="gwok"> ${L('12단어를 안전한 곳에 적어 두었어요','I wrote the 12 words down somewhere safe')}`;pop.append(lab);
  const row=document.createElement('div');row.className='zjnav';pop.append(row);
  const ok=button(row,L('적어 뒀어요 · 시작','Saved them · start'),async()=>{if(!$('gwok').checked){gwMsg(pop,L('먼저 체크해 주세요','Please tick the box first'),'err');return}GW={priv:k.priv,addr:k.addr,at:Date.now()};gwStore();m=null;close();await gwUse();gwInfo(true)},'primary');
  button(row,L('취소','Cancel'),()=>{m=null;close()})}
function gwRestore(){const d=modal(L('12단어로 복구','Restore with 12 words'),L('예전에 만든 게임 지갑의 12단어를 띄어쓰기로 구분해 입력하세요. 이 브라우저 안에서만 쓰이고 어디로도 보내지 않아요.','Type the 12 words of your game wallet, separated by spaces. They are used only inside this browser and are never sent anywhere.'));
  const pop=$('pop'),ta=document.createElement('textarea');ta.rows=3;ta.autocomplete='off';ta.spellcheck=false;ta.style.cssText='width:100%;font:15px system-ui';pop.append(ta);const row=document.createElement('div');row.className='zjnav';pop.append(row);
  button(row,L('복구','Restore'),async()=>{try{const G=await gwLoad();if(!G.valid(ta.value)){gwMsg(pop,L('12단어가 올바르지 않아요','Those 12 words are not valid'),'err');return}const k=await G.fromMnemonic(ta.value);ta.value='';GW={priv:k.priv,addr:k.addr,at:Date.now()};gwStore();close();await gwUse();gwInfo()}catch(e){gwMsg(pop,String(e.message||e),'err')}},'primary');
  button(row,L('취소','Cancel'),()=>{ta.value='';close()})}
async function gwInfo(first){if(!GW)return;const d=modal(L('🎮 내 게임 지갑','🎮 My game wallet'),first?L('지갑이 만들어졌어요! 이제 무료 테스트 GNOT를 받아 오면 입금·구매·랭킹 등록을 직접 서명할 수 있어요.','Your wallet is ready! Get free test GNOT and you can sign deposits, purchases and ranked scores yourself.'):'');
  const pop=$('pop'),a=document.createElement('div');a.className='gwaddr';a.textContent=GW.addr;pop.append(a);const bal=document.createElement('p');bal.textContent=L('잔액 확인 중…','Checking balance…');pop.append(bal);
  const row=document.createElement('div');row.className='zjnav';pop.append(row);
  button(row,'📋 '+L('주소 복사','Copy address'),()=>{try{navigator.clipboard.writeText(GW.addr);gwMsg(pop,L('주소를 복사했어요','Address copied'))}catch{}});
  button(row,'🚰 '+L('무료 테스트 GNOT 받기','Get free test GNOT'),()=>{try{navigator.clipboard.writeText(GW.addr)}catch{}open(GW_FAUCET,'_blank','noopener');gwMsg(pop,L('주소를 복사해 뒀어요. 파우셋에서 네트워크를 Onyx(onyx-1)로 고르고 주소를 붙여 넣으세요.','Address copied. On the faucet pick the Onyx (onyx-1) network and paste the address.'))},'primary');
  button(row,L('닫기','Close'),()=>close());
  const row2=document.createElement('div');row2.className='zjnav';pop.append(row2);
  button(row2,L('이 브라우저에서 지갑 지우기','Remove the wallet from this browser'),()=>{if(!confirm(L('12단어를 적어 두지 않았다면 이 지갑과 잔액을 영영 잃습니다. 지울까요?','If you did not write down the 12 words, this wallet and its balance are lost forever. Remove it?')))return;GW=null;gwStore();try{localStorage.removeItem('gnome.rift.wallet')}catch{}if(window.adena&&window.adena.__game)window.adena=gwRealAdena||undefined;try{acct.addr='';acct.state='idle'}catch{}close();try{walletTopPaint();if(mode==='home')home()}catch{}});
  const v=await gwBalance();bal.textContent=v==null?L('잔액을 불러오지 못했어요 (아직 받은 GNOT가 없으면 정상)','Could not read the balance (normal before your first test GNOT)'):L(`잔액 ${(v/1e6).toLocaleString()} GNOT (테스트넷)`,`Balance ${(v/1e6).toLocaleString()} GNOT (testnet)`)}
/* 상단 '지갑 연결' 버튼: Adena가 없을 때도 선택 창을 띄움 */
function gwHookTop(){const b=$('wtop');if(!b||b.dataset.gw)return;b.dataset.gw='1';const old=b.onclick;b.onclick=async e=>{if(acct.addr){if(window.adena&&window.adena.__game){gwInfo();return}return old&&old.call(b,e)}gwPick()}}
{const base=home;home=function(...a){const res=base(...a);try{gwHookTop()}catch{}return res}}
setTimeout(()=>{try{gwHookTop()}catch{}try{if(GW&&localStorage.getItem('gnome.rift.wallet')==='game'&&!acct.addr)gwUse()}catch{}},800);
