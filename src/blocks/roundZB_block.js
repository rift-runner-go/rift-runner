/* ===== ZB: 상단 '휴대폰 연결' 버튼 · 휴대폰 제목 잘림 · 기체 카드 중앙 정렬 · 시작 무기 탄 궤적 미리보기 ===== */
function ptopPaint(){const w=$('wtop');if(!w)return;let b=$('ptop');if(!V2ON){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='ptop';b.type='button';b.onclick=()=>passUI();w.after(b)}
  const on=!!(window.adena&&window.adena.__phone&&PK);b.classList.toggle('on',on);b.innerHTML=on?L('📱 휴대폰 연결됨','📱 Phone connected'):L('📱 휴대폰으로 연결','📱 Connect phone')}
home=(base=>function(...a){const res=base(...a);try{ptopPaint();if(V2ON){const t=$('home').querySelector('.passt small');if(t)t.innerHTML='<i class="sep"> · </i>'+(window.adena&&window.adena.__phone&&PK?L(`연결됨 ${shortA(PK.owner)}`,`connected ${shortA(PK.owner)}`):L('휴대폰으로 연결하기','Connect your phone'))}hullWeapons()}catch(err){console.error(err)}return res})(home);
setInterval(()=>{try{if(mode==='home')ptopPaint()}catch{}},1500);
/* ---- 기체 카드: 오른쪽 빈자리에 시작 무기의 실제 탄 그림 ---- */
const HWP_SRC={0:'lance.png',10:'vfx4/vfx4_harp0.png',28:'vfx4/vfx4_flame0.png',1:'vfx4/vfx4_grav1.png',31:'vfx4/vfx4_grav0.png',9:'vfx4/vfx4_chain0.png',2:'vfx4/vfx4_h_nova.png',11:'vfx4/vfx4_sick0.png',30:'vfx4/vfx4_clock0.png',13:'vfx4/vfx4_scat0.png',12:'vfx4/vfx4_cryo0.png',14:'vfx4/vfx4_drone0.png',38:'vfx4/vfx4_h_spin.png',39:'vfx5/vfx5_mis_fly.png',37:'vfx4/vfx4_h_fire.png',29:'vfx4/vfx4_mag0.png'};
function hullWeapons(){const box=$('ships');if(!box)return;[...box.children].forEach((card,i)=>{if(i>=ships.length||card.querySelector('.hwp'))return;const w=fixed[i],src=HWP_SRC[w];
  const el=document.createElement('i');el.className='hwp';el.title=nm(names[w]);el.innerHTML=src?`<img alt="" src="./assets/sprites/${src}">`:icon(w);card.append(el)})}
{const st=document.createElement('style');st.textContent=`
#ptop{display:inline-flex;align-items:center;gap:6px;border:1px solid #3c8f7c;background:linear-gradient(180deg,#123a33,#0a211d);color:#d6fff2;font-weight:800}
#ptop.on{border-color:#3fd8a8}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
main>header>h1{font-size:clamp(18px,5.4vw,38px);max-width:100%;min-width:0}
@media (max-width:520px){main>header>h1{letter-spacing:.06em;row-gap:4px}main>header>h1 .sub{font-size:.68em;margin-left:0}}
#ships.cards.hulls .card{align-items:center}
#ships.cards.hulls .card>span{text-align:left}
@media (max-width:560px){#ships.cards.hulls .card{flex-direction:column;justify-content:center;text-align:center}#ships.cards.hulls .card>span{text-align:center;flex:0 1 auto;width:100%}#ships.cards.hulls .card .icon{margin:0 auto}#ships.cards.hulls .card .selok{margin:2px auto}}
#ships.cards.hulls .card{position:relative!important}
#ships .card .hwp{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:46px;height:46px;display:grid;place-items:center;pointer-events:none;filter:drop-shadow(0 0 6px #6fd0ff55)}
#ships .card .hwp img,#ships .card .hwp .icon,#ships .card .hwp svg{max-width:46px!important;max-height:46px!important;width:auto!important;height:auto!important;padding:0!important;margin:0!important;background:none!important;object-fit:contain}
#ships.cards.hulls .card>span{padding-right:50px}
#ships .card:not(.sel):not(.peek) .hwp{opacity:.85}
@media (max-width:560px){#ships .card .hwp{top:12px;right:auto;left:calc(50% + 25px);transform:none;width:24px;height:34px}#ships .card .hwp img,#ships .card .hwp .icon,#ships .card .hwp svg{max-width:24px!important;max-height:34px!important}#ships.cards.hulls .card>span{padding-right:0}}`;document.head.append(st)}
