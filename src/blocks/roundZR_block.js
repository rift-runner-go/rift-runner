/* ===== ZR: 가이드 영상 버튼을 맨 위 버튼 줄에도 — 휴대폰에서 스크롤 없이 바로 보이게 ===== */
{const s=document.createElement('style');s.textContent=`#gtopGuide{border-color:#ffd76a!important;color:#ffe9a8!important;font-weight:700}`;document.head.append(s)}
function zrTop(){try{const lang=$('lang');if(!lang||$('gtopGuide'))return;const b=document.createElement('button');b.id='gtopGuide';b.textContent='🎬 '+L('가이드','Guide');b.onclick=()=>{try{zjGuide('vid',0)}catch(e){console.error(e)}};lang.parentElement.insertBefore(b,$('mobile')||lang)}catch(e){console.error(e)}}
zrTop();setInterval(zrTop,1500);
{const base=home;home=function(...a){const r=base(...a);try{zrTop();const g=$('gtopGuide');if(g)g.textContent='🎬 '+L('가이드','Guide')}catch{}return r}}
/* 홈 버튼 보조 글씨가 칸 밖으로 넘치지 않게: 한 줄 · 넘치면 … */
{const s=document.createElement('style');s.textContent=`#launch button{min-width:0;overflow:hidden}#launch button .tt{min-width:0;overflow:hidden;display:flex;flex-direction:column}#launch button .tt b,#launch button .tt small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}#launch button .tt small .sep{display:none}`;document.head.append(s)}
