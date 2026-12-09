/* ===== ZE: 계정(구글+지갑 한 세트 안내 · 로그아웃) · 비콘 임무 안내(카운트다운 · 진행 문구 · GREAT!!) ===== */
/* ---------- 계정 ---------- */
const zeIsPhone=()=>!!(window.adena&&window.adena.__phone);
function zeAcctPaint(){const w=$('wtop');if(!w)return;const g=w.parentElement;
  let gb=$('gtop');if(!gb){gb=document.createElement('button');gb.id='gtop';gb.type='button';w.after(gb);gb.onclick=()=>{if(P.gLinked){zeAcctInfo();return}gConnect()}}
  const gl=!!P.gLinked;gb.classList.toggle('on',gl);gb.innerHTML=`<b class="gg">G</b>${gl?L('구글 연결됨','Google linked'):L('구글 연결','Link Google')}`;
  gb.title=gl?L('게임 기록이 구글 드라이브에 백업됩니다','Your progress is backed up to Google Drive'):L('구글만 연결하면 기록 백업만 됩니다 · 구매·랭킹·보상은 지갑이 필요해요','Google alone only backs up progress · buying, ranking and rewards need the wallet');
  let ob=$('otop');const on=!!acct.addr||gl;if(!on){if(ob)ob.remove();return}
  if(!ob){ob=document.createElement('button');ob.id='otop';ob.type='button';ob.textContent=L('로그아웃','Log out');ob.onclick=zeLogout;(($('ptop')||gb)).after(ob)}}
function zeAcctInfo(){const d=modal(L('👤 내 계정','👤 My account'),'');const p=d.querySelector('p');if(p)p.remove();
  const row=(ok,a,b)=>`<li class="${ok?'ok':''}">${ok?'✅':'⬜'} <b>${a}</b><small>${b}</small></li>`;
  d.insertAdjacentHTML('beforeend',`<ul class="zeacc">${row(!!acct.addr,L('지갑 (Adena)','Wallet (Adena)'),acct.addr?shortA(acct.addr)+L(' · 구매·랭킹·보상·체인 저장',' · buy, rank, rewards, on-chain save'):L('구매·랭킹·보상에 필요해요','Needed to buy, rank and earn'))}${row(!!P.gLinked,L('구글','Google'),P.gLinked?L('기록 백업 · 휴대폰 키 백업','Progress and phone-key backup'):L('브라우저를 지워도 기록을 살려요','Keeps progress if the browser is cleared'))}</ul><p class="zeaccn">${acct.addr&&P.gLinked?L('✅ 두 개 모두 연결돼 있어요. 가장 안전한 상태입니다.','✅ Both are linked — the safest setup.'):L('지갑과 구글을 함께 연결하면 가장 안전합니다. 구글만으로는 구매·랭킹·보상을 할 수 없어요.','Linking both is safest. Google alone cannot buy, rank or earn.')}</p>`);
  if(!acct.addr&&window.adena&&!COARSE)button(d,L('지갑 연결','Connect wallet'),async()=>{close();await walletConnect(false);walletTopPaint();zeAcctPaint();if(mode==='home')home()});
  if(!P.gLinked)button(d,L('구글 연결','Link Google'),()=>{close();gConnect()});
  if(acct.addr||P.gLinked)button(d,L('로그아웃','Log out'),()=>{close();zeLogout()});
  button(d,L('닫기','Close'),()=>{close()})}
function zeLogout(){if(zeIsPhone()){alert(L('휴대폰에서는 "📱 휴대폰으로 연결 → 이 휴대폰에서 연결 해제"로 로그아웃합니다.\n휴대폰 키를 지우기 전에 구글 백업이 돼 있는지 확인해 주세요.','On a phone, log out from "📱 Connect phone → Disconnect this phone".\nMake sure the phone key is backed up to Google first.'));try{passUI()}catch{}return}
  if(!confirm(L('로그아웃할까요?\n\n· 지갑 연결과 구글 연결이 이 화면에서 해제됩니다.\n· 이 기기의 게임 기록, 체인에 저장된 기체·입금액은 그대로 남습니다.\n· 다시 쓰려면 "지갑 연결"·"구글 연결"을 누르면 됩니다.','Log out?\n\n· Wallet and Google are disconnected from this page.\n· Local progress and on-chain hulls/deposits stay as they are.\n· Press Connect wallet / Link Google to come back.')))return;
  try{if(window.gTok&&window.google&&google.accounts&&google.accounts.oauth2)google.accounts.oauth2.revoke(gTok,()=>{})}catch{}
  try{gTok=null;gTokExp=0}catch{}P.gLinked=0;
  acct.addr='';acct.chain='';acct.state='none';acct.err='';try{shopInfo={}}catch{}try{localStorage.removeItem('gnome.rift.wallet')}catch{}
  save();walletTopPaint();zeAcctPaint();try{if(mode==='home')home()}catch{}
  try{qBanner&&mode==='play'}catch{}alert(L('로그아웃했어요.','Logged out.'))}
/* 한 세트로 안내: 지갑 연결 뒤 구글 권유, 구글 연결 뒤 지갑 권유 (강제는 아님) */
let zeAsked=0;
{const base=walletConnect;walletConnect=async function(silent,...a){const r=await base(silent,...a);try{if(!silent&&acct.addr&&!zeIsPhone()&&!P.gLinked&&mode==='home'&&Date.now()-zeAsked>60000){zeAsked=Date.now();setTimeout(()=>{if(mode!=='home'||P.gLinked)return;const d=modal(L('✅ 지갑이 연결됐어요','✅ Wallet connected'),L('구글도 함께 연결해 두세요. 게임 기록과 휴대폰 키가 구글 드라이브(앱 전용 숨김 공간)에 백업돼서, 브라우저를 지우거나 기기를 바꿔도 되살릴 수 있어요.','Link Google too: progress and the phone key are backed up to Google Drive (hidden app folder), so clearing the browser or changing devices loses nothing.'));button(d,L('구글도 연결','Link Google'),()=>{close();gConnect()});button(d,L('나중에','Later'),()=>{close()})},400)}}catch{}try{zeAcctPaint()}catch{}return r}}
{const base=gConnect;gConnect=async function(...a){const r=await base(...a);try{zeAcctPaint();if(P.gLinked&&!acct.addr&&window.adena&&!COARSE&&mode==='home'){const d=modal(L('✅ 구글이 연결됐어요','✅ Google linked'),L('지금은 기록 백업만 됩니다. 기체 구매·랭킹 등록·보상은 지갑이 있어야 해요. 지갑도 연결할까요?','Only backup works now. Buying, ranking and rewards need the wallet. Connect it too?'));button(d,L('지갑도 연결','Connect wallet'),async()=>{close();await walletConnect(false);walletTopPaint();zeAcctPaint();if(mode==='home')home()});button(d,L('나중에','Later'),()=>{close()})}}catch{}return r}}
home=(base=>function(...a){const res=base(...a);try{zeAcctPaint()}catch{}return res})(home);
setInterval(()=>{try{if(mode==='home')zeAcctPaint()}catch{}},2000);
{const st=document.createElement('style');st.textContent=`
#gtop{display:inline-flex;align-items:center;gap:7px;border:1px solid #4a6aa8;background:linear-gradient(180deg,#14234a,#0b1530);color:#e6eeff;font-weight:800}
#gtop .gg{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#fff;color:#4285f4;font:900 12px/1 system-ui}
#gtop.on{border-color:#3fd8a8;background:linear-gradient(180deg,#0f3a30,#082018)}
#otop{border:1px solid #8a4a5a;background:linear-gradient(180deg,#3a1420,#220a12);color:#ffd9e0;font-weight:800}
.zeacc{list-style:none;padding:0;margin:6px 0;display:grid;gap:8px}.zeacc li{display:grid;grid-template-columns:auto 1fr;column-gap:8px;padding:10px 12px;border-radius:12px;border:1px solid #2c3f63;background:#0b1428}
.zeacc li.ok{border-color:#2f9f7f}.zeacc li small{grid-column:2;color:#9fb3d6}.zeaccn{color:#cfe0ff;font-size:13px}
@media (max-width:640px){#gtop,#otop{padding:6px 9px!important;font-size:12px!important}}`;document.head.append(st)}
/* ---------- 비콘 임무: 큰 안내 · 카운트다운 · 완료 감탄 ---------- */
let zeTick=-1;
function zeQuestPanel(r,b){const q=b.q,p=r.p,mob=isMob(),d=Math.hypot(p.x-b.x,p.y-b.y);let big='',sub='',warn=false,num=null,k2=null,k=cl(q.need?q.have/q.need:0,0,1);
  const left=Math.max(0,Math.ceil(q.need-q.have));
  if(q.tp==='hold'){const inn=d<180;num=left;if(inn){big=L('📡 신호 유지 중','📡 Holding the signal');sub=L('원 안에 그대로 있으면 점화됩니다','Stay inside the ring to light it')}else{warn=true;big=L('⚠ 빛나는 원 안으로!','⚠ Get inside the glowing ring!');sub=L('원 밖에서는 카운트가 멈춰요','The countdown pauses outside')}}
  else if(q.tp==='defend'){num=left;big=L('🛡 비콘을 지키세요','🛡 Defend the beacon');const hp=Math.max(0,Math.round(q.bhp));warn=hp<40;sub=L(`비콘 내구도 ${hp}% · 비콘에 붙는 적을 먼저 처치`,`Beacon integrity ${hp}% · kill the enemies on it first`)}
  else if(q.tp==='pylons'){const y=q.pyl.filter(o=>!o.on).sort((a,o)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(o.x-p.x,o.y-p.y))[0];if(y&&Math.hypot(y.x-p.x,y.y-p.y)<70){big=L(`⚡ 중계탑 가동 중… ${Math.round(y.p/2.5*100)}%`,`⚡ Powering relay… ${Math.round(y.p/2.5*100)}%`);sub=L('그대로 머무르세요','Stay on it')}else{big=L(`⌖ 중계탑 ${q.have}/3 가동`,`⌖ Relays ${q.have}/3 online`);sub=L('화살표의 중계탑 위에 잠깐 멈춰 있으세요','Hover over the relay the arrow points to')}}
  else if(q.tp==='dark'){const k=Math.round((q.k||0)*100),left=Math.max(0,Math.ceil(q.lim-(r.t-q.t0)));num=left;warn=left<=10;big=L(`📡 신호 세기 ${k}% ${q.trend>0?'▲':q.trend<0?'▼':'■'}`,`📡 Signal ${k}% ${q.trend>0?'▲':q.trend<0?'▼':'■'}`);k2=q.k||0;sub=q.trend>0?L('강해지고 있어요 · 이 방향 그대로!','Getting stronger · keep going!'):q.trend<0?L('약해지고 있어요 · 방향을 바꿔 보세요','Getting weaker · try another way'):L('움직여서 신호가 강해지는 쪽을 찾으세요','Move to find where it gets stronger')}
  else if(q.tp==='meteor'){const hp=Math.max(0,Math.round(q.bhp));warn=hp<40;big=L(`☄ 운석 요격 ${q.have}/${q.need}`,`☄ Meteors ${q.have}/${q.need}`);sub=L(`비콘 내구도 ${hp}% · 닿기 전에 부수세요`,`Beacon ${hp}% · smash them before impact`)}
  else if(q.tp==='cells'){big=L(`⚡ 에너지 전지 ${q.have}/3`,`⚡ Power cells ${q.have}/3`);sub=L('화살표를 따라가 전지를 주우세요','Follow the arrow and pick them up')}
  else if(q.tp==='marked'){big=L(`◆ 표적 ${q.have}/${q.need} 처치`,`◆ Hunters ${q.have}/${q.need} down`);sub=L('분홍 화살표의 표적을 쫓아 처치','Chase the pink-arrow target')}
  else if(q.tp==='chase'){big=L(`✦ 드론 포획 ${q.have}/3`,`✦ Drone caught ${q.have}/3`);sub=L('도망치는 드론에 몸으로 닿으세요','Touch the fleeing drone')}
  else if(q.tp==='guard'){const hp=q.g&&q.g.hp>0?Math.ceil(100*q.g.hp/q.g.max):0;k=1-hp/100;big=L(`☠ 수호체 처치 · 체력 ${hp}%`,`☠ Defeat the warden · HP ${hp}%`);sub=L('쓰러뜨리면 비콘이 점화됩니다','Defeat it to light the beacon')}
  if(k2!=null)k=k2;
  /* 마지막 5초 째깍 */
  if(num!=null&&!warn){if(num<=5&&num>0&&num!==zeTick){zeTick=num;try{zplay('click',.45,.2)}catch{}}}else zeTick=-1;
  const fs=mob?17:22,y0=hudLane(mob?62:76);c.save();c.textAlign='center';
  const pulse=num!=null&&num<=5&&!warn?1+.12*Math.max(0,Math.sin(r.t*T*1)):1;
  c.font=`900 ${fs}px system-ui`;const w=Math.max(c.measureText(big).width,(c.font=`700 ${fs*.6}px system-ui`,c.measureText(sub).width))+(num!=null?(mob?70:90):0)+40,h=mob?62:76,x0=W/2-w/2;
  c.globalAlpha=.92;c.fillStyle=warn?'#2a0a10e8':'#061226e8';c.strokeStyle=warn?(Math.sin(r.t*10)>0?'#ff6b7a':'#ff6b7a66'):'#7dffe6';c.lineWidth=2;c.beginPath();c.roundRect(x0,y0,w,h,16);c.fill();c.stroke();
  c.fillStyle=warn?'#ff6b7a44':'#7dffe644';c.beginPath();c.roundRect(x0,y0+h-6,w*k,6,3);c.fill();
  const tx=num!=null?x0+(w-(mob?70:90))/2+10:W/2;c.globalAlpha=1;c.fillStyle=warn?'#ffd0d6':'#eafffb';c.font=`900 ${fs}px system-ui`;c.fillText(big,tx,y0+h*.45);c.fillStyle=warn?'#ffb3bd':'#9fe9da';c.font=`700 ${Math.round(fs*.6)}px system-ui`;c.fillText(sub,tx,y0+h*.78);
  if(num!=null){const nx=x0+w-(mob?40:50),ny=y0+h/2;c.save();c.translate(nx,ny);c.scale(pulse,pulse);c.font=`900 ${mob?32:42}px system-ui`;c.fillStyle=warn?'#ff8a96':num<=5?'#ffe27a':'#7dffe6';c.textBaseline='middle';c.fillText(String(num),0,2);c.restore()}
  c.restore()}
function zeCheerDraw(r){const ch=r.zeCheer;if(!ch)return;const t=r.t-ch.t;if(t>2.2||t<0){r.zeCheer=null;return}const mob=isMob();
  const s=t<.25?.4+2.6*t:t<.4?1.05-(t-.25)*.3:1,a=t>1.7?1-(t-1.7)/.5:1;c.save();c.globalAlpha=Math.max(0,a);c.translate(W/2,H*.4);c.scale(s,s);c.textAlign='center';c.textBaseline='middle';
  const fs=mob?54:84;c.font=`900 italic ${fs}px system-ui`;c.lineWidth=mob?8:12;c.strokeStyle='#04121e';c.strokeText(ch.txt,0,0);const g=c.createLinearGradient(0,-fs/2,0,fs/2);g.addColorStop(0,'#fffbe0');g.addColorStop(.5,'#ffd84a');g.addColorStop(1,'#ff9a2e');c.fillStyle=g;c.fillText(ch.txt,0,0);
  c.font=`900 ${mob?16:22}px system-ui`;c.lineWidth=5;c.strokeText(ch.sub,0,fs*.72);c.fillStyle='#bffff3';c.fillText(ch.sub,0,fs*.72);c.restore()}
{const base=routeHud;routeHud=function(...a){const res=base(...a);try{const r=R;if(r&&r.route&&(mode==='play'||mode==='pause')){const b=rtNext(r);if(b&&b.q&&r.t-(b.q.t0||0)>3.9)zeQuestPanel(r,b);zeCheerDraw(r)}}catch(e){console.error(e)}return res}}
{const base=rtLight;rtLight=function(r,b,i,...a){const hadQ=!!(b&&b.q);const tp=b&&b.q&&b.q.tp,t0=b&&b.q?b.q.t0:0;const res=base(r,b,i,...a);
  try{if(r&&hadQ){const ch=r.chain||1,fast=r.t-t0<14;const txt=ch>=3?'PERFECT!!':ch>=2||fast?'EXCELLENT!!':'GREAT!!';r.zeCheer={t:r.t,txt,sub:L(`비콘 ${i+1} 점화 완료!`,`Beacon ${i+1} lit!`)+(ch>=2?L(` · 연속 ${ch}`,` · chain ${ch}`):'')};zplay('clear',.5,1);zplay('u_rare',.4,1,.25);setTimeout(()=>zeVoice('lit',3),500)}}catch{}return res}}
/* 음성 (ElevenLabs · Aria): 한 파일에서 잘라 씀 · 소리 끄기·언어 설정을 따름 */
const ZE_VO_URL=ZC_CDN+'ec4fa7d5-bb96-4629-aab0-ab0ea3b6de26.mp3',ZE_VO_IDX={ko_go:[.08,2.3],ko_hurry:[2.72,2.0],ko_lit:[5.15,1.75],en_go:[7.36,1.95],en_hurry:[9.72,1.85],en_lit:[11.92,1.79]};let zeVoLoading=false;
function zeVoLoad(){if(zeVoLoading||!ac)return;zeVoLoading=true;fetch(ZE_VO_URL).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).then(buf=>{const sr=buf.sampleRate;for(const k in ZE_VO_IDX){const [o,d]=ZE_VO_IDX[k],s0=Math.floor(o*sr),n=Math.max(1,Math.min(buf.length-s0,Math.floor(d*sr))),nb=ac.createBuffer(1,n,sr);nb.copyToChannel(buf.getChannelData(0).subarray(s0,s0+n),0);ZB[k]=nb;ZC_IDX[k]=[0,d,-15];ZC_CAP[k]=9}},()=>{zeVoLoading=false})}
document.addEventListener('pointerdown',()=>zeVoLoad(),true);document.addEventListener('keydown',()=>zeVoLoad(),true);
/* ---------- 비콘까지 빛길: GO! GO! · HURRY UP! · 음성 ---------- */
const ZE_VO={};let zeVoAt=0;
function zeVoice(k,gap=14){try{if(!ac||P.mute||document.hidden)return;const now=performance.now();if(now-zeVoAt<gap*1000)return;const key=(L('k','e')==='e'?'en_':'ko_')+k;if(!ZB[key])return;zeVoAt=now;zplay(key,.9,1)}catch{}}
{const base=routeDraw;routeDraw=function(...a){const res=base(...a);try{const r=R;if(!r||!r.route||!rtActive(r))return res;const b=rtNext(r);if(!b||b.q){r.zeB=null;return res}const p=r.p,dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy);
    if(!r.zeB||r.zeB.b!==b){r.zeB={b,best:d,at:r.t,first:true}}const zb=r.zeB;if(d<zb.best-150){zb.best=d;zb.at=r.t}
    if(zb.first&&r.t-zb.at>1.5){zb.first=false;zeVoice('go',6)}
    const hurry=d>420&&r.t-zb.at>12;if(hurry&&!zb.hv){zb.hv=true;zeVoice('hurry',10);try{zplay('warn',.3,3)}catch{}}if(!hurry)zb.hv=false;
    if(d<=200)return res;const ang=Math.atan2(dy,dx),mob=isMob(),t=r.t,dist=Math.min(d-120,(mob?120:170)+Math.sin(t*5)*14);
    c.save();const x=p.x+Math.cos(ang)*dist,y=p.y+Math.sin(ang)*dist;c.translate(x,y);let rot=ang;if(Math.cos(ang)<0)rot+=Math.PI;c.rotate(rot);c.textAlign='center';c.textBaseline='middle';
    const txt=hurry?'HURRY UP!':'GO! GO!',col=hurry?'#ff6b7a':'#7dffe6',br=.5+.5*Math.sin(t*(hurry?9:5)),fs=(mob?18:24)*(1+(hurry?.14:.09)*br);c.font=`900 italic ${fs}px system-ui`;c.globalAlpha=.75+.25*br;c.shadowColor=col;c.shadowBlur=6+14*br;c.lineWidth=5;c.strokeStyle='#04121e';
    const full=txt+(Math.cos(ang)<0?'':'  ▶');const full2=(Math.cos(ang)<0?'◀  ':'')+txt;const s2=Math.cos(ang)<0?full2:full;c.strokeText(s2,0,-fs*.95);c.fillStyle=col;c.fillText(s2,0,-fs*.95);
    c.font=`800 ${mob?11:13}px system-ui`;c.lineWidth=4;const sub=hurry?L('서둘러요! 비콘이 기다려요','Hurry! The beacon is waiting'):L('빛을 따라가세요','Follow the light');c.strokeText(sub,0,fs*1.05);c.fillStyle=hurry?'#ffc2c9':'#bffff3';c.fillText(sub,0,fs*1.05);c.restore()}catch(e){console.error(e)}return res}}
/* 숨겨진 통로 안내 (글자로만 크게) */
{const base=warn;warn=function(ko,en,...a){const res=base(ko,en,...a);try{if(/숨겨진 통로 신호/.test(String(ko))&&R){const r=R;if(!r.zeHid||r.t-r.zeHid>20){r.zeHid=r.t;qBanner(L('🌀 숨겨진 통로가 열렸어요!','🌀 A hidden passage opened!'),L('화면 가장자리 ? 표시를 따라가면 보물 구역이 나와요','Follow the ? marker at the screen edge to a treasure sector'),'#c9a8ff',4.2)}}}catch{}return res}}
/* ===== END ZE ===== */
