/* ===== ZB: 상단 '휴대폰 연결' 버튼 · 휴대폰 제목 잘림 · 기체 카드 중앙 정렬 · 시작 무기 탄 궤적 미리보기 ===== */
function ptopPaint(){const w=$('wtop');if(!w)return;let b=$('ptop');if(!V2ON){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='ptop';b.type='button';b.onclick=()=>passUI();w.after(b)}
  const on=!!(window.adena&&window.adena.__phone&&PK);b.classList.toggle('on',on);b.innerHTML=on?L('📱 휴대폰 연결됨','📱 Phone connected'):L('📱 휴대폰으로 연결','📱 Connect phone')}
home=(base=>function(...a){const res=base(...a);try{ptopPaint();if(V2ON){const t=$('home').querySelector('.passt small');if(t)t.innerHTML='<i class="sep"> · </i>'+(window.adena&&window.adena.__phone&&PK?L(`연결됨 ${shortA(PK.owner)}`,`connected ${shortA(PK.owner)}`):L('휴대폰으로 연결하기','Connect your phone'))}hullPreview()}catch(err){console.error(err)}return res})(home);
setInterval(()=>{try{if(mode==='home')ptopPaint()}catch{}},1500);
/* ---- 시작 무기 탄 궤적 미리보기 ---- */
const WPV={c:null,w:-1,t0:0,raf:0};
const wpKind=w=>({0:'beam',10:'harpoon',28:'flame',1:'rift',31:'crush',9:'chain',2:'nova',11:'orbit',30:'gear',13:'fan',12:'mine',14:'drone',49:'gas',38:'boomer',39:'swarm',37:'mortar',29:'storm'})[w]||'beam';
const WP_TXT={beam:['앞으로 곧게 뻗어 적을 꿰뚫는 광선','A straight beam that pierces forward'],harpoon:['앞으로 날아가 줄지어 선 적을 관통','Flies forward, piercing a line of foes'],flame:['가까운 정면에 부채꼴 화염','A short cone of flame ahead'],rift:['적 근처에 균열을 열어 끌어당김','Opens a rift that pulls foes in'],crush:['적 무리 한가운데를 중력으로 짓누름','Crushes the middle of a pack with gravity'],chain:['가까운 적에서 적으로 번개가 튐','Lightning jumps from foe to foe'],nova:['기체 둘레로 원형 폭발','A ring blast around the ship'],orbit:['좌우를 도는 두 개의 날','Two blades circling left and right'],gear:['기체 둘레를 도는 톱니 칼날','Saw blades spinning around the ship'],fan:['정면 부채꼴로 산탄','A forward spread of shots'],mine:['다가온 적을 얼리는 기뢰','Mines that freeze nearby foes'],drone:['드론이 여러 적을 동시에 조준','Drones lock onto several foes at once'],gas:['가까운 적 위에 독구름','A poison cloud on the nearest foe'],boomer:['멀리 던졌다 돌아오며 두 번 관통','Thrown out and back, piercing twice'],swarm:['작은 유도 미사일이 곡선을 그리며 추적','Small homing missiles curve onto targets'],mortar:['적이 몰린 곳으로 포탄이 날아가 폭발','A shell lobbed onto the pack, then a blast'],storm:['기수 앞쪽으로 전기 파동이 퍼짐','Electric waves spread ahead']};
function hullPreview(){const info=$('hullInfo');if(!info)return;const i=hullView>=0?hullView:P.ship,w=fixed[i],k=wpKind(w);
  let box=info.querySelector('.wpv');if(!box){box=document.createElement('div');box.className='wpv';box.innerHTML=`<canvas width="240" height="150"></canvas><small></small>`;info.prepend(box)}
  box.querySelector('small').innerHTML=`<b>${L('탄 궤적','Shot path')}</b> · ${nm(names[w])}<br>${L(...WP_TXT[k])}`;WPV.c=box.querySelector('canvas');WPV.col=colors[w]||'#9ff';if(WPV.w!==w){WPV.w=w;WPV.t0=performance.now()}WPV.k=k;WPV.ship=i;
  if(!WPV.raf){const loop=now=>{WPV.raf=0;if(mode!=='home'||!WPV.c||!WPV.c.isConnected)return;try{wpDraw((now-WPV.t0)/1000)}catch(e){console.error(e);return}WPV.raf=requestAnimationFrame(loop)};WPV.raf=requestAnimationFrame(loop)}}
const WP_IMG={};const wpImg=src=>{let im=WP_IMG[src];if(!im){im=new Image();im.src=src;WP_IMG[src]=im}return im.complete&&im.naturalWidth?im:null};
const wpS=k=>{const v=A4('vfx4')[k]||A4('vfx5')[k];return v&&(v.width||v.naturalWidth)?v:null};
function wpBlit(g,im,x,y,box,rot=0,alpha=1){if(!im)return false;const w0=im.width||im.naturalWidth,h0=im.height||im.naturalHeight,s=box/Math.max(w0,h0);g.save();g.globalAlpha=alpha;g.translate(x,y);g.rotate(rot);g.drawImage(im,-w0*s/2,-h0*s/2,w0*s,h0*s);g.restore();return true}
function wpDraw(t){const c=WPV.c,g=c.getContext('2d'),W=c.width,H=c.height,col=WPV.col,k=WPV.k,sx=W/2,sy=H-24,i=WPV.ship;g.clearRect(0,0,W,H);
  g.fillStyle='#07101f';g.fillRect(0,0,W,H);g.fillStyle='#ffffff22';for(let s=0;s<26;s++){const x=(s*67)%W,y=((s*41)+t*18*(1+s%3))%H;g.fillRect(x,y,1.3,1.3)}
  const foes=[[W*.25,34],[W*.5,22],[W*.72,40],[W*.42,58],[W*.62,70]],FA=['purple1','purple2','purple3','purple1','purple2'];
  const ph=t%1.6,p=ph/1.6;let hits=[];const dot=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()},glow=f=>{g.save();g.shadowColor=col;g.shadowBlur=10;f();g.restore()},S=wpS;
  const under=[];/* 적 위에 그릴 것 */
  g.fillStyle=col;g.strokeStyle=col;g.lineWidth=2;
  if(k==='beam'){const y=sy-14-p*(sy+30),L1=wpImg('./assets/sprites/lance.png');g.globalAlpha=.18;g.setLineDash([3,5]);g.beginPath();g.moveTo(sx,sy-12);g.lineTo(sx,0);g.stroke();g.setLineDash([]);g.globalAlpha=1;
    if(!wpBlit(g,L1,sx,y,46))glow(()=>{g.lineWidth=4;g.beginPath();g.moveTo(sx,y);g.lineTo(sx,y+30);g.stroke()});if(y<30)hits=[1]}
  else if(k==='harpoon'){const y=sy-14-p*(sy+30);g.globalAlpha=.18;g.setLineDash([3,5]);g.beginPath();g.moveTo(sx,sy-12);g.lineTo(sx,0);g.stroke();g.setLineDash([]);g.globalAlpha=1;if(!wpBlit(g,S('harp0'),sx,y,44))glow(()=>{g.lineWidth=3;g.beginPath();g.moveTo(sx,y);g.lineTo(sx,y+18);g.stroke()});if(y<30)hits=[1]}
  else if(k==='flame'){const f=1+.12*Math.sin(t*30);if(!wpBlit(g,S('flame0'),sx,sy-46,58*f,Math.PI))for(let n=0;n<20;n++){const q=((n*.37+t*1.8)%1);g.globalAlpha=1-q;dot(sx+(((n*53)%17)/17-.5)*q*40,sy-12-q*60,2+q*3)}foes[3]=[sx-8,sy-70];hits=[3]}
  else if(k==='chain'){const path=[[sx,sy-12],foes[3],foes[0],foes[1],foes[2]],n=Math.min(path.length-1,1+Math.floor(p*5));for(let s=1;s<=n;s++){const [x0,y0]=path[s-1],[x1,y1]=path[s],len=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0),im=S('chain0');if(im){g.save();g.translate(x0,y0);g.rotate(a);g.drawImage(im,0,-10,len,20);g.restore()}else glow(()=>{g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()})}hits=[3,0,1,2].slice(0,n)}
  else if(k==='storm'){for(let n=0;n<3;n++){const q=(p+n/3)%1;wpBlit(g,S('mag0'),sx,sy-20-q*100,30+q*40,0,1-q)||glow(()=>{g.globalAlpha=1-q;g.beginPath();g.arc(sx,sy-8,10+q*90,-Math.PI*.85,-Math.PI*.15);g.stroke()})}hits=[1,3]}
  else if(k==='rift'||k==='crush'){const cx=W*.5,cy=50;for(const f of foes){f[0]+=(cx-f[0])*p*.55;f[1]+=(cy-f[1])*p*.55}if(k==='crush'&&S('grav0'))under.push(()=>wpBlit(g,S('grav0'),cx,cy,46+8*Math.sin(t*5),t*.8,.9));else{const r=10+6*Math.sin(t*4);glow(()=>{g.lineWidth=2;g.beginPath();g.arc(cx,cy,r+8,0,7);g.stroke();g.globalAlpha=.35;dot(cx,cy,r)})}hits=p>.6?[0,1,2,3,4]:[]}
  else if(k==='nova'){glow(()=>{g.globalAlpha=1-p;g.lineWidth=3;g.beginPath();g.arc(sx,sy-6,8+p*70,0,7);g.stroke()});foes[3]=[sx-30,sy-40];foes[4]=[sx+34,sy-36];if(p>.45)hits=[3,4]}
  else if(k==='orbit'||k==='gear'){const n=k==='gear'?3:2,im=S(k==='gear'?'clock0':'sick0');g.globalAlpha=.18;g.beginPath();g.ellipse(sx,sy-10,42,28,0,0,7);g.stroke();g.globalAlpha=1;for(let s=0;s<n;s++){const a=t*3.2+s*Math.PI*2/n,x=sx+Math.cos(a)*42,y=sy-10+Math.sin(a)*28;if(!wpBlit(g,im,x,y,22,k==='gear'?t*9:a+Math.PI))glow(()=>dot(x,y,5))}foes[4]=[sx+44,sy-34];hits=[4]}
  else if(k==='fan'){for(let s=-2;s<=2;s++){const a=-Math.PI/2+s*.24,r=16+p*150;g.globalAlpha=.15;g.beginPath();g.moveTo(sx,sy-10);g.lineTo(sx+Math.cos(a)*170,sy-10+Math.sin(a)*170);g.stroke();g.globalAlpha=1;if(!wpBlit(g,S('scat0'),sx+Math.cos(a)*r,sy-10+Math.sin(a)*r,15,t*6))glow(()=>dot(sx+Math.cos(a)*r,sy-10+Math.sin(a)*r,3))}if(p>.5)hits=[0,1,2]}
  else if(k==='mine'){const mx=sx+30,my=sy-36;foes[4]=[mx+16,my-12];foes[3]=[mx-20,my-16];if(p<.55)wpBlit(g,S('cryo0'),mx,my,20,t)||glow(()=>dot(mx,my,4));else wpBlit(g,S('cryo1'),mx,my,30+(p-.55)*110,0,Math.max(0,1.5-p*1.3))||(g.globalAlpha=.4,dot(mx,my,(p-.5)*80));hits=p>.6?[3,4]:[]}
  else if(k==='drone'){const ds=[[sx-30,sy-22],[sx+30,sy-22]];ds.forEach(([x,y],s)=>{const f=foes[s?2:0];g.globalAlpha=Math.max(0,.9-p*1.5);g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(f[0],f[1]);g.stroke();g.globalAlpha=1;wpBlit(g,S('drone0'),x,y+Math.sin(t*5+s)*2,22)||glow(()=>dot(x,y,4))});hits=p<.5?[0,2]:[]}
  else if(k==='gas'){const f=foes[3];g.globalAlpha=.22+.15*Math.sin(t*3);for(let s=0;s<7;s++)dot(f[0]+Math.cos(s+t)*15,f[1]+Math.sin(s*1.7+t)*9,10+p*6);g.globalAlpha=1;hits=[3]}
  else if(k==='boomer'){const tr=q=>{const o=q<.5?q*2:2-q*2;return [sx+Math.sin(q*Math.PI*2)*46,sy-12-o*(sy-24)]},[x,y]=tr(p);g.globalAlpha=.2;g.setLineDash([3,5]);g.beginPath();for(let z=0;z<=40;z++)g.lineTo(...tr(z/40));g.stroke();g.setLineDash([]);g.globalAlpha=1;
    glow(()=>{g.save();g.translate(x,y);g.rotate(t*12);g.lineWidth=4;g.beginPath();g.moveTo(-9,3);g.quadraticCurveTo(0,-8,9,3);g.stroke();g.restore()});hits=[1]}
  else if(k==='swarm'){const fly=S('mis_fly');for(let s=0;s<4;s++){const f=foes[s],q=Math.min(1,p*1.3),side=s%2?1:-1,cx=sx+side*70,cy=sy-40,B=u=>[(1-u)*(1-u)*sx+2*(1-u)*u*cx+u*u*f[0],(1-u)*(1-u)*(sy-10)+2*(1-u)*u*cy+u*u*f[1]],[x,y]=B(q),[x2,y2]=B(Math.min(1,q+.02));
      g.globalAlpha=.2;g.beginPath();for(let z=0;z<=20;z++)g.lineTo(...B(z/20*q));g.stroke();g.globalAlpha=1;if(q<1){if(!wpBlit(g,fly,x,y,20,Math.atan2(y2-y,x2-x)+Math.PI))glow(()=>dot(x,y,2.6))}else wpBlit(g,S('mis_boom'),f[0],f[1],26,0,Math.max(0,1-(p-.77)*4))}hits=p>.77?[0,1,2,3]:[]}
  else if(k==='mortar'){const tx=W*.5,ty=46,q=Math.min(1,p*1.4),B=u=>[sx+(tx-sx)*u,sy-10+(ty-sy+10)*u-Math.sin(u*Math.PI)*50],[x,y]=B(q),[x2,y2]=B(Math.min(1,q+.02));g.globalAlpha=.2;g.setLineDash([3,5]);g.beginPath();for(let z=0;z<=30;z++)g.lineTo(...B(z/30));g.stroke();g.setLineDash([]);g.globalAlpha=1;
    if(q<1)wpBlit(g,S('h_fire')||S('mis_fly'),x,y,18,Math.atan2(y2-y,x2-x))||glow(()=>dot(x,y,4));else{wpBlit(g,S('mis_boom'),tx,ty,64,0,Math.max(0,1-(p-.72)*3))||(g.globalAlpha=.5,g.fillStyle='#ffb04a',dot(tx,ty,30));hits=[1,3]}}
  g.globalAlpha=1;
  foes.forEach((f,j)=>{const cv=ART2_IMG.enemy&&ART2_IMG.enemy[FA[j]];if(!wpBlit(g,cv,f[0],f[1],20,Math.PI/2)){g.fillStyle='#ff6b7a';dot(f[0],f[1],5)}if(hits.includes(j))wpBlit(g,S('h_spark'),f[0],f[1],20+4*Math.sin(t*20),t*3,.9)||(g.fillStyle='#fff',dot(f[0],f[1],3))});
  for(const f of under)f();
  const sh=i===0?wpImg('./assets/sprites/ship.png'):shipArt(i);g.fillStyle='#7deefe';dot(sx-4,sy+16,2+Math.sin(t*30));dot(sx+4,sy+16,2+Math.sin(t*30+1));
  if(!wpBlit(g,sh,sx,sy,34)){g.fillStyle='#e8f3ff';g.beginPath();g.moveTo(sx,sy-14);g.lineTo(sx+10,sy+8);g.lineTo(sx,sy+3);g.lineTo(sx-10,sy+8);g.closePath();g.fill()}}
{const st=document.createElement('style');st.textContent=`
#ptop{display:inline-flex;align-items:center;gap:6px;border:1px solid #3c8f7c;background:linear-gradient(180deg,#123a33,#0a211d);color:#d6fff2;font-weight:800}
#ptop.on{border-color:#3fd8a8}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
main>header>h1{font-size:clamp(18px,5.4vw,38px);max-width:100%;min-width:0}
@media (max-width:520px){main>header>h1{letter-spacing:.06em;row-gap:4px}main>header>h1 .sub{font-size:.68em;margin-left:0}}
#ships.cards.hulls .card{align-items:center}
#ships.cards.hulls .card>span{text-align:left}
@media (max-width:560px){#ships.cards.hulls .card{flex-direction:column;justify-content:center;text-align:center}#ships.cards.hulls .card>span{text-align:center;flex:0 1 auto;width:100%}#ships.cards.hulls .card .icon{margin:0 auto}#ships.cards.hulls .card .selok{margin:2px auto}}
#hullInfo .wpv{float:right;margin:0 0 6px 12px;text-align:center;max-width:240px}
#hullInfo .wpv canvas{display:block;width:240px;height:150px;border-radius:10px;border:1px solid #2f4a78}
#hullInfo .wpv small{display:block;font-size:12px;color:#b8c7e6;line-height:1.4;margin-top:4px}
#hullInfo::after{content:'';display:block;clear:both}
@media (max-width:560px){#hullInfo .wpv{float:none;margin:0 auto 8px}}`;document.head.append(st)}
