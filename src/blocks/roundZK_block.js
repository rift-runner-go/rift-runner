/* ===== ZK: 진화 규칙 realm 이전 — 새 배포 지갑(g1xdgaq…)의 evolution 이 살아 있으면 그쪽을 씀 (없으면 기존 주소 유지) ===== */
const ZK_EVO_NEW='gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/evolution';
async function zkEvoDetect(){try{const old=GNO_SRC.onyx.realm;GNO_SRC.onyx.realm=ZK_EVO_NEW;try{const r=await gnoQuery('onyx',10,8);if(r&&r.value===true){try{localStorage.setItem('gnome.rift.evo2','1')}catch{}return true}}catch{}GNO_SRC.onyx.realm=old;return false}catch{return false}}
try{if(localStorage.getItem('gnome.rift.evo2')==='1')GNO_SRC.onyx.realm=ZK_EVO_NEW}catch{}
setTimeout(()=>{zkEvoDetect()},1500);
