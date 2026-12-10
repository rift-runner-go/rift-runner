/* ===== Za: 한 판의 피로 줄이기 · 중반 변주 · 다음 목표 =====
   1) 자동 강화: 레벨업 창이 12초마다 뜨던 것을, 초반(Lv8까지)과 30초에 한 번만 직접 고르고 그 사이는 자동 선택 (끄기/항상 자동 가능)
   2) 빠른 출격: 6:30 시점 전력으로 시작해 약 7분 안에 보스까지 (기록·랭킹·성계 개방 제외)
   3) 변주 4번(4:30 · 8:30 · 10:00 · 11:30)을 성계마다 다른 순서로 + 성계 특성(주기 보급)
   4) 결과 화면에 "다음 목표" — 새로 열린 기체와 곧 열릴 기체 진행도
   랭킹전(리플레이)은 판정이 달라지지 않도록 전부 제외. */
const zaRanked=()=>{try{return typeof RR!=='undefined'&&RR.on}catch{return false}};
const zaAU=()=>{try{return localStorage.getItem('rift.autoUp')||'smart'}catch{return 'smart'}};
const zaAUName=m=>({smart:L('⚡ 자동 강화: 똑똑하게 (30초에 한 번만 직접 선택)','⚡ Auto-upgrade: smart (you pick every 30 s)'),all:L('⚡ 자동 강화: 항상 자동','⚡ Auto-upgrade: always'),off:L('⚡ 자동 강화: 끔 (매번 직접 선택)','⚡ Auto-upgrade: off')}[m]);
/* 자동 강화 고르기: 세 칸 중 하나를 눌러 바로 고름 (돌아가며 바뀌는 버튼은 헷갈려서 바꿈) */
function zaSeg(parent){const row=document.createElement('div');row.className='zaseg';row.innerHTML=`<span>${L('⚡ 자동 강화','⚡ Auto-upgrade')}</span>`;
  const opts=[['off',L('매번 직접','Always ask')],['smart',L('30초마다 직접','Ask every 30 s')],['all',L('항상 자동','Always auto')]];
  for(const [k,t] of opts){const b=document.createElement('button');b.type='button';b.textContent=t;b.className=zaAU()===k?'on':'';b.onclick=ev=>{ev.stopPropagation();try{localStorage.setItem('rift.autoUp',k)}catch{}[...row.querySelectorAll('button')].forEach(x=>x.className=x===b?'on':'')};row.append(b)}
  parent.append(row);return row}
function zaAutoPick(cands){const r=R;try{r.choice=true;mode='pick';r.offers=draftOffers(cands);const i=r.offers&&r.offers[0];if(i==null)throw 0;pick(i);if(mode==='pick'&&r.choice)throw 0;
    if(!r.zzPre){r.notice=L(`⚡ 자동 강화 · ${nm(names[i])} Lv${r.lv[i]||1}`,`⚡ Auto-upgrade · ${nm(names[i])} Lv${r.lv[i]||1}`);r.until=r.t+2.2}return true}
  catch{r.offers=null;r.choice=false;try{close()}catch{}mode='play';return false}}
{const base=upgrade;upgrade=function(...a){const r=R;try{if(r&&!r.pactOpen&&!zaRanked()&&!r.offers){const m=zaAU(),cands=equipCands('draft');
      if(cands.length&&(r.zzPre>0||m==='all'||(m==='smart'&&r.rank>8&&r.t-(r.zzPopT==null?-99:r.zzPopT)<30))){if(zaAutoPick(cands))return}}}catch(e){console.error(e)}
    if(r)r.zzPopT=r.t;const res=base(...a);
    try{if(!zaRanked()&&mode==='pick')zaSeg($('pop'))}catch{}
    return res}}
/* ---------- 빠른 출격 ---------- */
const ZA_QT=390,ZA_QLV=26;
function zaQuickGo(){if(P.run&&!confirm(L('저장된 출격을 빠른 출격으로 바꿀까요?','Replace your saved flight with a quick sortie?')))return;const keep=P.run;P.run=null;window.zzQuick=true;try{launch(false)}finally{window.zzQuick=false}
  const r=R;if(!r||r.t>1){if(!R)P.run=keep;return}r.quick=true;r.lbDone=true;r.t=ZA_QT;r.xpReady=ZA_QT+12;r.nextMini=ZA_QT+150;r.zzPre=ZA_QLV;r.rank=ZA_QLV;r.zzMid={};r.zzSnap={open:P.open,clear:[...P.clear]};
  setTimeout(()=>{try{qBanner(L('⚡ 빠른 출격','⚡ Quick sortie'),L('6:30 전력으로 시작 · 13:00 보스까지 약 7분 · 기록·랭킹 제외','Starts at 6:30 strength · boss at 13:00 · about 7 min · not ranked'),'#ffd76a',4)}catch{}},900)}
{const b0=bestSet;bestSet=function(t){if(R&&R.quick)return;return b0(t)}}
{const base=finish;finish=function(win,...a){const r=R,q=r&&r.quick,snap=q?{open:P.open,wins:P.wins,score:P.score}:null;const res=base(win,...a);
    try{if(q&&snap){zaKeep(r);P.open=snap.open;P.wins=snap.wins;P.score=snap.score;save();const d=$('pop');if(d&&r.ended)d.insertAdjacentHTML('beforeend',`<p style="font-size:13px;color:#ffd99a">⚡ ${L('빠른 출격은 최고 기록·랭킹·성계 개방에 들어가지 않아요. 골드·G·처치 수·상자는 그대로 쌓입니다.','Quick sorties do not count for records, ranking or sector unlocks. Gold, G, kills and vaults still count.')}</p>`)}}catch{}
    try{zaGoals(r)}catch(e){console.error(e)}return res}}
{const s=document.createElement('style');s.textContent=`.zaseg{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:10px 0 2px;font-size:12.5px;color:#cdbf9f}.zaseg>span{width:100%}.zaseg button{flex:1;min-width:0;margin:0!important;padding:7px 6px!important;font-size:12.5px!important;border-radius:9px;background:#1b1611;border:1px solid #8f6f3e66;color:#e9dcc2}.zaseg button.on{background:#3a2c14;border-color:#ffd76a;color:#ffe9a8;font-weight:800}
#zaquick{display:flex;align-items:center;gap:10px;width:100%;margin:8px 0 2px;padding:10px 14px;border-radius:14px;border:1px solid #d9b65a99;background:linear-gradient(90deg,#2a200ce6,#17120dcc);color:#ffe9a8;font:700 15px Pretendard,system-ui;text-align:left;cursor:pointer}
#zaquick small{display:block;font-weight:400;font-size:12px;color:#d9c9a8;margin-top:2px;word-break:keep-all}#zaquick .zai{font-size:22px}#zaquick .zaa{margin-left:auto;color:#ffd76a}
.zagoal{margin:10px 0;padding:12px 14px;border-radius:14px;border:1px solid #d9b65a80;background:#1a1410e6}.zagoal h4{margin:0 0 8px;font-size:15px;color:#ffe9a8}.zagoal .zar{display:flex;align-items:center;gap:10px;margin:7px 0}.zagoal .zar img{width:38px;height:38px;object-fit:contain;background:radial-gradient(circle,#7d6b52,#241c13);border-radius:9px;padding:3px}
.zagoal .zat{flex:1;min-width:0;font-size:13.5px;word-break:keep-all}.zagoal .zat small{display:block;color:#cdbf9f;font-size:12px}.zagoal .zab{height:7px;border-radius:7px;background:#3a2f22;overflow:hidden;margin-top:4px}.zagoal .zab i{display:block;height:100%;background:linear-gradient(90deg,#d9b65a,#ffe08a)}.zagoal .zanew{color:#7ff5dc;font-weight:800}`;document.head.append(s)}
{const base=home;home=function(...a){const res=base(...a);try{const h=$('home'),gl=h&&h.querySelector('#golaunch');if(gl&&!$('zaquick')){const b=document.createElement('button');b.id='zaquick';b.type='button';
      b.innerHTML=`<span class="zai">⚡</span><span><b>${L('빠른 출격 · 약 7분','Quick sortie · about 7 min')}</b><small>${L('강화된 상태로 중반부터 시작해 보스까지 · 기록·랭킹 제외','Start mid-run, already powered up, straight to the boss · not ranked')}</small></span><span class="zaa">▶</span>`;b.onclick=zaQuickGo;gl.after(b)}}catch(e){console.error(e)}return res}}
/* ---------- 매 프레임: 빠른 출격 사전 강화 · 중반 변주 ---------- */
function zaRing(n,k,r0,r1){const p=R.p;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,d=r0+Math.random()*(r1-r0);drop(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,k)}}
function zaKeep(r){const s=r&&r.quick&&r.zzSnap;if(!s)return;if(P.open!==s.open)P.open=s.open;if(P.clear.length!==s.clear.length)P.clear=[...s.clear]}
function zaTick(){const r=R;if(!r||zaRanked())return;zaKeep(r);if(mode!=='play')return;
  if(r.zzPre>0){r.zzPre--;try{const c=equipCands('draft');if(c.length)zaAutoPick(c);else r.zzPre=0}catch{r.zzPre=0}return}
  if(drill||r.boss)return;const m=r.zzMid||(r.zzMid={}),t=r.t,st=Math.max(0,Math.min(5,r.stage|0));
  /* 성계마다 다른 순서의 변주 4번 (4:30 · 8:30 · 10:00 · 11:30) */
  ZA_SLOT.forEach((T0,k)=>{if(t>=T0&&t<T0+30&&!m['s'+k]){m['s'+k]=1;try{ZA_EV[ZA_PLAN[st][k]](r,m)}catch(e){console.error(e)}}});
  if(m.surge&&m.surge!==1){if(t>=m.surge.next&&t<m.surge.end){m.surge.next=t+4.5;try{fmStart(r)}catch{}}if(t>=m.surge.end){m.surge=1;drop(r.p.x+60,r.p.y-40,5);zaRing(6,6,60,200);qBanner(L('🌀 폭주 돌파!','🌀 Surge broken!'),L('보물상자가 떨어졌습니다','A treasure vault dropped'),'#7ff5dc',3)}}
  /* 성계 특성: 성계마다 다른 주기 보급 — 시작 20초에 안내 */
  const sg=ZA_SIG[st];if(t>=20&&t<50&&!m.sig){m.sig=1;qBanner(L(`✦ ${st+1}성계 특성 · ${sg.ko[0]}`,`✦ Sector ${st+1} trait · ${sg.en[0]}`),L(sg.ko[1],sg.en[1]),sg.col,4.2)}
  if(sg.every&&t>60){const n=Math.floor(t/sg.every);if((m.sigN|0)<n){m.sigN=n;try{sg.fn(r)}catch{}}}}
const ZA_SLOT=[270,510,600,690];
const ZA_PLAN=[['xp','gold','surge','supply'],['rush','pulse','gold','supply'],['gold','surge','twin','pulse'],['pulse','xp','rush','supply'],['surge','twin','xp','rush'],['twin','rush','surge','pulse']];
const ZA_EV={
  gold(r){zaRing(18,6,110,430);qBanner(L('💰 황금 유성우','💰 Golden meteor shower'),L('주변에 골드가 쏟아졌습니다 · 사라지기 전에 주우세요','Gold rained around you · grab it'),'#ffd76a',3.4);try{play('Rare_Reward',.5,.3)}catch{}},
  surge(r,m){m.surge={end:r.t+14,next:r.t};qBanner(L('🌀 균열 폭주','🌀 Rift surge'),L('14초 동안 편대가 연달아 옵니다 · 버티면 보물상자','Formations keep coming for 14 s · survive for a vault'),'#ff8fd0',3.4);try{sfx('bossWarn')}catch{}},
  supply(r){drop(r.p.x-70,r.p.y-30,3);drop(r.p.x+70,r.p.y-30,4);drop(r.p.x,r.p.y+70,2);qBanner(L('🛡 긴급 보급','🛡 Emergency supply'),L('보호막 · 펄스 · 수리가 떨어졌습니다','Aegis · pulse · repair dropped'),'#9fe8ff',3.2)},
  rush(r){r.p.inv=Math.max(r.p.inv||0,8);try{fmStart(r)}catch{}qBanner(L('🔥 무적 돌진','🔥 Invincible rush'),L('8초 동안 무적 · 적 무리 속으로 뛰어드세요!','Invincible for 8 s · dive into the swarm!'),'#ffb36a',3.4);try{play('Rare_Reward',.5,.3)}catch{}},
  xp(r){zaRing(34,0,90,380);qBanner(L('💠 경험치 폭우','💠 XP downpour'),L('경험치 파편이 쏟아졌습니다 · 쓸어 담으세요','XP shards rained down · sweep them up'),'#8fd0ff',3.2)},
  pulse(r){const p=r.p;for(let k=0;k<3;k++){const a=k*2.094+Math.random();drop(p.x+Math.cos(a)*190,p.y+Math.sin(a)*190,4)}qBanner(L('✹ 펄스 연쇄','✹ Pulse chain'),L('성계 펄스 3개 · 하나씩 밟아 화면을 쓸어버리세요','Three sector pulses · step on them to clear the screen'),'#ffad55',3.4)},
  twin(r){const p=r.p,a=Math.random()*6.283;drop(p.x+Math.cos(a)*520,p.y+Math.sin(a)*520,5);drop(p.x-Math.cos(a)*520,p.y-Math.sin(a)*520,5);qBanner(L('▣ 쌍둥이 금고','▣ Twin vaults'),L('양쪽 멀리 금고 2개 · 어느 쪽부터 갈지 고르세요','Two vaults far apart · choose which to reach first'),'#ffd45e',3.6)}};
const ZA_SIG=[
  {ko:['표준 항로','특별한 변수 없음 · 기본기를 익히는 성계'],en:['Standard lane','No special rule · learn the basics'],col:'#9fe8ff'},
  {ko:['이온 방전','90초마다 성계 펄스가 근처에 떨어집니다'],en:['Ion discharge','A sector pulse drops nearby every 90 s'],col:'#b89bff',every:90,fn:r=>drop(r.p.x+(Math.random()-.5)*260,r.p.y-120,4)},
  {ko:['황금 눈물','60초마다 골드가 조금씩 떨어집니다'],en:['Golden tears','A little gold falls every 60 s'],col:'#ffd76a',every:60,fn:r=>zaRing(6,6,80,260)},
  {ko:['수정 가루','60초마다 경험치 파편이 흩뿌려집니다'],en:['Crystal dust','XP shards scatter every 60 s'],col:'#8fd0ff',every:60,fn:r=>zaRing(12,0,80,300)},
  {ko:['용광로 열기','100초마다 편대가 덮치고, 보호막이 하나 떨어집니다'],en:['Forge heat','Every 100 s a formation strikes and an aegis drops'],col:'#ff9a6a',every:100,fn:r=>{try{fmStart(r)}catch{}drop(r.p.x,r.p.y-110,3)}},
  {ko:['왕좌의 시험','75초마다 편대 · 3분마다 금고'],en:['Trial of the throne','A formation every 75 s · a vault every 3 min'],col:'#ff8fd0',every:75,fn:r=>{try{fmStart(r)}catch{}if(Math.floor(r.t/180)>(r.zzMid.v|0)){r.zzMid.v=Math.floor(r.t/180);drop(r.p.x+90,r.p.y+60,5)}}}];
{const s0=step;step=function(dt){const res=s0(dt);try{zaTick()}catch(e){console.error(e)}return res}}
/* ---------- 결과 화면: 다음 목표 ---------- */
const zaLocked=()=>{const o=[];try{for(let i=0;i<ships.length;i++){const q=requirement(i);if(!q[0])o.push(i)}}catch{}return o};
{const base=launch;launch=function(...a){const res=base(...a);try{if(R&&R.t<1)R.zzLock=zaLocked()}catch{}return res}}
function zaProg(i){try{const m={3:[P.total,50],10:[P.total,750],8:[P.boxes,3],16:[P.boxes,22],7:[P.minis,1],13:[P.minis,10],6:[P.score,1500],4:[bestAny(0),120],12:[bestAny(1),300],17:[bestAny(3),600]}[i];if(!m)return null;return Math.max(0,Math.min(1,(m[0]||0)/m[1]))}catch{return null}}
function zaGoals(r){const d=$('pop');if(!d||!r||!r.ended||drill||d.querySelector('.zagoal'))return;const now=zaLocked(),was=r.zzLock||now,fresh=was.filter(i=>!now.includes(i));
  const next=now.filter(i=>i!==VAULT).map(i=>({i,p:zaProg(i),q:requirement(i)[1]})).sort((a,b)=>(b.p==null?-1:b.p)-(a.p==null?-1:a.p)).slice(0,2);if(!fresh.length&&!next.length)return;
  const img=i=>`<img alt="" src="./assets/sprites/hf/hf_ship${i}.png" onerror="this.style.visibility='hidden'">`;
  const box=document.createElement('div');box.className='zagoal';box.innerHTML=`<h4>🎯 ${L('다음 목표','Next goals')}</h4>`+fresh.slice(0,3).map(i=>`<div class="zar">${img(i)}<div class="zat"><span class="zanew">${L('새 기체 개방!','New hull unlocked!')}</span> ${nm(ships[i])}</div></div>`).join('')+(fresh.length>3?`<div class="zat zanew">＋ ${L(`${fresh.length-3}대 더 열렸어요 · 격납고에서 확인`,`${fresh.length-3} more unlocked · see the hangar`)}</div>`:'')+
    next.map(x=>`<div class="zar">${img(x.i)}<div class="zat"><b>${nm(ships[x.i])}</b><small>🔒 ${x.q}${x.p!=null?' · '+Math.round(x.p*100)+'%':''}</small>${x.p!=null?`<div class="zab"><i style="width:${Math.round(x.p*100)}%"></i></div>`:''}</div></div>`).join('');
  const first=[...d.querySelectorAll('button')].find(b=>/한 판 더|격납고|Hangar|again/i.test(b.textContent));first?first.before(box):d.append(box)}
