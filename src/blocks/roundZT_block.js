/* ===== ZT: 게임패드(블루투스/USB) 지원 — TV·미니PC에서 패드로 플레이 =====
   왼쪽 스틱 / 방향키: 이동 · 메뉴에서는 버튼 사이 이동
   A(✕): 선택 · B(○): 닫기/뒤로 · START: 일시정지 · 홈 화면에서 A를 누르면 출격 버튼으로 이동 */
const GPD={on:false,own:false,prev:[],rep:0,dirT:0,name:''};
{const s=document.createElement('style');s.textContent=`.gpfocus{outline:3px solid #ffd76a!important;outline-offset:2px;box-shadow:0 0 18px #ffd76aaa!important}#gpToast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);background:#101a3a;border:1px solid #ffd76a;color:#ffe9a8;padding:8px 14px;border-radius:10px;z-index:99999;font:600 14px sans-serif;pointer-events:none;transition:opacity .4s}`;document.head.append(s)}
function gpToast(t){let e=$('gpToast');if(!e){e=document.createElement('div');e.id='gpToast';document.body.append(e)}e.textContent=t;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,2600)}
addEventListener('gamepadconnected',e=>{GPD.on=true;GPD.name=e.gamepad.id||'';gpToast(L('🎮 게임패드 연결됨 · 스틱 이동 · A 선택 · B 뒤로 · START 일시정지','🎮 Gamepad connected · stick move · A select · B back · START pause'))});
addEventListener('gamepaddisconnected',()=>{GPD.on=false;if(GPD.own){joy.on=false;joy.m=0;GPD.own=false}for(const k of ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'])keys.delete(k);gpToast(L('🎮 게임패드 연결이 끊겼어요','🎮 Gamepad disconnected'))});
function gpPad(){try{const ps=navigator.getGamepads?navigator.getGamepads():[];for(const p of ps)if(p&&p.connected)return p}catch{}return null}
function gpCands(){const d=$('dlg'),root=d&&d.open?d:document;return [...root.querySelectorAll('button,a[href],input[type=checkbox],select')].filter(b=>!b.disabled&&b.offsetParent&&b.getBoundingClientRect().width>4&&getComputedStyle(b).visibility!=='hidden')}
function gpFocus(el){for(const x of document.querySelectorAll('.gpfocus'))x.classList.remove('gpfocus');if(!el)return;el.classList.add('gpfocus');try{el.focus({preventScroll:true})}catch{}el.scrollIntoView({block:'nearest',inline:'nearest'})}
function gpCur(){const c=gpCands(),f=document.querySelector('.gpfocus');return c.includes(f)?f:null}
function gpMove(dx,dy){const c=gpCands();if(!c.length)return;const cur=gpCur();if(!cur){const go=c.find(b=>b.matches('.lgo,.primary,.go'))||c[0];gpFocus(go);return}
  const a=cur.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs=1e9;
  for(const b of c){if(b===cur)continue;const r=b.getBoundingClientRect(),bx=r.left+r.width/2,by=r.top+r.height/2,vx=bx-ax,vy=by-ay,along=vx*dx+vy*dy;if(along<=4)continue;const side=Math.abs(vx*dy-vy*dx),sc=along+side*2.2;if(sc<bs){bs=sc;best=b}}
  if(best)gpFocus(best)}
function gpPress(i,p){return p.buttons[i]&&p.buttons[i].pressed}
function gpEdge(i,p){const now=gpPress(i,p),was=GPD.prev[i];return now&&!was}
function gpKey(code){try{const ev=new KeyboardEvent('keydown',{code,key:code==='KeyP'?'p':'Escape',bubbles:true});document.dispatchEvent(ev);window.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))}catch{}}
function gpLoop(t){requestAnimationFrame(gpLoop);const p=gpPad();if(!p){return}
  if(!GPD.on){GPD.on=true;GPD.name=p.id}
  const ax=p.axes[0]||0,ay=p.axes[1]||0,dz=.22,std=p.mapping==='standard',hx=!std&&p.axes.length>=8?p.axes[6]:0,hy=!std&&p.axes.length>=8?p.axes[7]:0,du=gpPress(12,p)||hy<-.5,dd=gpPress(13,p)||hy>.5,dl=gpPress(14,p)||hx<-.5,dr=gpPress(15,p)||hx>.5;gpDiag(p);
  let sx=Math.abs(ax)>dz?ax:0,sy=Math.abs(ay)>dz?ay:0;if(dl)sx=-1;if(dr)sx=1;if(du)sy=-1;if(dd)sy=1;
  const playing=mode==='play'&&!($('dlg')&&$('dlg').open);
  if(playing){/* 이동: 터치 조이스틱과 같은 값으로 넣어서 리플레이 기록도 그대로 됨 */
    if(sx||sy){const m=Math.min(1,Math.hypot(sx,sy));joy.on=true;joy.x=sx/(Math.hypot(sx,sy)||1)*60*m;joy.y=sy/(Math.hypot(sx,sy)||1)*60*m;joy.m=60*m;GPD.own=true}
    else if(GPD.own){joy.on=false;joy.m=0;joy.x=joy.y=0;GPD.own=false}
    for(const x of document.querySelectorAll('.gpfocus'))x.classList.remove('gpfocus')}
  else{if(GPD.own){joy.on=false;joy.m=0;GPD.own=false}
    const dir=(sx||sy)?[Math.abs(sx)>=Math.abs(sy)?Math.sign(sx):0,Math.abs(sy)>Math.abs(sx)?Math.sign(sy):0]:null;
    if(dir){if(t>GPD.dirT){gpMove(dir[0],dir[1]);GPD.dirT=t+(GPD.rep?150:320);GPD.rep=1}}else{GPD.dirT=0;GPD.rep=0}
    if($('dlg')&&$('dlg').open&&!gpCur()){const c=gpCands();if(c.length)gpFocus(c[0])}
    if(gpEdge(0,p)){const f=gpCur();if(f)f.click();else gpMove(0,1)}}
  if(gpEdge(1,p)){const d=$('dlg');const c=d&&d.open?gpCands():[],bk=c.find(b=>/닫기|Close|취소|Cancel|뒤로|Back|계속|Resume/.test(b.textContent));if(bk)bk.click();else gpKey('Escape')}
  if(playing&&gpEdge(2,p)){try{grenThrow()}catch{}}
  if(playing&&(gpEdge(3,p)||gpEdge(8,p))){try{routeMap()}catch{}}
  if(gpEdge(9,p)){if(mode==='play'&&!($('dlg')&&$('dlg').open)){try{pause()}catch{}}else{const c=gpCands(),r=c.find(b=>/계속|Resume|이어|Continue/.test(b.textContent));if(r)r.click()}}
  GPD.prev=p.buttons.map(b=>b.pressed);if(p.buttons.some(b=>b.pressed)||Math.abs(ax)>dz||Math.abs(ay)>dz)gpBig(true)}
requestAnimationFrame(gpLoop);

/* 패드 점검 화면: 주소 끝에 ?pad=1 — 패드 이름·방식·스틱 값·눌린 버튼을 화면 위에 표시 */
const GPD_DIAG=/[?&]pad=1/.test(location.search);
function gpDiag(p){if(!GPD_DIAG)return;let e=$('gpDiag');if(!e){e=document.createElement('div');e.id='gpDiag';e.style.cssText='position:fixed;left:8px;top:8px;z-index:99999;background:#000c;color:#9fffe6;font:14px monospace;padding:8px 10px;border:1px solid #9fffe6;border-radius:8px;white-space:pre;pointer-events:none';document.body.append(e)}
  const pr=p.buttons.map((b,i)=>b.pressed?i:null).filter(x=>x!==null);e.textContent=`🎮 ${p.id.slice(0,48)}\nmapping: ${p.mapping||'(none)'}  axes: ${p.axes.length}  buttons: ${p.buttons.length}\nstick: ${(p.axes[0]||0).toFixed(2)}, ${(p.axes[1]||0).toFixed(2)}${p.axes.length>=8?`  hat: ${p.axes[6].toFixed(1)}, ${p.axes[7].toFixed(1)}`:''}\npressed: ${pr.join(' ')||'-'}  mode: ${mode}`}
if(GPD_DIAG)setInterval(()=>{if(!gpPad()){let e=$('gpDiag');if(!e){e=document.createElement('div');e.id='gpDiag';e.style.cssText='position:fixed;left:8px;top:8px;z-index:99999;background:#000c;color:#ffb3a0;font:14px monospace;padding:8px 10px;border:1px solid #ffb3a0;border-radius:8px;pointer-events:none';document.body.append(e)}e.textContent=L('🎮 패드가 아직 안 보여요 · 패드 버튼을 아무거나 눌러 보세요','🎮 No gamepad yet · press any button on the pad')}},500);
/* 설정 화면에 '게임패드' 칸: 연결 상태 · 패드 점검 화면 켜기 · 조작법 */
function gpSetBox(){try{const pop=$('pop');if(mode==='settings'&&$('dlg').open&&pop&&!pop.querySelector('.gpset')){const box=document.createElement('div');box.className='gpset rpbar';const p=gpPad();
    box.innerHTML=`<b>🎮 ${L('게임패드','Gamepad')}</b> · ${p?`<span style="color:#6dffb0">${L('연결됨','connected')}</span> <small>${gwEsc(p.id.slice(0,40))}</small>`:`<span style="color:#ffb3a0">${L('안 보임','not detected')}</span> <small>${L('패드를 연결한 뒤 버튼을 아무거나 한 번 눌러 주세요','connect the pad, then press any button')}</small>`}<br><small>${L('스틱/방향: 이동·메뉴 이동 · A(✕): 선택 · B(○): 뒤로 · START: 일시정지 · 따로 켤 필요 없이 자동으로 됩니다','Stick/D-pad: move & menus · A: select · B: back · START: pause · works automatically')}</small>`;
    pop.prepend(box);const row=document.createElement('div');row.className='zjnav';box.append(row);button(row,'🔍 '+L('패드 점검 화면 열기','Open pad check'),()=>{location.href=location.pathname+'?pad=1'})}}catch(e){console.error(e)}}
setInterval(gpSetBox,400);
/* 소리 켜기: 원래는 화면을 누를 때만 소리가 켜졌음 → TV 리모컨·키보드 버튼으로도 켜지게 */
addEventListener('keydown',()=>{try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended'&&!audioHold)ac.resume().catch(()=>{});try{sfxLoad()}catch{}try{if(typeof MEL!=='undefined'&&MEL.paused&&typeof musicSync==='function'){musicRetry=0;musicWait=false;musicSync()}}catch{}}catch{}},{capture:true});
/* 패드만 쓰는 경우: 브라우저 규칙상 패드 버튼만으로는 소리를 켤 수 없음 → 안내 */
setInterval(()=>{try{if(gpPad()&&!P.mute&&(!ac||ac.state!=='running')&&!GPD.sndTip){GPD.sndTip=1;gpToast(L('🔈 소리를 켜려면 화면을 한 번 클릭하거나 키보드·리모컨 버튼을 한 번 눌러 주세요','🔈 To turn sound on, click the screen once or press a keyboard/remote key once'))}}catch{}},2000);

/* ---- 패드 버튼 안내 + 큰 화면(TV) 모드 ---- */
const GPD_MAP=[['A (✕)',L('선택','Select')],['B (○)',L('뒤로 / 닫기','Back / close')],['X (□)',L('💣 폭탄','💣 Grenade')],['Y (△)',L('🗺 지도','🗺 Map')],['START',L('⏸ 일시정지','⏸ Pause')],['SELECT',L('🗺 지도','🗺 Map')],[L('스틱 / 방향','Stick / D-pad'),L('이동 · 메뉴 이동','Move · menus')]];
function gpMapHtml(){return '<table class="rptab">'+GPD_MAP.map(([k,v])=>`<tr><td><b>${k}</b></td><td>${v}</td></tr>`).join('')+'</table>'}
function gpBigPref(){try{return localStorage.getItem('rift.tvbig')||'auto'}catch{return 'auto'}}
function gpBig(fromPad){const pref=gpBigPref();const on=pref==='on'||(pref==='auto'&&(fromPad||document.body.classList.contains('padmode')));document.body.classList.toggle('padmode',on)}
{const s=document.createElement('style');s.textContent=`body.padmode dialog{zoom:1.55;max-width:min(760px,62vw);max-height:62vh}body.padmode .gpfocus{outline-width:4px!important}body.padmode #gpToast{zoom:1.5}`;document.head.append(s)}
gpBig(false);
/* 게임이 시작될 때 패드가 있으면 버튼 안내를 잠깐 보여 줌 (한 판에 한 번) */
setInterval(()=>{try{if(mode==='play'&&gpPad()&&R&&!R.gpTip){R.gpTip=1;gpToast(L('🎮 X 폭탄 · Y 지도 · START 일시정지 · B 뒤로','🎮 X grenade · Y map · START pause · B back'))}}catch{}},1000);
/* 설정 칸에 버튼 표 + 큰 화면 모드 선택 */
setInterval(()=>{try{const box=document.querySelector('#pop .gpset');if(!box||box.querySelector('.gpmap'))return;const w=document.createElement('div');w.className='gpmap';w.innerHTML=`<small>${L('패드 버튼','Pad buttons')}</small>`+gpMapHtml();box.append(w);
  const row=document.createElement('div');row.className='zjnav';box.append(row);const lab={auto:L('큰 화면: 패드 쓰면 자동','Big UI: auto with pad'),on:L('큰 화면: 항상 켜기','Big UI: always on'),off:L('큰 화면: 끄기','Big UI: off')};const nx={auto:'on',on:'off',off:'auto'};
  const b=button(row,'🔍 '+lab[gpBigPref()],()=>{const v=nx[gpBigPref()];try{localStorage.setItem('rift.tvbig',v)}catch{}b.textContent='🔍 '+lab[v];gpBig(!!gpPad())})}catch{}},500);
