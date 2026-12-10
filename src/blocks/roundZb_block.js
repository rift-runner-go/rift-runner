/* ===== Zb: 다른 진행 방식 2가지 =====
   1) 윙맨: 1성계 첫 3분 동안 선배 기체가 옆에서 같이 싸우다 이탈 (초보 초반 생존 + 이야기)
   2) 지휘관 1:1 결투: 지휘관(5:00 · 10:00 · 17:30)이 나타나면 잡몹이 물러나고 원형 결투장에서 둘만 싸움
   랭킹전(리플레이) · 훈련은 제외. */
const zbOff=()=>{try{return drill||(typeof RR!=='undefined'&&RR.on)}catch{return true}};
const ZB_WING_T=180,ZB_IMG=new Image();ZB_IMG.src='./assets/sprites/hf/hf_ship3.png';
function zbWing(dt){const r=R,p=r.p;if((r.stage|0)!==0||r.quick){return}let w=r.zbW;
  if(!w){if(r.t>ZB_WING_T-5||r.zbWDone)return;w=r.zbW={x:p.x-260,y:p.y+200,cd:.5,sh:[],said:0}}
  if(!w.said&&r.t>2.5){w.said=1;qBanner(L('🤝 선배 기체 합류','🤝 Wingman joined'),L('첫 3분 동안 옆에서 엄호합니다 · 붙어서 싸우세요','Covers you for the first 3 minutes · stay close'),'#9fe8ff',3.6)}
  if(w.said===1&&r.t>ZB_WING_T-12){w.said=2;qBanner(L('📻 선배: "곧 빠진다"','📻 Wingman: "Breaking off soon"'),L('10초 뒤 이탈 · 이제 혼자서도 충분해','Leaving in 10 s · you can handle it now'),'#ffd76a',3.2)}
  const leaving=r.t>=ZB_WING_T;
  if(leaving){if(!w.bye){w.bye=1;qBanner(L('📻 선배: "여기서부터는 혼자다"','📻 Wingman: "You are on your own"'),L('행운을 빈다, 러너!','Good luck, Runner!'),'#9fe8ff',3.4)}w.y-=520*dt;w.x+=180*dt;if(Math.hypot(w.x-p.x,w.y-p.y)>1100){r.zbW=null;r.zbWDone=1}return}
  const a=r.t*.6,tx=p.x+Math.cos(a)*64-10,ty=p.y+Math.sin(a)*36+44,k=Math.min(1,dt*4.5);w.x+=(tx-w.x)*k;w.y+=(ty-w.y)*k;
  w.sh=w.sh.filter(s=>(s.l-=dt)>0);w.cd-=dt;if(w.cd<=0){let best=null,bd=430*430;for(const e of r.foes){if(e.frt||e.carrier||e.hp<=0)continue;const d=(e.x-w.x)**2+(e.y-w.y)**2;if(d<bd){bd=d;best=e}}
    if(best){w.cd=.32;try{hit(best,7+r.t/14,true)}catch{}w.sh.push({x:best.x,y:best.y,l:.11})}else w.cd=.15}}
/* ---------- 지휘관 1:1 결투 ---------- */
const ZB_R=470;
function zbDuel(dt){const r=R,p=r.p,e=r.cmdId?cmdFoe(r):null;let d=r.zbD;
  if(!e||e.hp<=0){if(d){r.zbD=null;if(d.on){const won=r.t<(d.leaveAt||0)-.3;
        if(won){p.hp=Math.min(p.max,p.hp+Math.round(p.max*.25));try{zaRing(10,6,60,220)}catch{}qBanner(L('⚔ 결투 승리!','⚔ Duel won!'),L('체력 25% 회복 · 골드 · 보물상자','25% HP restored · gold · a treasure vault'),'#ffd76a',3.6)}
        else qBanner(L('⚔ 결투 종료','⚔ Duel over'),L('지휘관이 물러났습니다 · 적 무리가 돌아옵니다','The commander withdrew · the swarm returns'),'#9fb6da',3)}}return}
  if(!d||d.id!==r.cmdId){d=r.zbD={id:r.cmdId,cx:(p.x+e.x)/2,cy:(p.y+e.y)/2,t0:r.t,on:false,max:e.max,lastHp:e.hp}}
  d.lastHp=e.hp;if(!d.on&&r.t-d.t0>2.2){d.on=true;r.cmdLeave=Math.min(r.cmdLeave==null?1e9:r.cmdLeave,r.t+60);d.leaveAt=r.cmdLeave;qBanner(L('⚔ 지휘관 1:1 결투','⚔ Commander duel'),L('적 무리가 물러났습니다 · 결투장 안에서 60초 안에 쓰러뜨리세요','The swarm backs off · beat the commander inside the ring within 60 s'),'#ff8fd0',4)}
  if(!d.on)return;
  /* 잡몹 물러남: 지휘관 · 보스 · 특수 개체만 남김 */
  if(r.foes.length>1)r.foes=r.foes.filter(o=>o===e||o.b||o.frt||o.carrier||o.role==='hole'||o.role==='boss'||o.cmd);
  /* 결투장 밖으로 못 나감 */
  for(const o of [p,e]){const dx=o.x-d.cx,dy=o.y-d.cy,dd=Math.hypot(dx,dy),lim=ZB_R-(o===p?14:e.r);if(dd>lim){o.x=d.cx+dx/dd*lim;o.y=d.cy+dy/dd*lim}}}
function zbWorld(){const r=R;if(!r||zbOff())return;const d=r.zbD;
  if(d&&d.on){const left=Math.max(0,(r.cmdLeave||0)-r.t);c.save();c.lineWidth=5;c.strokeStyle='#ff8fd0';c.globalAlpha=.55+.25*Math.sin(r.t*5);c.setLineDash([26,14]);c.lineDashOffset=-r.t*40;c.beginPath();c.arc(d.cx,d.cy,ZB_R,0,Math.PI*2);c.stroke();
    c.setLineDash([]);c.globalAlpha=.9;c.fillStyle='#ffd6ec';c.font='800 16px system-ui';c.textAlign='center';c.fillText(L(`⚔ 결투 · 남은 시간 ${Math.ceil(left)}초`,`⚔ Duel · ${Math.ceil(left)} s left`),d.cx,d.cy-ZB_R-12);c.restore()}
  const w=r.zbW;if(w){c.save();for(const s of w.sh){c.globalAlpha=Math.min(1,s.l*9);c.strokeStyle='#9ff7ff';c.lineWidth=2.5;c.beginPath();c.moveTo(w.x,w.y-10);c.lineTo(s.x,s.y);c.stroke()}
    c.globalAlpha=1;c.shadowColor='#7fe6ff';c.shadowBlur=12;if(ZB_IMG.complete&&ZB_IMG.naturalWidth)c.drawImage(ZB_IMG,w.x-19,w.y-19,38,38);else{c.fillStyle='#9fe8ff';c.beginPath();c.moveTo(w.x,w.y-14);c.lineTo(w.x-11,w.y+11);c.lineTo(w.x+11,w.y+11);c.closePath();c.fill()}
    c.shadowBlur=0;c.font='700 11px system-ui';c.textAlign='center';c.fillStyle='#bfefff';c.fillText(L('선배','Wingman'),w.x,w.y+32);c.restore()}}
{const s0=step;step=function(dt){const res=s0(dt);try{if(R&&mode==='play'&&!zbOff()){zbWing(dt);zbDuel(dt)}}catch(e){console.error(e)}return res}}
{const base=evWorldDraw;evWorldDraw=function(...a){const res=base(...a);try{zbWorld()}catch(e){console.error(e)}return res}}
