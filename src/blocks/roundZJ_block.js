/* ===== ZJ: 대기화면 '플레이 가이드' — 가이드 영상 + 사진 가이드(넘겨보기) + PDF ===== */
const ZJ_CDN='https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/';
const ZJ_VID=ZJ_CDN+'efd2b471-97cd-4df2-89e0-d4435267e239.mp4';
let ZJ_PDF=ZJ_CDN+'8cc44234-82ba-4bd9-8636-9f495c56b377.pdf';
let ZJ_PICS=['b44f994f-6a27-448c-94c6-ef0c5f6313bf','903aa2cc-e7b3-4b58-8a17-d1b66a85b44a','f3e75904-cfbf-4773-95dd-fce8f468ebb8','880b937a-335a-477c-8d1e-064860c2e897','4c4522d7-6a79-4233-9a00-3c111f5f7bb4','6609910e-f4c6-4c34-9065-02088d249623','da0b383c-e295-4ef6-bb58-97a2376058c3','784baeb5-ab4b-4fa5-9a6f-5bd43e16af9f','af17c821-8200-49a0-8fb7-0e41dbd2a26b','0d33a508-7dfe-4e20-a7a2-2a10e475f462','d4e4f4fc-a02a-4d50-8062-b8d3d199a517'];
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
