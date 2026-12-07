/* ===== Z9: 격납고(기체 선택 화면) 배경음 — 파일 없이 WebAudio로 합성한 음산한 대기음. 출격 직전 파일럿의 심장 박동 ===== */
const HB={on:false,g:null,nodes:[],next:0,ping:0,ctx:null,dead:false};
function hbImpulse(ctx,sec){const n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
function hbNoise(ctx){const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.98+(Math.random()*2-1)*.02;d[i]=l*6}return b}
/* 그래프 구성: ctx는 실시간 또는 오프라인(검사용) 어느 쪽이든 */
function hbBuild(ctx,dest,vol){const t=ctx.currentTime,nodes=[],osc=(type,f,det)=>{const o=ctx.createOscillator();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;o.start(t);nodes.push(o);return o},gain=v=>{const g=ctx.createGain();g.gain.value=v;return g},lfo=(f,amt,param)=>{const o=osc('sine',f),g=gain(amt);o.connect(g);g.connect(param)};
  const master=gain(0),comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=3;master.connect(comp);comp.connect(dest);master.gain.setValueAtTime(0,t);master.gain.linearRampToValueAtTime(vol,t+2.5);
  const rev=ctx.createConvolver();rev.buffer=hbImpulse(ctx,3.2);const wet=gain(.55);rev.connect(wet);wet.connect(master);
  /* 저음 드론: 라(55Hz) 두 톱니파를 살짝 어긋나게 + 서브 */
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=250;lp.Q.value=3;const dg=gain(.3);lp.connect(dg);dg.connect(master);dg.connect(rev);
  osc('sawtooth',55).connect(lp);osc('sawtooth',55,9).connect(lp);const sub=gain(.5);osc('sine',27.5).connect(sub);sub.connect(lp);lfo(.045,70,lp.frequency);
  /* 불안한 반음(시♭)이 천천히 드나듦 */
  const bg=gain(0);osc('sine',58.27).connect(bg);bg.connect(master);lfo(.031,.11,bg.gain);
  /* 차가운 패드: 라·미♭(증4도)·시♭ — 풀리지 않는 화음 */
  const pf=ctx.createBiquadFilter();pf.type='lowpass';pf.frequency.value=620;const pg=gain(.085);pf.connect(pg);pg.connect(rev);pg.connect(master);lfo(.07,.035,pg.gain);lfo(.02,260,pf.frequency);
  for(const [f,d] of [[220,-6],[220,7],[311.13,4],[233.08,-5],[440,3]])osc('triangle',f,d).connect(pf);
  /* 격납고 공기: 좁은 대역 잡음 */
  const ns=ctx.createBufferSource();ns.buffer=hbNoise(ctx);ns.loop=true;const nf=ctx.createBiquadFilter();nf.type='bandpass';nf.frequency.value=420;nf.Q.value=1.4;const ng=gain(.05);ns.connect(nf);nf.connect(ng);ng.connect(master);ng.connect(rev);lfo(.053,240,nf.frequency);lfo(.09,.03,ng.gain);ns.start(t);nodes.push(ns);
  return {master,rev,nodes}}
/* 구간 [from,to) 안의 심장 박동·먼 금속음을 예약 */
const HB_NOTES=[880,1046.5,1244.5,932.33,1318.5,739.99];
function hbSched(ctx,h,from,to,st){while(st.next<to){const t=Math.max(st.next,from);for(const [off,v,f0] of [[0,.5,62],[.27,.34,54]]){const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.setValueAtTime(f0*2.4,t+off);o.frequency.exponentialRampToValueAtTime(58,t+off+.16);g.gain.setValueAtTime(.0001,t+off);g.gain.exponentialRampToValueAtTime(v,t+off+.012);g.gain.exponentialRampToValueAtTime(.0001,t+off+.3);o.connect(g);g.connect(h.master);o.start(t+off);o.stop(t+off+.34)}
    st.beat=(st.beat||0)+1;st.next+=st.beat%16>=12?1.32:1.62}   // 가끔 박동이 빨라졌다가 가라앉음
  while(st.ping<to){const t=Math.max(st.ping,from),f=HB_NOTES[Math.floor(Math.random()*HB_NOTES.length)],o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*.985,t+2.4);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.045,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+2.5);o.connect(g);g.connect(h.rev);g.connect(h.master);o.start(t);o.stop(t+2.6);st.ping+=6+Math.random()*8}}
const hbWant=()=>mode==='home'&&!musicOff&&!P.mute&&!audioHold&&!document.hidden&&!!ac&&ac.state==='running';
function hbStop(){if(!HB.on)return;HB.on=false;const h=HB.h,ctx=HB.ctx;HB.h=null;try{const t=ctx.currentTime;h.master.gain.cancelScheduledValues(t);h.master.gain.setValueAtTime(h.master.gain.value,t);h.master.gain.linearRampToValueAtTime(0,t+.5);setTimeout(()=>{for(const n of h.nodes){try{n.stop()}catch{}}try{h.master.disconnect()}catch{}},650)}catch{}}
function hbTick(){if(HB.on&&HB.dead){HB.on=false;HB.h=null;HB.dead=false}   // 화면 이탈로 노드가 강제 정지된 뒤에는 새로 만든다
  if(hbWant()){if(!HB.on){try{HB.ctx=ac;HB.h=hbBuild(ac,ac.destination,.42);HB.h.nodes[0].addEventListener('ended',()=>{if(HB.on)HB.dead=true});HB.st={next:ac.currentTime+1.2,ping:ac.currentTime+4,beat:0};HB.on=true}catch{HB.on=false}}
    if(HB.on)try{hbSched(ac,HB.h,ac.currentTime,ac.currentTime+.6,HB.st)}catch{}}
  else if(HB.on)hbStop()}
{const base=musicSync;musicSync=function(...a){const r=base(...a);try{hbTick()}catch{}return r}}
/* 격납고에서는 화면을 다시 누르면 소리 잠금을 푼다 (전투 음악은 기존 규칙대로 전투 복귀 때만) */
document.addEventListener('pointerdown',()=>{if(mode==='home'&&audioHold&&!document.hidden){audioHold=false;try{if(ac&&ac.state==='suspended')ac.resume().catch(()=>{})}catch{}}},{capture:true});
