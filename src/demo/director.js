(()=>{
const D=window.D={dlgT:0,noLv:false};
const CSS=`body.flying #flight{position:fixed!important;inset:0!important;z-index:40;background:#02040a;margin:0!important;padding:0!important;max-width:none!important;width:100vw!important;height:100vh!important}
body.flying #flight>*:not(#space){display:none!important}
body.flying canvas#space{position:absolute!important;inset:0!important;width:100vw!important;height:100vh!important;object-fit:contain;max-width:none!important;margin:0!important;border:0!important;border-radius:0!important}
html,body{scrollbar-width:none}::-webkit-scrollbar{display:none}`;
D.css=()=>{if(!document.getElementById('democss')){const s=document.createElement('style');s.id='democss';s.textContent=CSS;document.head.append(s)}};
D.heal=()=>{const r=R;if(r&&r.p){r.p.hp=r.p.max;if(D.noLv){r.xp=0;r.loot=r.loot.filter(v=>v.k!==5);r.nextMini=1e9;r.raceDue=1e9;r.miniDue=1e9;if(r.ev){r.ev.race=1}}}};
D.dlgAuto=delay=>{const d=$('dlg');if(!d||!d.open){D.dlgT=0;return}if(++D.dlgT<delay)return;D.dlgT=0;
  const cards=[...document.querySelectorAll('#pop button.card')].filter(b=>!b.disabled);const bs=[...document.querySelectorAll('#pop button')].filter(b=>!b.disabled);
  const pick=cards[0]||bs.find(b=>/계속|닫기|확인|받기|그대로|교체/.test(b.textContent))||bs[0];if(pick)pick.click();else{close();mode='play'}};
D.shut=()=>{try{if($('dlg').open)close()}catch{}if(R&&!R.ended)mode='play';keys.clear()};
D.steer=(tx,ty,w=1,av=40)=>{const r=R;if(!r||mode!=='play')return;const p=r.p;let ax=0,ay=0;
  for(const e of r.foes){const dx=p.x-e.x,dy=p.y-e.y,d2=dx*dx+dy*dy+1;if(d2<190*190){const k=(e.b||e.m?5:1)/d2;ax+=dx*k;ay+=dy*k}}ax*=av;ay*=av;
  if(tx!=null){const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy)||1;ax+=dx/d*w;ay+=dy/d*w}else{ax+=Math.cos(r.t*.5)*.7;ay+=Math.sin(r.t*.5)*.7}
  keys.clear();const th=.3;if(ax>th)keys.add('KeyD');if(ax<-th)keys.add('KeyA');if(ay>th)keys.add('KeyS');if(ay<-th)keys.add('KeyW')};
{const b0=drop;drop=function(x,y,k,...a){if(D.noLv&&k===5)return;return b0(x,y,k,...a)}}
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const S=D.S={
 home:{setup(){window.scrollTo(0,0);const t=document.querySelector('#launch .z6t');D.homeY=t?Math.max(0,t.getBoundingClientRect().bottom+window.scrollY-innerHeight+40):300},
   frame(i,n){const k=Math.min(1,Math.max(0,(i-40)/(n-80)));window.scrollTo(0,Math.round(ease(k)*D.homeY))}},
 fight:{setup(){window.scrollTo(0,0);D.css();launch(false);D.shut();D.noLv=false},
   frame(i){if(i<12){D.shut();return}D.heal();D.dlgAuto(34);D.steer()}},
 route:{setup(){D.shut();const r=R;if(!r.route)routeMake(r);const b=rtNext(r);RTQ_POOL.splice(0,RTQ_POOL.length,'cells');r.p.x=b.x-300;r.p.y=b.y+40;r.foes=r.foes.filter(e=>Math.hypot(e.x-r.p.x,e.y-r.p.y)>260);D.noLv=true;r.hordeNext=9999},
   frame(i){D.heal();D.dlgAuto(25);const r=R,b=rtNext(r);if(!b)return D.steer();if(b.q&&b.q.tp==='cells'){const c2=b.q.cells.filter(o=>!o.got).sort((a,o)=>Math.hypot(a.x-r.p.x,a.y-r.p.y)-Math.hypot(o.x-r.p.x,o.y-r.p.y))[0];if(c2)return D.steer(c2.x,c2.y,2.2,12)}D.steer(b.x,b.y,2.2,12)}},
 horde:{setup(){D.shut();const r=R;lvFix(r);for(const k of WPN.slice(0,4))r.lv[k]=Math.max(r.lv[k]||0,5);r.rank=Math.max(r.rank,16);if(r.route){const b=rtNext(r);if(b){b.q=null;r.rtQ=null}}r.t=58.6;r.hordeNext=60;r.horde=null;D.noLv=true},
   frame(i){D.heal();D.dlgAuto(25);D.steer()}},
 pact:{setup(){D.shut();const r=R;r.nextMini=1e9;r.raceDue=1e9;r.horde=null;r.hordeNext=9999;r.t=179.2;r.pactI=0;r.pactWait=0;D.noLv=true},
   frame(i){D.heal();if(R.pactOpen&&i>=95){pactDone('glass')}if(i>100)D.dlgAuto(25);D.steer()}},
 gold:{setup(){D.shut();const r=R;r.jpN=9;r.hordeNext=9999;r.ggAt=[r.t+.4,99999];r.ggI=0;D.noLv=true},
   frame(i){D.heal();D.dlgAuto(25);const r=R,g=r.foes.find(e=>e.gg);if(g){if(i===170)hit(g,g.hp*.6,true);if(i===215)hit(g,1e9,true);return D.steer(g.x,g.y,3,6)}D.steer()}},
 evo:{setup(){D.shut();const r=R;lvFix(r);for(const k of [...WPN,...EVO,...ACC])r.lv[k]=0;r.sites=[];r.charges=0;const ev=EVO.filter(k=>k!==fixed[r.ship]).slice(0,6);for(const k of ev)r.lv[k]=5;for(const k of ACC.filter(k=>k!==PHX).slice(0,7))r.lv[k]=5;r.t=598;r.zPh=1;r.hordeNext=601;r.horde=null;D.noLv=true},
   frame(i){D.heal();D.dlgAuto(25);D.steer()}},
 race:{setup(){D.shut();mode='race';keys.clear();mmOpen('race')},frame(i){MM.keys.clear();if(i>70){MM.keys.add('ArrowUp');const k=Math.sin(i/22);if(k>.35)MM.keys.add('ArrowRight');else if(k<-.35)MM.keys.add('ArrowLeft')}}},
 tetris:{setup(){try{mmClose(true)}catch{}D.shut();mode='race';keys.clear();mmOpen('tetris')},frame(i){MM.keys.clear();if(i%9===0){const ks=['ArrowLeft','ArrowRight','ArrowUp','ArrowLeft'];MM.tapK.add(ks[(i/9|0)%4])}if(i%40===39)MM.tapK.add('Space')}},
 jackpot:{setup(){try{mmClose(true)}catch{}D.shut();const r=R;r.jpN=0;r.boxN=99;r.jpCool=0;r.jpBusy=false;r.hordeNext=9999;D.noLv=true;openBox()},
   frame(i){D.heal();if(i>170)D.dlgAuto(30)}},
 boss:{setup(){D.shut();const r=R;r.hordeNext=9999;r.horde=null;r.t=bossT()-1.2;D.noLv=true},
   frame(i){D.heal();D.dlgAuto(20);const r=R;if(r.cine&&i>=125)r.cine=null;const b=r.foes.find(e=>e.b);if(b){const d=Math.hypot(b.x-r.p.x,b.y-r.p.y);if(d>330)return D.steer(b.x,b.y,1.5,25)}D.steer(null,null,1,60)}},
 gcoin:{setup(){D.shut();const r=R;D.noLv=true;r.hordeNext=9999;try{if(!seenLoot.includes(7))seenLoot.push(7)}catch{}P.gLocalU=Math.max(P.gLocalU||0,1200000);D.gr=r.gRun||0;qBan=null;r.loot=r.loot.filter(v=>v.k!==5);const a=bearing();for(let k=0;k<6;k++){const d=70+k*55,o=Math.sin(k*1.3)*26;drop(r.p.x+Math.cos(a)*d-Math.sin(a)*o,r.p.y+Math.sin(a)*d+Math.cos(a)*o,7)}r.foes=r.foes.filter(e=>Math.hypot(e.x-r.p.x,e.y-r.p.y)>220)},
   frame(i){D.heal();D.dlgAuto(25);const r=R;if((r.gRun||0)!==(D.gr||0)){D.gr=r.gRun||0;qBanner(L('G 코인 +0.1 G','G coin +0.1 G'),L(`이 기기 G 잔액 ${fmtG(gLocal())}`,`Device G balance ${fmtG(gLocal())}`),'#4ff0d0',1.6)}const g=r.loot.filter(v=>v.k===7).sort((a,b)=>Math.hypot(a.x-r.p.x,a.y-r.p.y)-Math.hypot(b.x-r.p.x,b.y-r.p.y))[0];if(g)return D.steer(g.x,g.y,3,4);D.steer()}},
 revive:{setup(){D.shut();const r=R;r.noRevive=false;r.localRevives=0;P.gLocalU=Math.max(P.gLocalU||0,1500000);D.noLv=true;finish(false)},
   frame(i){if(i===125){const b=[...document.querySelectorAll('#pop button')].find(b=>!b.disabled&&/G/.test(b.textContent)&&!/End|종료/.test(b.textContent));if(b)b.click()}if(i>125&&mode==='play'){D.heal();D.steer()}}},
 hangar:{setup(){D.shut();try{close()}catch{}R=null;mode='home';home();window.scrollTo(0,0);let k=-1;for(let i=0;i<ships.length;i++){try{const s=hullState(i);if(s.buy&&!s.ok&&i!==VAULT){k=i;break}}catch{}}D.hk=k;if(k>=0){hullView=k;deck()}const el=$('hullInfo');D.hy=el?Math.max(0,el.getBoundingClientRect().top+window.scrollY-120):0},
   frame(i,n){if(i<100){const k=Math.min(1,i/60);window.scrollTo(0,Math.round(ease(k)*D.hy))}if(i===110){shopView=0;shop()}}},
 wallet:{setup(){try{close()}catch{}mode='home';UIS.open=true;UIS.tab='shop';uiSave();home();const t=document.querySelector('.hub-tabs');D.gy=t?Math.max(0,t.getBoundingClientRect().top+window.scrollY-14):0;window.scrollTo(0,D.gy)},
   frame(i,n){if(i===125){const b=document.querySelector('.hub-tabs button[data-k="chain"]');if(b)b.click();window.scrollTo(0,D.gy)}}},
 result:{setup(){D.shut();const r=R;try{z6().pace[r.stage]={k:[],kills:1480,t:900}}catch{}r.kills=1612;r.comboBest=187;r.cleared=true;r.noRevive=true;finish(true)},
   frame(i,n){const p=document.getElementById('pop');if(p&&i>45){p.scrollTop=Math.round(ease(Math.min(1,(i-45)/(n-75)))*Math.min(p.scrollHeight-p.clientHeight,420))}}}
};
D.setup=name=>{D.dlgT=0;S[name].setup()};
D.frame=(name,i,n)=>{try{S[name].frame(i,n)}catch(e){console.error('D',name,e)}};
})();
