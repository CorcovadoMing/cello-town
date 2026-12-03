// Run against an HTTP-served Next build. Chrome emits trusted 390px touches.
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert=require('node:assert/strict');
const url=process.env.TOWN_URL || 'http://127.0.0.1:8080/rpg/visual-walk.html';
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);
 try {
  for(const onFur of [true,false]){
   const page=await browser.newPage({viewport:{width:390,height:820},hasTouch:true,isMobile:true});
   try {
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    await page.goto(url);
    await page.waitForFunction(()=>window.__townMotion?.().ready&&__townMotion().petContact.ready,null,{timeout:45000});
    const q=await page.locator('canvas').boundingBox();
    const tap=(x,y)=>page.touchscreen.tap(q.x+q.width*x/1672,q.y+q.height*y/941);
    await tap(800,620);
    await page.waitForFunction(()=>{
     const s=__townMotion(),{cat,player}=s;
     return player.x>760&&player.x<796&&cat.walking&&cat.x>699&&cat.x<740;
    },null,{timeout:5000});
    const [x,y]=await page.evaluate(onFur=>{
     const c=__townMotion().cat;
     // The old (+11,-40) probe may actually land on an ear or
     // head as the cat turns. The west-side control stays beyond
     // every native moving cel and still on navigable dirt.
     return onFur?[c.x+3,c.y-17]:[c.x-46,c.y-6];
    },onFur);
    await tap(x,y);
    await page.waitForFunction(()=>{const s=__townMotion();return !s.player.walking&&!s.path;},null,{timeout:4500});
    const end=await page.evaluate(()=>__townMotion().player);
    const goal=onFur?[800,620]:[x,y];
    assert.ok(Math.hypot(end.x-goal[0],end.y-goal[1])<4,JSON.stringify({onFur,goal,end}));
    assert.deepEqual(errors,[]);
   } finally { await page.close(); }
  }
  console.log('Opaque walking cat preserves the original route; transparent adjacent ground retargets it.');
 } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
