/* ===== ZB: 상단 '휴대폰 연결' 버튼 · 휴대폰 제목 잘림 · 기체 카드 중앙 정렬 · 시작 무기 탄 궤적 미리보기 ===== */
function ptopPaint(){const w=$('wtop');if(!w)return;let b=$('ptop');if(!V2ON){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='ptop';b.type='button';b.onclick=()=>passUI();w.after(b)}
  const on=!!(window.adena&&window.adena.__phone&&PK);b.classList.toggle('on',on);b.innerHTML=on?L('📱 휴대폰 연결됨','📱 Phone connected'):L('📱 휴대폰으로 연결','📱 Connect phone')}
home=(base=>function(...a){const res=base(...a);try{ptopPaint();if(V2ON){const t=$('home').querySelector('.passt small');if(t)t.innerHTML='<i class="sep"> · </i>'+(window.adena&&window.adena.__phone&&PK?L(`연결됨 ${shortA(PK.owner)}`,`connected ${shortA(PK.owner)}`):L('휴대폰으로 연결하기','Connect your phone'))}hullWeapons()}catch(err){console.error(err)}return res})(home);
setInterval(()=>{try{if(mode==='home')ptopPaint()}catch{}},1500);
/* ---- 기체 카드: 기체 그림 옆에 시작 무기 아이콘 ---- */
function hullWeapons(){const box=$('ships');if(!box)return;[...box.children].forEach((card,i)=>{if(i>=ships.length||card.querySelector('.hwp'))return;const ic=card.querySelector('.icon');if(!ic)return;
  const wrap=document.createElement('span');wrap.className='hpic';ic.replaceWith(wrap);wrap.append(ic);const w=fixed[i];wrap.insertAdjacentHTML('beforeend',`<span class="hwp" title="${nm(names[w])}">${icon(w)}</span>`)})}
{const st=document.createElement('style');st.textContent=`
#ptop{display:inline-flex;align-items:center;gap:6px;border:1px solid #3c8f7c;background:linear-gradient(180deg,#123a33,#0a211d);color:#d6fff2;font-weight:800}
#ptop.on{border-color:#3fd8a8}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
main>header>h1{font-size:clamp(18px,5.4vw,38px);max-width:100%;min-width:0}
@media (max-width:520px){main>header>h1{letter-spacing:.06em;row-gap:4px}main>header>h1 .sub{font-size:.68em;margin-left:0}}
#ships.cards.hulls .card{align-items:center}
#ships.cards.hulls .card>span{text-align:left}
@media (max-width:560px){#ships.cards.hulls .card{flex-direction:column;justify-content:center;text-align:center}#ships.cards.hulls .card>span{text-align:center;flex:0 1 auto;width:100%}#ships.cards.hulls .card .icon{margin:0 auto}#ships.cards.hulls .card .selok{margin:2px auto}}
#ships .hpic{position:relative;display:inline-block;flex:0 0 auto;line-height:0}
#ships .hpic .hwp{position:absolute;right:-16px;bottom:-6px;width:30px;height:30px;border-radius:7px;background:#0a1428;border:1px solid #3a557f;box-shadow:0 0 0 2px #0b1226;display:grid;place-items:center;overflow:hidden}
#ships .hpic .hwp .icon,#ships .hpic .hwp img,#ships .hpic .hwp svg{width:28px!important;height:28px!important;padding:1px!important;margin:0!important;background:none!important;border-radius:6px}
#ships .card .hpic{margin-right:16px}
@media (max-width:560px){#ships .card .hpic{margin:0 auto 4px}}`;document.head.append(st)}
