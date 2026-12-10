/* ===== 2b: 위 메뉴줄 정렬 · 휴대폰에서 "옆으로 넘기면 메뉴가 더 있어요" 표시 · 기체 칸 그림 가운데 ===== */
{const s=document.createElement('style');s.textContent=`
/* PC·태블릿: 메뉴 버튼이 줄을 꽉 채우도록 고르게 늘림 (오른쪽 빈 공간 없앰) */
@media (min-width:721px){header .hctl{flex-wrap:wrap!important;justify-content:stretch!important}header .hctl>*{flex:1 1 auto!important;justify-content:center!important;text-align:center;white-space:nowrap}}
/* 휴대폰: 옆으로 넘기는 메뉴 · 오른쪽 끝에 ›› 버튼 · 처음 한 번 살짝 밀어 보여 줌 */
#z2bmore{position:sticky;right:-6px;z-index:5;display:none;flex:0 0 auto;align-self:stretch;align-items:center;justify-content:center;gap:3px;min-width:64px;margin:-6px -6px -6px auto!important;padding:0 8px 0 18px!important;border:0!important;border-radius:0 14px 14px 0!important;background:linear-gradient(90deg,#15100c00,#15100cf5 30%)!important;color:#ffd76a!important;font:800 12px/1 system-ui!important;cursor:pointer;box-shadow:none!important}
#z2bmore b{font-size:17px;animation:z2bnudge 1.2s ease-in-out infinite}@keyframes z2bnudge{50%{transform:translateX(4px)}}
#z2bmore.on{display:flex}
@media (min-width:721px){#z2bmore{display:none!important}}
@media (max-width:720px){header .hctl{-webkit-mask-image:none!important;mask-image:none!important;padding-right:6px!important}}
/* 기체 칸: 기체 그림 + 무기 표시를 한 덩어리로 가운데 정렬 */
#ships.cards.hulls .card{justify-content:center!important}
/* 버튼 글자가 단어 중간에서 줄바꿈되지 않게 (지갑 연↵결 같은 것 방지) */
body{word-break:keep-all;overflow-wrap:anywhere}
#pop button:not(:has(*)),.zjnav button,.row button{white-space:nowrap}
.zjnav{flex-wrap:wrap!important;gap:6px!important}.zjnav button{flex:1 1 auto!important;margin:0!important;min-width:0}
@media (max-width:480px){.zjnav{flex-wrap:nowrap!important;gap:5px!important}.zjnav button{font-size:13.5px!important;padding:10px 6px!important;letter-spacing:-.2px}}
#zaquick small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.zasafe .zatest{margin:8px 0 0;font-size:13px;color:#cdbf9f}#ships.cards.hulls .card .icon{transform:translateX(-14px)}
#ships .card .hwp{left:calc(50% + 19px)!important}`;document.head.append(s)}
function z2bMore(){try{const g=document.querySelector('header .hctl');if(!g)return;let b=$('z2bmore');
  if(!b){b=document.createElement('button');b.id='z2bmore';b.type='button';b.setAttribute('aria-label',L('메뉴 더 보기','More menu'));b.innerHTML=`${L('더보기','More')}<b>›</b>`;b.onclick=e=>{e.stopPropagation();g.scrollBy({left:Math.max(140,g.clientWidth*.7),behavior:'smooth'})};g.addEventListener('scroll',z2bMore,{passive:true})}
  if(g.lastElementChild!==b)g.append(b);
  const can=g.scrollWidth>g.clientWidth+6&&innerWidth<=720,end=g.scrollLeft+g.clientWidth>=g.scrollWidth-6;b.classList.toggle('on',can&&!end);
  if(can&&g.scrollLeft>20&&!window.z2bNudge){try{localStorage.setItem('rift.menuSwiped','1')}catch{}}}catch{}}
addEventListener('resize',()=>z2bMore());setInterval(()=>{if(mode==='home')z2bMore()},1500);
{const base=home;home=function(...a){const r=base(...a);try{z2bMore()}catch{}return r}}
/* 처음 방문한 휴대폰에서는 메뉴를 한 번 살짝 밀었다 되돌려 옆에 더 있다는 걸 보여 줌 */
setTimeout(()=>{try{const g=document.querySelector('header .hctl');if(!g||g.scrollWidth<=g.clientWidth+6||localStorage.getItem('rift.menuSwiped'))return;window.z2bNudge=true;g.scrollTo({left:90,behavior:'smooth'});setTimeout(()=>g.scrollTo({left:0,behavior:'smooth'}),700);setTimeout(()=>{window.z2bNudge=false;z2bMore()},1500)}catch{}},2500);
