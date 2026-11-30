import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=process.argv[2]??new URL('../',import.meta.url).pathname;
const mime={html:'text/html',js:'application/javascript',png:'image/png',webp:'image/webp',css:'text/css'};
const server=createServer(async(req,res)=>{
 try{
  const file=new URL(req.url,'http://127.0.0.1').pathname.slice(1)||'visual-walk.html';
  if(!/^[a-z0-9-]+\.(?:html|js|png|webp|css)$/i.test(file))throw Error('unexpected test path');
  res.setHeader('Content-Type',mime[file.split('.').at(-1)]);res.end(await readFile(join(root,file)));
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
  assert.equal(await canvas.isVisible(),false);
 };
 const ready=async()=>{
  await loader.waitFor({state:'hidden',timeout:60000});
  assert.equal(await page.locator('#version').innerText(),'Next 140');
  assert.ok(await canvas.evaluate(e=>!e.inert&&!e.hasAttribute('aria-busy')));
  assert.equal(await page.evaluate(()=>Boolean(window.__townMotion?.().ready)),true);
  const art=await canvas.evaluate(e=>Array.from(e.getContext('2d').getImageData(1200,150,1,1).data));
  assert.ok(art.slice(0,3).some(Boolean));
 };
 const a=gate(),ref=gate(),batch=gate(),batchStarted=gate();
 await page.route(/target-motion\.js\?v=140-startup$/,async route=>{await a.wait;await route.continue();});
 await page.route(/visual-target\.html\?/,async route=>{await ref.wait;await route.continue();});
 await page.route(/target-batch-01\.js\?/,async route=>{batchStarted.open();await batch.wait;await route.continue();});
 await page.goto(url,{waitUntil:'commit'});await loading('connection',0);
 a.open();await loading('engine',1);
 await Promise.race([batchStarted.wait,new Promise((_,fail)=>setTimeout(()=>fail(Error('batch should start before the reference is unblocked')),7000))]);
 ref.open();await loading('reference',2);batch.open();await ready();
 assert.equal(await loader.evaluate(e=>e.hidden),true);
 await canvas.focus();
 const x=await page.evaluate(()=>window.__townMotion().player.x);
 await page.keyboard.down('ArrowRight');
 try{await page.waitForFunction(x=>window.__townMotion().player.x>x+2,x);}
 finally{await page.keyboard.up('ArrowRight');}
 await page.unrouteAll();await page.reload({waitUntil:'commit'});await ready();
 await page.reload({waitUntil:'commit'});await ready();
 console.log('blocked stages advance only after resource release; cached reloads and reduced motion are interactive');

 await page.route(/visual-target\.html\?/,route=>route.abort(),{times:1});
 await page.goto(url,{waitUntil:'commit'});
 await page.getByRole('button',{name:'重新載入'}).waitFor();
 assert.match(await page.getByRole('status').first().textContent(),/沒能載入小鎮/);
 assert.equal(await canvas.evaluate(e=>e.inert),true);assert.equal(await meter.count(),0);
 await page.getByRole('button',{name:'重新載入'}).click();await ready();
 console.log('failed art renders accessible retry, and retry revives the scene');

 await page.route(/target-batch-01-plate\.js(?:\?|$)/,route=>route.abort(),{times:1});
 await page.goto(url,{waitUntil:'commit'});
 await page.getByRole('button',{name:'重新載入'}).waitFor();
 assert.equal(await loader.getAttribute('data-stage'),'error');
 assert.equal(await canvas.evaluate(e=>e.inert),true);
 assert.equal(await page.locator('#version').innerText(),'Next 140');
 await page.getByRole('button',{name:'重新載入'}).click();await ready();
 console.log('missing batch dependency triggers retry rather than displaying the old scene');

 await page.route(/target-startup\.js\?/,route=>route.abort(),{times:1});
 await page.goto(url,{waitUntil:'commit'});
 await page.getByRole('button',{name:'重新載入'}).waitFor();
 assert.equal(await loader.getAttribute('data-stage'),'error');
 await page.getByRole('button',{name:'重新載入'}).click();await ready();
 console.log('unavailable startup module also recovers through the HTML fallback');
 await page.close();
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
