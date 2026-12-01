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
  await tap(536,408);
  await page.waitForFunction(()=>__townMotion().patio==='seated'&&__townMotion().player.x===477);
  await page.waitForTimeout(450);
  await page.evaluate(()=>{
   window.capture={min:Infinity};
   requestAnimationFrame(function update(){
    const {player:p,cat:c,patio}=__townMotion();
    if(p.walking&&patio==='approach'&&p.x<505){
     window.capture.min=Math.min(window.capture.min,Math.hypot(p.x-c.x,p.y-c.y));
     if(!window.capture.png&&p.y>=429){
      const cv=document.createElement('canvas');cv.width=260;cv.height=200;
      cv.getContext('2d').drawImage(document.querySelector('canvas'),368,287,260,200,0,0,260,200);
      window.capture.png=cv.toDataURL().split(',')[1];
      window.capture.phase={x:p.x,y:p.y,cx:c.x,cy:c.y};
     }
    }
    requestAnimationFrame(update);
   });
  });
  await tap(795,407);
  await page.waitForFunction(()=>__townMotion().patio==='seated'&&__townMotion().player.x===826);
  const {min,png,phase}=await page.evaluate(()=>window.capture);
  assert.ok(png&&Number.isFinite(min));
  if(process.env.PATIO_PROOF)fs.writeFileSync(process.env.PATIO_PROOF,Buffer.from(png,'base64'));
  console.log(JSON.stringify({min,phase}));
  assert.ok(min>=30,'Cat should leave the player a visible side of the aisle');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
