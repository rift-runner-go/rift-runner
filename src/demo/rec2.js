const {chromium}=require('/usr/local/lib/node_modules/playwright');const fs=require('fs');
const SC=process.argv[2].split(',').map(x=>{const [n,f]=x.split(':');return [n,+f]});const warm=process.argv[3]==='warm';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1060,height:580}});await ctx.addInitScript({path:'vtime.js'});
const pg=await ctx.newPage();pg.on('dialog',d=>d.accept());pg.on('pageerror',e=>console.log('ERR',String(e).slice(0,160)));
await pg.goto('https://modudao2025-maker.github.io/gnome-survival/?demo='+Date.now(),{waitUntil:'load'});await pg.waitForTimeout(6000);
await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='English');b&&b.click()});await pg.waitForTimeout(2500);
for(let i=0;i<30;i++)await pg.evaluate(()=>__tick(33.333));
await pg.addScriptTag({path:'director.js'});await pg.addScriptTag({path:'director2.js'});
if(warm){await pg.evaluate(()=>D.setup('fight'));for(let i=0;i<40;i++)await pg.evaluate(()=>{D.frame('fight',20,270);__tick(33.333)})}
for(const [name,n] of SC){const dir='f/'+name;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});const t0=Date.now();
  await pg.evaluate(nm=>D.setup(nm),name);
  for(let i=0;i<n;i++){await pg.evaluate(([nm,i,n])=>{D.frame(nm,i,n);__tick(33.333)},[name,i,n]);await pg.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}
  console.log(name,n,((Date.now()-t0)/n|0)+'ms/f');fs.writeFileSync('f/'+name+'.done','1')}
await b.close();console.log('ALLDONE')})();
