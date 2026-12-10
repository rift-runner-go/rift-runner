/* ===== Zb: 다른 진행 방식 2가지 =====
   1) 서포트: 1성계 첫 3분 동안 보조 기체가 옆에서 같이 싸우다 이탈 (초보 초반 생존 + 이야기)
   2) 지휘관 1:1 결투: 지휘관(5:00 · 10:00 · 17:30)이 나타나면 잡몹이 물러나고 원형 결투장에서 둘만 싸움
   랭킹전(리플레이) · 훈련은 제외. */
const zbOff=()=>{try{return drill||(typeof RR!=='undefined'&&RR.on)}catch{return true}};
const ZB_WING_T=180,ZB_IMG=new Image();ZB_IMG.src='./assets/sprites/hf/hf_ship3.png';
function zbWing(dt){const r=R,p=r.p;if((r.stage|0)!==0||r.quick){return}let w=r.zbW;
  if(!w){if(r.t>ZB_WING_T-5||r.zbWDone)return;w=r.zbW={x:p.x-260,y:p.y+200,cd:.5,sh:[],said:0}}
  if(!w.said&&r.t>2.5){w.said=1;qBanner(L('🤝 서포트 기체 합류','🤝 Support joined'),L('첫 3분 동안 옆에서 조금 도와줍니다','Helps a little for the first 3 minutes'),'#9fe8ff',3.6)}
  if(w.said===1&&r.t>ZB_WING_T-12){w.said=2;qBanner(L('📻 서포트: "곧 빠진다"','📻 Support: "Breaking off soon"'),L('10초 뒤 이탈 · 이제 혼자서도 충분해','Leaving in 10 s · you can handle it now'),'#ffd76a',3.2)}
  const leaving=r.t>=ZB_WING_T;
  if(leaving){if(!w.bye){w.bye=1;qBanner(L('📻 서포트: "여기서부터는 혼자다"','📻 Support: "You are on your own"'),L('행운을 빈다, 러너!','Good luck, Runner!'),'#9fe8ff',3.4)}w.y-=520*dt;w.x+=180*dt;if(Math.hypot(w.x-p.x,w.y-p.y)>1100){r.zbW=null;r.zbWDone=1}return}
  /* 주인공과 같은 방향을 보고, 왼쪽 뒤 편대 자리에 붙어서 같이 움직임 */
  const mvx=p.x-(w.px??p.x),mvy=p.y-(w.py??p.y);w.px=p.x;w.py=p.y;if(Math.hypot(mvx,mvy)>.3){const ta=Math.atan2(mvy,mvx);let d=ta-(w.h??ta);d=Math.atan2(Math.sin(d),Math.cos(d));w.h=(w.h??ta)+d*Math.min(1,dt*10)}
  const h=w.h??-Math.PI/2,ox=-42,oy=-46,tx=p.x+Math.cos(h)*ox-Math.sin(h)*oy,ty=p.y+Math.sin(h)*ox+Math.cos(h)*oy,k=Math.min(1,dt*9);w.x+=(tx-w.x)*k;w.y+=(ty-w.y)*k;
  /* 체력: 적과 부딪히면 깎이고 0이 되면 격추 */
  if(w.hp==null){w.hp=w.max=90}let hurt=0;for(const e of r.foes){if(e.frt||e.carrier||e.hp<=0)continue;if((e.x-w.x)**2+(e.y-w.y)**2<(e.r+13)**2)hurt+=e.b?60:e.m||e.cmd?30:14}
  if(hurt){w.hp-=hurt*dt;w.hitT=.15}if(w.hitT>0)w.hitT-=dt;
  if(w.hp<=0){try{effect(w.x,w.y,46,'#9ff7ff');play('Explosion',.4,.2)}catch{}r.zbW=null;r.zbWDone=1;qBanner(L('📻 서포트 기체 격추!','📻 Support ship down!'),L('여기서부터는 혼자 버텨야 해요','You are on your own now'),'#ff9a8a',3);return}
  w.sh=w.sh.filter(s=>(s.l-=dt)>0);w.cd-=dt;if(w.cd<=0){let best=null,bd=340*340;for(const e of r.foes){if(e.frt||e.carrier||e.hp<=0)continue;const d=(e.x-w.x)**2+(e.y-w.y)**2;if(d<bd){bd=d;best=e}}
    if(best){w.cd=.5;try{hit(best,4+r.t/40,true)}catch{}w.sh.push({x:best.x,y:best.y,l:.12})}else w.cd=.2}}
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
  const w=r.zbW;if(w){c.save();for(const s of w.sh){const k=1-s.l/.12;for(const sd of [-5,5]){const h=w.h??-Math.PI/2,sx=w.x-Math.sin(h)*sd,sy=w.y+Math.cos(h)*sd,bx=sx+(s.x-sx)*k,by=sy+(s.y-sy)*k,ex=sx+(s.x-sx)*Math.max(0,k-.25),ey=sy+(s.y-sy)*Math.max(0,k-.25);c.globalAlpha=.85;c.strokeStyle='#7ff5dc';c.lineWidth=2;c.beginPath();c.moveTo(ex,ey);c.lineTo(bx,by);c.stroke()}}
    c.globalAlpha=1;c.translate(w.x,w.y);c.rotate((w.h??-Math.PI/2)+Math.PI/2);if(w.hitT>0)c.filter='brightness(2)';if(ZB_IMG.complete&&ZB_IMG.naturalWidth)c.drawImage(ZB_IMG,-16,-16,32,32);else{c.fillStyle='#9fe8ff';c.beginPath();c.moveTo(0,-14);c.lineTo(-11,11);c.lineTo(11,11);c.closePath();c.fill()}c.restore();
    c.save();const bw=34,f=Math.max(0,w.hp/(w.max||90));c.fillStyle='#000a';c.fillRect(w.x-bw/2,w.y+20,bw,4);c.fillStyle=f>.5?'#7ff5dc':f>.25?'#ffd76a':'#ff8a7a';c.fillRect(w.x-bw/2,w.y+20,bw*f,4);
    c.font='600 10px system-ui';c.textAlign='center';c.fillStyle='#a9c3d6';c.fillText(L('서포트','Support'),w.x,w.y+35);c.restore()}}
{const s0=step;step=function(dt){const res=s0(dt);try{if(R&&mode==='play'&&!zbOff()){zbWing(dt);zbDuel(dt)}}catch(e){console.error(e)}return res}}
{const base=evWorldDraw;evWorldDraw=function(...a){const res=base(...a);try{zbWorld()}catch(e){console.error(e)}return res}}
