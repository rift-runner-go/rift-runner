/* ===== ZD: 미니게임 스테이지별 변화 — 운석 지대 · 테트리스 (레이스는 vrace_block의 VR_THEMES) =====
   운석: 스테이지마다 다른 움직임 — 1 직진 / 2 물결 / 3 추적 / 4 분열 / 5 미끄러지는 벽 / 6 전부 섞임
   테트리스: 스테이지마다 상대와 규칙이 다르다 — 1 기본 / 2 이온 폭풍(주기적 방해 줄) / 3 심연 가속(주기적 급강하)
             4 수정 무덤(시작부터 수정 줄) / 5 용광로(빠른 낙하) / 6 흑요석 왕좌(수정 줄 + 폭풍 + 빠름) */
const ZD_ST=()=>{try{return ((R&&R.stage!=null?R.stage:(P.stage||0))%6+6)%6}catch{return 0}};
/* ---------- 운석 ---------- */
const MET_STAGE=[
  {ko:'직진 운석우',en:'Straight shower',rc:[['집게 질주자','Claw sprinter','u9_06',.72],['해파리 유령','Jelly wraith','u9_08',.6],['뼈갑 돌격자','Bone rammer','u9_17',.8],['촉수 방랑자','Tentacle rover','u9_45',.66]]},
  {ko:'물결치는 이온 운석',en:'Weaving ion rocks',wave:1,rc:[['번개 해파리','Volt jelly','u9_08',.7],['이온 박쥐','Ion bat','u9_46',.74],['전류 뱀','Arc serpent','u9_41',.78]]},
  {ko:'추적하는 심연 운석',en:'Hunting abyss rocks',seek:1,rc:[['심연 촉수','Abyss tendril','u9_45',.76],['눈알 군주','Eye lord','u9_04',.82],['그림자 해파리','Shade jelly','u9_08',.7],['망령 돌격자','Wraith rammer','u9_17',.78]]},
  {ko:'갈라지는 수정 운석',en:'Splitting crystals',split:1,rc:[['수정 갑각','Crystal shell','u9_17',.8],['빙결 날개','Frost wing','u9_46',.78],['유리 촉수','Glass tendril','u9_45',.72]]},
  {ko:'미끄러지는 용광로 벽',en:'Sliding forge walls',slide:1,rc:[['용암 집게','Magma claw','u9_06',.82],['화염 뼈갑','Flame rammer','u9_17',.86],['쇳물 뱀','Molten serpent','u9_41',.8],['대장장이 군주','Forge lord','u9_04',.88]]},
  {ko:'왕좌의 운석 폭풍',en:'Throne meteor storm',wave:1,seek:1,split:1,slide:1,rc:[['흑요석 기사','Obsidian knight','u9_17',.9],['왕좌 촉수','Throne tendril','u9_45',.86],['공허 해파리','Void jelly','u9_08',.84],['왕의 그림자','King\'s shadow','u9_04',.92]]}];
{const base=metStart;metStart=function(...a){const S=MET_STAGE[ZD_ST()];try{if(typeof MET_RIVALS!=='undefined')MET_RIVALS.splice(0,MET_RIVALS.length,...S.rc)}catch{}
  const res=base(...a);try{const m=R&&R.met;if(m){m.zd=S;m.zdW=0;r_notice(S)}}catch{}return res}}
function r_notice(S){try{R.notice='☄ '+L('운석 패턴: '+S.ko,'Meteor pattern: '+S.en);R.until=R.t+4}catch{}}
{const base=metWall;metWall=function(m){const n0=m.rocks.length;const res=base(m);try{const S=m.zd;if(S){m.zdW=(m.zdW||0)+1;const fresh=m.rocks.slice(n0).filter(k=>!k.big);
    const w=m.wl&&m.wl[m.wl.length-1],gap=w?w.gaps[0]:0;
    if(S.wave){const ph=Math.random()*T,amp=40+Math.random()*30,f=1.4+Math.random()*.8;for(const k of fresh){k.wv={ph,amp,f,o:0}}}
    if(S.slide&&m.zdW%2===0){const v=(Math.random()<.5?-1:1)*(55+Math.random()*35);for(const k of fresh)k.pv=(k.pv||0)+v}
    if(S.seek){/* 빈 틈에서 먼 돌 1~2개가 플레이어 쪽으로 천천히 따라온다 (틈은 막지 않음) */const far=fresh.filter(k=>Math.abs(mdot(k,m.perp)-gap)>MET_GAP*1.4).sort(()=>Math.random()-.5).slice(0,1+(m.zdW%3===0?1:0));for(const k of far){k.seek=1;k.k='ast3';k.r=Math.max(k.r,24)}}
    if(S.split){const cand=fresh.filter(k=>Math.abs(mdot(k,m.perp)-gap)>MET_GAP*1.2).sort(()=>Math.random()-.5).slice(0,2);for(const k of cand){k.split=.9+Math.random()*.7;k.r=Math.max(k.r,26)}}}}catch{}return res}}
{const base=metTick;metTick=function(dt){const r=R,m=r&&r.met;try{if(m&&m.zd&&m.t>=0){const p=r.p,pu=mdot(p,m.perp),pd=mdot(p,m.dir),add=[];
    for(const k of m.rocks){let dv=k.pv||0;
      if(k.wv){const o2=Math.sin((m.t*k.wv.f)+k.wv.ph)*k.wv.amp;dv+=(o2-k.wv.o)/Math.max(dt,1e-3);k.wv.o=o2}
      if(k.seek&&mdot(k,m.dir)<pd-30){const du=pu-mdot(k,m.perp);dv+=Math.max(-70,Math.min(70,du*.9))}
      if(dv){k.x+=m.perp.x*dv*dt;k.y+=m.perp.y*dv*dt}
      if(k.split!=null){k.split-=dt;if(k.split<=0){k.split=null;k.gone2=true;for(const sg of [-1,1])add.push({x:k.x,y:k.y,r:k.r*.62,k:'ast1',rot:Math.random()*T,spin:sg*1.2,big:false,pv:sg*(90+Math.random()*40)});try{effect(k.x,k.y,k.r+10,'#bdf6ff')}catch{}}}}
    if(add.length){m.rocks=m.rocks.filter(k=>!k.gone2).concat(add);try{play('Z_crack',.3,.2)||play('Damage_Impact',.2,.2)}catch{}}}}catch{}return base(dt)}}
/* ---------- 테트리스 ---------- */
const TT_STAGE=[
  {sh:['기본 규칙','Standard'],ko:'기본 규칙',en:'Standard rules',rv:[['집게 대장','Claw boss'],.48,'u9_06'],g:1},
  {sh:['이온 폭풍','Ion storm'],ko:'이온 폭풍 — 25초마다 서로 방해 줄 1개',en:'Ion storm — +1 garbage to both every 25 s',rv:[['폭풍 해파리','Storm jelly'],.55,'u9_08'],g:1,storm:25},
  {sh:['심연 급강하','Abyss plunge'],ko:'심연 급강하 — 20초마다 5초간 빠르게 떨어짐',en:'Abyss plunge — 5 s fast drops every 20 s',rv:[['심연의 눈','Abyss eye'],.6,'u9_04'],g:1,surge:20},
  {sh:['수정 무덤','Crystal tomb'],ko:'수정 무덤 — 수정 줄 4개를 안고 시작',en:'Crystal tomb — start with 4 crystal rows',rv:[['수정 갑각왕','Crystal shell king'],.64,'u9_17'],g:1,pre:4},
  {sh:['용광로','Forge'],ko:'용광로 — 블록이 더 빨리 떨어짐',en:'Forge — pieces fall faster',rv:[['대장장이 군주','Forge lord'],.7,'u9_41'],g:1.45},
  {sh:['흑요석 왕좌','Obsidian throne'],ko:'흑요석 왕좌 — 수정 줄 2개 + 폭풍 + 빠른 낙하',en:'Obsidian throne — 2 crystal rows + storm + speed',rv:[['촉수 군주','Tentacle lord'],.78,'u9_45'],g:1.3,storm:30,pre:2}];
function ttPre(b,n){for(let k=0;k<n;k++){const hole=Math.floor(Math.random()*TT_C);b.grid.shift();const row=Array(TT_C).fill(TT_GARB);row[hole]=0;b.grid.push(row)}}
{const base=ttNew;ttNew=function(...a){const st=base(...a);try{const S=TT_STAGE[ZD_ST()],rv=st.boards[1];st.zd=S;st.zdT=0;st.zdS=0;
    rv.name=nm(S.rv[0]);rv.skill=S.rv[1];rv.art=S.rv[2];
    if(S.pre)for(const b of st.boards)ttPre(b,S.pre);
    st.fx.push({b:st.me,t:2.6,txt:'⚙ '+L(S.sh[0],S.sh[1])})}catch{}return st}}
{const base=ttStep;ttStep=function(st,dt){try{const S=st.zd;if(S&&st.t>=0&&!st.over){st.zdT+=dt;
    let g=S.g||1;if(S.surge){const ph=st.zdT%S.surge;if(ph>S.surge-5){g*=2.2;if(!st.zdS){st.zdS=1;st.fx.push({b:st.me,t:1.2,txt:L('🌀 급강하!','🌀 PLUNGE!')})}}else st.zdS=0}
    if(g>1)for(const b of st.boards)if(!b.dead)b.drop+=dt*(g-1);
    if(S.storm&&Math.floor(st.zdT/S.storm)>Math.floor((st.zdT-dt)/S.storm)){for(const b of st.boards)if(!b.dead){b.garbage+=1;st.fx.push({b,t:1,txt:L('⚡ 이온 폭풍 +1','⚡ ION STORM +1')})}try{play('Tt_Garbage',.4,.3)}catch{}}}}catch{}return base(st,dt)}}
try{MINI.tetris.new=ttNew;MINI.tetris.step=ttStep}catch{}
/* ===== END ZD ===== */
