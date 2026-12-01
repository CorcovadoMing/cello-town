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
  assert.equal(await page.locator('#version').innerText(),'Next '+expectedVersion);
  assert.ok(await canvas.evaluate(e=>!e.inert&&!e.hasAttribute('aria-busy')));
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
 a.open();await loading('engine',1);
 await Promise.race([batchStarted.wait,new Promise((_,fail)=>setTimeout(()=>fail(Error('the native batch should start independently')),7000))]);
 await loading('engine',1);batch.open();await ready();
 assert.equal(referenceRequests,0,'the native game must not load the old full reference');
 assert.equal(await loader.evaluate(e=>e.hidden),true);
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
 assert.equal(await page.locator('#version').innerText(),'Next '+expectedVersion);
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
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
