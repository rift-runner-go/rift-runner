/* ===== ZH: 12월 9일 피드백 묶음 — 테트리스 버튼 · 비콘 안내 상단 · 비밀통로 · 체력 조정 등 ===== */
{const st=document.createElement('style');st.textContent=`
.gcoin{background:#000 url(./assets/gno-logo.png) center/cover no-repeat!important;color:transparent!important;font-size:0!important;overflow:hidden}
.mm-btns.tt.tt3{grid-template-columns:repeat(3,68px)!important}
.mm-btns.tt.tt3 button.wide{grid-column:span 3!important}
@media (pointer:coarse){.mm-btns.tt.tt3{grid-template-columns:repeat(3,72px)!important}.mm-btns.tt.tt3 button{width:72px!important}.mm-btns.tt.tt3 button.wide{width:auto!important}}`;document.head.append(st)}
/* 상단 버튼 줄이 제목 아래로 내려가면 왼쪽 정렬 (아래 GNOT 줄과 맞춤) */
function zhHdr(){try{const h=document.querySelector('header'),g=h&&h.querySelector('.hctl'),t=h&&h.querySelector('h1');if(!g||!t)return;g.classList.remove('wrapped');if(g.offsetTop>t.offsetTop+t.offsetHeight/2)g.classList.add('wrapped')}catch{}}
{const st=document.createElement('style');st.textContent=`header .hctl.wrapped{margin-left:0!important;justify-content:flex-start!important;width:100%}`;document.head.append(st)}
addEventListener('resize',zhHdr);setInterval(zhHdr,1500);home=(base=>function(...a){const r=base(...a);try{zhHdr()}catch{}return r})(home);
/* 보스 경고가 뜨면 비콘 항로 종료 (진행 중 임무도 정리) */
setInterval(()=>{try{const r=R;if(!r||!r.route||drill||!r.bossWarned||r.zhRtOff)return;r.zhRtOff=1;for(const b of r.route.pts)b.q=null;r.rtQ=null;for(const e of r.foes)if(e.rtAtk)e.rtAtk=false;r.zeB=null;
  if(r.route.i<r.route.pts.length)qBanner(L('⚠ 보스 접근 · 비콘 항로 종료','⚠ Boss incoming · beacon route closed'),L('지금까지 밝힌 비콘만큼 보스 체력이 깎입니다','Each beacon you lit weakens the boss'),'#ffb36b',3)}catch{}},300);
/* 비콘 안내를 화면 위쪽에: 방향 화살표 · 거리 · GO!/HURRY UP! (섬광이 많아도 보이게) */
function zhTopGuide(r,b){const p=r.p,dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy);if(d<200)return;const mob=isMob(),t=r.t,zb=r.zeB,hurry=!!(zb&&zb.hv),br=.5+.5*Math.sin(t*(hurry?9:5)),col=hurry?'#ff6b7a':'#7dffe6';
  const dm=Math.round(d/10),txt=(hurry?'HURRY UP!  ':'GO! GO!  ')+L(`비콘 ${r.route.i+1}까지 ${dm}m`,`Beacon ${r.route.i+1} · ${dm}m`);c.save();c.font=`900 ${mob?13:16}px system-ui`;const w=c.measureText(txt).width+(mob?58:70),h=mob?30:36,x0=W/2-w/2,y0=hudLane(h);
  c.globalAlpha=.9;c.fillStyle=hurry?'#2a0a10e6':'#061226e6';c.shadowColor=col;c.shadowBlur=8+12*br;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.roundRect(x0,y0,w,h,h/2);c.fill();c.stroke();c.shadowBlur=0;
  const ax=x0+h/2+4,ay=y0+h/2,a=Math.atan2(dy,dx);c.save();c.translate(ax,ay);c.rotate(a);c.scale(1+.15*br,1+.15*br);c.fillStyle=col;c.beginPath();c.moveTo(10,0);c.lineTo(-7,-7);c.lineTo(-3,0);c.lineTo(-7,7);c.closePath();c.fill();c.restore();
  c.globalAlpha=1;c.fillStyle=hurry?'#ffd0d6':'#eafffb';c.textAlign='left';c.textBaseline='middle';c.fillText(txt,ax+16,ay+1);c.restore()}
{const base=routeHud;routeHud=function(...a){const res=base(...a);try{const r=R;if(r&&r.route&&rtActive(r)&&(mode==='play'||mode==='pause')){const b=rtNext(r);if(b&&!b.q)zhTopGuide(r,b)}}catch(e){console.error(e)}return res}}
/* 체력 조정: 지휘관·보스 상향, 숨겨진 구역 몬스터 강화 */
const ZH_BOSS=1.35,ZH_CMD=1.45,ZH_LEG=1.25,ZH_HID=1.7,ZH_LORD=1.25;
{const base=battleTick;battleTick=function(dt,...a){try{const r=R;if(r&&!drill){for(const e of r.foes){if(e.zhHp||e.hp<=0)continue;let k=1;
      if(e.b)k=ZH_BOSS;else if(e.cmd)k=ZH_CMD;else if(e.legend)k=ZH_LEG;else if(e.hidW){k=e.portalLord?ZH_HID*ZH_LORD:ZH_HID;e.s*=1.12}
      e.zhHp=1;if(k!==1){e.hp*=k;e.max*=k}}
    /* 숨겨진 구역: 포탈 지배자·남은 몬스터가 너무 멀면 가까이 불러옴 */
    const h=r.hid;if(h&&h.open!=null&&!h.cleared){const p=r.p;for(const e of r.foes){if(!e.hidW||e.hp<=0)continue;const d=Math.hypot(e.x-p.x,e.y-p.y);if(d>(e.portalLord?560:760)){const a=rand(T),dd=e.portalLord?320:420;e.x=p.x+Math.cos(a)*dd;e.y=p.y+Math.sin(a)*dd;if(e.portalLord)try{efxAdd({t:'bh',x:e.x,y:e.y,r:80,life:.8,col:'#b57cff',pur:true})}catch{}}}}}}catch(err){console.error(err)}return base(dt,...a)}}
/* 숨겨진 구역 HUD: 남은 몬스터(특히 지배자) 방향 표시 */
{const base=hidHud;hidHud=function(...a){const res=base(...a);try{const r=R,h=r&&r.hid;if(h&&h.open!=null&&!h.cleared&&(mode==='play'||mode==='pause')){const p=r.p;let best=null,bd=1e9;for(const e of r.foes){if(!e.hidW||e.hp<=0)continue;const d=Math.hypot(e.x-p.x,e.y-p.y)-(e.portalLord?400:0);if(d<bd){bd=d;best=e}}if(best)edgeMark(best,best.portalLord?'#ff6ad5':'#c9a6ff',best.portalLord?'👑':'◆')}}catch{}return res}}
/* 골드 러너는 숨겨진 구역에서만: 평소 출현 끄고, 숨겨진 구역에 들어가면 4초 뒤 출현 */
setInterval(()=>{try{const r=R;if(r&&!drill&&!r.zhGG){r.zhGG=1;r.ggAt=[];r.ggI=0}}catch{}},250);
{const base=hidEnter;hidEnter=function(...a){const res=base(...a);try{const r=R;if(r&&r.hid&&!drill)r.hid.ggT=r.t+4}catch{}return res}}
{const base=hidLeave;hidLeave=function(...a){try{const r=R;if(r&&r.ggLive)r.ggLive.esc=true}catch{}return base(...a)}}
setInterval(()=>{try{const r=R,h=r&&r.hid;if(!h||h.ggT==null||r.t<h.ggT||mode!=='play')return;h.ggT=null;if(r.foes.some(e=>e.gg))return;const p=r.p,n0=r.foes.length;spawn3(1);const g=r.foes[n0];if(!g)return;const a=rand(T);
  g.gg=true;g.nk=null;g.hidW=false;g.x=g.gx=p.x+Math.cos(a)*380;g.y=g.gy=p.y+Math.sin(a)*380;g.hp=g.max=Math.round(g.max*2.4);g.gt=r.t+26;g.gc=0;g.gw=rand(T);g.zhHp=1;
  try{kick(.5,[60,40,60])}catch{}try{play('Chest_Appear',.5,.2)}catch{}qBanner(L('💰 골드 러너 출현!','💰 Gold Runner!'),L('숨겨진 구역의 보물 도둑 · 26초 안에 잡으세요','The hidden sector thief · catch it within 26 s'),'#ffd84a',3)}catch(err){console.error(err)}},250);
/* 숨겨진 통로: 새 입구·출구·길 표시 그림 (검은 배경 → 빛 합성으로 투명 처리) */
const ZH_PTU={in:ZC_CDN+'c3876cda-0633-4f96-8a08-8477324431f5.webp',out:ZC_CDN+'f6163a1f-7cca-49d3-a979-ff5482e17cb5.webp',mark:ZC_CDN+'97e51009-2522-46a6-90e5-556f2e58502a.webp'},ZH_PTI={};
function zhPt(k){const u=ZH_PTU[k];if(!u)return null;let im=ZH_PTI[k];if(!im){im=new Image();im.crossOrigin='anonymous';im.onerror=()=>{im.bad=1};im.src=u;ZH_PTI[k]=im}return im.complete&&im.naturalWidth&&!im.bad?im:null}
setTimeout(()=>{zhPt('in');zhPt('out');zhPt('mark')},2500);
{const base=portalDraw;portalDraw=function(x,y,col,label){const exit=col==='#5ff3d6',im=zhPt(exit?'out':'in');if(!im)return base(x,y,col,label);const t=R?R.t:0;c.save();
  const sz=exit?200:230,pul=1+.04*Math.sin(t*3);c.globalCompositeOperation='lighter';c.translate(x,y);c.save();c.rotate(t*(exit?.35:-.25));c.drawImage(im,-sz*pul/2,-sz*pul/2,sz*pul,sz*pul);c.restore();
  c.globalAlpha=.35+.2*Math.sin(t*2.2);c.rotate(-t*(exit?.5:.4));c.drawImage(im,-sz*.62,-sz*.62,sz*1.24,sz*1.24);c.restore();
  if(label){c.save();c.font='900 13px system-ui';c.textAlign='center';const w=c.measureText(label).width+20;c.fillStyle='#0a0408d8';c.strokeStyle=exit?'#9ff0ff':'#d88aff';c.lineWidth=1.5;c.beginPath();c.roundRect(x-w/2,y-sz/2-30,w,24,12);c.fill();c.stroke();c.fillStyle=exit?'#dcf8ff':'#f2d0ff';c.fillText(label,x,y-sz/2-13);c.restore()}}}
{const base=portalLure;portalLure=function(){const r=R,pt=r&&r.portal,mk=zhPt('mark');if(!pt||!pt.trail||!mk)return base();const t=r.t;c.save();
  const pts=[...pt.trail,pt];c.globalCompositeOperation='lighter';
  /* 빛나는 길: 바깥 번짐 + 안쪽 흐르는 점선 */
  c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(176,107,255,.18)';c.lineWidth=26;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();
  c.strokeStyle='rgba(224,184,255,.7)';c.lineWidth=3;c.setLineDash([14,16]);c.lineDashOffset=-t*60;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();c.setLineDash([]);
  /* 입구 쪽 화살표 */
  for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],ang=Math.atan2(b.y-a.y,b.x-a.x);for(let k=0;k<2;k++){const u=((t*.5+k/2)%1);const x=a.x+(b.x-a.x)*u,y=a.y+(b.y-a.y)*u;c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha=.8*Math.sin(u*Math.PI);c.fillStyle='#f0d6ff';c.beginPath();c.moveTo(9,0);c.lineTo(-6,-7);c.lineTo(-2,0);c.lineTo(-6,7);c.closePath();c.fill();c.restore()}}
  /* 길 표시 결정 */
  pt.trail.forEach((q,i)=>{const s=58+6*Math.sin(t*2+i);c.globalAlpha=.85;c.save();c.translate(q.x,q.y);c.rotate(Math.sin(t*.7+i)*.2);c.drawImage(mk,-s/2,-s/2,s,s);c.restore()});
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  const w=A4('scn4').wreck3;if(w){c.globalAlpha=.9;c.save();c.translate(pt.wreck.x,pt.wreck.y);c.rotate(.4);fitDraw(w,0,0,120);c.restore()}
  c.restore()}}
/* 화면 위쪽 안내 줄 관리: 위에서부터 차례로 자리를 받아 겹치지 않게 */
var HL={y:0,last:0};function hudLane(h){if(!HL.y)HL.y=isMob()?50:54;const y=HL.y;HL.y+=h+6;return y}
{const base=viewBegin;viewBegin=function(...a){HL.last=HL.y;HL.y=0;return base(...a)}}
/* ===== END ZH ===== */
