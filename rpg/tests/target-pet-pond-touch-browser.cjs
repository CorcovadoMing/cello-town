// Run against the actual Next site served locally. These are trusted touch
// events, not directly triggered controller actions or mocked navigation.
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert=require('node:assert/strict');
const url=process.env.TOWN_URL || 'http://127.0.0.1:8080/rpg/visual-walk.html';
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);
 try {
  for(const [target,enterContact] of [[[106,750],true],[[860,646],false]]){
   const page=await browser.newPage({viewport:{width:390,height:820},hasTouch:true,isMobile:true});
   try{
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    await page.goto(url);
    await page.waitForFunction(()=>window.__townMotion?.().ready&&__townMotion().petContact.ready,null,{timeout:45000});
    const q=await page.locator('canvas').boundingBox(),cdp=await page.context().newCDPSession(page);
    const tap=async(x,y)=>{
     await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:q.x+q.width*x/1672,y:q.y+q.height*y/941}]});
     await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    };
    const cat=await page.evaluate(()=>__townMotion().cat);
    await tap(cat.x+4,cat.y-23);
    await page.waitForFunction(()=>__townMotion().petContact.approaching,null,{timeout:3500});
    await tap(...target);
    if(enterContact){
     await page.waitForFunction(()=>[2,3].includes(__townMotion().petContact.phase),null,{timeout:4000});
     assert.equal(await page.evaluate(()=>__townMotion().ripples),0);
    }else{
     await page.waitForFunction(()=>{const s=__townMotion();return !s.player.walking&&s.path===0&&Math.abs(s.player.x-860)<1;},null,{timeout:4500});
     assert.equal(await page.evaluate(()=>__townMotion().petContact.phase),null);
    }
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
  console.log('Pond tap preserves the native petting approach; legal ground touch still supersedes it.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
