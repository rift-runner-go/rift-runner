/* ===== ZQ: '어둠 속 신호' 힌트 강화 =====
   - 신호원이 더 가까이 생김 (560~860 → 400~600), 제한 시간 45초 → 60초
   - 5초 뒤부터 빛 둘레에 '방향 부채꼴'이 나타나고, 시간이 갈수록 좁아져 정확해짐
   - 20초 뒤에는 화살표 + 남은 거리(m) 표시, 가까워지면 신호원 빛이 더 크게 보임 */
{const base=rtQuestStart;rtQuestStart=function(r,b,...a){const res=base(r,b,...a);try{const q=b&&b.q;if(q&&q.tp==='dark'&&!q.zq){q.zq=1;q.lim=60;const s=q.src,dx=s.x-b.x,dy=s.y-b.y,d=Math.hypot(dx,dy)||1,nd=400+rand(200);s.x=b.x+dx/d*nd;s.y=b.y+dy/d*nd;q.h1=0;q.h2=0}}catch(err){console.error(err)}return res}}
{const base=rtQuestTick;rtQuestTick=function(r,b,d,dt,...a){const q=b&&b.q;const res=base(r,b,d,dt,...a);try{if(q&&q.tp==='dark'&&b.q===q){const el=r.t-q.t0;
    if(el>5&&!q.h1){q.h1=1;qBanner(L('💡 힌트','💡 Hint'),L('빛 둘레의 밝은 부채꼴 쪽으로 가 보세요 · 시간이 지날수록 더 정확해져요','Head toward the bright fan on the edge of your light · it gets sharper over time'),'#9fe9ff',3)}
    if(el>20&&!q.h2){q.h2=1;qBanner(L('💡 힌트 2','💡 Hint 2'),L('화살표와 남은 거리가 나타났어요','An arrow and the distance are now shown'),'#9fe9ff',2.6)}}}catch{}return res}}
{const base=routeHud;routeHud=function(...a){const res=base(...a);try{const r=R,b=r&&r.route&&rtActive(r)&&rtNext(r),q=b&&b.q;if(q&&q.tp==='dark'&&(mode==='play'||mode==='pause')){
    const p=r.p,s=q.src,el=r.t-q.t0,ang=Math.atan2(s.y-p.y,s.x-p.x),dist=Math.hypot(s.x-p.x,s.y-p.y),mob=isMob(),rad=(mob?120:170)*(VZ||1),cx=W/2,cy=H/2;
    c.save();
    if(el>5){const w=Math.max(.16,1.2-(el-5)*.065),pul=.55+.45*Math.sin(r.t*5);/* 방향 부채꼴: 처음엔 넓고 점점 좁아짐 */
      const g=c.createRadialGradient(cx,cy,rad*.7,cx,cy,rad*1.9);g.addColorStop(0,`rgba(150,255,235,${.62*pul})`);g.addColorStop(1,'rgba(125,255,230,0)');c.fillStyle=g;c.beginPath();c.moveTo(cx+Math.cos(ang-w/2)*rad*.7,cy+Math.sin(ang-w/2)*rad*.7);c.arc(cx,cy,rad*1.9,ang-w/2,ang+w/2);c.arc(cx,cy,rad*.7,ang+w/2,ang-w/2,true);c.closePath();c.fill()}
    if(el>20||dist<260){/* 화살표 + 거리 */const ax=cx+Math.cos(ang)*rad*1.05,ay=cy+Math.sin(ang)*rad*1.05,sz=mob?13:16;c.save();c.translate(ax,ay);c.rotate(ang);c.fillStyle='#bffff3';c.shadowColor='#7dffe6';c.shadowBlur=12;c.beginPath();c.moveTo(sz,0);c.lineTo(-sz*.7,-sz*.75);c.lineTo(-sz*.3,0);c.lineTo(-sz*.7,sz*.75);c.closePath();c.fill();c.restore();
      c.font=`bold ${mob?12:14}px sans-serif`;c.textAlign='center';c.fillStyle='#e8fffb';c.fillText(`${Math.max(1,Math.round(dist/10))}m`,cx+Math.cos(ang)*rad*1.32,cy+Math.sin(ang)*rad*1.32+5)}
    c.restore();
    /* 가까우면 신호원 위치에 큰 빛 (어둠 위에 그림) */
    if(dist<rad*2.2){const sx=cx+(s.x-p.x)*(VZ||1),sy=cy+(s.y-p.y)*(VZ||1);c.save();c.globalCompositeOperation='lighter';const g2=c.createRadialGradient(sx,sy,2,sx,sy,40);g2.addColorStop(0,'rgba(220,255,250,.9)');g2.addColorStop(1,'rgba(125,255,230,0)');c.fillStyle=g2;c.beginPath();c.arc(sx,sy,40+5*Math.sin(r.t*7),0,T);c.fill();c.restore()}
  }}catch(err){console.error(err)}return res}}
/* ===== END ZQ ===== */
