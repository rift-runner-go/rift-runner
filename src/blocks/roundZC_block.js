/* ===== ZC: 새 사운드 — 배경음(MakeSong 15곡) · 효과음(ElevenLabs 84종, 한 파일 스프라이트) =====
   - 효과음: 스프라이트 mp3 한 번만 받아서 잘라 쓴다. 실패하면 예전 효과음이 그대로 난다.
   - 배경음: CDN 곡을 쓰고, 못 받으면 예전 곡(로컬)으로 돌아간다. */
const ZC_CDN='https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/';
const ZC_SPR=ZC_CDN+'543fbea8-7ee0-4aa8-99b8-e9e56a80f59c.mp3';
const ZC_MUS={bgm1:'a6c6f2be-77fe-40b1-96a5-d1a26642880c',bgm2:'75105e42-0b76-4147-9123-cf98368a478a',bgm3:'e8a774d6-a823-4b5c-b87d-b7048364aa66',bgm4:'879758e3-8bbf-4006-a41d-2c91eb356b48',bgm5:'b279636d-1c39-4809-86a8-9931842f98f2',bgm6:'5fc413f9-3708-4b40-bd67-8b4cac50d58d',
  boss1:'99d9ed21-5698-405e-9862-6882b25361c8',boss2:'4e7fb564-3d90-4e67-b68c-0f2c45c62082',boss3:'f3a59434-2a13-4050-a2d0-d5f1aaa2b828',boss4:'bedcc641-e782-4755-bfa3-790b7c2d5d5f',boss5:'0a4473e2-3bef-4e74-9c95-b5185adb3198',boss6:'ba1ca646-6391-4656-a1ff-571ad4966a1e',
  hangar:'b7c1328e-4319-4487-a3d0-eaf0d65c8997',ending:'f967a294-e809-455c-b587-ff7ef34520f4',over:'b2f6ef44-3276-4bfe-909a-0db3adebbd69'};
const ZC_IDX={"blaster":[0.0,1.1079,-18.5],"boomer":[1.3079,0.6734,-25.1],"boss0":[2.1813,1.3668,-18.3],"boss1":[3.7481,1.7042,-16.6],"boss2":[5.6523,1.7308,-18.0],"boss3":[7.5831,1.562,-22.3],"boss4":[9.3451,1.5978,-16.5],"boss5":[11.1429,2.1198,-17.8],"buy":[13.4627,0.6716,-20.0],"clear":[14.3344,0.9334,-23.4],"click":[15.4677,0.3104,-24.6],"coin":[15.9782,0.2505,-24.9],"defeat":[16.4287,2.1047,-18.9],"gas":[18.7334,0.7878,-22.5],"gem":[19.7213,0.3176,-22.8],"gold_catch":[20.2389,1.0505,-21.6],"gold_in":[21.4894,1.0887,-21.1],"gold_out":[22.7781,0.7766,-22.8],"horde":[23.7546,1.4685,-19.4],"launch":[25.4231,1.9626,-14.7],"link":[27.5857,0.4439,-21.4],"lowhp":[28.2296,0.6383,-22.0],"m_bigdie":[29.0679,1.2,-19.1],"m_cmd":[30.4679,0.9891,-21.1],"m_elite":[31.657,1.28,-15.7],"m_hiss":[33.137,0.6802,-19.1],"m_slime":[34.0173,0.6,-23.2],"m_spawn":[34.8173,0.9202,-17.6],"mdie0":[35.9374,0.4747,-17.9],"mdie1":[36.6122,0.439,-20.1],"menu":[37.2512,0.5098,-20.8],"mg_count":[37.961,2.6758,-17.8],"mg_lose":[40.8368,1.0005,-16.3],"mg_win":[42.0373,1.3325,-17.7],"mhi0":[43.5698,0.4714,-20.1],"mhi1":[44.2412,0.48,-27.2],"mhi2":[44.9212,0.48,-24.0],"mhi3":[45.6012,0.4473,-24.1],"mlo0":[46.2485,0.6,-17.7],"mlo1":[47.0485,0.6,-15.7],"mlo2":[47.8485,0.6,-16.0],"mlo3":[48.6485,0.6,-19.0],"mortar":[49.4485,0.9995,-19.9],"mshA0":[50.648,0.48,-17.2],"mshA1":[51.328,0.48,-16.6],"mshA2":[52.008,0.4731,-17.9],"mshA3":[52.6811,0.446,-16.5],"mshB0":[53.3271,0.48,-21.1],"mshB1":[54.0071,0.48,-18.1],"mshB2":[54.6871,0.48,-19.5],"n_beacon":[55.3671,0.789,-17.6],"n_meteor":[56.3561,1.28,-19.2],"n_metwarn":[57.8361,1.1101,-14.2],"n_route":[59.1462,0.9866,-16.2],"pact":[60.3328,1.0382,-18.5],"phase":[61.571,1.966,-19.2],"revive":[63.7369,0.888,-19.9],"swarm":[64.825,0.6645,-20.5],"u_bossdie":[65.6895,2.3198,-18.4],"u_card":[68.2093,0.5064,-19.9],"u_chestdrop":[68.9157,0.5889,-22.8],"u_evo":[69.7046,1.9055,-17.9],"u_evoready":[71.8101,0.6859,-24.8],"u_hit":[72.696,0.2488,-23.1],"u_hurt":[73.1448,0.48,-21.5],"u_jackpot":[73.8248,1.9233,-19.7],"u_lvl":[75.9481,0.8189,-20.9],"u_rare":[76.967,0.7052,-23.3],"u_vault":[77.8722,0.9965,-21.5],"u_wup":[79.0687,0.5116,-21.3],"w0":[79.7803,0.3713,-17.6],"w1":[80.3516,0.6096,-16.3],"w10":[81.1612,0.4388,-19.5],"w11":[81.8,0.3622,-27.1],"w12":[82.3623,0.5322,-21.1],"w13":[83.0944,0.48,-18.6],"w14":[83.7744,0.9361,-18.4],"w2":[84.9106,0.6607,-16.7],"w28":[85.7713,0.7947,-13.8],"w29":[86.766,0.6189,-19.4],"w30":[87.5849,0.5521,-25.5],"w31":[88.337,0.5108,-15.0],"w9":[89.0479,0.4529,-19.9],"warn":[89.7008,0.6998,-14.5]};
/* 예전 이름 → 새 소리 (rate: 재생 속도, cap: 최대 길이 초) */
const ZC_MAP={Pulsar_Spear:'w0',Event_Horizon:'w1',Corona_Burst:'w2',Chain_Electrode:'w9',Comet_Harpoon:'w10',Orbital_Scythe:'w11',Cryo_Mine:'w12',Stellar_Shotgun:'w13',Photon_Drone:'w14',Flamethrower:'w28',Magnetic_Storm_Cannon:'w29',Clockwork_Blade:'w30',Gravity_Crusher:'w31',
  Z_mortar:'mortar',Z_boomer:'boomer',Z_swarm:'swarm',Z_gas:'gas',Z_mortar2:'mortar',Z_boomer2:'boomer',Z_swarm2:'swarm',Z_gas2:'gas',
  Shriek_0:'mshA0',Shriek_1:'mshA1',Shriek_2:'mshA2',Shriek_3:'mshA3',Shriek_4:'mshB0',Shriek_5:'mshB1',Shriek_6:'mshB2',
  Mon_Slime:'m_slime',Mon_Hiss:'m_hiss',Mon_Growl:'mlo0',Mon_Chirp:'mhi1',Mon_Death:'mdie1',Enemy_Death:'mdie0',Enemy_Spawn:'m_spawn',
  Roar_Elite:'m_elite',Roar_Death:'m_bigdie',Roar_Cmd:'m_cmd',Roar_Boss_0:'boss0',Roar_Boss_1:'boss1',Roar_Boss_2:'boss2',Roar_Boss_3:'boss3',Roar_Boss_4:'boss4',Roar_Boss_5:'boss5',
  Boss_Death:'u_bossdie',Player_Hit:'u_hurt',Damage_Impact:'u_hit',Weapon_Level_Up:'u_wup',Rare_Reward:'u_rare',Chest_Appear:'u_chestdrop',Chest_Open:'u_vault',
  Jp_Burst:'u_jackpot',Jp_Fanfare:'u_rare',Mm_Count:'mg_count',Mm_Win:'mg_win',Mm_Lose:'mg_lose',Evolution_Ready:'u_evoready',Evolution_Success:'u_evo'};
for(let i=0;i<7;i++){ZC_MAP['Mon_Hi'+i]='mhi'+(i%4);ZC_MAP['Mon_Lo'+i]='mlo'+(i%4)}
const ZC_RATE={Z_mortar2:.82,Z_boomer2:.85,Z_swarm2:.85,Z_gas2:.8};
const ZC_CAP={blaster:.24,w14:.5,w28:.55,w1:.5,launch:2,mg_count:2.7,gold_in:1.1,phase:1.6,defeat:2.1,u_bossdie:2.3};
const ZC_RAND=/^(m|w\d|mdie|mhi|mlo|msh|swarm|boomer|mortar|gas|u_hit|gem|coin)/;
const ZB={};let zcLoading=false;
function zcLoad(){if(zcLoading||!ac)return;zcLoading=true;
  fetch(ZC_SPR).then(r=>{if(!r.ok)throw Error('spr');return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).then(buf=>{const sr=buf.sampleRate;
    for(const k in ZC_IDX){const [o,d]=ZC_IDX[k],s0=Math.floor(o*sr),n=Math.max(1,Math.min(buf.length-s0,Math.floor(d*sr)));const nb=ac.createBuffer(buf.numberOfChannels,n,sr);
      for(let c=0;c<buf.numberOfChannels;c++)nb.copyToChannel(buf.getChannelData(c).subarray(s0,s0+n),c);ZB[k]=nb}
    window.ZC_READY=true},()=>{zcLoading=false;setTimeout(()=>{},0)})}
document.addEventListener('pointerdown',()=>zcLoad(),true);document.addEventListener('keydown',()=>zcLoad(),true);
const zcLast={};
function zplay(k,vol=.4,gap=.06,delay=0,rate=1){if(!ac||P.mute||audioHold||document.hidden)return false;zcLoad();sfxLoad();const b=ZB[k];if(!b||!sfxBus)return false;
  const t=ac.currentTime;if(t-(zcLast[k]??-9)<gap||voices>=12)return true;zcLast[k]=t;voices++;window.ZC_LOG&&ZC_LOG.push(k);
  try{const s=ac.createBufferSource(),g=ac.createGain(),rms=ZC_IDX[k][2],m=Math.min(2.5,Math.max(.6,Math.pow(10,(-15-rms)/20)));
    s.buffer=b;s.playbackRate.value=rate*(ZC_RAND.test(k)?.93+Math.random()*.14:1);const cap=ZC_CAP[k]??(k[0]==='w'?.7:9),v=vol*m,t0=t+delay;
    g.gain.setValueAtTime(v,t0);if(b.duration>cap){g.gain.setValueAtTime(v,t0+cap-.07);g.gain.linearRampToValueAtTime(0,t0+cap)}
    s.connect(g);g.connect(sfxBus);s.onended=()=>voices--;s.start(t0);if(b.duration>cap)s.stop(t0+cap+.02)}catch{voices--}return true}
/* 예전 play() 호출을 새 소리로 돌린다 */
{const base=play;play=function(k,vol,gap=.06,delay=0){const m=ZC_MAP[k];if(m&&ZB[m])return zplay(m,vol,gap,delay,ZC_RATE[k]||1);return base(k,vol,gap,delay)}}
Object.assign(WSFX,{37:'Z_mortar',38:'Z_boomer',39:'Z_swarm',49:'Z_gas',43:'Z_mortar2',44:'Z_boomer2',45:'Z_swarm2',51:'Z_gas2'});
try{for(const [a,e] of Object.entries(EVO_OF)){if(e!=null&&!WSFX[e]&&WSFX[a])WSFX[e]=WSFX[a]+'2'}}catch{}
{const baseEvo=evoSfx;evoSfx=function(w,e){if(ZB.u_evo&&!SFXB[WSFX[w]+'_to_'+WSFX[e]]){zplay('u_evo',.5,.3);return true}return baseEvo(w,e)}}
/* 합성음(sfx) 대체 */
const ZC_UI=['pick','boon','chest','swap','miniask','vault'];
{const base=sfx;sfx=function(k){try{if(ac&&!P.mute&&ZB.click){
    if(k==='fire'&&zplay('blaster',.12,.15))return;
    if(k==='coin'&&zplay('coin',.22,.07))return;
    if(k==='alert'&&zplay('warn',.4,.5))return;
    if(k==='hurt'&&zplay('u_hurt',.4,.12))return;
    if(k==='evolve'&&zplay('u_evo',.45,.4))return;
    if(k==='pick'){if(ZC_UI.includes(mode)?zplay('u_card',.4,.2):mode==='play'?zplay('gem',.2,.05):zplay('click',.35,.06))return}}}catch{}return base(k)}}
/* 텍스트 알림 → 효과음 */
function zcRoute(s){if(!s||!R)return;s=String(s);
  if(/제 \d+ 구역|Sector \d/.test(s)){zplay('n_route',.5,2);zplay('n_beacon',.45,2,1)}
  else if(/출구 포탈 열림|숨겨진 통로|Exit portal|hidden passage/i.test(s))zplay('n_route',.5,2);
  if(/골드 러너 출현|Gold Runner!/.test(s))zplay('gold_in',.5,2);
  if(/골드 러너 포획|Gold Runner caught/.test(s))zplay('gold_catch',.55,2);
  if(/대군 몰아치기|HORDE/.test(s))zplay('horde',.55,3);
  if(/계약 체결|Pact sealed/.test(s))zplay('pact',.5,1);
  if(/운석 지대 접근|운석 지대 —|Meteor field|운석 군주/.test(s))zplay('n_metwarn',.55,2);
  if(/종결자|최종 보스|보스 출현 1분|행성 파괴|최종 충격파|특이점 출현|포위 습격|협공|구역 불안정|중력 포위망|TERMINATOR|Final boss|Boss in 1/.test(s))zplay('warn',.45,1.5);
  if(/부활|Revived|불사조의 불씨/.test(s))zplay('revive',.5,2);
  if(/수송선 격추|Transport down|진화 보급 상자/.test(s))zplay('u_chestdrop',.45,1);
  if(/화물선 격침|Freighter lost/.test(s))zplay('gold_out',.45,2)}
{const b=qBanner;qBanner=function(t1,t2,...a){try{zcRoute(t1+' '+(t2||''))}catch{}return b(t1,t2,...a)}}
{const b=warn;warn=function(ko,en){try{zcRoute(ko+' '+(en||''))}catch{}return b(ko,en)}}
/* 출격 · 결과 */
{const b=launch;launch=function(...a){const r0=R;const res=b(...a);try{if(R&&R!==r0)zplay('launch',.5,2)}catch{}return res}}
let ZC_END='';
{const b=finish;finish=function(win,...a){const res=b(win,...a);try{if(mode==='end'){ZC_END=win?'ending':'over';zplay(win?'clear':'defeat',.55,2);musicSync()}}catch{}return res}}
{const b=pHit;pHit=function(n,src,...a){const res=b(n,src,...a);try{if(res!==false&&/운석|Meteor/i.test(String(src)))zplay('n_meteor',.5,.4)}catch{}return res}}
/* 상태 감시: 메뉴 열림, 체력 위기, 단계 전환, 운석 낙하, 구매 */
let zcM='',zcLow=0,zcPh=-1,zcBig=0,zcRock=0,zcCash=null,zcHpOk=true;
setInterval(()=>{try{
  if(mode!==zcM){const pm=zcM;zcM=mode;
    if(mode==='boon')zplay('menu',.45,1);else if(mode==='pick')zplay('u_lvl',.45,.5);else if(mode==='miniask'||mode==='race')zplay('menu',.4,1);
    else if(mode==='play'&&pm==='revive')zplay('revive',.5,2);
    else if(mode==='cleared'){ZC_END='ending';zplay('clear',.55,2)}
    if(mode==='home'||mode==='shop')ZC_END='';musicSync()}
  const r=R;if(r&&mode==='play'&&r.p){const f=r.p.hp/r.p.max;if(f<.25&&f>0){if(zcHpOk&&performance.now()>zcLow){zplay('lowhp',.5,2);zcLow=performance.now()+9000}zcHpOk=false}else if(f>.35)zcHpOk=true;
    if(typeof phaseOf==='function'&&typeof runDur==='function'&&runDur()===CAMPAIGN&&!drill){const ph=phaseOf(r.t);if(zcPh>=0&&ph>zcPh)zplay('phase',.45,3);zcPh=ph}
    const m=r.met;if(m&&m.t>0){const bn=(m.big||[]).length,rn=(m.rocks||[]).length;if(bn>zcBig)zplay('n_meteor',.45,.6);if(rn>zcRock+3)zplay('n_meteor',.25,1.1);zcBig=bn;zcRock=rn}else{zcBig=0;zcRock=0}}
  if(!r)zcPh=-1;
  const c=P.cash;if(zcCash!=null&&typeof c==='number'&&c<zcCash&&mode!=='play')zplay('buy',.45,.5);zcCash=typeof c==='number'?c:null;
}catch{}},120);
/* 배경음: CDN 곡 + 예전 곡으로 되돌아가기 */
const ZC_OLD={...MUSIC_MAP};
for(const k in ZC_MUS)MUSIC_MAP[k]=ZC_CDN+ZC_MUS[k]+'.mp3';
Object.assign(TRACK_VOL,{hangar:.42,ending:.5,over:.5});for(let i=1;i<=6;i++){TRACK_VOL['bgm'+i]=.5;TRACK_VOL['boss'+i]=.55}
track=function(k){const url=MUSIC_MAP[k]||(k==='hangar'?(ZC_OLD.boss5||'./assets/music/stage5_boss.mp3'):(k==='mining'?ART.music:AUD.music[k]));if(MEL_K!==k){MEL_K=k;try{MEL.pause()}catch{}MEL.src=url;MEL.loop=true}MEL.volume=TRACK_VOL[k]??.5;try{MEL.playbackRate=1}catch{}TRACKS[k]=MEL;return MEL};
MEL.addEventListener('error',()=>{const k=MEL_K;if(!k||!MUSIC_MAP[k]||!MUSIC_MAP[k].startsWith(ZC_CDN))return;const old=k==='hangar'?(ZC_OLD.boss5||'./assets/music/stage5_boss.mp3'):ZC_OLD[k];if(old){MUSIC_MAP[k]=old}else delete MUSIC_MAP[k];delete MUSIC_BAD[k];MEL_K='';musicKey='';setTimeout(()=>{try{musicSync()}catch{}},50)});
{const base=musicSync;musicSync=function(...a){
  if((mode==='end'||mode==='cleared')&&ZC_END&&MUSIC_MAP[ZC_END]){const want=!musicOff&&!P.mute&&!document.hidden;
    if(want){if(musicKey!==ZC_END){music=track(ZC_END);musicKey=ZC_END;try{music.currentTime=0}catch{}musicWait=false}
      if(music.paused&&!musicWait&&performance.now()>musicRetry){musicWait=true;music.play().then(()=>{musicWait=false},()=>{musicWait=false;musicRetry=performance.now()+1500})}}
    else if(!music.paused)music.pause();return}
  if(musicKey==='ending'||musicKey==='over'){try{music.pause()}catch{}musicKey=''}
  return base(...a)}}
document.addEventListener('pointerdown',()=>{try{if((mode==='end'||mode==='cleared')&&ZC_END&&MEL.paused){musicRetry=0;musicWait=false;musicSync()}}catch{}},true);
/* ===== END ZC ===== */
/* 카드(아이템·특전·보물) 고를 때 */
document.addEventListener('click',ev=>{try{if(!ZC_UI.includes(mode))return;const b=ev.target&&ev.target.closest&&ev.target.closest('button,.card,.opt,[data-i]');if(b)zplay('u_card',.42,.2)}catch{}},true);
