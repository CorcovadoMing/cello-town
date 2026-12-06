// Run with the Next game served locally (TOWN_URL optional).
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs');
const url=process.env.TOWN_URL||'http://127.0.0.1:8080/rpg/visual-walk.html';
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);
 try{
  const page=await browser.newPage({viewport:{width:390,height:820},isMobile:true,hasTouch:true});
  await page.goto(url);
  await page.waitForFunction(()=>window.__townMotion?.().ready,null,{timeout:45000});
  const q=await page.locator('canvas').boundingBox(),tap=(x,y)=>page.touchscreen.tap(q.x+q.width*x/1672,q.y+q.height*y/941);
  const seats=await page.evaluate(async()=>{
   const {previewPatioLayout}=await import(new URL('./target-patio.js',document.baseURI));
   return previewPatioLayout.objects.filter(o=>o.kind==='patio-chair').map(o=>({
    touch:{x:o.seat.x,y:o.seat.y-15},approach:o.approach
   }));
  });
  const [west,east]=seats;
  const sat=anchor=>page.waitForFunction(a=>__townMotion().patio==='seated'&&Math.hypot(__townMotion().player.x-a.x,__townMotion().player.y-a.y)<=2,anchor);
  await tap(west.touch.x,west.touch.y);
  await sat(west.approach);
  await page.waitForTimeout(450);
  await page.evaluate(({x,y})=>{
   window.capture={min:Infinity};
   requestAnimationFrame(function update(){
    const {player:p,cat:c,patio}=__townMotion();
    if(p.walking&&patio==='approach'&&p.x<x+28){
     window.capture.min=Math.min(window.capture.min,Math.hypot(p.x-c.x,p.y-c.y));
     if(!window.capture.png&&p.y>=y+60){
      const cv=document.createElement('canvas');cv.width=260;cv.height=200;
      cv.getContext('2d').drawImage(document.querySelector('canvas'),368,287,260,200,0,0,260,200);
      window.capture.png=cv.toDataURL().split(',')[1];
      window.capture.phase={x:p.x,y:p.y,cx:c.x,cy:c.y};
     }
    }
    requestAnimationFrame(update);
   });
  },west.approach);
  await tap(east.touch.x,east.touch.y);
  await sat(east.approach);
  const {min,png,phase}=await page.evaluate(()=>window.capture);
  assert.ok(png&&Number.isFinite(min));
  if(process.env.PATIO_PROOF)fs.writeFileSync(process.env.PATIO_PROOF,Buffer.from(png,'base64'));
  console.log(JSON.stringify({min,phase}));
  assert.ok(min>=30,'Cat should leave the player a visible side of the aisle');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
