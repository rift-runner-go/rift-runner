(()=>{const S=D.S;
const pre=(n,fn)=>{for(let k=0;k<n;k++){try{fn&&fn(k)}catch(e){}__tick(33.333)}};
const near=(r,b,dx=40,dy=40)=>{r.p.x=b.x+dx;r.p.y=b.y+dy};
const clearAround=(r,d=300)=>{r.foes=r.foes.filter(e=>e.b||Math.hypot(e.x-r.p.x,e.y-r.p.y)>d)};
const forceQ=(r,last,last2)=>{r.rtLast=last;r.rtLast2=last2;const b=rtNext(r);if(b){b.q=null}if(r.rtQ)r.rtQ=null;return b};
/* 비콘 셀 임무 + GO! GO! (운석·어둠 임무로 새지 않게) */
S.route={setup(){D.shut();const r=R;if(!r.route)routeMake(r);D.noLv=true;r.hordeNext=9999;r.rtLast='meteor';r.rtLast2='dark';RTQ_POOL.splice(0,RTQ_POOL.length,'cells');const b=rtNext(r);r.p.x=b.x-420;r.p.y=b.y+60;clearAround(r,260)},
 frame(i){D.heal();D.dlgAuto(25);const r=R,b=rtNext(r);if(!b)return D.steer();if(i<70)return D.steer(b.x,b.y,.9,18);if(b.q&&b.q.tp==='cells'){const c2=b.q.cells.filter(o=>!o.got).sort((a,o)=>Math.hypot(a.x-r.p.x,a.y-r.p.y)-Math.hypot(o.x-r.p.x,o.y-r.p.y))[0];if(c2)return D.steer(c2.x,c2.y,2.2,12)}D.steer(b.x,b.y,2.2,12)}};
/* 운석 요격 임무 */
S.meteor={setup(){D.shut();const r=R;D.noLv=true;lvFix(r);for(const k of WPN.slice(0,4))r.lv[k]=Math.max(r.lv[k]||0,5);r.hordeNext=9999;const b=forceQ(r,'dark','hold');const mr=Math.random;Math.random=()=>0.01;near(r,b,70,30);try{pre(2)}finally{Math.random=mr}
   pre(70,()=>{D.heal();D.steer(b.x+70,b.y+30,1,0)})},
 frame(i){D.heal();D.dlgAuto(25);const r=R,b=rtNext(r);if(!b)return D.steer();const a=i/40;D.steer(b.x+Math.cos(a)*90,b.y+Math.sin(a)*70,1.4,0)}};
/* 어둠 속 신호 임무 */
S.dark={setup(){D.shut();const r=R;if(!D.zgw){D.zgw=1;const z=zgBlocked;zgBlocked=r=>!!D.blockW||z(r)}D.blockW=true;if(r.wv){r.wv.ph='calm';r.wv.t=999}D.noLv=true;r.hordeNext=9999;const b=forceQ(r,'hold','cells');const mr=Math.random;Math.random=()=>0.01;near(r,b);try{pre(2)}finally{Math.random=mr}
   pre(110,()=>{D.heal();D.dlgAuto(4);D.steer()});clearAround(r,500);D.db=b},
 frame(i){D.heal();D.dlgAuto(6);const r=R,b=D.db,q=b&&b.q;if(q&&q.src){if(i<40)return D.steer();const w=i<120?.8:2;return D.steer(q.src.x,q.src.y,w,i<120?20:6)}D.steer()}};
/* 숨겨진 통로 */
S.hidden={setup(){D.shut();const r=R;D.noLv=true;r.hordeNext=9999;if(r.rtQ){r.rtQ=null}const b=rtNext(r);if(b)b.q=null;r.portal=null;portalSpawn();const pt=r.portal;if(pt){r.p.x=pt.x-330;r.p.y=pt.y+40}clearAround(r,240);D.hpt=pt},
 frame(i){D.heal();D.dlgAuto(25);const r=R;if(r.portal&&i>45)return D.steer(r.portal.x,r.portal.y,3,4);if(r.hid){const l=r.foes.find(e=>e.portalLord||e.gg);if(l)return D.steer(l.x,l.y,1.2,30)}D.steer()}};
})();
(()=>{const S=D.S;
const HCSS=`.demohl{outline:3px solid #ffd76a!important;outline-offset:3px;box-shadow:0 0 0 6px rgba(255,215,106,.25),0 0 26px rgba(255,215,106,.7)!important;animation:dhl .9s ease-in-out infinite alternate}@keyframes dhl{from{outline-color:#ffd76a}to{outline-color:#7dffe6}}`;
D.hl=el=>{if(!document.getElementById('dhlcss')){const s=document.createElement('style');s.id='dhlcss';s.textContent=HCSS;document.head.append(s)}document.querySelectorAll('.demohl').forEach(e=>e.classList.remove('demohl'));if(el)el.classList.add('demohl')};
const btnTxt=re=>[...document.querySelectorAll('button')].find(b=>b.offsetParent&&re.test(b.textContent));
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const toHome=()=>{try{close()}catch{}try{mmClose(true)}catch{}R=null;mode='home';home();window.scrollTo(0,0)};
const scrollTo=(y0,y1,i,a,b)=>{const k=Math.min(1,Math.max(0,(i-a)/(b-a)));window.scrollTo(0,Math.round(y0+(y1-y0)*ease(k)))};
const topOf=el=>el?Math.max(0,el.getBoundingClientRect().top+window.scrollY-90):0;
S.g_lang={setup(){toHome();D.hl($('lang'))},frame(i){if(i===80)D.hl($('sound'));if(i===115)D.hl($('lang'))}};
S.g_ship={setup(){toHome();D.cards=[...document.querySelectorAll('button.card')].filter(b=>b.offsetParent);D.cy=topOf(D.cards[0]);D.hl(D.cards[1])},
  frame(i){if(i<50)scrollTo(0,D.cy,i,5,45);if(i===60){D.cards[1]&&D.cards[1].click();D.cards=[...document.querySelectorAll('button.card')].filter(b=>b.offsetParent);D.hl(D.cards[1])}
   if(i>=110&&i<170){const g=document.querySelector('.lgo');scrollTo(D.cy,topOf(g)-80,i,110,160);if(i===120)D.hl(g)}}};
S.g_move={setup(){D.hl(null);window.scrollTo(0,0);D.css();launch(false);D.shut();D.noLv=true},frame(i){if(i<12){D.shut();return}D.heal();D.dlgAuto(30);const a=i/35;D.steer(R.p.x+Math.cos(a)*100,R.p.y+Math.sin(a*1.3)*100,1.5,30)}};
S.g_card={setup(){D.shut();const r=R;r.jpN=9;r.boxN=0;D.noLv=true;openBox()},frame(i){D.heal();if(i>20&&i<120){const c=document.querySelector('#pop button.card');if(c)D.hl(c)}if(i===130){D.hl(null);D.dlgAuto(0);D.dlgAuto(0)}if(i>130){D.dlgAuto(10);D.steer()}}};
S.g_mini={setup(){D.shut();D.noLv=true;D.hl(null);miniAsk('race',['몬스터 레이스','Monster race'])},frame(i){if(i===20)D.hl([...document.querySelectorAll('#pop button')].find(b=>!b.disabled));if(i===110){D.hl(null);const b=[...document.querySelectorAll('#pop button')].find(b=>!b.disabled);b&&b.click()}if(mode==='race'&&i>120){MM.keys.clear();MM.keys.add('ArrowUp');const k=Math.sin(i/22);if(k>.35)MM.keys.add('ArrowRight');else if(k<-.35)MM.keys.add('ArrowLeft')}}};
S.g_wallet={setup(){D.hl(null);toHome();D.hl($('wtop'))},frame(i){if(i===110)D.hl($('gtop'))}};
S.g_phone={setup(){toHome();const b=document.querySelector('.passt');D.py=topOf(b)-140;D.hl($('ptop')||b)},frame(i){if(i<40)scrollTo(0,D.py,i,0,35);if(i===40)D.hl(document.querySelector('.passt'));if(i===120)D.hl($('ptop')||document.querySelector('.passt'))}};
S.g_chain={setup(){D.hl(null);try{close()}catch{}mode='home';UIS.open=true;UIS.tab='shop';uiSave();home();const t=document.querySelector('.hub-tabs');D.gy=t?Math.max(0,t.getBoundingClientRect().top+window.scrollY-14):0;window.scrollTo(0,D.gy);D.hl(document.querySelector('.hub-tabs button[data-k="chain"]'))},
  frame(i){if(i===60){const b=document.querySelector('.hub-tabs button[data-k="chain"]');if(b)b.click();window.scrollTo(0,D.gy);D.hl(null)}if(i>90)scrollTo(D.gy,D.gy+260,i,90,170)}};
S.g_save={setup(){D.hl(null);toHome();const b=btnTxt(/Export save|세이브 내보내기/);D.sy=topOf(b)-120;D.hl(b)},frame(i){scrollTo(0,D.sy,i,5,50);if(i===80)D.hl(btnTxt(/Import save|세이브 가져오기/))}};
})();
;D.S.g_route=D.S.route;
;(()=>{const S=D.S,f0=S.boss.frame,s0=S.boss.setup;S.boss.setup=function(){D.bb=0;return s0.apply(this,arguments)};S.boss.frame=function(i,n){try{const b=R&&R.foes.find(e=>e.b);if(b&&!D.bb){D.bb=1;b.hp=b.max=b.max*10}}catch{}return f0.call(this,i,n)}})();
