/* ===== ZU: TV 리모컨(LG webOS 등)으로 메뉴 조작 =====
   메뉴·홈: 방향키로 노란 테두리 이동 · OK(Enter)로 선택 · 뒤로(Back)로 닫기
   게임 중: 방향키로 이동(원래 기능) · 뒤로 = 일시정지 */
const ZU_BACK=new Set([461,10009,8]);
addEventListener('keydown',e=>{try{const tg=e.target&&e.target.tagName;if(['INPUT','TEXTAREA','SELECT'].includes(tg))return;
  const dlg=$('dlg'),open=dlg&&dlg.open,playing=mode==='play'&&!open,back=ZU_BACK.has(e.keyCode)||e.key==='GoBack'||e.key==='BrowserBack';
  if(back){e.preventDefault();if(playing){try{pause()}catch{}}else if(open){const c=gpCands(),bk=c.find(b=>/닫기|Close|취소|Cancel|뒤로|Back|계속|Resume/.test(b.textContent));if(bk)bk.click()}return}
  if(playing)return;
  if(typeof MM!=='undefined'&&MM.el)return;if(!(open||mode==='home'))return;
  const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(dir){e.preventDefault();e.stopPropagation();gpMove(dir[0],dir[1]);return}
  if(e.key==='Enter'){const f=gpCur();if(f&&document.activeElement!==f){e.preventDefault();f.click()}}}catch(err){console.error(err)}},true);
