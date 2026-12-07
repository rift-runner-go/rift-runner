const {chromium}=require('/usr/local/lib/node_modules/playwright');const fs=require('fs');
const SC=[['home',210],['fight',270],['route',270],['horde',240],['pact',180],['gold',270],['evo',270],['race',240],['tetris',150],['jackpot',210],['boss',330],['result',180]];
const start=process.argv[2]||'home',only=process.argv[3]||null;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1060,height:580}});await ctx.addInitScript({path:'vtime.js'});
const pg=await ctx.newPage();pg.on('dialog',d=>d.accept());pg.on('pageerror',e=>console.log('ERR',String(e).slice(0,160)));
await pg.goto('https://modudao2025-maker.github.io/gnome-survival/?demo='+Date.now(),{waitUntil:'load'});await pg.waitForTimeout(5000);
await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='English');b&&b.click()});await pg.waitForTimeout(2500);
for(let i=0;i<30;i++)await pg.evaluate(()=>__tick(33.333));
await pg.addScriptTag({path:'director.js'});
let go=false;for(const [name,n] of SC){if(name===start){go=true;if(name!=='home'&&name!=='fight'){await pg.evaluate(()=>D.setup('fight'));for(let i=0;i<40;i++)await pg.evaluate(()=>{D.frame('fight',20,270);__tick(33.333)})}}
  if(!go)continue;if(only&&name!==only&&!only.split(',').includes(name))continue;
  const dir='f/'+name;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});const t0=Date.now();
  await pg.evaluate(nm=>D.setup(nm),name);
  for(let i=0;i<n;i++){await pg.evaluate(([nm,i,n])=>{D.frame(nm,i,n);__tick(33.333)},[name,i,n]);await pg.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}
  console.log(name,n,((Date.now()-t0)/n|0)+'ms/f',JSON.stringify(await pg.evaluate(()=>[mode,R&&Math.round(R.t),R&&R.kills])));fs.writeFileSync('f/'+name+'.done','1')}
await b.close();console.log('ALLDONE')})();
