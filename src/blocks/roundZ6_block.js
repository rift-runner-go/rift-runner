
/* ===== ROUND Z6 : 흡입력 패스 — 균열 계약 · 골드 러너 · 내 기록과의 경주 · 항로 연쇄 · 오늘의 균열 · 항적 · 균열 도감 ===== */
function z6(){const m=metaGet();const z=m.z6&&typeof m.z6==='object'?m.z6:(m.z6={});z.found??={};z.won??={};z.gg??=0;z.pace??={};z.drTotal??=0;z.dr??={day:'',best:0,done:false};z.trail??='';return z}
/* ---- 1) 균열 계약: 3:00 · 7:00 · 11:00에 '이득 + 대가'가 붙은 계약 3장 중 하나 (거절 가능) ---- */
const PACTS=[
 {id:'glass',ic:'🔪',ko:'피의 칼날',en:'Bloodblade',gko:'공격력 +30%',gen:'Damage +30%',rko:'최대 체력 -25%',ren:'Max HP -25%'},
 {id:'greed',ic:'🪙',ko:'마몬의 금화',en:'Mammon’s Coin',gko:'골드 획득 2배',gen:'Gold ×2',rko:'적 이동 속도 +12%',ren:'Enemies move 12% faster'},
 {id:'scholar',ic:'📕',ko:'금단의 마도서',en:'Forbidden Grimoire',gko:'경험치 +35%',gen:'XP +35%',rko:'받는 피해 +20%',ren:'Damage taken +20%'},
 {id:'iron',ic:'⛓️',ko:'저주받은 갑주',en:'Cursed Armor',gko:'최대 체력 +40%',gen:'Max HP +40%',rko:'이동 속도 -10%',ren:'Move speed -10%'},
 {id:'gale',ic:'🦇',ko:'지옥의 날개',en:'Hellwings',gko:'이동 속도 +15%',gen:'Move speed +15%',rko:'공격력 -10%',ren:'Damage -10%'},
 {id:'blood',ic:'🩸',ko:'영혼 수확',en:'Soul Harvest',gko:'적 60마리 처치마다 체력 +4',gen:'Heal 4 HP per 60 kills',rko:'받는 피해 +12%',ren:'Damage taken +12%'},
 {id:'storm',ic:'🔥',ko:'지옥문 개방',en:'Open the Hellgate',gko:'경험치 +25%',gen:'XP +25%',rko:'대군 몰아치기가 30초마다 옴',ren:'Hordes arrive every 30 s'},
 {id:'dice',ic:'🎲',ko:'악마의 주사위',en:'Devil’s Dice',gko:'절반 확률로 공격력 +45%',gen:'50%: Damage +45%',rko:'절반 확률로 공격력 -15%',ren:'50%: Damage -15%'}];
const PACT_T=[180,420,660],pactOf=id=>PACTS.find(x=>x.id===id);
function pactState(r){return r.pact??={ids:[],xp:1,gold:1,dmgIn:1,foeSpd:1,blood:0,storm:false}}
function pactApply(r,id,quiet){const s=pactState(r),p=r.p,x=pactOf(id);if(!x||s.ids.includes(id))return '';s.ids.push(id);let extra='';
  if(id==='glass'){r.permAtk=(r.permAtk||0)+.3;p.max=Math.max(20,Math.round(p.max*.75));p.hp=Math.min(p.hp,p.max)}
  else if(id==='greed'){s.gold*=2;s.foeSpd*=1.12}
  else if(id==='scholar'){s.xp*=1.35;s.dmgIn*=1.2}
  else if(id==='iron'){const o=p.max;p.max=Math.round(p.max*1.4);p.hp+=p.max-o;r.permSpd=(r.permSpd||0)-.1}
  else if(id==='gale'){r.permSpd=(r.permSpd||0)+.15;r.permAtk=(r.permAtk||0)-.1}
  else if(id==='blood'){s.blood=1;s.dmgIn*=1.12}
  else if(id==='storm'){s.xp*=1.25;s.storm=true}
  else if(id==='dice'){const win=Math.random()<.5;r.permAtk=(r.permAtk||0)+(win?.45:-.15);extra=win?L(' → 🎲 성공! 공격력 +45%',' → 🎲 Win! Damage +45%'):L(' → 🎲 실패… 공격력 -15%',' → 🎲 Lost… Damage -15%')}
  if(!drill){const z=z6();if(!z.found[id]){z.found[id]=1;P.cash+=30;extra+=L(' · 도감 첫 등록 +30 ₿',' · new codex entry +30 ₿')}try{save()}catch{}}
  if(!quiet){kick(.7,[80,40,160]);try{play('Rare_Reward',.5,.2)}catch{}qBanner(`${x.ic} ${L('악마와 계약 체결','Deal sealed')} · ${L(x.ko,x.en)}`,L(x.gko,x.gen)+' / '+L(x.rko,x.ren)+extra,'#c89bff',3.6)}return extra}
function pactMenu(){const r=R;if(!r)return;mode='pick';r.choice=true;r.pactOpen=true;const s=pactState(r);r.pactOffer??=PACTS.filter(x=>!s.ids.includes(x.id)).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.id);
  const d=modal(L('😈 악마의 유혹','😈 Devil\'s Temptation'),L('악마가 거래를 속삭입니다. 달콤한 힘에는 대가가 따릅니다 — 하나를 받아들이거나 뿌리치세요.','A devil whispers a deal. Sweet power has a price — accept one or resist.'));
  const st=document.createElement('div');st.className='vertical pacts';d.append(st);const z=z6();
  for(const id of r.pactOffer){const x=pactOf(id);button(st,`<span class="sicon">${x.ic}</span><span><b>${L(x.ko,x.en)}${z.found[id]?'':` <em class="pnew">${L('새 유혹','NEW')}</em>`}</b><small><i class="pg">▲ ${L(x.gko,x.gen)}</i><br><i class="pr">▼ ${L(x.rko,x.ren)}</i></small></span>`,()=>pactDone(id),'card')}
  button(d,L('유혹을 뿌리치고 그대로 간다','Resist and fly on'),()=>pactDone(null))}
function pactDone(id){const r=R;if(!r||!r.pactOpen)return;r.pactOpen=false;r.pactOffer=null;r.choice=false;close();mode='play';if(id)pactApply(r,id);else{r.notice=L('유혹을 뿌리쳤습니다','Temptation resisted');r.until=r.t+2}stamp();ui()}
{const base=upgrade;upgrade=function(...a){if(R&&R.pactOpen)return pactMenu();return base(...a)}}
const z6Busy=r=>(r.boss&&!r.bossDown)||r.term||r.horde||r.met||(r.hid&&r.hid.open!=null)||preBoss(r)||(r.cmdId&&cmdFoe(r));
function pactTick(r){r.pactI??=0;if(r.pactI>=PACT_T.length||r.t<PACT_T[r.pactI]+(r.pactWait||0))return;if(z6Busy(r)||r.choice){r.pactWait=(r.pactWait||0)+4;return}r.pactI++;r.pactWait=0;if(pactState(r).ids.length>=PACTS.length)return;pactMenu()}
{const base=xpAdd;xpAdd=function(n,...a){try{const r=R;if(r&&r.pact&&r.pact.xp!==1&&n<needs())n*=r.pact.xp}catch{}const res=base(n,...a);try{const r=R;if(r&&r.xp<needs()){const f=r.xp-Math.floor(r.xp);if(f>1e-9){r.xp=Math.floor(r.xp);r.xpFr=(r.xpFr||0)+f}}}catch{}return res}}
{const base=gain;gain=function(n,...a){try{const r=R;if(r&&r.pact&&r.pact.gold!==1)n*=r.pact.gold}catch{}return base(n,...a)}}
{const base=foeDmg;foeDmg=function(...a){const n=base(...a),r=R;return r&&r.pact&&r.pact.dmgIn!==1?Math.max(1,Math.round(n*r.pact.dmgIn)):n}}
{const base=spawn3;spawn3=function(...a){const r=R,n0=r?r.foes.length:0;const res=base(...a);try{if(r&&r.pact&&r.pact.foeSpd!==1)for(let i=n0;i<r.foes.length;i++)if(!r.foes[i].b)r.foes[i].s*=r.pact.foeSpd}catch{}return res}}
/* ---- 2) 골드 러너: 금화를 흘리며 달아나는 희귀 표적 — 잡으면 골드·보물상자, 놓치면 사라짐 ---- */
function ggTick(r,dt){if(!r.ggAt){r.ggAt=[150+rand(170),470+rand(200)];r.ggI=0}const p=r.p;let g=r.foes.find(e=>e.gg);
  if(!g&&r.ggLive){const q=r.ggLive;r.ggLive=null;if(!q.esc)ggCatch(r,q)}
  if(!g){if(r.ggI<r.ggAt.length&&r.t>=r.ggAt[r.ggI]){if(z6Busy(r)){r.ggAt[r.ggI]=r.t+6;return}r.ggI++;const n0=r.foes.length;spawn3(1);g=r.foes[n0];if(!g)return;const a=rand(T);g.gg=true;g.nk=null;g.x=g.gx=p.x+Math.cos(a)*380;g.y=g.gy=p.y+Math.sin(a)*380;g.hp=g.max=Math.round(g.max*2.4);g.gt=r.t+26;g.gc=0;g.gw=rand(T);
      kick(.5,[60,40,60]);try{play('Chest_Appear',.5,.2)}catch{}qBanner(L('💰 골드 러너 출현!','💰 Gold Runner!'),L('26초 안에 쫓아가 잡으세요 — 금화를 흘리며 달아납니다','Catch it within 26 s — it flees, dropping coins'),'#ffd84a',3)}return}
  const dx=g.gx-p.x,dy=g.gy-p.y,d=Math.hypot(dx,dy)||1,sp=d<240?150:d<480?112:d<640?60:0;
  /* 달리기: 몇 걸음마다 방향을 홱 트는 지그재그 + 발을 디딜 때마다 튀어 나가는 속도 */
  g.jt=(g.jt||0)-dt;if(g.jt<=0||g.ha==null){g.jt=.45+rand(.55);g.ha=Math.atan2(dy,dx)+(rand(2)-1)*(d<240?1.15:.8)}
  if(g.hd==null)g.hd=g.ha;let da=g.ha-g.hd;da=Math.atan2(Math.sin(da),Math.cos(da));g.hd+=da*Math.min(1,dt*9);
  g.ph=(g.ph||0)+dt*(sp>0?7+sp/30:2.5);const surge=sp>0?.55+.75*Math.abs(Math.sin(g.ph)):0;
  g.gx+=Math.cos(g.hd)*sp*surge*dt;g.gy+=Math.sin(g.hd)*sp*surge*dt;g.x=g.gx;g.y=g.gy;g.slow=0;g.gvx=Math.abs(Math.cos(g.hd))>.15?Math.cos(g.hd):g.gvx;g.run=sp>0;
  const stp=Math.floor(g.ph/Math.PI);if(stp!==g.stp){g.stp=stp;if(sp>0){const side=stp%2?1:-1,nx=-Math.sin(g.hd),ny=Math.cos(g.hd);GGF.push({x:g.x+nx*side*7,y:g.y+20+ny*side*4,t:r.t,a:g.hd});for(let k=0;k<4;k++){const aa=g.hd+Math.PI+(rand(2)-1)*.9,v=30+rand(50);GGF.push({x:g.x,y:g.y+22,vx:Math.cos(aa)*v,vy:Math.sin(aa)*v-20,t:r.t,sp:1})}}}
  g.gc-=dt;if(g.gc<=0){g.gc=.9;drop(g.x,g.y,6)}r.ggLive={x:g.x,y:g.y};
  if(r.t>g.gt){r.ggLive=null;const i=r.foes.indexOf(g);if(i>=0)r.foes.splice(i,1);effect(g.x,g.y,60,'#ffd84a');r.notice=L('💨 골드 러너가 균열 속으로 달아났습니다','💨 The Gold Runner slipped away');r.until=r.t+3}}
const GGF=[];
function ggFxTick(r,dt){for(const q of GGF)if(q.sp){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=1-3*dt;q.vy*=1-3*dt}for(let i=GGF.length-1;i>=0;i--){const q=GGF[i];if(r.t-q.t>(q.sp?.55:1.4)||r.t<q.t)GGF.splice(i,1)}if(GGF.length>120)GGF.splice(0,GGF.length-120)}
function ggFootDraw(r){if(!GGF.length||OPTS.calm)return;c.save();c.globalCompositeOperation='lighter';for(const q of GGF){const k=(r.t-q.t)/(q.sp?.55:1.4),a=Math.max(0,1-k);if(q.sp){c.globalAlpha=a;c.fillStyle='#ffe9a0';c.beginPath();c.arc(q.x,q.y,1.6+2*(1-a),0,T);c.fill()}else{c.globalAlpha=.55*a;const g=c.createRadialGradient(q.x,q.y,0,q.x,q.y,9);g.addColorStop(0,'rgba(255,226,120,.95)');g.addColorStop(1,'rgba(255,200,60,0)');c.fillStyle=g;c.beginPath();c.ellipse(q.x,q.y,9,5,q.a,0,T);c.fill();c.globalAlpha=.9*a;c.fillStyle='#fff6cf';c.beginPath();c.ellipse(q.x,q.y,2.6,1.6,q.a,0,T);c.fill()}}c.restore()}
function ggCatch(r,q){const n=60+20*phaseOf(r.t);gain(n);xpAdd(10);for(let k=0;k<8;k++){const a=k*T/8;drop(q.x+Math.cos(a)*34,q.y+Math.sin(a)*34,6)}drop(q.x,q.y,5);r.ggN=(r.ggN||0)+1;if(!drill){z6().gg++;try{save()}catch{}}
  kick(1,[120,60,220]);try{play('Jp_Burst',.6,1)||play('Rare_Reward',.6,.1)}catch{}try{if(!OPTS.calm)fireworks(1.4)}catch{}qBanner(L('💰 골드 러너 포획!','💰 Gold Runner caught!'),L(`골드 +${n} ₿ · 보물상자 · 금화 8닢`,`+${n} ₿ · treasure chest · 8 coins`),'#ffd84a',3.2)}
function ggDraw(r){const g=r.foes.find(e=>e.gg);if(!g)return;const t=r.t,left=Math.max(0,g.gt-t),cy=g.y-10;c.save();c.globalCompositeOperation='lighter';const rg=c.createRadialGradient(g.x,cy,2,g.x,cy,52);rg.addColorStop(0,'rgba(255,216,74,.35)');rg.addColorStop(1,'rgba(255,216,74,0)');c.fillStyle=rg;c.beginPath();c.arc(g.x,cy,52,0,T);c.fill();
  c.globalCompositeOperation='source-over';c.strokeStyle='#ffd84a';c.lineWidth=2.5;c.globalAlpha=.7;c.beginPath();c.arc(g.x,cy,50,-Math.PI/2,-Math.PI/2+T*left/26);c.stroke();c.font='900 13px system-ui';c.textAlign='center';const s=`💰 ${Math.ceil(left)}${L('초','s')}`,w=c.measureText(s).width+14,y=cy-78+Math.sin(t*6)*3;c.globalAlpha=1;c.fillStyle='#2a1c00e6';c.beginPath();c.roundRect(g.x-w/2,y,w,20,10);c.fill();c.fillStyle='#ffe9a0';c.fillText(s,g.x,y+15);c.restore()}
function ggHud(r){const g=r.foes.find(e=>e.gg);if(!g)return;const p=r.p,d=Math.hypot(g.x-p.x,g.y-p.y);if(d<200)return;const a=Math.atan2(g.y-p.y,g.x-p.x),R0=isMob()?92:108,x=W/2+Math.cos(a)*R0,y=H/2+Math.sin(a)*R0;c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#ffd84a';c.shadowColor='#ffd84a';c.shadowBlur=12;c.beginPath();c.moveTo(16,0);c.lineTo(-8,-11);c.lineTo(-2,0);c.lineTo(-8,11);c.closePath();c.fill();c.restore()}
/* ---- 3) 내 기록과의 경주 + 항로 연쇄 ---- */
function paceBest(r){if(r.daily)return null;const b=z6().pace[r.stage];return b&&Array.isArray(b.k)&&b.k.length?b:null}
function paceDiff(r){const b=paceBest(r);if(!b)return null;const idx=r.t/30,i=Math.floor(idx);if(i>=b.k.length)return {over:true,d:r.kills-b.kills};const prev=i>0?b.k[i-1]:0;return {over:false,d:Math.round(r.kills-(prev+(b.k[i]-prev)*(idx-i)))}}
{const base=rtLight;rtLight=function(r,b,i,...a){const res=base(r,b,i,...a);try{if(r&&!drill){r.chain=(r.chainT&&r.t-r.chainT<=90)?(r.chain||1)+1:1;r.chainT=r.t;r.chainBest=Math.max(r.chainBest||0,r.chain);if(r.chain>=2){const g=Math.min(40,8*r.chain);gain(g);xpAdd(3*r.chain);qBanner(L(`⛓ 항로 연쇄 ×${r.chain}`,`⛓ Route chain ×${r.chain}`),L(`90초 안에 다음 비콘 점화 · 골드 +${g} ₿ · 경험치 +${3*r.chain}`,`Next beacon within 90 s · +${g} ₿ · XP +${3*r.chain}`),'#7dffe6',2.6)}}}catch(err){console.error(err)}return res}}
function chipHud(r){const rows=[];const pd=paceDiff(r);if(pd)rows.push(pd.over?[L(`🏁 최고 기록 돌파 중 · 처치 ${pd.d>=0?'+':''}${pd.d}`,`🏁 Past your best · kills ${pd.d>=0?'+':''}${pd.d}`),'#ffd27a']:[L(`🏁 내 최고 기록 대비 ${pd.d>=0?'▲ +':'▼ '}${pd.d}`,`🏁 vs my best ${pd.d>=0?'▲ +':'▼ '}${pd.d}`),pd.d>=0?'#8dffb0':'#ff9d8a']);
  if(r.chainT&&r.t-r.chainT<=90&&r.chain>=1)rows.push([L(`⛓ 연쇄 ×${r.chain} · ${Math.ceil(90-(r.t-r.chainT))}초 안에 다음 비콘`,`⛓ Chain ×${r.chain} · next beacon in ${Math.ceil(90-(r.t-r.chainT))}s`),'#7dffe6']);
  if(r.pact&&r.pact.ids.length)rows.push([r.pact.ids.map(id=>pactOf(id).ic).join(' ')+L(' 유혹',' temptations'),'#d9b8ff']);
  if(r.daily)rows.push([L('🌀 오늘의 균열','🌀 Daily Rift'),'#c89bff']);if(!rows.length)return;const mob=isMob();c.save();c.font=`800 ${mob?11:12}px system-ui`;c.textAlign='left';let y=mob?H-64-(rows.length-1)*22:Math.round(H*.46);
  for(const [s,col] of rows){const w=c.measureText(s).width+16;c.globalAlpha=.82;c.fillStyle='#061226';c.beginPath();c.roundRect(8,y,w,19,9);c.fill();c.globalAlpha=1;c.fillStyle=col;c.fillText(s,16,y+14);y+=22}c.restore()}
/* ---- 4) 항적(꾸미기): 도감 목표를 채우면 열림 ---- */
const TRAILS=[{id:'',ko:'없음',en:'None',cko:'기본',cen:'Default',ok:()=>true},
 {id:'comet',ko:'청록 혜성',en:'Teal Comet',cko:'파일럿 계급 3 달성',cen:'Reach pilot rank 3',ok:()=>metaGet().rank>=3},
 {id:'gold',ko:'황금 가루',en:'Gold Dust',cko:'골드 러너 3마리 포획',cen:'Catch 3 Gold Runners',ok:()=>z6().gg>=3},
 {id:'flame',ko:'지옥 불꽃',en:'Hellfire',cko:'악마의 유혹 5종 발견',cen:'Discover 5 temptations',ok:()=>Object.keys(z6().found).length>=5},
 {id:'prism',ko:'프리즘',en:'Prism',cko:'오늘의 도전 3회 완주',cen:'Finish 3 daily challenges',ok:()=>z6().drTotal>=3}];
const TR=[];
function trailTick(r){const p=r.p,l=TR[TR.length-1];if(!l||Math.hypot(l.x-p.x,l.y-p.y)>7)TR.push({x:p.x,y:p.y,t:r.t});while(TR.length&&(r.t-TR[0].t>.7||r.t<TR[0].t||TR.length>60))TR.shift()}
function trailDraw(r){const id=z6().trail;if(!id||TR.length<3||OPTS.calm)return;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
  for(let i=1;i<TR.length;i++){const a=TR[i-1],b=TR[i],k=i/TR.length;let col;if(id==='comet')col=`rgba(110,255,230,${.55*k})`;else if(id==='gold')col=`rgba(255,214,90,${.6*k})`;else if(id==='flame')col=`rgba(${Math.round(255-90*(1-k))},${Math.round(90+80*k)},${Math.round(255*(1-k))},${.6*k})`;else col=`hsla(${(r.t*160+i*9)%360},100%,65%,${.6*k})`;
    c.strokeStyle=col;c.lineWidth=(id==='flame'?13:9)*k+1;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();if(id==='gold'&&i%3===0){c.fillStyle=`rgba(255,240,170,${k})`;c.fillRect(b.x+Math.sin(i*7+r.t*9)*8-1.5,b.y+Math.cos(i*5+r.t*7)*8-1.5,3,3)}}c.restore()}
/* ---- 5) 오늘의 균열: 날짜마다 정해진 계약 2개를 안고 시작 — 8분 생존 시 하루 1회 +100 ₿ ---- */
let Z6D=false;const DR_GOAL=480;
function dailyPacts(){let h=0;for(const ch of dayKey())h=(h*33+ch.charCodeAt(0))>>>0;const pool=PACTS.filter(x=>x.id!=='dice'),a=h%pool.length;let b=(h>>>5)%pool.length;if(b===a)b=(b+1)%pool.length;return [pool[a].id,pool[b].id]}
function dailyGo(){Z6D=true;try{launch(false)}finally{Z6D=false}}
{const base=launch;launch=function(training,...a){const before=R;const res=base(training,...a);try{TR.length=0;if(Z6D&&!training&&R&&R!==before){const r=R;r.daily=dayKey();for(const id of dailyPacts())pactApply(r,id,true);r.notice=L('🌀 오늘의 도전 · 악마의 유혹 2개를 안고 출격','🌀 Daily challenge · flying with two temptations');r.until=4;stamp()}}catch(err){console.error(err)}return res}}
/* ---- 연결: 전투 틱 · 그리기 ---- */
{const base=battleTick;battleTick=function(dt,...a){const res=base(dt,...a);try{const r=R;if(r&&mode==='play'){trailTick(r);ggFxTick(r,dt);if(!drill&&runDur()===CAMPAIGN){(r.pace??=[])[Math.floor(r.t/30)]=r.kills;ggTick(r,dt);pactTick(r);const s=r.pact;if(s){if(s.storm&&r.hordeNext>r.t+30)r.hordeNext=r.t+30;if(s.blood){s.bk??=r.kills;if(r.kills-s.bk>=60){s.bk+=60;const p=r.p,h0=p.hp;p.hp=Math.min(p.max,p.hp+4);try{healLog(L('영혼 수확','Soul Harvest'),p.hp-h0)}catch{}}}}}}}catch(err){console.error(err)}return res}}
{const base=routeDraw;routeDraw=function(...a){try{const r=R;if(r&&(mode==='play'||mode==='pause')){trailDraw(r);ggFootDraw(r)}}catch{}return base(...a)}}
{const base=warningArt;warningArt=function(...a){const res=base(...a);try{const r=R;if(r)ggDraw(r)}catch{}return res}}
{const base=alertBanner;alertBanner=function(...a){const res=base(...a);try{const r=R;if(r&&mode==='play'&&!drill){ggHud(r);chipHud(r)}}catch(err){console.error(err)}return res}}
/* ---- 6) 결과 화면: 기록 비교 · 계약 · 그놈 · 오늘의 균열 ---- */
let Z6WIN=false;{const base=finish;finish=function(win,...a){Z6WIN=!!win;return base(win,...a)}}
{const base=resultExtra;resultExtra=function(d){base(d);try{const r=R;if(!r||drill||runDur()!==CAMPAIGN)return;const z=z6();if(!r.z6Sum){const sum=r.z6Sum={lines:[]},Lz=sum.lines,win=Z6WIN||!!r.cleared;
      if(!r.daily){const b=z.pace[r.stage];if(!b||r.kills>b.kills){if(b)Lz.push(['ok',L(`🏁 신기록! 처치 ${b.kills} → ${r.kills}`,`🏁 New record! Kills ${b.kills} → ${r.kills}`)]);else Lz.push(['',L(`🏁 첫 기록 등록 · 처치 ${r.kills} — 다음 출격부터 이 기록과 경주합니다`,`🏁 First record · ${r.kills} kills — you race this next time`)]);z.pace[r.stage]={k:(r.pace||[]).map(v=>v|0),kills:r.kills,t:Math.floor(r.t)}}
        else{const gap=b.kills-r.kills;Lz.push([gap<=Math.max(15,b.kills*.1)?'near':'',gap<=Math.max(15,b.kills*.1)?L(`🏁 아깝다! 처치 ${gap}마리만 더 하면 신기록 (최고 ${b.kills})`,`🏁 So close! ${gap} more kills for a record (best ${b.kills})`):L(`🏁 최고 기록 ${b.kills} · 이번 ${r.kills}`,`🏁 Best ${b.kills} · this flight ${r.kills}`)])}}
      const ids=(r.pact&&r.pact.ids)||[];if(ids.length){const fresh=win?ids.filter(id=>!z.won[id]):[];for(const id of fresh){z.won[id]=1;P.cash+=40}Lz.push([fresh.length?'ok':'',ids.map(id=>pactOf(id).ic+' '+L(pactOf(id).ko,pactOf(id).en)).join(' · ')+(fresh.length?L(` — 악마의 유혹 ${fresh.length}종 정복! +${40*fresh.length} ₿`,` — ${fresh.length} pact(s) mastered! +${40*fresh.length} ₿`):win?'':L(' — 이 유혹을 안고 클리어하면 정복 보상',' — clear with these for a mastery reward'))])}
      if(r.ggN)Lz.push(['',L(`💰 골드 러너 ${r.ggN}마리 포획 (누적 ${z.gg})`,`💰 Gold Runners caught: ${r.ggN} (total ${z.gg})`)]);if((r.chainBest||0)>=2)Lz.push(['',L(`⛓ 최고 항로 연쇄 ×${r.chainBest}`,`⛓ Best route chain ×${r.chainBest}`)]);
      if(r.daily){if(z.dr.day!==r.daily)z.dr={day:r.daily,best:0,done:false};const nb=r.kills>z.dr.best;z.dr.best=Math.max(z.dr.best,r.kills);let s=L(`🌀 오늘의 균열 · 처치 ${r.kills}${nb?' (오늘 최고)':` · 오늘 최고 ${z.dr.best}`}`,`🌀 Daily Rift · ${r.kills} kills${nb?' (today’s best)':` · today’s best ${z.dr.best}`}`);
        if(r.t>=DR_GOAL&&!z.dr.done){z.dr.done=true;z.drTotal++;P.cash+=100;s+=L(' — 8분 생존 달성! +100 ₿',' — survived 8 min! +100 ₿')}else if(!z.dr.done)s+=L(` — 8분 생존까지 ${clock(Math.max(0,DR_GOAL-r.t))} 남았었습니다`,` — ${clock(Math.max(0,DR_GOAL-r.t))} short of the 8-min goal`);Lz.push([z.dr.done?'ok':'near',s])}
      const nt=TRAILS.filter(t=>t.id&&t.ok()&&!(z.seen??={})[t.id]);for(const t of nt){z.seen[t.id]=1;Lz.push(['ok',L(`✨ 새 빛줄기 해금: ${t.ko} — 홈의 '악마와의 계약'에서 장착`,`✨ New trail unlocked: ${t.en} — equip it in Devil\'s Pacts`)])}
      try{save()}catch{}}
    if(!r.z6Sum.lines.length)return;const box=document.createElement('div');box.className='metabox z6box';box.innerHTML=r.z6Sum.lines.map(([k,s])=>`<p class="ml ${k}">${s}</p>`).join('');const mb=d.querySelector('.metabox');if(mb)mb.before(box);else d.append(box)}catch(err){console.error(err)}}}
/* ---- 7) 격납고: 오늘의 균열 · 균열 도감 ---- */
function codex(){const z=z6(),d=modal(L('😈 악마와의 계약','😈 Devil\'s Pacts'),L('악마의 유혹을 받아들이면 발견, 그 상태로 끝까지 클리어하면 정복입니다. 목표를 채우면 빛줄기 꾸미기가 열려요.','Accept a temptation to discover it, clear a run with it to master it. Goals unlock ship trails.'));
  const box=document.createElement('div');box.className='cdx';const nf=Object.keys(z.found).length,nw=Object.keys(z.won).length;
  box.innerHTML=`<p class="mh">${L('악마의 유혹','Temptations')} · ${L('발견','found')} ${nf}/${PACTS.length} · ${L('정복','mastered')} ${nw}/${PACTS.length}</p><div class="cgrid">`+PACTS.map(x=>z.found[x.id]?`<div class="ci ${z.won[x.id]?'won':''}"><b>${x.ic} ${L(x.ko,x.en)}${z.won[x.id]?' ★':''}</b><small>▲ ${L(x.gko,x.gen)}<br>▼ ${L(x.rko,x.ren)}</small></div>`:`<div class="ci lock"><b>❔ ???</b><small>${L('출격 중 악마의 유혹에서 발견','Find it in a mid-flight pact')}</small></div>`).join('')+`</div><p class="mh">💰 ${L('골드 러너 포획','Gold Runners caught')}: ${z.gg} · 🌀 ${L('오늘의 균열 완주','Daily Rifts finished')}: ${z.drTotal}</p><p class="mh">${L('빛줄기 꾸미기 (기체 뒤에 남는 빛)','Trails (light behind your ship)')}</p>`;d.append(box);
  const row=document.createElement('div');row.className='vertical';d.append(row);for(const t of TRAILS){const ok=t.ok(),b=button(row,`<span class="sicon">${ok?(z.trail===t.id?'✔':'✨'):'🔒'}</span><span><b>${L(t.ko,t.en)}</b><small>${ok?(z.trail===t.id?L('장착 중','Equipped'):L('눌러서 장착','Tap to equip')):L(t.cko,t.cen)}</small></span>`,()=>{if(!ok)return;z.trail=t.id;save();codex()},'card'+(z.trail===t.id?' sel':''));b.disabled=!ok}
  button(d,L('닫기','Close'),()=>{close();home()})}
{const base=home;home=function(...a){const res=base(...a);try{const nav=$('home').querySelector('#launch');if(nav&&!nav.querySelector('.z6t')){const z=z6(),today=z.dr.day===dayKey()?z.dr:{best:0,done:false},dp=dailyPacts().map(id=>pactOf(id).ic).join('');
      const mk=(ic,t,sub,fn)=>{const b=button(nav,`<span class="tic">${ic}</span><span class="tt"><b>${t}</b><small><i class="sep"> · </i>${sub}</small></span>`,fn,'z6t');return b};
      const b1=mk('🌀',L('오늘의 균열','Daily Rift'),today.done?L(`완료 ✔ 오늘 최고 ${today.best}`,`Done ✔ best ${today.best}`):L(`${dp} 8분 생존 +100 ₿`,`${dp} survive 8 min +100 ₿`),dailyGo);if(!today.done)b1.classList.add('hot');
      mk('😈',L('악마와의 계약','Devil\'s Pacts'),L(`빛줄기 꾸미기 · 유혹 ${Object.keys(z.found).length}/${PACTS.length}`,`ship trails · ${Object.keys(z.found).length}/${PACTS.length}`),codex)}}catch(err){console.error(err)}return res}}
{const base=pauseExtras;pauseExtras=function(d){base(d);try{const r=R,ids=r&&r.pact&&r.pact.ids||[];if(!ids.length)return;const p=document.createElement('p');p.className='why';p.innerHTML='<b>'+L('받아들인 유혹','Active pacts')+'</b><br>'+ids.map(id=>{const x=pactOf(id);return `${x.ic} ${L(x.ko,x.en)}: ▲ ${L(x.gko,x.gen)} / ▼ ${L(x.rko,x.ren)}`}).join('<br>');d.append(p)}catch{}}}
{const st=document.createElement('style');st.textContent=`.pacts .card small{line-height:1.5}.pacts .pg{color:#8dffb0;font-style:normal;font-weight:700}.pacts .pr{color:#ff9d8a;font-style:normal;font-weight:700}.pnew{background:#c89bff;color:#1a0b33;border-radius:8px;padding:1px 7px;font-size:11px;font-style:normal;margin-left:6px}
.z6box .ml{margin:4px 0}.z6box .ml.ok{color:#ffe08a;font-weight:800}.z6box .ml.near{color:#ffb39a;font-weight:800}
.cdx .cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:6px 0 10px}.cdx .ci{border:1px solid #3d5a8a;border-radius:12px;padding:8px 10px;background:#0c1830;text-align:left}.cdx .ci small{display:block;color:#a9c3e6;line-height:1.45;margin-top:3px}.cdx .ci.won{border-color:#ffd27a;box-shadow:0 0 12px #ffd27a44}.cdx .ci.lock{opacity:.55}
#launch button.z6t.hot{border-color:#c89bff;box-shadow:0 0 14px #c89bff55}`;document.head.append(st)}
/* ---- 8) 생성 이미지 시트(ZA): 계약·타일 아이콘 10칸(128px) · 골드 러너(256px) · 과제 목표 3종(128px) — 못 불러오면 이모지/코드 그림 유지 ---- */
const ZA={ok:false,img:null,url:'https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/5ab9137e-5e65-4d50-a968-ddf0e78a36d1.webp'};
const zaIc=(i,fb,px=40)=>ZA.ok?`<i class="zic" style="width:${px}px;height:${px}px;background-size:${896*px/128}px ${384*px/128}px;background-position:-${(i%5)*px}px -${Math.floor(i/5)*px}px"></i>`:fb;
{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{ZA.ok=true;ZA.img=im;const st=document.createElement('style');st.textContent=`.zic{display:inline-block;vertical-align:middle;background-image:url(${ZA.url});background-repeat:no-repeat;border-radius:22%;flex:none}.sicon .zic,.tic .zic{display:block}`;document.head.append(st);
    PACTS.forEach((x,i)=>{x.em=x.ic;x.pic=i});try{if(mode==='home'&&!$('dlg').open)home()}catch{}};im.src=ZA.url}
const pactIc=(x,px=40)=>zaIc(PACTS.indexOf(x),x.ic,px);
{const base=pactMenu;pactMenu=function(...a){const res=base(...a);try{if(ZA.ok){const r=R;document.querySelectorAll('#pop .pacts .card').forEach((b,k)=>{const x=pactOf(r.pactOffer[k]),s=b.querySelector('.sicon');if(x&&s)s.innerHTML=pactIc(x,44)})}}catch{}return res}}
{const base=codex;codex=function(...a){const res=base(...a);try{if(ZA.ok){const z=z6();document.querySelectorAll('#pop .cdx .ci').forEach((el,k)=>{const x=PACTS[k];if(x&&z.found[x.id]){const b=el.querySelector('b');b.innerHTML=pactIc(x,34)+' '+L(x.ko,x.en)+(z.won[x.id]?' ★':'')}})}}catch{}return res}}
{const base=home;home=function(...a){const res=base(...a);try{if(ZA.ok){const t=$('home').querySelectorAll('#launch .z6t .tic');if(t[0])t[0].innerHTML=zaIc(8,'🌀',34);if(t[1])t[1].innerHTML=zaIc(9,'📖',34)}}catch{}return res}}
const RUNS={ok:false,img:null};{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{RUNS.ok=true;RUNS.img=im};im.src='https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/7678a9bf-3979-4e97-b570-1517bdd0f0f3.webp'}
{const base=drawFoeArt;drawFoeArt=function(e,p,...a){if(e&&e.gg&&(RUNS.ok||ZA.ok)){const ph=e.ph||0,run=e.run!==false,hop=Math.abs(Math.sin(ph)),land=1-hop;
  c.save();c.globalAlpha=.35*(1-hop*.4);c.fillStyle='#000';c.beginPath();c.ellipse(e.x,e.y+34,26*(1-hop*.2),8*(1-hop*.2),0,0,T);c.fill();c.restore();
  if(RUNS.ok){/* 달리기 4프레임(오른쪽 보기 기본) — 두 걸음에 한 바퀴 */const s=104,f=run?Math.floor(ph/(Math.PI/2))%4:0,face=(e.gvx||0)<0?-1:1,lift=run?hop*5:Math.abs(Math.sin((R?R.t:0)*4))*2,sq=run?land*.05:0;
    c.save();c.translate(e.x,e.y+36-lift);c.rotate(run?face*.06:0);c.scale(face*(1+sq),1-sq);c.drawImage(RUNS.img,f*256,0,256,256,-s/2,-s,s,s);c.restore();return true}
  const s=96,face=(e.gvx||0)>0?-1:1,lift=run?hop*15:hop*3,sq=run?land*.14:land*.05,lean=run?.16:0,wad=run?Math.sin(ph)*.11:Math.sin(ph)*.04;
  c.save();c.translate(e.x,e.y+s*.36-lift);c.rotate((lean*-face)+wad);c.scale(face*(1+sq),1-sq);c.drawImage(ZA.img,640,0,256,256,-s/2,-s*.92,s,s);c.restore();return true}return base(e,p,...a)}}

{const base=questGuide;questGuide=function(...a){const res=base(...a);try{const r=R;if(!ZA.ok||!r||!r.route)return res;const b=rtNext(r);if(!b||!b.q)return res;const q=b.q;let list=[],k=0;if(q.tp==='cells'){list=q.cells.filter(o=>!o.got);k=0}else if(q.tp==='chase'){list=q.dr?[q.dr]:[];k=1}else if(q.tp==='pylons'){list=q.pyl.filter(o=>!o.on);k=2}
    for(const o of list){const s=k===1?46:50;c.drawImage(ZA.img,k*128,256,128,128,o.x-s/2,o.y-s/2+(k===1?Math.sin(r.t*5)*3:0),s,s)}}catch{}return res}}
