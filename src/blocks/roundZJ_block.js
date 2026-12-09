/* ===== ZJ: 대기화면 '플레이 가이드' — 가이드 영상 + 사진 가이드(넘겨보기) + PDF ===== */
const ZJ_CDN='https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/';
const ZJ_VID=ZJ_CDN+'3d2a4c54-f593-4e61-bf73-86fb9ace93a5.mp4';
let ZJ_PDF=ZJ_CDN+'7587a784-52d7-48a0-887c-23e09411a276.pdf';
let ZJ_PICS=['cb3411c0-8af3-4a92-83f0-6663828bc499','183461f4-562c-4395-8f9c-63bbd6deab47','d2fe35f2-75fa-4201-b172-dfb95f2bdc3b','acb2226d-7496-4468-ab4e-3e91a6c089ec','deef46fa-3d11-4324-926a-89a851c91a6b','7e7670a0-4be7-4aca-b7ef-8cd3749014db','73063743-5ec0-42e6-ae10-fa7995e63845','f13f3b4c-4218-4c43-8c1f-ca68d1a7d1a4','f1e02bee-fa4a-4e4a-9574-7ed2152eb92f','b8adf6e4-d898-46e2-b91f-94b18333f04d','1410b998-a8a2-4c17-80c8-d1a0ced14efe'];
{const s=document.createElement('style');s.textContent=`.zjv{width:100%;max-height:54vh;background:#000;border-radius:10px;display:block}
.zjpic{width:100%;max-height:50vh;object-fit:contain;background:#070c1a;border-radius:10px;display:block}
.zjnav{display:flex;gap:8px;align-items:center;justify-content:center;margin-top:8px}.zjnav span{min-width:64px;text-align:center;opacity:.8}
#dlg:has(.zjv),#dlg:has(.zjpic){max-width:min(980px,96vw)!important;width:min(980px,96vw)}`;document.head.append(s)}
function zjStop(){try{document.querySelectorAll('.zjv').forEach(v=>v.pause())}catch{}}
function zjGuide(tab='vid',i=0){zjStop();modal(L('플레이 가이드','How to play'),tab==='vid'?L('1분 남짓한 영상으로 기본을 익혀요. 영어 내레이션 · 한국어/영어 자막','A short video with the basics · English narration, Korean/English subtitles'):L('사진으로 한 장씩 넘겨보세요','Flip through it one picture at a time'));
  const pop=$('pop'),box=document.createElement('div');pop.append(box);
  if(tab==='vid'){const v=document.createElement('video');v.className='zjv';v.src=ZJ_VID;v.controls=true;v.playsInline=true;v.preload='metadata';box.append(v);try{if(typeof musicDuck==='function')musicDuck(true)}catch{}}
  else{const n=ZJ_PICS.length;i=(i+n)%n;const im=document.createElement('img');im.className='zjpic';im.alt=L('가이드 사진','Guide picture')+' '+(i+1);im.src=ZJ_CDN+ZJ_PICS[i]+'.jpg';box.append(im);
    const nav=document.createElement('div');nav.className='zjnav';button(nav,'◀',()=>zjGuide('pic',i-1));const c=document.createElement('span');c.textContent=`${i+1} / ${n}`;nav.append(c);button(nav,'▶',()=>zjGuide('pic',i+1));box.append(nav);
    const nx=new Image();nx.src=ZJ_CDN+ZJ_PICS[(i+1)%n]+'.jpg'}
  const row=document.createElement('div');row.className='zjnav';pop.append(row);
  if(tab==='vid')button(row,'🖼 '+L('사진으로 보기','View as pictures'),()=>zjGuide('pic',0));else button(row,'▶ '+L('영상으로 보기','Watch the video'),()=>zjGuide('vid'));
  button(row,'📄 PDF',()=>{try{window.open(ZJ_PDF,'_blank','noopener')}catch{}});
  button(row,L('닫기','Close'),()=>{zjStop();close()},'primary')}
try{$('dlg').addEventListener('close',zjStop)}catch{}
{const base=home;home=function(...a){const res=base(...a);try{const nav=$('home').querySelector('#launch');if(nav&&!nav.querySelector('.zjg')){
  const b=button(nav,`<span class="tic">🎬</span><span class="tt"><b>${L('가이드 영상','Guide video')}</b><small><i class="sep"> · </i>${L('처음이라면 1분 영상 · 사진 가이드','new here? 1-min video · picture guide')}</small></span>`,()=>zjGuide('vid'),'zjg z6t hot');
  const first=nav.querySelector('.z6t');if(first&&first!==b)first.before(b)}}catch(e){console.error(e)}return res}}
