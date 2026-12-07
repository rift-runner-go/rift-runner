/* ===== Z9: 배경음악 — 격납고(홈)는 사용자 음악 'stage5 boss'를 낮게 · 휴대폰 재생 보강 =====
   휴대폰 브라우저(특히 아이폰)는 '손가락으로 누른 순간'에 재생을 시작한 오디오만 이후에도 자유롭게 재생시킨다.
   그래서 모든 배경음악을 오디오 요소 하나(MEL)로 돌리고, 누를 때마다 그 요소를 깨운다. 한 번 깨어난 요소는 곡을 바꿔도 계속 재생된다. */
const MEL=new Audio();MEL.preload='auto';MEL.loop=true;MEL.setAttribute('playsinline','');let MEL_K='';
MEL.addEventListener('error',()=>{if(MEL_K)MUSIC_BAD[MEL_K]=1});
const HANGAR_SRC=()=>MUSIC_MAP.boss5||'./assets/music/stage5_boss.mp3';
TRACK_VOL.hangar=.32;
track=function(k){const url=k==='hangar'?HANGAR_SRC():(MUSIC_MAP[k]||(k==='mining'?ART.music:AUD.music[k]));if(MEL_K!==k){MEL_K=k;try{MEL.pause()}catch{}MEL.src=url;MEL.loop=true}MEL.volume=TRACK_VOL[k]??(MUSIC_MAP[k]?.6:.25);try{MEL.playbackRate=1}catch{}TRACKS[k]=MEL;return MEL};
try{music.pause()}catch{}music=MEL;musicKey='';
const HANGAR_MODES=['home','shop'];
const hangarWant=()=>HANGAR_MODES.includes(mode)&&!musicOff&&!P.mute&&!audioHold&&!document.hidden;
{const base=musicSync;musicSync=function(...a){
  if(HANGAR_MODES.includes(mode)){if(hangarWant()){if(musicKey!=='hangar'){music=track('hangar');musicKey='hangar';try{music.currentTime=0}catch{}musicWait=false}
      if(music.paused&&!musicWait&&performance.now()>musicRetry){musicWait=true;music.play().then(()=>{musicWait=false},()=>{musicWait=false;musicRetry=performance.now()+1500})}}
    else if(!music.paused)music.pause();return}
  if(musicKey==='hangar'){try{music.pause()}catch{}musicKey=''}
  return base(...a)}}
/* 누르는 순간에 바로 재생 (휴대폰 자동재생 제한 대응) */
function melKick(){try{if(document.hidden)return;
  if(HANGAR_MODES.includes(mode)&&audioHold){audioHold=false;try{if(ac&&ac.state==='suspended')ac.resume().catch(()=>{})}catch{}}
  if(hangarWant()){if(musicKey!=='hangar'){music=track('hangar');musicKey='hangar'}if(music.paused){musicWait=false;musicRetry=0;music.play().catch(()=>{})}return}
  if(MEL.paused&&!MEL_K){/* 아직 곡이 없으면 소리 없이 한 번 깨워 둔다 */MEL.muted=true;MEL.src=HANGAR_SRC();MEL_K='hangar';MEL.play().then(()=>{MEL.pause();MEL.muted=false},()=>{MEL.muted=false})}}catch{}}
for(const ev of ['pointerdown','touchend','click','keydown'])document.addEventListener(ev,melKick,true);
