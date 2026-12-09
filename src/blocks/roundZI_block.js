/* ===== ZI: 새 비콘 임무 '운석 요격' — 비콘으로 떨어지는 운석을 부숴서 지키기 (임무 중에는 몬스터가 물러남) ===== */
RTQ_INFO.meteor=['운석 요격','Meteor intercept','비콘으로 떨어지는 운석을 닿기 전에 부수세요','Shoot down the meteors before they hit the beacon'];
const ZI_P=.3; /* 비콘 임무 중 운석 요격이 나올 확률 */
{const base=rtQuestStart;rtQuestStart=function(r,b,...a){try{if(!drill&&b.type!=='core'&&r.rtLast!=='meteor'&&r.rtLast2!=='meteor'&&Math.random()<ZI_P){
      r.rtLast2=r.rtLast;r.rtLast='meteor';const mob=isMob(),i=r.route.i;const q={tp:'meteor',t0:r.t,have:0,need:(mob?10:14)+Math.min(6,i),sp:1.6,bhp:100,rate:Math.max(.55,1.15-i*.08)};b.q=q;r.rtQ=q;
      /* 몬스터 물러남 */let n=0;for(const e of r.foes){if(e.b||e.m||e.legend||e.cmd||e.carrier||e.frt||e.raid||e.warden||e.gg||e.nk||e.bounty||e.role==='warden'||e.role==='hole')continue;try{effect(e.x,e.y,12,'#9fe9ff')}catch{}e.gone=true;n++}r.foes=r.foes.filter(e=>!e.gone);
      try{qBanner(L(`◆ 비콘 ${i+1} · 운석 요격`,`◆ Beacon ${i+1} · Meteor intercept`),L('몬스터가 물러났어요 · 비콘으로 떨어지는 운석을 부수세요 → 점화','Monsters withdrew · smash the meteors falling on the beacon → it lights up'),'#9fe9ff',3.6);zplay('n_metwarn',.5,1)}catch{}return}}catch(err){console.error(err)}
  return base(r,b,...a)}}
let ZI_OWN=false;function ziSpawn(r,b,q){const n0=r.foes.length;ZI_OWN=true;try{spawn3(0)}finally{ZI_OWN=false}const e=r.foes[n0];if(!e)return;const a=rand(T),d=560+rand(160),sp=70+rand(40)+r.route.i*6;
  e.x=b.x+Math.cos(a)*d;e.y=b.y+Math.sin(a)*d;e.zm=true;e.raid=true;e.zg=1;e.zhHp=1;e.s=0;e.vx=-Math.cos(a)*sp;e.vy=-Math.sin(a)*sp;e.zk='ast'+(1+Math.floor(rand(3)));e.zr=rand(T);e.zs=rand(2)-1;e.chg=null;
  const big=Math.random()<.22;e.zbig=big;e.r=big?26:16;e.hp=e.max=Math.max(4,Math.round((big?3:1.4)*(6+r.t*.035)*(1+r.route.i*.12)));e.armor=0}
{const base=rtQuestTick;rtQuestTick=function(r,b,d,dt,...a){const q=b.q;if(!q||q.tp!=='meteor')return base(r,b,d,dt,...a);
  r.spawn=Math.max(r.spawn,1);q.sp-=dt;if(q.sp<=0){q.sp=q.rate*(.7+rand(.6));const cnt=r.foes.filter(e=>e.zm&&e.hp>0).length;if(cnt<8)ziSpawn(r,b,q)}
  for(const e of r.foes){if(!e.zm||e.hp<=0)continue;e.x+=e.vx*dt;e.y+=e.vy*dt;e.zr+=e.zs*dt;if(Math.hypot(e.x-b.x,e.y-b.y)<50){e.hp=0;e.zhit=true;q.bhp-=e.zbig?18:9;try{effect(e.x,e.y,50,'#ffb36b');kick(.4,[40]);zplay('n_meteor',.5,.2)}catch{}}}
  r.foes=r.foes.filter(e=>!(e.zm&&e.zhit));
  if(q.bhp<=0){for(const e of r.foes)if(e.zm)e.hp=0;r.foes=r.foes.filter(e=>!e.zm);b.q=null;r.rtQ=null;try{qBanner(L('비콘이 운석에 부서졌습니다','The beacon was smashed'),L('다시 다가가면 임무를 새로 받습니다','Approach again for a new task'),'#ff8a80',3)}catch{}return}
  if(q.have>=q.need){for(const e of r.foes)if(e.zm)e.hp=0;r.foes=r.foes.filter(e=>!e.zm);rtLight(r,b,r.route.i)}}}
/* 임무 중에는 다른 일반 몬스터가 새로 생기지 않게 */
{const base=spawn3;spawn3=function(type=0,...a){const r=R;if(r&&!ZI_OWN&&type===0&&r.rtQ&&r.rtQ.tp==='meteor'&&!r.hid&&!r.met)return undefined;return base(type,...a)}}
/* 부순 운석 세기 */
{const base=hit;hit=function(e,n,...a){const alive=e&&e.hp>0;const res=base(e,n,...a);try{if(alive&&e.zm&&e.hp<=0&&!e.zhit&&!e.zcount){e.zcount=true;const q=R&&R.rtQ;if(q&&q.tp==='meteor'){q.have++;try{effect(e.x,e.y,e.r+16,'#ffcf8a');zplay('m_bigdie',.25,.08)}catch{}}}}catch{}return res}}
/* 운석 그리기: 돌 그림 + 비콘 반대쪽으로 불꼬리 */
{const base=drawFoeArt;drawFoeArt=function(e,p,...a){if(!e.zm)return base(e,p,...a);const im=A4m(),cv=im&&im[e.zk],sz=e.r*1.8;c.save();
  const sp=Math.hypot(e.vx,e.vy)||1,tx=-e.vx/sp,ty=-e.vy/sp;c.globalCompositeOperation='lighter';const g=c.createLinearGradient(e.x,e.y,e.x+tx*sz*1.6,e.y+ty*sz*1.6);g.addColorStop(0,'rgba(255,190,110,.7)');g.addColorStop(1,'rgba(255,90,40,0)');c.strokeStyle=g;c.lineWidth=e.r*1.2;c.lineCap='round';c.beginPath();c.moveTo(e.x,e.y);c.lineTo(e.x+tx*sz*1.6,e.y+ty*sz*1.6);c.stroke();c.globalCompositeOperation='source-over';
  c.translate(e.x,e.y);c.rotate(e.zr);if(cv)fitDraw(cv,0,0,sz);else{c.fillStyle='#8a6a52';c.beginPath();c.arc(0,0,e.r,0,T);c.fill()}c.restore();return true}}
/* 비콘 보호막: 내구도에 따라 색이 바뀜 */
{const base=rtQuestDraw;rtQuestDraw=function(r,...a){const res=base(r,...a);try{const b=rtNext(r);if(b&&b.q&&b.q.tp==='meteor'){const k=Math.max(0,b.q.bhp)/100,t=r.t;c.save();c.globalCompositeOperation='lighter';c.strokeStyle=k>.5?'rgba(125,255,230,.55)':k>.25?'rgba(255,210,110,.6)':`rgba(255,100,110,${.4+.3*Math.sin(t*12)})`;c.lineWidth=4;c.beginPath();c.arc(b.x,b.y,62,0,T);c.stroke();c.lineWidth=8;c.beginPath();c.arc(b.x,b.y,62,-Math.PI/2,-Math.PI/2+T*k);c.stroke();c.restore()}}catch{}return res}}
/* 임무 중엔 웨이브도 쉼 */
{const base=zgBlocked;zgBlocked=function(r){return base(r)||!!(r.rtQ&&r.rtQ.tp==='meteor')}}
/* ===== END ZI ===== */
