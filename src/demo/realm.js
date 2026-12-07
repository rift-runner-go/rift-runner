const {chromium}=require('/usr/local/lib/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1060,height:580}});
const dir='f/realm';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
const U=['https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftreward','https://onyx.testnets.gno.land/r/g1xdgaqylxtq8jzjc2dfr5vfttcyg53np6tmjxx4/riftrank'];
let k=0;for(const u of U){await pg.goto(u,{waitUntil:'networkidle',timeout:45000}).catch(e=>console.log('nav',String(e).slice(0,100)));await pg.waitForTimeout(1500);
 const H=await pg.evaluate(()=>Math.max(0,document.documentElement.scrollHeight-innerHeight));console.log(u,H,await pg.title());
 for(let i=0;i<120;i++){const x=i<20?0:Math.min(1,(i-20)/90);await pg.evaluate(y=>window.scrollTo(0,y),Math.round((x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2)*Math.min(H,700)));await pg.screenshot({path:`${dir}/${String(k++).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}}
await b.close();console.log('REALMDONE')})();
