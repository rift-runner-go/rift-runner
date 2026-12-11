/* ===== 2c: 비밀 통로(숨겨진 구역) 탈출 포탈 여러 개 · 패드로 모든 화면 조작 ===== */

/* 1) 숨겨진 구역: 출구가 열리면 내 주변에 탈출 포탈이 여러 개 생김
   · 지휘관(포탈 군주)을 피해 멀리 도망친 사람도 수천 m를 되돌아갈 필요 없이 근처 포탈로 빠져나감
   · 포탈은 몇 초마다 내 주변(250~650m)에 다시 생기므로, 싸우려고 돌아다니다 실수로 빠질 수도 있음 (함정 같은 재미) */
const Z2C_N=6,Z2C_EVERY=7;
{const base=hidTick2;hidTick2=function(dt){const res=base(dt);try{const r=R,h=r&&r.hid;if(!h||h.open==null||r.t<h.open)return res;const p=r.p;
    if(!h.esc){h.esc=[];h.escT=0;if(h.exit)h.esc.push({x:h.exit.x,y:h.exit.y,main:1});qBanner(L('🌀 탈출 포탈이 여러 곳에 열렸어요','🌀 Escape portals opened all around'),L('가까운 포탈에 들어가면 바로 귀환 · 싸우는 중이라면 조심!','Enter any nearby portal to return · careful if you are fighting!'),'#5ff3d6',3)}
    h.esc=h.esc.filter(e=>e.main||Math.hypot(e.x-p.x,e.y-p.y)<1300);
    h.escT-=dt;if(h.escT<=0){h.escT=Z2C_EVERY;let tries=0;while(h.esc.length<Z2C_N+1&&tries++<20){const a=rand(T),d=250+rand(400),x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d;if(h.esc.every(e=>Math.hypot(e.x-x,e.y-y)>220))h.esc.push({x,y})}}
    let best=null,bd=1e9;for(const e of h.esc){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<bd){bd=d;best=e}}if(best)h.exit={x:best.x,y:best.y}}catch(e){console.error(e)}return res}}
{const base=evWorldDraw;evWorldDraw=function(...a){const res=base(...a);try{const r=R,h=r&&r.hid;if(h&&h.esc&&r.t>=h.open){for(const e of h.esc){if(h.exit&&e.x===h.exit.x&&e.y===h.exit.y)continue;portalDraw(e.x,e.y,'#5ff3d6',L('출구','Exit'))}}}catch{}return res}}
{const base=hidLeave;hidLeave=function(...a){let esc=false;try{const r=R,h=r&&r.hid;esc=!!(h&&h.esc&&r.t>=h.open&&r.t<h.until-.5&&Math.hypot(h.exit.x-r.p.x,h.exit.y-r.p.y)<60)}catch{}const res=base(...a);if(esc)try{qBanner(L('🌀 탈출 포탈로 빠져나왔어요','🌀 You slipped out through a portal'),L('본래 항로로 귀환','Back on the main route'),'#5ff3d6',2.2)}catch{}return res}}

/* 2) 패드로 모든 화면 조작 */
/* 2-1) 고를 수 있는 것 넓히기: 버튼 말고도 눌러서 쓰는 칸(카드·접기 제목·입력칸·슬라이더) 포함, 맨 위에 떠 있는 창만 대상 */
function z2cRoot(){const d=$('dlg');if(d&&d.open)return d;if(typeof MM!=='undefined'&&MM.el)return MM.el;
  for(const id of ['fsgo','zzsnd','iosfs']){const e=$(id);if(e&&e.offsetParent&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>20)return e}return document}
gpCands=function(){const root=z2cRoot();const sel='button,a[href],input:not([type=hidden]),select,textarea,summary,[tabindex]:not([tabindex="-1"]),[role=button],.zameth,.card';
  const out=new Set(root.querySelectorAll(sel));if(root!==document){for(const e of root.querySelectorAll('div,span,li,canvas'))if(typeof e.onclick==='function')out.add(e)}
  return [...out].filter(b=>!b.disabled&&b.offsetParent&&b.getBoundingClientRect().width>4&&getComputedStyle(b).visibility!=='hidden'&&!b.closest('[hidden]')&&!(b.closest('details:not([open])')&&b.tagName!=='SUMMARY'))};
/* 2-2) 화면에 글자 판 (패드로 이름 입력) */
function z2cOsk(inp){if(!inp||inp.dataset.osk)return;inp.dataset.osk=1;const box=document.createElement('div');box.className='z2cosk';const rows=['1234567890','QWERTYUIOP','ASDFGHJKL_','ZXCVBNM'];
  const put=v=>{inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))};
  for(const r of rows){const row=document.createElement('div');for(const ch of r){const b=document.createElement('button');b.type='button';b.textContent=ch;b.onclick=e=>{e.preventDefault();const max=+inp.maxLength>0?+inp.maxLength:20;if(inp.value.length<max)put(inp.value+ch)};row.append(b)}box.append(row)}
  const ctl=document.createElement('div');ctl.className='z2coskc';
  const mk=(t,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=e=>{e.preventDefault();fn()};ctl.append(b);return b};
  mk('⌫ '+L('지우기','Delete'),()=>put(inp.value.slice(0,-1)));mk('🎲 '+L('랜덤 이름','Random'),()=>{const a=['Nova','Rift','Comet','Pulsar','Orbit','Vega','Nebula','Astro'];put(a[Math.floor(Math.random()*a.length)]+'_'+Math.floor(100+Math.random()*900))});
  const ok=mk('✔ '+L('입력 끝','Done'),()=>{box.remove();delete inp.dataset.osk;try{gpMove(0,1)}catch{}});ok.className='go';box.append(ctl);inp.after(box);try{gpFocus(box.querySelector('button'))}catch{}}
{const s=document.createElement('style');s.textContent=`.z2cosk{margin:8px 0;padding:8px;border-radius:12px;background:#0d0a07e6;border:1px solid #8f6f3e88}.z2cosk>div{display:flex;gap:4px;justify-content:center;margin:3px 0}
.z2cosk button{margin:0!important;min-width:0;flex:1 1 0;max-width:46px;padding:8px 0!important;font:800 15px/1 system-ui!important;border-radius:8px}.z2cosk .z2coskc button{max-width:none;padding:9px 6px!important;font-size:13px!important}`;document.head.append(s)}
/* 2-3) 미니게임(레이스·테트리스·운석)도 패드로: 방향=방향키 · A=스페이스(발사/하드드롭) · B=X(회전/드리프트) · X=Shift(홀드/폭탄) · Y=E(아이템) · LB=Z · RB=C */
const Z2C_MM={0:'Space',1:'KeyX',2:'ShiftLeft',3:'KeyE',4:'KeyZ',5:'KeyC'};const z2cHeld=new Set();
function z2cMini(p){const ax=p.axes[0]||0,ay=p.axes[1]||0,dz=.35,std=p.mapping==='standard',hx=!std&&p.axes.length>=8?p.axes[6]:0,hy=!std&&p.axes.length>=8?p.axes[7]:0;
  const want=new Set();if(gpPress(14,p)||hx<-.5||ax<-dz)want.add('ArrowLeft');if(gpPress(15,p)||hx>.5||ax>dz)want.add('ArrowRight');if(gpPress(12,p)||hy<-.5||ay<-dz-.15)want.add('ArrowUp');if(gpPress(13,p)||hy>.5||ay>dz+.15)want.add('ArrowDown');
  for(const [i,k] of Object.entries(Z2C_MM))if(gpPress(+i,p))want.add(k);
  for(const k of want)if(!z2cHeld.has(k)){MM.keys.add(k);MM.tapK.add(k)}for(const k of z2cHeld)if(!want.has(k))MM.keys.delete(k);z2cHeld.clear();for(const k of want)z2cHeld.add(k);
  MM.touch.jx=Math.abs(ax)>.22?ax:0;MM.touch.jy=Math.abs(ay)>.22?ay:0}
/* 2-4) 패드 루프 보강: 미니게임 · 슬라이더 좌우 조절 · 입력칸 글자 판 · 오른쪽 스틱으로 창 스크롤 · 버튼 없는 화면은 A로 넘기기 */
{const base=gpLoop;gpLoop=function(t){const p=gpPad();
  if(p&&typeof MM!=='undefined'&&MM.el){const res=MM.el.querySelector('.mm-result');if(!res||res.hidden){z2cMini(p);GPD.prev=p.buttons.map(b=>b.pressed);requestAnimationFrame(gpLoop);return}}
  else if(z2cHeld.size&&typeof MM!=='undefined'){for(const k of z2cHeld)MM.keys.delete(k);z2cHeld.clear()}
  if(p&&!(mode==='play'&&!($('dlg')&&$('dlg').open))){const f=gpCur();
    /* 슬라이더: 좌우로 값 조절 */
    if(f&&f.matches('input[type=range]')){const ax=p.axes[0]||0,l=gpPress(14,p)||ax<-.5,r=gpPress(15,p)||ax>.5;if((l||r)&&t>(GPD.slT||0)){const st=+f.step||1,v=Math.min(+f.max||100,Math.max(+f.min||0,+f.value+(r?1:-1)*st*(f.max-f.min>20?5:1)));f.value=v;f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}));GPD.slT=t+90}
      if(l||r){GPD.prev=p.buttons.map(b=>b.pressed);requestAnimationFrame(gpLoop);return}}
    /* 글자 입력칸에서 A → 화면 글자 판 */
    if(f&&f.matches('input[type=text],input:not([type]),input[type=search],textarea')&&gpEdge(0,p)){z2cOsk(f);GPD.prev=p.buttons.map(b=>b.pressed);requestAnimationFrame(gpLoop);return}
    /* 오른쪽 스틱: 창(또는 화면) 위아래 스크롤 */
    const ry=p.axes.length>3?p.axes[3]:0;if(Math.abs(ry)>.3){const d=$('dlg'),sc=d&&d.open?(d.querySelector('#pop')&&d.querySelector('#pop').scrollHeight>d.querySelector('#pop').clientHeight?d.querySelector('#pop'):d):(z2cRoot()!==document?z2cRoot():document.scrollingElement);try{sc.scrollBy(0,ry*18)}catch{}}
    /* 누를 버튼이 하나도 없는 창(잭팟 연출 등): A로 화면 터치와 같게 */
    if(gpEdge(0,p)&&!gpCands().length){const d=$('dlg');const tgt=(d&&d.open&&(d.querySelector('canvas')||d.querySelector('#pop')))||null;if(tgt){for(const ev of ['pointerdown','pointerup','click'])tgt.dispatchEvent(new Event(ev,{bubbles:true}))}}}
  return base(t)}}

try{if(Array.isArray(GPD_MAP))GPD_MAP.push([L('미니게임','Mini-games'),L('방향 이동 · A 발사/내려놓기 · B 회전/드리프트 · X 홀드/폭탄 · Y 아이템','D-pad move · A fire/drop · B rotate/drift · X hold/bomb · Y item')],[L('입력칸·슬라이더','Text and sliders'),L('입력칸에서 A = 글자 판 · 슬라이더는 좌우로 조절 · 오른쪽 스틱 = 스크롤','A on a text box = on-screen keys · sliders: left/right · right stick = scroll')])}catch{}
