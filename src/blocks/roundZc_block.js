/* ===== Zc: 격납고 몬스터 기체가 적으로 등장 =====
   - 지휘관 5종 = 격납고에서 G로 탈 수 있는 몬스터 기체 5종(같은 그림·같은 이름): 심연 촉수왕 · 뼈갑 군주 · 무지개 가시고래 · 운석 군주 · 프리즘 나방 여왕
   - 성계마다 지휘관 순서가 다름 · 등장 때 "격납고에서 G로 탈 수 있음" 안내
   - 7:30 라이벌: 골각 추격기가 45초 동안 추격 (격추하면 보물상자) */
const ZC_HULL=k=>25+k;
try{for(let k=0;k<5;k++)CMD_NAMES[k]=[...ships[ZC_HULL(k)]]}catch(e){console.error(e)}
{const base=cmdSpawn;cmdSpawn=function(...a){const r=R,before=r&&r.cmdId;const res=base(...a);try{const e=r&&r.cmdId&&r.cmdId!==before?cmdFoe(r):null;if(e){const st=r.stage|0;let k=(st+(r.cmdTotal||1)-1)%5;if(CMD_ART[k]===BOSS_ART[st])k=(k+1)%5;e.cmdName=k;e.cmdArt=CMD_ART[k];r.cmdName=k;
      setTimeout(()=>{try{if(R===r&&r.cmdId)qBanner('◆ '+nm(ships[ZC_HULL(k)]),L('격납고에서 G로 직접 탈 수 있는 몬스터 기체입니다','You can fly this monster from the hangar with G'),'#ffcf4a',3.4)}catch{}},3000)}}catch(e){console.error(e)}return res}}
{const base=drawFoeArt;drawFoeArt=function(e,p){try{if(e.cmd){const im=HF('mon'+((e.cmdName??0)%5));if(im&&im.complete&&im.naturalWidth){drawCreature(im,e,e.r*3.9,R.t);return true}}
    if(e.zcRival){const im=ART2_IMG.scn4&&ART2_IMG.scn4.fighter3,r=R,a=Math.atan2(r.p.y-e.y,r.p.x-e.x);c.save();c.translate(e.x,e.y);c.rotate(a+Math.PI/2);if(im&&im.complete&&im.naturalWidth)c.drawImage(im,-e.r*1.8,-e.r*1.8,e.r*3.6,e.r*3.6);else{c.fillStyle='#e8d2b8';c.beginPath();c.moveTo(0,-e.r*1.5);c.lineTo(-e.r,e.r);c.lineTo(e.r,e.r);c.closePath();c.fill()}c.restore();
      c.save();c.font='800 12px system-ui';c.textAlign='center';c.fillStyle='#ffd9b0';c.fillText(nm(ships[24]),e.x,e.y-e.r*2-6);const w=60,f=Math.max(0,e.hp/e.max);c.fillStyle='#000a';c.fillRect(e.x-w/2,e.y-e.r*2,w,5);c.fillStyle='#ff9a5a';c.fillRect(e.x-w/2,e.y-e.r*2,w*f,5);c.restore();return true}}catch{}return base(e,p)}}
function zcTick(dt){const r=R;if(!r||drill||r.boss||(typeof RR!=='undefined'&&RR.on))return;const m=r.zcR||(r.zcR={});
  if(!m.on&&!m.done&&r.t>=450&&r.t<500&&!r.cmdId&&!r.zbD){const e=spawn3(1);if(!e)return;const p=r.p,a=Math.random()*6.283;e.x=p.x+Math.cos(a)*620;e.y=p.y+Math.sin(a)*620;e.zcRival=true;e.m=true;e.r=16;e.hp=e.max=Math.round(1400*(1+.3*(r.stage|0))*(1+r.t/600));e.s=Math.max(e.s||0,150);e.armor=.2;e.role='rival';
    m.on=true;m.id=e;m.until=r.t+45;qBanner(L('⚔ 라이벌 출현 · '+nm(ships[24]),'⚔ Rival · '+nm(ships[24])),L('45초 안에 격추하면 보물상자 · 격납고 기체가 적으로 나타났어요','Shoot it down within 45 s for a vault · a hangar hull turned rival'),'#ffb36a',3.6);try{sfx('bossWarn')}catch{}return}
  if(m.on){const e=m.id,alive=r.foes.includes(e)&&e.hp>0;
    if(alive){const p=r.p,d=Math.hypot(p.x-e.x,p.y-e.y)||1,sp=(d>420?260:150)*dt;e.x+=(p.x-e.x)/d*sp;e.y+=(p.y-e.y)/d*sp;if(r.t>=m.until){r.foes=r.foes.filter(o=>o!==e);try{effect(e.x,e.y,40,'#ffb36a')}catch{}m.on=false;m.done=true;qBanner(L('라이벌이 빠져나갔습니다','The rival got away'),L('다음엔 놓치지 마세요','Get it next time'),'#9fb6da',2.6)}}
    else{m.on=false;m.done=true;try{drop(e.x,e.y,5);zaRing(6,6,40,160)}catch{}qBanner(L('⚔ 라이벌 격추!','⚔ Rival down!'),L('보물상자 획득','A treasure vault dropped'),'#ffd76a',3)}}}
{const s0=step;step=function(dt){const res=s0(dt);try{if(R&&mode==='play')zcTick(dt)}catch(e){console.error(e)}return res}}
