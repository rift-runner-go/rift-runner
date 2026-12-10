/* ===== ZZ: 디자인 정리 (피드백 반영) =====
   1) 소리: '소리 ON / 음악 ON' 두 버튼 → 스피커 버튼 하나 + 음량 막대 2개 (배경음악 · 효과음)
   2) 가이드 영상이 재생되는 동안 배경음악 자동 정지
   3) 위쪽 메뉴 정리: 아이콘 묶음(소리·언어·설정) + 한 줄 메뉴(휴대폰은 옆으로 밀기) · 이모지 대신 선 아이콘 · 빌드 번호/시세는 맨 아래로
   4) 휴대폰에서 글자 잘림/넘침 수정 */
/* ---------- 음량 엔진 ---------- */
const ZZV=(()=>{let o={m:1,s:1};try{const j=JSON.parse(localStorage.getItem('rift.vol')||'null');if(j&&j.m>=0&&j.m<=1&&j.s>=0&&j.s<=1)o=j}catch{}return o})();
let zzHold=false;const zzAud=new Set(),zzCtx=new Set();
const zzVolD=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'volume');
function zzApplyA(a){try{zzVolD.set.call(a,Math.max(0,Math.min(1,(a._bv==null?1:a._bv)*ZZV.m*(zzHold?0:1))))}catch{}}
function zzReg(a){try{if(!a||a._zz||!(a instanceof HTMLAudioElement))return a;a._zz=1;a._bv=zzVolD.get.call(a);Object.defineProperty(a,'volume',{configurable:true,get(){return this._bv},set(v){this._bv=Math.max(0,Math.min(1,+v||0));zzApplyA(this)}});zzAud.add(a);zzApplyA(a)}catch{}return a}
{const A0=window.Audio;const A1=function(src){return zzReg(src===undefined?new A0():new A0(src))};A1.prototype=A0.prototype;window.Audio=A1;
  try{if(typeof MEL!=='undefined')zzReg(MEL)}catch{}try{if(typeof music!=='undefined'&&music)zzReg(music)}catch{}
  const c0=AudioNode.prototype.connect;AudioNode.prototype.connect=function(dest,...r){try{const cx=this.context;if(dest===cx.destination&&!this._zzMaster){if(!cx._zzg){cx._zzg=cx.createGain();cx._zzg._zzMaster=true;cx._zzg.gain.value=ZZV.s;c0.call(cx._zzg,cx.destination);zzCtx.add(cx)}return c0.call(this,cx._zzg,...r)}}catch{}return c0.call(this,dest,...r)}}
function zzVolApply(){for(const a of zzAud)zzApplyA(a);for(const cx of zzCtx){try{cx._zzg.gain.value=ZZV.s}catch{}}try{localStorage.setItem('rift.vol',JSON.stringify(ZZV))}catch{}zzSndPaint()}
/* 예전 ON/OFF 설정 옮기기: 음악 OFF → 음악 음량 0 */
try{if(typeof musicOff!=='undefined'&&musicOff){ZZV.m=0;$('music').click();localStorage.setItem('rift.vol',JSON.stringify(ZZV))}}catch{}
setInterval(()=>{try{if(typeof music!=='undefined'&&music&&!music._zz)zzReg(music)}catch{}},1500);
/* ---------- 가이드 영상 재생 중에는 배경음악 멈춤 ---------- */
setInterval(()=>{let on=false;try{document.querySelectorAll('video.zjv').forEach(v=>{if(!v.paused&&!v.ended&&document.body.contains(v))on=true})}catch{}if(on!==zzHold){zzHold=on;for(const a of zzAud)zzApplyA(a)}},300);
document.addEventListener('play',e=>{try{if(e.target&&e.target.classList&&e.target.classList.contains('zjv')){zzHold=true;for(const a of zzAud)zzApplyA(a)}}catch{}},true);
/* ---------- 아이콘 (선 아이콘, 한 벌) ---------- */
const ZZI={snd:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/>',note:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',fx:'<path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  play:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l5-2.8-5-2.8z"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',gift:'<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M3 7h18v3H3zM12 7v13M12 7c-1.5-3-5-3.5-5-1s3 1 5 1zm0 0c1.5-3 5-3.5 5-1s-3 1-5 1z"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>',tool:'<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5l3 3 5.7-5.7a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'};
const zzSvg=(k,s=18)=>`<svg class="zzi" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ZZI[k]}</svg>`;
{const s=document.createElement('style');s.textContent=`
#sound,#music{display:none!important}
header{display:flex!important;flex-direction:column;align-items:stretch!important;gap:10px}
header h1{min-width:0;width:100%;flex-wrap:nowrap!important}.zzicons{margin-left:auto;display:flex;gap:8px;align-items:center;letter-spacing:0}
.hctl{margin:0!important;justify-content:flex-start!important;gap:8px!important;padding:6px;border-radius:14px;background:#0a1424cc;border:1px solid #1f3352}
.hctl>button,.zzicons>button{display:inline-flex!important;align-items:center;gap:7px;height:38px;min-height:38px!important;padding:0 14px!important;border-radius:11px!important;font:600 13.5px/1 Pretendard,system-ui,sans-serif!important;letter-spacing:-.1px;white-space:nowrap;flex:0 0 auto;background:#111f36;border:1px solid #27405f;color:#dbe7fb;box-shadow:none;transition:background .15s,border-color .15s,transform .1s}
.hctl>button:hover,.zzicons>button:hover{background:#17294a;border-color:#4a6fa5}.hctl>button:active,.zzicons>button:active{transform:scale(.96)}
.zzicons>button{width:38px;padding:0!important;justify-content:center;border-radius:50%!important}.zzicons>#lang{width:auto;padding:0 12px!important;border-radius:19px!important;font-size:12.5px!important}
.zzicons>#settings,.zzicons>.zzfs{font-size:0!important;gap:0!important;overflow:hidden;display:inline-grid!important;place-items:center;line-height:0!important;box-shadow:none!important;animation:none!important}.zzicons>#settings,.zzicons>.zzfs{position:relative!important}.zzicons>#fsbtn.zzfs{position:relative!important;width:38px!important;min-width:0!important;height:38px!important;padding:0!important;border-radius:50%!important;opacity:1!important;background:#111f36!important;border:1px solid #27405f!important;top:auto!important}@media(max-width:720px){.zzicons>#fsbtn.zzfs{width:36px!important;height:36px!important}}.zzicons>#settings::before,.zzicons>.zzfs::before{position:absolute;inset:0;margin:auto}.zzicons>.zzfs>*{display:none!important}.zzicons>#settings::before,.zzicons>.zzfs::before{content:"";width:18px;height:18px;background:currentColor;-webkit-mask:var(--zzgear) center/contain no-repeat;mask:var(--zzgear) center/contain no-repeat}.zzicons>.zzfs::before{-webkit-mask-image:var(--zzfull);mask-image:var(--zzfull)}
#gtopGuide{border-color:#caa24a!important;color:#ffe7a6!important}#gtopFaucet{border-color:#2f8f80!important;color:#bdf7ea!important}#gtopCoupon{border-color:#a8588a!important;color:#ffd3ea!important}#gtopAdmin{border-color:#b24b4b!important;color:#ffcaca!important}
.zzi{flex:0 0 auto;display:block}
@media(max-width:720px){.hctl{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent);padding-right:28px}.hctl::-webkit-scrollbar{display:none}
  header h1{font-size:18px!important;letter-spacing:1px!important;white-space:nowrap;gap:8px!important}header h1>a{display:none!important}header{max-width:100vw;box-sizing:border-box}.hctl{max-width:100%;box-sizing:border-box}
  #golaunch button.lgo{gap:10px;padding:10px 14px 10px 10px}#golaunch button.lgo b,#golaunch button.lgo strong{font-size:17px!important}#golaunch button.lgo img{width:56px!important;height:auto}.zzicons{gap:6px}.zzicons>button{height:36px;min-height:36px!important;width:36px}.zzicons>#lang{padding:0 10px!important;font-size:12px!important}}
/* 배경: 게임 속 성운 그림을 깔고, 겹겹이 빛나는 테두리는 걷어냄 */
html{background:#060a14}body{background:transparent!important}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,#060a1433 0,#060a1480 38%,#060a14eb 78%,#060a14 100%),url(https://d8j0ntlcm91z4.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/hf_20261210_023130_f92ba9a8-68f9-41d7-95f6-d6dba7a1e454_min.webp) 78% top/cover no-repeat,url(./assets/sprites/bg3/bg3_hfbg1.jpg) center top/560px auto}
#home>section,#home>#hub{background:transparent!important;border:0!important;box-shadow:none!important;padding-left:0!important;padding-right:0!important}
#hero{background:#0a1222b8!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid #ffffff1f!important;box-shadow:0 20px 50px #0008!important;border-radius:22px!important;padding:18px!important}
#golaunch{background:none!important}#golaunch button.lgo{box-shadow:0 10px 28px #0008!important;border-color:#58d8c4!important}
#launch button,#home .card,#home .scard{box-shadow:none!important}
#launch button{background:#0e1829e6!important;border:1px solid #ffffff14!important}
#zxpre{background:#12100ae6!important;border:1.5px solid #d9b65a!important;box-shadow:none!important}#zxpre .zxr{background:#0c1422!important}#zxpre .zxr.cur{background:#241d0a!important}
#zxpre,#zxpre *{word-break:keep-all}#zxpre .zxt small{line-height:1.45;text-wrap:balance}
.hctl{background:#0a1220b3!important;border-color:#ffffff14!important;backdrop-filter:blur(6px)}
/* 칸·버튼: 네이비 단색 대신 그린 선체 판 질감(청동빛) + 출격 버튼은 격납고 그림 */
:root{--zztex:url(https://d8j0ntlcm91z4.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/hf_20261210_025828_38919179-0c72-457f-ab1c-bca2fb149969_min.webp);--zzbay:url(https://d8j0ntlcm91z4.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/hf_20261210_025919_c56af191-6517-41a2-a9f2-47569cc2b9dd_min.webp)}
#hero{background:linear-gradient(180deg,#17120dd9,#120e0aeb),var(--zztex) center/520px #171310!important;border:1px solid #a8844a66!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
#launch button,#home .card:not(.sel),#hullInfo,.hub-more,#home .rpbar,#zzsnd,.hctl{background:linear-gradient(180deg,#1d1711e0,#15100cf2),var(--zztex) center/360px #1a1511!important;border:1px solid #8f6f3e59!important;backdrop-filter:none!important}
#launch button:hover,#home .card:not(.sel):hover{border-color:#d9b65a!important;filter:brightness(1.12)}
#launch button .tic{background:#0d0a07!important;border:1px solid #a8844a55!important;border-radius:11px}
#home .card.sel{background:linear-gradient(180deg,#0f3b36e6,#0b2a27f2),var(--zztex) center/360px!important;border-color:#58d8c4!important}
#golaunch button.lgo{background:linear-gradient(90deg,#0c0a08f2 0,#0c0a08b3 42%,#0c0a0826 78%,#0c0a0800 100%),var(--zzbay) right center/cover #15100c!important;border:1px solid #e0b25a!important;box-shadow:0 10px 28px #0009,0 0 0 1px #00000066 inset!important;animation:none!important;min-height:96px!important}
#golaunch button.lgo b,#golaunch button.lgo strong{text-shadow:0 2px 6px #000}
#zxpre{background:linear-gradient(180deg,#1f180ee6,#17110af2),var(--zztex) center/360px #1a1511!important}#zxpre .zxr{background:#0f0c09d9!important;border-color:#8f6f3e59!important}#zxpre .zxr.cur{background:#2a200cd9!important}
.hctl>button,.zzicons>button,.zzicons>#fsbtn.zzfs{background:#1b1611!important;border-color:#8f6f3e66!important;color:#f1e7d6!important}.hctl>button:hover,.zzicons>button:hover{background:#2a2118!important;border-color:#d9b65a!important}
#wtop{background:#241a2e!important}#zzsnd .zzib,#zzsnd .zzall{background:#0f0c09!important;border-color:#8f6f3e59!important}#zzsnd input[type=range]{background:linear-gradient(90deg,var(--c) 0,var(--c) var(--p),#3a2f22 var(--p),#3a2f22 100%)!important}
dialog,#dlg{background:linear-gradient(180deg,#1b1510f2,#120e0afa),var(--zztex) center/420px #17120e!important;border:1px solid #a8844a80!important}
#home h2,#home h3{color:#f3e6c8}
/* 기체 카드: 밝은 판 + 기체 뒤에 조명 + 글자 또렷하게 */
#ships .card:not(.sel){background:linear-gradient(180deg,#4a3b2aeb,#33281cf5),var(--zztex) center/360px #3a2e21!important;border:1px solid #c29a5599!important;opacity:1!important;filter:none!important}
#ships .card .icon{width:58px!important;height:58px!important;background:radial-gradient(circle at 50% 45%,#8d7a5e 0,#4a3c2b 55%,#241c13 100%)!important;border:1px solid #d9b65a66;border-radius:12px!important;box-shadow:inset 0 0 10px #0008,0 3px 8px #0008;filter:drop-shadow(0 0 0 #000)}
#ships .card.sel .icon{background:radial-gradient(circle at 50% 45%,#7fe6d2 0,#1f6a5e 55%,#0b2a27 100%)!important;border-color:#8ff5e2aa}
#ships .card b{color:#fff!important;text-shadow:0 1px 3px #000c}#ships .card small{color:#efe3cb!important;opacity:1!important}#ships .card .hstat{color:#ffd98a!important;font-weight:700}
#ships .card:disabled,#ships .card.locked{opacity:1!important}#ships .card:disabled .icon,#ships .card.locked .icon{filter:saturate(.55) brightness(.85)}
#ships .card .hwp{background:#00000059;border-radius:8px;padding:2px}
#hullInfo{background:linear-gradient(180deg,#3a2e21eb,#2a2118f5),var(--zztex) center/360px #2f251a!important;color:#fff}
/* 음량 패널 */
#zzsnd{position:fixed;z-index:9000;width:min(300px,calc(100vw - 24px));padding:16px 16px 12px;border-radius:18px;background:linear-gradient(160deg,#14233f,#0b1426);border:1px solid #35507c;box-shadow:0 18px 50px #000a,0 0 0 1px #ffffff08 inset;color:#e6efff;font-family:Pretendard,system-ui,sans-serif}
#zzsnd h4{margin:0 0 12px;font-size:14px;font-weight:700;letter-spacing:.2px;color:#9fb6da}
#zzsnd .zzrow{display:grid;grid-template-columns:40px 1fr 40px;align-items:center;gap:10px;margin:0 0 14px}
#zzsnd .zzib{width:40px;height:40px;border-radius:12px;border:1px solid #2c4468;background:#0e1b31;color:#cfe0fb;display:flex;align-items:center;justify-content:center;padding:0;margin:0;min-height:0}
#zzsnd .zzib.off{color:#ff8f8f;border-color:#6b3540;background:#2a1218}
#zzsnd .zzlab{display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:7px}#zzsnd .zzlab i{font-style:normal;color:#8fa6c8;font-variant-numeric:tabular-nums}
#zzsnd .zzpct{text-align:right;font-size:13px;color:#9fb6da;font-variant-numeric:tabular-nums}
#zzsnd input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:8px;margin:0;padding:0;border:0;background:linear-gradient(90deg,var(--c) 0,var(--c) var(--p),#22344f var(--p),#22344f 100%);outline:none;cursor:pointer}
#zzsnd input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;border:3px solid var(--c);box-shadow:0 2px 8px #0008}
#zzsnd input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid var(--c)}
#zzsnd .zzall{width:100%;height:40px;border-radius:12px;border:1px solid #2c4468;background:#0e1b31;color:#dbe7fb;font:600 13.5px Pretendard,system-ui;display:flex;align-items:center;justify-content:center;gap:8px;margin:0}
#zzsnd .zzall.off{background:#3a1820;border-color:#8a3d4a;color:#ffd0d0}
#zzSndBtn.off{color:#ff8f8f!important;border-color:#6b3540!important}
/* 맨 아래 작은 정보줄 */
#zzfoot{margin:18px auto 8px;display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:center;align-items:center;font-size:11.5px;color:#5f7391;opacity:.9}#zzfoot>*{margin:0!important}
/* 휴대폰 글자 잘림/넘침 */
.hulls .card>.shipgo{width:auto!important;flex:none!important;box-sizing:border-box}
.hulls .card{overflow:hidden}.hulls .card b,.hulls .card small{overflow-wrap:anywhere;word-break:keep-all}
#home small{overflow-wrap:anywhere}#launch button .tt{min-width:0}#launch button .tt b,#launch button .tt small,.pwa,.pwa *{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;word-break:keep-all;max-width:none}#launch button .tt small{display:block}.pwa{height:auto!important;line-height:1.3!important;padding-top:8px!important;padding-bottom:8px!important}#launch button small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.25}
@media(max-width:720px){#zxpre .zxh{flex-direction:column;align-items:flex-start;gap:2px}#zxpre .zxr{padding:11px 12px;font-size:14.5px}
  #home .card small,#home [class*=zone] small,#home [class*=stage] small{white-space:normal!important;text-overflow:clip!important;overflow:visible!important;-webkit-line-clamp:unset!important;display:block}
  #home .scard .sname small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.25}#ships.hulls{-webkit-mask-image:linear-gradient(180deg,#000 86%,transparent);mask-image:linear-gradient(180deg,#000 86%,transparent);padding-bottom:26px}
  .hub-more{font-size:14px!important;line-height:1.4;white-space:normal}.zwnote{line-height:1.9}
  #launch button{white-space:normal!important}#launch button b,#launch button small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}}
`;document.head.append(s);document.documentElement.style.setProperty('--zzgear',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round'>${ZZI.gear}</svg>`)}")`);document.documentElement.style.setProperty('--zzfull',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'/></svg>`)}")`)}
/* ---------- 음량 패널 ---------- */
const zzAllMute=()=>{try{return !!P.mute}catch{return false}};
function zzSndPaint(){const b=$('zzSndBtn');if(b){const off=zzAllMute()||(ZZV.m===0&&ZZV.s===0);b.classList.toggle('off',off);b.innerHTML=zzSvg(off?'mute':'snd',19);b.title=L('소리 설정','Sound')}
  const p=$('zzsnd');if(!p)return;for(const k of ['m','s']){const r=p.querySelector(`[data-k=${k}]`);if(!r)continue;const v=Math.round(ZZV[k]*100);const i=r.querySelector('input');if(document.activeElement!==i)i.value=v;i.style.setProperty('--p',v+'%');r.querySelector('.zzpct').textContent=v;const ib=r.querySelector('.zzib');ib.classList.toggle('off',v===0);ib.innerHTML=v===0?zzSvg('mute'):zzSvg(k==='m'?'note':'fx')}
  const a=p.querySelector('.zzall');a.classList.toggle('off',zzAllMute());a.innerHTML=zzSvg(zzAllMute()?'mute':'snd')+(zzAllMute()?L('전체 음소거 중 · 눌러서 켜기','All muted · tap to unmute'):L('전체 음소거','Mute all'))}
let zzPrev={m:.7,s:.7};
function zzSndOpen(){let p=$('zzsnd');if(p){p.remove();return}p=document.createElement('div');p.id='zzsnd';
  const row=(k,lab,c)=>`<div class="zzrow" data-k="${k}" style="--c:${c}"><button type="button" class="zzib"></button><div><div class="zzlab"><span>${lab}</span></div><input type="range" min="0" max="100" step="1"></div><div class="zzpct"></div></div>`;
  p.innerHTML=`<h4>${L('소리 설정','Sound')}</h4>${row('m',L('배경음악','Music'),'#7c9cff')}${row('s',L('효과음','Sound effects'),'#4ff0d0')}<button type="button" class="zzall"></button>`;document.body.append(p);
  const b=$('zzSndBtn').getBoundingClientRect();p.style.top=Math.min(innerHeight-p.offsetHeight-8,b.bottom+8)+'px';p.style.left=Math.max(12,Math.min(innerWidth-p.offsetWidth-12,b.right-p.offsetWidth))+'px';
  for(const k of ['m','s']){const r=p.querySelector(`[data-k=${k}]`),i=r.querySelector('input');i.value=Math.round(ZZV[k]*100);
    i.oninput=()=>{ZZV[k]=i.value/100;if(ZZV[k]>0&&zzAllMute())$('sound').click();zzVolApply();try{musicSync()}catch{}};
    i.onchange=()=>{if(k==='s'){try{sfx('coin')}catch{}}};
    r.querySelector('.zzib').onclick=()=>{if(ZZV[k]>0){zzPrev[k]=ZZV[k];ZZV[k]=0}else ZZV[k]=zzPrev[k]||.7;zzVolApply()}}
  p.querySelector('.zzall').onclick=()=>{$('sound').click();zzSndPaint()};zzSndPaint();
  setTimeout(()=>{const off=e=>{if(!p.contains(e.target)&&e.target.closest('#zzSndBtn')==null){p.remove();document.removeEventListener('pointerdown',off,true)}};document.addEventListener('pointerdown',off,true)},0)}
/* ---------- 위쪽 메뉴 정리 ---------- */
function zzTop(){try{const hd=document.querySelector('header'),g=hd&&hd.querySelector('.hctl');if(!g)return;let ic=hd.querySelector('.zzicons');const h1=hd.querySelector('h1');if(!ic){ic=document.createElement('div');ic.className='zzicons'}if(h1&&ic.parentElement!==h1)h1.append(ic);
  if(!$('zzSndBtn')){const b=document.createElement('button');b.id='zzSndBtn';b.type='button';b.setAttribute('aria-label','Sound');b.onclick=zzSndOpen;ic.prepend(b)}
  for(const id of ['sound','music','lang','settings']){const e=$(id);if(e&&e.parentElement!==ic)ic.append(e)}{const f=$('fsbtn');if(f&&f.parentElement===ic){f.classList.add('zzfs');if(f.nextElementSibling!==$('lang'))ic.insertBefore(f,$('lang'))}}
  for(const e of [...g.children])if(/전체|Full/.test(e.textContent)&&e.id!=='gtopGuide'&&e.textContent.trim().length<8&&e.parentElement!==ic){e.classList.add('zzfs');ic.insertBefore(e,$('lang'))}
  const set=(id,k,ko,en)=>{const e=$(id);if(e){const lab=L(ko,en);if(!e.querySelector('.zzi')||e.dataset.zz!==lab){e.dataset.zz=lab;e.innerHTML=zzSvg(k,17)+`<span>${lab}</span>`}}};
  set('gtopGuide','play','가이드','Guide');set('gtopFaucet','drop','테스트 GNOT','Test GNOT');set('gtopCoupon','gift','쿠폰 교환','Coupons');set('gtopAdmin','tool','관리자','Admin');if(!(typeof zfPC==='function'&&zfPC()))set('mobile','phone',/PC|데스크|Desktop/i.test(($('mobile')||{}).textContent||'')?'PC 버전':'모바일 버전',/PC|데스크|Desktop/i.test(($('mobile')||{}).textContent||'')?'Desktop':'Mobile');
  const order=['wtop','gtop','ptop','otop','gtopGuide','gtopFaucet','gtopCoupon','gtopAdmin','mobile'];let prev=null;for(const id of order){const e=$(id);if(!e||e.parentElement!==g)continue;if(prev?prev.nextElementSibling!==e:g.firstElementChild!==e)prev?prev.after(e):g.prepend(e);prev=e}
  zzSndPaint();
  /* 메뉴 칸 설명: ' · ' 와 보상(+숫자) 앞에서 줄을 나눔 */
  for(const sm of document.querySelectorAll('#launch button:not(.zdrank) .tt small')){if(sm.querySelector('br'))continue;const t=sm.textContent.replace(/^\s*·\s*/,'').trim();const parts=t.split(/\s·\s|\s(?=\+\d)/).filter(Boolean);if(parts.length>1)sm.innerHTML=parts.map(x=>gwEsc(x)).join('<br>')}
  /* 빌드 번호 · 시세는 맨 아래 작은 줄로 */
  const h=$('home');if(h){let f=$('zzfoot');if(!f){f=document.createElement('div');f.id='zzfoot'}if(f.parentElement!==h||h.lastElementChild!==f)h.append(f);
    const px=$('gnotpx');const pxw=px&&(px.closest('a')||px);if(pxw&&pxw.parentElement!==f)f.append(pxw);
    for(const e of document.querySelectorAll('body small,body p,body div')){if(e.children.length<3&&/GNOLAND FRONT/.test(e.textContent)&&e.textContent.length<90&&!f.contains(e)){f.append(e);break}}}}catch(e){console.error(e)}}
{const base=home;home=function(...a){const r=base(...a);try{zzTop()}catch{}return r}}
setInterval(()=>{try{if(mode==='home')zzTop()}catch{}},2000);setTimeout(zzTop,600);
/* ---------- 보스 추격: 플레이어가 보스에게서 너무 멀리 달아나면 화면이 텅 비는 문제 ---------- */
let zzFar=0;setInterval(()=>{try{const r=R;if(!r||mode!=='play'||(typeof RR!=='undefined'&&RR.on)){zzFar=0;return}const b=r.foes&&r.foes.find(e=>e.b&&e.role==='boss'&&e.hp>0);if(!b){zzFar=0;return}
  const d=Math.hypot(b.x-r.p.x,b.y-r.p.y);if(d<1300){zzFar=0;return}if(++zzFar<8)return;zzFar=0;const a=Math.atan2(b.y-r.p.y,b.x-r.p.x);b.x=r.p.x+Math.cos(a)*720;b.y=r.p.y+Math.sin(a)*720;r.notice=L('⚠ 보스가 추격해 왔습니다!','⚠ The boss has caught up!');r.until=r.t+3;try{sfx('bossWarn')}catch{}}catch{}},1000);
