/* ===== Zf: 항상 자동 강화 완성 · PC 전체 화면 버튼 · 패드 모드 메뉴 ===== */
/* 1) "항상 자동"이면 레벨업·완성 보상·보물상자·장비 교체 창도 알아서 처리 (악마의 유혹·미니게임 참가 질문은 그대로 물어봄) */
let zfAutoBusy=0;
setInterval(()=>{try{if(zaAU()!=='all'||!R||(typeof RR!=='undefined'&&RR.on)||R.pactOpen||!$('dlg').open)return;if(performance.now()<zfAutoBusy)return;
  const pop=$('pop');let b=null;
  if(mode==='chest'&&$('jpres')){const rb=pop.querySelector('button');if(rb)b=rb;else{const cv=pop.querySelector('canvas.jpcv');if(cv)['pointerdown','click'].forEach(e=>cv.dispatchEvent(new Event(e,{bubbles:true})))}}
  else if(mode==='chest'||mode==='pick')b=[...pop.querySelectorAll('button.card:not([disabled])')].find(x=>!/슬롯 가득|Slots full/.test(x.textContent))||[...pop.querySelectorAll('button')].find(x=>/골드|Gold|건너뛰기|Skip/.test(x.textContent));
  if(b){zfAutoBusy=performance.now()+250;b.click()}}catch{}},120);
/* 자동으로 고를 때 이미 가진 장비를 먼저 (교체 창이 덜 뜨게) */
{const base=draftOffers;draftOffers=function(c){const o=base(c);try{if(zaAU()!=='off'&&R&&o&&o.length>1&&R.zzAutoNow)o.sort((a,b)=>(R.lv[b]>0)-(R.lv[a]>0))}catch{}return o}}
/* 자동 강화는 '교체 창'이 필요한 새 장비(슬롯 가득)는 고르지 않음 → 교체/그대로 두기 창이 반복해서 뜨던 문제 해결 */
{const base=zaAutoPick;zaAutoPick=function(c){const ok=(c||[]).filter(x=>!x.full);if(!ok.length)return false;if(R)R.zzAutoNow=1;try{return base(ok)}finally{if(R)R.zzAutoNow=0}}}
/* 2) PC: 상단 "모바일 버전" 버튼을 "전체 화면 / 창 모드"로 · 전체 화면일 때는 화면 오른쪽 위에 "창 모드로" 버튼 */
const zfPC=()=>!COARSE&&innerWidth>=700;
function zfFsLabel(){const b=$('mobile');if(!b||!zfPC())return;const on=typeof mobileOn!=='undefined'&&mobileOn;const t=on?L('🗗 창 모드로','🗗 Window mode'):L('⛶ 전체 화면','⛶ Full screen');b.title=t.replace(/^\S+\s/,'');if(!b.textContent.includes(t.replace(/^\S+\s/,''))){b.innerHTML=zzSvg('phone',17).replace(ZZI.phone,on?'<rect x="4" y="6" width="14" height="12" rx="2"/><path d="M8 6V4h12v12h-2"/>':'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')+`<span>${t.replace(/^\S+\s/,'')}</span>`}
  let x=$('zfwin');if(on){if(!x){x=document.createElement('button');x.id='zfwin';x.type='button';x.onclick=()=>{try{setMobile(false)}catch{}setTimeout(zfFsLabel,100)};document.body.append(x)}x.textContent=L('🗗 창 모드로 (ESC)','🗗 Window mode (ESC)')}else if(x)x.remove()}
{const s=document.createElement('style');s.textContent=`#zfwin{position:fixed;top:10px;right:12px;z-index:9500;padding:7px 12px;border-radius:10px;border:1px solid #d9b65a99;background:#1a1410e6;color:#ffe9a8;font:700 13px Pretendard,system-ui;cursor:pointer;opacity:.85}#zfwin:hover{opacity:1}
#gtopPad.on{border-color:#7ff5dc!important;color:#bdf7ea!important}`;document.head.append(s)}
{const base=mobileLabel;mobileLabel=function(...a){const r=base(...a);try{zfFsLabel()}catch{}return r}}
setInterval(()=>{try{zfFsLabel()}catch{}},1000);
/* 3) 메뉴바 🎮 패드 모드 */
function zfPadOpen(){const pads=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean);const on=gpBigPref()==='on';const d=modal('🎮 '+L('패드 모드','Gamepad mode'),pads.length?L(`✅ 연결된 패드: ${pads[0].id.slice(0,40)}`,`✅ Connected: ${pads[0].id.slice(0,40)}`):L('패드를 연결하고 아무 버튼이나 한 번 누르세요. (USB 수신기 · 블루투스)','Connect a pad and press any button once (USB receiver or Bluetooth).'));
  $('pop').insertAdjacentHTML('beforeend',gpMapHtml());const row=document.createElement('div');row.className='zjnav';$('pop').append(row);
  button(row,on?L('패드 모드 끄기','Turn pad mode off'):L('패드 모드 켜기 (큰 화면 · TV용)','Turn pad mode on (big UI for TV)'),()=>{try{localStorage.setItem('rift.tvbig',on?'off':'on')}catch{}gpBig(false);close();home()},'go');button(row,L('닫기','Close'),()=>{close();home()})}
function zfPadBtn(){const g=$('gtopGuide');if(!g)return;let b=$('gtopPad');if(!b){b=document.createElement('button');b.id='gtopPad';b.type='button';b.onclick=zfPadOpen;const m=$('mobile');(m&&m.parentElement===g.parentElement?m:g).after(b)}
  const on=document.body.classList.contains('padmode');b.classList.toggle('on',on);const t=on?L('패드 모드 ON','Pad mode ON'):L('패드 모드','Pad mode');if(b.dataset.zf!==t){b.dataset.zf=t;b.innerHTML=`<svg class="zzi" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.6L14 14h-4l-1 1.6A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4z"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r=".8"/><circle cx="18" cy="13.5" r=".8"/></svg><span>${t}</span>`}}
{const base=home;home=function(...a){const r=base(...a);try{zfPadBtn();zfFsLabel()}catch{}return r}}
setInterval(()=>{try{if(mode==='home')zfPadBtn()}catch{}},2000);
{const base=setMobile;setMobile=function(...a){const r=base(...a);try{zfFsLabel()}catch{}return r}}
document.addEventListener('fullscreenchange',()=>{try{zfFsLabel()}catch{}});
