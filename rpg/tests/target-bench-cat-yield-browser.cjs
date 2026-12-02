const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright'),fs=require('node:fs'),a=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});try{
 let p=await browser.newPage({viewport:{width:390,height:820},hasTouch:true,isMobile:true}), mode=process.env.BENCH_SIDE||'east',wait=(fn,v=null,t=12000)=>p.waitForFunction(fn,v,{timeout:t});
 await p.goto(process.env.TOWN_URL||'http://127.0.0.1:8080/rpg/visual-walk.html');await wait(()=>window.__townMotion?.().ready,null,45000);
 const q=await p.locator('canvas').boundingBox(),tap=(x,y)=>p.touchscreen.tap(q.x+q.width*x/1672,q.y+q.height*y/941);
 let east=mode!=='west',from=east?[1568,496]:[1344,485];
 await tap(...from);await wait(([x,y])=>{const s=__townMotion(),h=s.player;return !s.path&&!h.walking&&Math.hypot(h.x-x,h.y-y)<3;},from);await p.waitForTimeout(320);
 await p.evaluate(east=>{const src=document.querySelector('canvas'),c=Object.assign(document.createElement('canvas'),{width:290,height:271}),g=c.getContext('2d');let filter;
 window.c247={min:Infinity,phase:null};
 requestAnimationFrame(function tick(t){const {player:h,cat,bench,lap}=__townMotion(),d=Math.hypot(h.x-cat.x,h.y-cat.y);const sample={t,x:h.x,y:h.y,cx:cat.x,cy:cat.y,d};
 if(bench==='approach'&&h.walking&&d<c247.min){c247.min=d;c247.closest=sample;}
 if(bench==='approach'&&h.walking&&!c247.phase&& (east?h.x<=1503:h.x>=1395)){g.drawImage(src,east?1320:1245,278,290,271,0,0,290,271);c247.phase={...sample,png:c.toDataURL().split(',')[1]};}
 requestAnimationFrame(tick);});},east);
 await tap(1476,421);await wait(()=>__townMotion().bench==='seated');
 const r=await p.evaluate(()=>({s:c247,state:__townMotion().player}));a.equal(r.state.x,1476);a.equal(r.state.y,490);a.ok(r.s.phase,'expected the measured bench approach');
 if(r.s.phase){const {png,...phase}=r.s.phase;console.log(JSON.stringify({...r.s,phase,state:r.state}));if(process.env.BENCH_PROOF)fs.writeFileSync(process.env.BENCH_PROOF,Buffer.from(png,'base64'))}else console.log(JSON.stringify(r));
 a.ok(r.s.min>=30,'Cat must keep one visible side of the grounded bench approach');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
