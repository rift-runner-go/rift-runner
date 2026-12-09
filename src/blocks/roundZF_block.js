/* ===== ZF: 랭킹 v3 — 1) 보스 처치 시간 2) 버틴 시간 3) 처치 + 미니게임 점수 · G로 이어한 출격도 등록 ===== */
const LB3='gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank3';
function lbScore3(sec,k,b,m){let s=0;if(b>0)s=(3601-b)*1e9;s+=Math.min(3600,sec|0)*1e5;return s+Math.min(99999,(k|0)+(m|0))}
const lbClk=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function lbSum(e){return (e.b>0?L(`보스 처치 <b>${lbClk(e.b)}</b>`,`Boss down <b>${lbClk(e.b)}</b>`):L('보스 미처치','Boss not down'))+` · ${L('버틴 시간','Survived')} <b>${lbClk(e.t)}</b> · ${L('처치+미니게임','Kills+mini')} <b>${((e.k|0)+(e.m|0)).toLocaleString()}</b>`+(e.rv?` <small>🔁 ${L('이어하기 포함','continued')}</small>`:'')}
/* 체인에 v3가 있으면 v3로 (없으면 v2 그대로) */
(async()=>{try{const r=await fetch(`${GNO_SRC.onyx.rpc}/abci_query?path=%22vm/qeval%22&data=0x${hexOf(LB3+'.Count()')}`,{cache:'no-store'});const j=await r.json();const rb=j.result&&j.result.response&&j.result.response.ResponseBase;if(rb&&!rb.Error&&rb.Data){V2R.rank=LB3;LB_V2=LB3;LB_REALM=LB3;window.LB3_ON=true;if(mode==='home'){lbCache=null;lbErr='';try{lbCard(true)}catch{}}}}catch{}})();
const lbRows3=s=>s.split('\n').filter(Boolean).map(l=>{const f=l.split('|');const x={r:+f[0],addr:f[1],n:f[2],s:+f[3],st:+f[4],t:+f[5],k:+f[6],w:f[7]==='1'};if(f.length>=10){x.b=+f[8];x.m=+f[9]}return x});
lbTop=async function(){return lbRows3(lbStr(await lbQ('Top(10)')))};
lbMine=async function(addr){const s=lbStr(await lbQ(`RankOf(${JSON.stringify(addr)})`));return s?lbRows3(s)[0]:null};
lbTable=function(rows,me){if(!rows.length)return`<p class="rk-empty">${L('아직 기록이 없어요. 첫 기록의 주인공이 되어보세요!','No records yet — be the first!')}</p>`;
  const v3=rows.some(x=>x.b!=null||x.m!=null);if(!v3)rows=rows.map(x=>x);
  return`<table class="rk-tab"><tr><th>#</th><th>${L('파일럿','Pilot')}</th><th>${L('보스 처치','Boss down')}</th><th>${L('버틴 시간','Survived')}</th><th>${L('처치+미니','Kills+mini')}</th><th>${L('성계','Sector')}</th></tr>`+rows.map((x,i)=>{const r=x.r||i+1;return`<tr class="${me&&x.addr===me?'me':''}"><td>${r<=3?['🥇','🥈','🥉'][r-1]:r}</td><td>${lbEsc(x.n)}${x.addr?` <small>${x.addr.slice(0,6)}…${x.addr.slice(-4)}</small>`:''}${x.w?' 🏁':''}${x.rv?' 🔁':''}</td><td><b>${x.b>0?lbClk(x.b):'-'}</b></td><td>${lbClk(x.t|0)}</td><td>${((x.k|0)+(x.m|0)).toLocaleString()}</td><td>${(x.st|0)+1}</td></tr>`}).join('')+`</table><small class="rk-n">${L('순위: ① 보스를 빨리 쓰러뜨린 순 ② 오래 버틴 순 ③ 처치+미니게임 점수','Order: ① fastest boss kill ② longest survival ③ kills + mini-game points')}</small>`};
/* 이 기기 랭킹은 새 기준으로 다시 정렬 (예전 기록은 보스 시간 없음으로 취급) */
{const base=lbLocal;lbLocal=function(){return base().map(x=>({...x,s:lbScore3(x.t|0,x.k|0,x.b|0,x.m|0)})).sort((a,b)=>b.s-a.s||a.at-b.at)}}
/* 기록: 보스 처치 시각 · 미니게임 점수 */
let zfBoss=null,zfMet=null;
setInterval(()=>{try{const r=R;if(!r||drill)return;if(r.bossDown&&!r.bossKillT)r.bossKillT=Math.max(1,Math.floor(r.t));
  if(r.met&&!zfMet)zfMet=r.met;else if(!r.met&&zfMet){if(!zfMet.practice)r.mgPts=(r.mgPts||0)+Math.max(200,2000-(zfMet.hits|0)*250);zfMet=null}}catch{}},200);
{const base=mmResult;mmResult=function(win,...a){try{if(R&&MM.opts&&MM.opts.campaign&&!MM.zfDone){MM.zfDone=true;const rk=MM.st&&MM.st.result&&MM.st.result.place;R.mgPts=(R.mgPts||0)+(win?3000:rk===2?2000:rk===3?1500:800)}}catch{}return base(win,...a)}}
{const base=mmOpen;mmOpen=function(...a){try{MM.zfDone=false}catch{}return base(...a)}}
/* ===== END ZF ===== */
