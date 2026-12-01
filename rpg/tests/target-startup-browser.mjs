import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=process.argv[2]??new URL('../',import.meta.url).pathname;
const expectedVersion=(await readFile(join(root,'visual-walk.html'),'utf8')).match(/>Next (\d+)<\/small>/)?.[1];
assert.ok(expectedVersion);
const mime={html:'text/html',js:'application/javascript',png:'image/png',webp:'image/webp',css:'text/css'};
const server=createServer(async(req,res)=>{
 try{
  const file=new URL(req.url,'http://127.0.0.1').pathname.slice(1)||'visual-walk.html';
  if(!/^[a-z0-9-]+\.(?:html|js|png|webp|css)$/i.test(file))throw Error('unexpected test path');
  res.setHeader('Content-Type',mime[file.split('.').at(-1)]);
  if(file.startsWith('target-'))res.setHeader('Cache-Control','public, max-age=86400, immutable');
  res.end(await readFile(join(root,file)));
 }catch{res.statusCode=404;res.end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port+'/';
const gate=()=>{let open;const wait=new Promise(r=>{open=r;});return {wait,open};};
let browser;
try{
 browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{});
 const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 const loader=page.locator('#town-startup'),canvas=page.locator('canvas'),meter=page.getByRole('progressbar');
 const loading=async(stage,n)=>{
  await loader.locator('xpath=self::*[@data-stage="'+stage+'"]').waitFor();
  assert.equal(await meter.evaluate(e=>e.value),n);
  assert.ok(await canvas.evaluate(e=>e.inert&&e.getAttribute('aria-busy')==='true'));
 assert.equal(await page.locator('.town-hud').isVisible(),false);
  assert.equal(await canvas.isVisible(),false);
 };
 const ready=async()=>{
  await loader.waitFor({state:'hidden',timeout:60000});
  assert.equal(await page.locator('#version').textContent(),'Next '+expectedVersion);
  assert.ok(await canvas.evaluate(e=>!e.inert&&!e.hasAttribute('aria-busy')));
 assert.equal(await page.locator('.town-hud').isVisible(),true);
  assert.equal(await page.evaluate(()=>Boolean(window.__townMotion?.().ready)),true);
  const art=await canvas.evaluate(e=>Array.from(e.getContext('2d').getImageData(1200,150,1,1).data));
  assert.ok(art.slice(0,3).some(Boolean));
 };
 const a=gate(),batch=gate(),batchStarted=gate();
 let referenceRequests=0;
 await page.route(/target-motion\.js\?v=/,async route=>{await a.wait;await route.continue();});
 await page.route(/visual-target\.html\?/,async route=>{referenceRequests++;await route.abort();});
 await page.route(/target-batch-01\.js\?/,async route=>{batchStarted.open();await batch.wait;await route.continue();});
 await page.goto(url,{waitUntil:'commit'});await loading('connection',0);
 assert.equal(await loader.getByText('弓弦小鎮',{exact:true}).count(),0);
 assert.match(await loader.locator('#town-startup-count').innerText(),/0 \/ 4.+0 \/ 1/);
 a.open();await loading('engine',1);
 await Promise.race([batchStarted.wait,new Promise((_,fail)=>setTimeout(()=>fail(Error('the native batch should start independently')),7000))]);
 await loading('engine',1);
 await page.waitForFunction(()=>document.querySelector('#town-startup-transfer').textContent.includes('MB'));
 assert.match(await loader.locator('#town-startup-transfer').innerText(),/總量未知/);
 await page.getByRole('button',{name:'重新載入'}).waitFor({timeout:14000});
 assert.match(await loader.locator('#town-startup-note').innerText(),/仍在等待/);
 batch.open();await ready();
 assert.equal(referenceRequests,0,'the native game must not load the old full reference');
 assert.equal(await loader.evaluate(e=>e.hidden),true);
 assert.match(await loader.locator('#town-startup-count').textContent(),/4 \/ 4.+1 \/ 1/);
 const decoded=(await loader.locator('#town-startup-images').textContent()).match(/(\d+) \/ (\d+)/);
 assert.ok(decoded&&decoded[1]===decoded[2]&&Number(decoded[1])>100);
 await canvas.focus();
 const x=await page.evaluate(()=>window.__townMotion().player.x);
 await page.keyboard.down('ArrowRight');
 try{await page.waitForFunction(x=>window.__townMotion().player.x>x+2,x);}
 finally{await page.keyboard.up('ArrowRight');}
 await page.unrouteAll();await page.reload({waitUntil:'commit'});await ready();
 await page.reload({waitUntil:'commit'});await ready();
 console.log('blocked stages advance only after resource release; cached reloads and reduced motion are interactive');

 await page.route(/target-batch-01-plate\.js(?:\?|$)/,route=>route.abort(),{times:1});
 await page.goto(url,{waitUntil:'commit'});
 await page.getByRole('button',{name:'重新載入'}).waitFor();
 assert.equal(await loader.getAttribute('data-stage'),'error');
 assert.equal(await canvas.evaluate(e=>e.inert),true);
 assert.equal(await page.locator('#version').textContent(),'Next '+expectedVersion);
 await page.getByRole('button',{name:'重新載入'}).click();await ready();
 console.log('missing batch dependency triggers retry rather than displaying the old scene');

 await page.route(/target-startup\.js\?/,route=>route.abort(),{times:1});
 await page.goto(url,{waitUntil:'commit'});
 await page.getByRole('button',{name:'重新載入'}).waitFor();
 assert.equal(await loader.getAttribute('data-stage'),'error');
 await page.getByRole('button',{name:'重新載入'}).click();await ready();
 console.log('unavailable startup module also recovers through the HTML fallback');
 await page.close();
 const legacy=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 let legacyReferences=0;legacy.on('request',r=>{if(new URL(r.url()).pathname.endsWith('/visual-target.html'))legacyReferences++;});
 await legacy.goto(url+'visual-concept-walk.html',{waitUntil:'commit'});
 await legacy.waitForFunction(()=>window.__townMotion?.().ready,null,{timeout:60000});
 assert.ok(legacyReferences>=1,'legacy preview still needs the full reference');
 console.log('legacy preview still renders with its original artwork');
 await legacy.close();

 for(const width of [390,1180]){
  const context=await browser.newContext({viewport:{width,height:844},reducedMotion:'reduce'});
  const measured=await context.newPage(),cdp=await context.newCDPSession(measured);
  const setup=(cache)=>cdp.send('Network.emulateNetworkConditions',{
   offline:false,latency:cache?0:90,downloadThroughput:cache?-1:8_000_000,uploadThroughput:-1,
  });
  await cdp.send('Network.enable');
  await measured.addInitScript(()=>{
   const decode=HTMLImageElement.prototype.decode;let invoked=0;
   let release;const paused=new Promise(r=>{release=r;});window.releaseStartupImages=release;
   HTMLImageElement.prototype.decode=function(){
    const promise=decode.call(this);
    if(++invoked===43){window.startupImageGateReached=true;return promise.then(()=>paused);}
    return promise;
   };
  });
  const play=async(kind)=>{
   await setup(kind==='warm');
   await measured.goto(url,{waitUntil:'commit'});
   await measured.waitForFunction(()=>window.startupImageGateReached&&/處理中 [1-9]/.test(document.querySelector('#town-startup-images')?.textContent)&&
      /已解碼 [1-9]/.test(document.querySelector('#town-startup-images').textContent),null,{timeout:60000});
   await measured.waitForFunction(()=>document.querySelector('#town-startup-transfer')?.textContent.includes('MB')||
      document.querySelector('#town-startup-transfer')?.textContent.includes('快取'));
   const progress=await measured.evaluate(()=>Object.fromEntries(['count','images','transfer','elapsed'].map(id=>[id,document.querySelector('#town-startup-'+id).textContent])));
   if(process.env.TOWN_STARTUP_PROOF)
    await measured.locator('#town-startup').screenshot({path:join(process.env.TOWN_STARTUP_PROOF,kind+'-'+width+'.png')});
   assert.match(progress.count,/0 \/ 1/);
   assert.match(progress.images,/處理中 [1-9]/);
   if(kind==='cold')assert.match(progress.transfer,/已傳輸 [0-9.]+ MB.+總量未知/);
   if(kind==='warm')assert.match(progress.transfer,/快取/);
   await measured.evaluate(()=>window.releaseStartupImages());
   await measured.locator('#town-startup').waitFor({state:'hidden',timeout:60000});
   assert.match(await measured.title(),/弓弦小鎮/);
   console.log('progress',width,kind,JSON.stringify(progress));
  };
  await play('cold');
  await measured.goto('about:blank');
  await play('warm');
  await context.close();
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
