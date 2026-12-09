/* ===== ZL: 랭크 균열 (Ranked Rift) — 리플레이로 검증되는 점수 =====
   - ?ranked=1 로 열면: 새 프로필(저장 안 함) · 오늘의 시드 · 고정 60틱 시뮬레이션 · 입력/선택 기록
   - 판이 끝나면 리플레이(헤더+입력 로그)를 만들고, 누구나 같은 시뮬레이션을 다시 돌려 점수를 재현할 수 있음
   - 미니게임 · G 이어하기 · 체인 조회 결과에 따라 갈리는 분기는 랭크 판에서 끔 */
const RR_V=1,RR_DT=1/60,RR_DIRS=16;
const RRQ=new URLSearchParams(location.search);
const RR={tr:[],on:false,live:false,replay:false,seed:0,s:0,acc:0,log:[],ev:[],last:-1,hdr:null,done:null,rng:null,realRand:Math.random};
function rrMul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function rrDay(d){d=d||new Date();return d.getUTCFullYear()*10000+(d.getUTCMonth()+1)*100+d.getUTCDate()}
function rrSeedOf(day){let h=2166136261;for(const ch of 'rift-runner/'+day){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rrSeeded(fn){const keep=Math.random;Math.random=RR.rng;try{return fn()}finally{Math.random=keep}}
/* 입력: 16방향(+정지)으로 양자화 */
function rrDirNow(){let dx=+(keys.has('KeyD')||keys.has('ArrowRight'))-(keys.has('KeyA')||keys.has('ArrowLeft')),dy=+(keys.has('KeyS')||keys.has('ArrowDown'))-(keys.has('KeyW')||keys.has('ArrowUp'));
  if(joy.on&&joy.m>8){dx=joy.x;dy=joy.y}if(!dx&&!dy)return -1;const a=Math.atan2(dy,dx);return((Math.round(a/(Math.PI*2)*RR_DIRS)%RR_DIRS)+RR_DIRS)%RR_DIRS}
function rrWithDir(d,fn){const k=[...keys];keys.clear();const j={on:joy.on,m:joy.m,x:joy.x,y:joy.y};
  if(d>=0){const a=d/RR_DIRS*Math.PI*2;joy.on=true;joy.m=99;joy.x=Math.cos(a);joy.y=Math.sin(a)}else{joy.on=false;joy.m=0}
  try{return fn()}finally{joy.on=j.on;joy.m=j.m;joy.x=j.x;joy.y=j.y;keys.clear();for(const x of k)keys.add(x)}}
/* 고정 틱 스텝 */
{const f0=frame;frame=function(...a){if(RR.on&&RR.replay){requestAnimationFrame(frame);return}return f0(...a)}}
{const base=step;step=function(dt){if(!RR.on||RR.bypass)return base(dt);if(RR.replay)return;RR.acc+=Math.min(.25,Math.max(0,dt||0));let n=0;
  while(RR.acc>=RR_DT&&mode==='play'&&R&&!R.ended&&n<8){RR.acc-=RR_DT;n++;const d=rrDirNow();if(d!==RR.last){RR.log.push([RR.s,d]);RR.last=d}rrWithDir(d,()=>rrSeeded(()=>base(RR_DT)));RR.s++;rrTrace()}
  if(n>=8)RR.acc=0}}
/* 대화상자 선택 · 키 입력 기록 (시드 RNG 안에서 실행) */
function rrBtnId(b){const pop=$('pop');if(pop&&pop.contains(b)){const bs=[...pop.querySelectorAll('button')];return 'p'+bs.indexOf(b)}if(b.id)return '#'+b.id;return null}
document.addEventListener('click',e=>{if(!RR.on||RR.replay||!R)return;const b=e.target.closest&&e.target.closest('button');if(!b)return;const id=rrBtnId(b);if(!id)return;RR.ev.push([RR.s,'c',id]);Math.random=RR.rng;setTimeout(()=>{Math.random=RR.realRand},0)},true);
document.addEventListener('click',()=>{if(RR.on&&!RR.replay)Math.random=RR.realRand},false);
const RR_KEYS=new Set(['KeyG','KeyE','KeyQ','KeyF','KeyR','Space','KeyB','Digit1','Digit2','Digit3','Digit4']);
document.addEventListener('keydown',e=>{if(!RR.on||RR.replay||!R||!RR_KEYS.has(e.code))return;RR.ev.push([RR.s,'k',e.code]);Math.random=RR.rng;setTimeout(()=>{Math.random=RR.realRand},0)},true);
document.addEventListener('keydown',()=>{if(RR.on&&!RR.replay)Math.random=RR.realRand},false);
/* 랭크 판에서 끄는 것들 */
{const b=reviveOffer;reviveOffer=function(...a){return RR.on?false:b(...a)}}
{const b=miniAsk;miniAsk=function(...a){if(RR.on){try{mode='play'}catch{}return}return b(...a)}}
try{const b=gnoQuery;gnoQuery=function(...a){if(RR.on)return Promise.reject(Error('RANKED_LOCAL'));return b(...a)}}catch{}
/* 판 종료 → 결과 기록 */
{const b=finish;finish=function(win,...a){const r=R;const res=b(win,...a);try{if(RR.on&&r&&!RR.done){RR.done={win:!!win,t:Math.round(r.t*100)/100,kills:r.kills|0,boss:r.bossKillT?Math.round(r.bossKillT*100)/100:0,steps:RR.s,hp:Math.round(r.p.hp)};if(!RR.replay)rrOnDone()}}catch(e){console.error(e)}return res}}
function rrTrace(){if(!window.__rrDbg)return;const r=R;if(!r)return;RR.tr.push([RR.s,Math.round(r.p.x*100),Math.round(r.p.y*100),r.kills,r.foes.length,Math.round((r.xp||0)*100),r.loot.length,Math.round(r.p.hp*100),mode].join('|'))}
function rrPack(){const h=RR.hdr;const enc=a=>a.map(x=>x.join(':')).join(',');return JSON.stringify({v:RR_V,seed:h.seed,day:h.day,W,mob:h.mob,ship:h.ship,res:RR.done,log:RR.log.map(([s,d])=>s.toString(36)+'.'+(d<0?'x':d.toString(36))).join(','),ev:RR.ev.map(e=>[e[0].toString(36),e[1],e[2]].join('.')).join(',')})}
function rrUnpack(txt){const o=JSON.parse(txt);o.logA=(o.log?o.log.split(','):[]).filter(Boolean).map(x=>{const[s,d]=x.split('.');return[parseInt(s,36),d==='x'?-1:parseInt(d,36)]});
  o.evA=(o.ev?o.ev.split(','):[]).filter(Boolean).map(x=>{const i=x.indexOf('.'),j=x.indexOf('.',i+1);return[parseInt(x.slice(0,i),36),x.slice(i+1,j),x.slice(j+1)]});return o}
let rrOnDone=function(){try{window.__rrLast=rrPack()}catch(e){console.error(e)}};
/* 깨끗한 프로필로 랭크 판 시작 */
const RR_FRESH={"lang":"ko","name":"","ship":0,"starter":0,"stage":0,"open":0,"best":[0,0,0,0,0,0],"wins":0,"run":null,"cash":0,"total":0,"minis":0,"boxes":0,"score":0,"bought":[],"mods":{},"clear":[],"best20":[0,0,0,0,0,0],"gGuest":0,"globalMods":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"meta":{"rank":0,"xp":0,"streak":0,"bestCombo":0,"ms":[{"id":"time","n":8,"rw":110,"prog":0,"done":false,"claimed":false},{"id":"mini","n":2,"rw":50,"prog":0,"done":false,"claimed":false},{"id":"racewin","n":1,"rw":90,"prog":0,"done":false,"claimed":false}],"day":"","z6":{"found":{},"won":{},"gg":0,"pace":{},"drTotal":0,"dr":{"day":"","best":0,"done":false},"trail":""}}};
function rrFresh(){const keepLang=P.lang;P=JSON.parse(JSON.stringify(RR_FRESH));P.lang=keepLang;try{home()}catch{}}
function rrBegin(opt={}){const day=opt.day||rrDay();RR.seed=opt.seed??rrSeedOf(day);RR.rng=rrMul(RR.seed);RR.on=true;RR.replay=!!opt.replay;RR.s=0;RR.acc=0;RR.log=[];RR.ev=[];RR.tr=[];RR.last=-1;RR.done=null;
  RR.hdr={seed:RR.seed,day,mob:isMob(),ship:P.ship|0};mode='home';rrSeeded(()=>launch(false));try{if($("dlg").open)rrSeeded(()=>close())}catch{}if(R&&!R.ended)mode="play"}
/* 리플레이 재생 (헤드리스) — 같은 시드, 같은 입력 → 같은 결과 */
async function rrReplay(txt,{maxSteps=200000,yieldEvery=3000}={}){const o=typeof txt==='string'?rrUnpack(txt):txt;
  if(o.mob!==isMob())document.body.classList.toggle('mobile',!!o.mob);
  if(o.W!==W)return{ok:false,why:'screen width differs ('+o.W+' vs '+W+') — open the verify link with &rw='+o.W};
  P.ship=o.ship|0;rrBegin({seed:o.seed,day:o.day,replay:true});let li=0,ei=0,d=-1;const base=RR_BASE_STEP;
  const find=id=>id[0]==='p'?[...$('pop').querySelectorAll('button')][+id.slice(1)]:document.querySelector(id);
  const evAt=async s=>{while(ei<o.evA.length&&o.evA[ei][0]===s){const[,k,id]=o.evA[ei++];if(k==='c'){let el=find(id);for(let w=0;(!el||el.disabled)&&w<200;w++){await new Promise(r=>setTimeout(r,25));el=find(id)}if(el&&!el.disabled)rrSeeded(()=>el.click());else{RR.miss={s,id,dlg:!!($('dlg')&&$('dlg').open),mode,pop:($('pop')?$('pop').innerText:'').slice(0,300)}}}else if(k==='k')rrSeeded(()=>{document.dispatchEvent(new KeyboardEvent('keydown',{code:id,bubbles:true}));document.dispatchEvent(new KeyboardEvent('keyup',{code:id,bubbles:true}))})}};
  let guard=0;while(!RR.done&&RR.s<maxSteps){await evAt(RR.s);if(mode!=='play'){if(++guard>40)break;await new Promise(r=>setTimeout(r,25));continue}guard=0;
    while(li<o.logA.length&&o.logA[li][0]<=RR.s){d=o.logA[li][1];li++}rrWithDir(d,()=>rrSeeded(()=>base(RR_DT)));RR.s++;rrTrace();if(RR.s%yieldEvery===0)await new Promise(r=>setTimeout(r,0))}
  const got=RR.done,want=o.res;RR.on=false;const same=got&&want&&got.t===want.t&&got.kills===want.kills&&got.boss===want.boss&&got.win===want.win;
  return{ok:!!same,got,want,steps:RR.s}}
var RR_BASE_STEP=null;{/* 맨 바깥 래퍼 아래의 실제 스텝을 잡아 둠 */const s0=step;RR_BASE_STEP=function(dt){RR.bypass=true;try{return s0(dt)}finally{RR.bypass=false}}}
if(RRQ.get('ranked')){save=function(){};rrFresh()}
window.RR=RR;window.rrBegin=rrBegin;window.rrReplay=rrReplay;window.rrPack=rrPack;window.rrUnpack=rrUnpack;
