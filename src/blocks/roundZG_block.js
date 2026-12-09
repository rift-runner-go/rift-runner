/* ===== ZG: 웨이브 방식 · 컨트롤로 이길 수 있는 난이도 =====
   웨이브: 한 웨이브만큼 몰려옴 → 다 쓸어내면 'WAVE CLEAR' → 잠깐 서서히 채워지다가 → 다음 웨이브.
   난이도: 일반 몬스터는 체력·방어가 낮고(빨리 녹음) 대신 아프게 때림. 내 무기 피해도 조금 올림.
          중보스·보스·지휘관·이벤트 적은 그대로. 플레이 상황(체력, 처치 속도)을 보고 강도를 스스로 조절(0.75~1.3). */
const ZG_REG=e=>e&&!e.hidW&&!e.b&&!e.m&&!e.legend&&!e.cmd&&!e.carrier&&!e.frt&&!e.raid&&!e.warden&&!e.metBoss&&!e.gg&&!e.nk&&!e.bounty&&!e.escort&&!e.rtMark&&e.role!=='warden'&&e.role!=='hole';
const ZG_HP=.7,ZG_HIT=1.15,ZG_DMG=1.3;
function zgOn(r){return r&&!drill&&R===r&&!r.practice}
function zgRegs(r){let n=0;for(const e of r.foes)if(e.hp>0&&ZG_REG(e))n++;return n}
function zgQuota(r){const f=cl(r.t/(typeof runDur==='function'?runDur():900),0,1);return Math.round((isMob()?.7:1)*(26+110*f+70*f*f))}
function zgBlocked(r){return (r.bossWarned&&!r.bossDown)||!!r.met||!!r.hid||!!r.horde||(typeof preBoss==='function'&&preBoss(r))}
/* 1) 웨이브 진행 */
{const base=battleTick;battleTick=function(dt,...a){const r=R;try{if(zgOn(r)&&mode==='play'){const w=r.wv||(r.wv={n:0,ph:'calm',t:3,quota:0,cnt:0,tr:0});
    if(zgBlocked(r)){/* 보스·운석·숨은 구역·대군 중에는 원래 방식 */w.hold=true}
    else{if(w.hold){w.hold=false;if(w.ph==='wave'){w.ph='fight';w.t=0}}
      w.t+=dt;const regs=zgRegs(r);
      if(w.ph==='calm'){r.spawn=Math.max(r.spawn,1);w.tr-=dt;if(w.tr<=0&&regs<Math.max(6,w.quota*.3)){w.tr=1.1;spawn3(0)}
        const need=r.t<60?2.5:4.5;if(w.t>=need){w.n++;w.ph='wave';w.t=0;w.cnt=0;w.quota=zgQuota(r);r.spawn=0;r.notice=L(`🌊 웨이브 ${w.n} · ${w.quota}마리`,`🌊 Wave ${w.n} · ${w.quota} foes`);r.until=r.t+2.2;try{zplay('horde',.25,3)}catch{}}}
      else if(w.ph==='wave'){if(w.cnt>=w.quota||w.t>40){w.ph='fight';w.t=0}}
      else if(w.ph==='fight'){r.spawn=Math.max(r.spawn,1);if(regs<=Math.max(2,Math.round(w.quota*.08))||w.t>70){w.ph='calm';w.t=0;w.tr=1.6;
          if(regs<=Math.max(2,Math.round(w.quota*.08))){r.zeCheer={t:r.t,txt:'WAVE CLEAR!',sub:L(`웨이브 ${w.n} 정리 · 잠시 숨 돌리세요`,`Wave ${w.n} cleared · catch your breath`)};try{zplay('clear',.35,2)}catch{}}}}}}}catch(err){console.error(err)}
  return base(dt,...a)}}
/* 2) 일반 몬스터: 체력·방어 낮게 (+ 상황에 따른 조절) · 웨이브 수 세기 */
{const base=spawn3;spawn3=function(type=0,...a){const r=R,n0=r?r.foes.length:0;const res=base(type,...a);try{if(zgOn(r)){for(let i=n0;i<r.foes.length;i++){const e=r.foes[i];if(!ZG_REG(e)||e.zg)continue;e.zg=1;const k=ZG_HP*(r.dda||1);e.hp*=k;e.max*=k;e.hp=Math.max(1,e.hp);if(e.armor)e.armor=Math.min(e.armor,.15);e.born=r.t;
      if(r.wv&&r.wv.ph==='wave')r.wv.cnt++}}}catch{}return res}}
/* 3) 내 무기 피해 조금 상향 */
{const base=hit;hit=function(e,n,raw,...a){try{if(!raw&&zgOn(R))n*=ZG_HIT}catch{}return base(e,n,raw,...a)}}
/* 4) 적의 피해는 상향 (운석·환경 피해 제외) */
{const base=pHit;pHit=function(n,src,...a){try{const r=R;if(zgOn(r)&&!/운석|Meteor|폭발|blast|구역|zone/i.test(String(src||'')))n=Math.max(1,Math.round(n*ZG_DMG*(.6+.4*(r.dda||1))))}catch{}return base(n,src,...a)}}
/* 5) 스스로 조절: 10초마다 체력·처치 속도를 보고 강도를 0.75~1.3 사이로 */
{const base=hit;hit=function(e,n,...a){const alive=e&&e.hp>0;const res=base(e,n,...a);try{const r=R;if(alive&&e.hp<=0&&e.zg&&r){(r.zgLife??=[]).push(r.t-(e.born||r.t));if(r.zgLife.length>60)r.zgLife.shift()}}catch{}return res}}
setInterval(()=>{try{const r=R;if(!zgOn(r)||mode!=='play')return;r.dda??=1;const hpf=r.p.hp/r.p.max;(r.zgHp??=[]).push(hpf);if(r.zgHp.length>5)r.zgHp.shift();const avg=r.zgHp.reduce((a,b)=>a+b,0)/r.zgHp.length;
  const life=(r.zgLife&&r.zgLife.length>8)?r.zgLife.reduce((a,b)=>a+b,0)/r.zgLife.length:3;
  if(avg<.4||hpf<.25)r.dda=Math.max(.75,r.dda-.06);else if(avg>.75&&life<2.2)r.dda=Math.min(1.3,r.dda+.04);else if(avg>.6&&life<3)r.dda=Math.min(1.3,r.dda+.02)}catch{}},2000);
/* ===== END ZG ===== */
