import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {join,extname} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const root=process.argv[2],mount='/cello-town/next/';
assert.ok(root,'Pass the packaged Next root');
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,'http://localhost').pathname;
  if(!pathname.startsWith(mount))throw Error('prefix');
  const rest=pathname.slice(mount.length).replace(/\/$/,'/index.html');
  if(!/^(?:3D\/)?(?:vendor\/)?[\w.-]*$/.test(rest)||rest.includes('..'))throw Error('path');
  const body=await readFile(join(root,rest||'index.html'));
  const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png'};
  res.writeHead(200,{'content-type':mime[extname(rest||'index.html')]??'application/octet-stream'});res.end(body);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const base='http://127.0.0.1:'+server.address().port+mount;
let browser;
try{
 const flags=['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader'];
 browser=await chromium.launch({...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:flags});
 const page=await browser.newPage({viewport:{width:900,height:730},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',err=>errors.push(err.message));
 const stable={
  'cello-town-rpg-v1':'{"note":"stable sentinel","scope":"main"}',
  'cello-town-experimental-rpg-v1':'{"note":"experimental sentinel","scope":"experimental"}',
  'cello-town-3d-avatar-v1':'{"upper":4,"scope":"main"}',
  'cello-town-experimental-3d-avatar-v1':'{"upper":5,"scope":"experimental"}',
  'cello-town-next-lesson-v1':'{"note":"new Next quest has its own record"}'
 };
 const unchanged=async()=>assert.deepEqual(await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(stable)),stable);
 await page.goto(base+'town-classic.html?flat=1');
 await page.evaluate(values=>{for(const [key,value] of Object.entries(values))localStorage.setItem(key,value);},stable);
 await page.reload();
 await page.locator('#journal').click();
 assert.equal(await page.locator('#note').inputValue(),'');
 await page.locator('#note').fill('Next classic practice test');
 await unchanged();
 const nextJournal='cello-town-next-classic-v1';
 assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).note,nextJournal),'Next classic practice test');
 await page.reload();await page.locator('#journal').click();
 assert.equal(await page.locator('#note').inputValue(),'Next classic practice test');
 await page.goto(base+'3D/');
 await page.locator('#wardrobe-open').click();
 const outfit=page.locator('[data-option="upper:2"]');
 await outfit.click({timeout:20000});
 assert.equal(await outfit.getAttribute('aria-pressed'),'true');
 await unchanged();
 const nextAvatar='cello-town-next-3d-avatar-v1';
 assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).upper,nextAvatar),2);
 await page.reload();
 await page.locator('#wardrobe-open').click();
 await outfit.waitFor({timeout:20000});
 assert.equal(await outfit.getAttribute('aria-pressed'),'true');
 await unchanged();assert.deepEqual(errors,[]);
 console.log('Next classic journal and Next wardrobe save/reload; stable, experimental and integrated Next lesson bytes unchanged');
}finally{await browser?.close();await new Promise(done=>server.close(done));}
