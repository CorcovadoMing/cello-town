import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
import assert from 'node:assert/strict';

const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=process.argv[2], artifacts=process.argv[3]??'/tmp/town-next-check';
assert.ok(root,'Pass the packaged Next directory');
await mkdir(artifacts,{recursive:true});
const server=createServer(async (req,res)=>{
 try{
  const path=new URL(req.url,'http://localhost').pathname; if(!/^\/(?:[a-z0-9-]+\.[a-z]+)?$/.test(path))throw Error('outside preview');
  const f=path==='/'?'index.html':path.slice(1),content=await readFile(join(root,f));
  res.writeHead(200,{'Content-Type':({'.js':'application/javascript','.html':'text/html','.png':'image/png','.css':'text/css'})[extname(f)]??'application/octet-stream'});
  res.end(content);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const url='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
 browser=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{});
 for(const width of [390,1180]){
  const page=await browser.newPage({viewport:{width,height:780},hasTouch:width===390});
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.goto(url);await page.waitForFunction(()=>window.__townMotion?.().ready);
  assert.equal(new URL(page.url()).pathname,'/');
  assert.match(await page.locator('#version').innerText(),/Next 102/);
  assert.match(await page.locator('#version').getAttribute('aria-label'),/102/);
  assert.equal(await page.locator('header,a,main>button,select').count(),0);
  const state=()=>page.evaluate(()=>window.__townMotion());
  const wait=(f,ms=14000)=>page.waitForFunction(f,null,{timeout:ms});
  const box=await page.locator('canvas').boundingBox();
  const tap=(x,y)=> (width===390?page.touchscreen.tap.bind(page.touchscreen):page.mouse.click.bind(page.mouse))(box.x+box.width*x/1672,box.y+box.height*y/941);
  assert.equal((await state()).door,'closed');
  await page.locator('canvas').screenshot({path:join(artifacts,`closed-${width}.png`)});
  await wait(()=>__townMotion().plants.paints>=3&&__townMotion().flow.frames>=2);assert.equal((await state()).plants.worker,true);
  assert.ok((await state()).rightTreeFrames>=2);
  const openWater=()=>page.evaluate(()=>{const c=document.querySelector('canvas').getContext('2d');return Array.from(c.getImageData(174,702,50,35).data).join(',');});
  assert.equal((await state()).pondWorker,true);
  const foliage=()=>page.evaluate(()=>{
   const source=document.querySelector('canvas'),ratio=source.clientWidth/source.width;
   return [[86,28,300,145],[1557,199,103,172],[840,631,320,139],[652,23,350,131],[1535,854,130,83],[179,343,300,122],[1517,528,144,119],[360,541,183,55],[1372,542,176,105]].map(([x,y,w,h])=>{
    const c=document.createElement('canvas');c.width=Math.ceil(w*ratio);c.height=Math.ceil(h*ratio);
    const g=c.getContext('2d');g.drawImage(source,x,y,w,h,0,0,c.width,c.height);
    return Array.from(g.getImageData(0,0,c.width,c.height).data);
   });
  });
  const [flowCount,waterBefore,foliageBefore]=[(await state()).flow.frames,await openWater(),await foliage()];
  await page.waitForTimeout(1100);
  assert.ok((await state()).flow.frames>flowCount);
  assert.notEqual(await openWater(),waterBefore);assert.equal((await state()).wake,false);
  const leafContrast=(await foliage()).map((a,j)=>a.reduce((n,v,i)=>n+Math.abs(v-foliageBefore[j][i]),0)/a.length);
  // First three existing close groups, distant woods, near-corner leaves,
  // and the two non-overlapping, ground-only shadow patches.
  assert.ok(leafContrast.every((v,i)=>v>(i>=3?.09:.16)),JSON.stringify(leafContrast));
  assert.ok((await state()).plants.depthPatches>=8);
  assert.equal((await state()).authoredHosta,15);
  const beforeTap=await state(),statusBefore=await page.locator('#status').textContent();
  await tap(180,756);await page.waitForTimeout(110);
  assert.equal((await state()).ripples,0);
  assert.equal((await state()).path,beforeTap.path);
  assert.equal(await page.locator('#status').textContent(),statusBefore);
  assert.equal((await state()).fish.fish,2);assert.equal((await state()).lilies,16);
  await page.emulateMedia({reducedMotion:'reduce'});
  await wait(()=>__townMotion().treeVisible===false);
  const plantCount=(await state()).plants.paints;await page.waitForTimeout(150);assert.equal((await state()).plants.paints,plantCount);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await tap(1485,417);
  await wait(()=>__townMotion().gait.hero?.bob===0);
  await wait(()=>__townMotion().bench==='seated');
  await wait(()=>__townMotion().lap==='lap');
  const resting=await state();assert.equal(resting.cat.placeAboveBench,true);assert.ok(resting.cat.y<resting.player.y-32);
  await page.locator('canvas').screenshot({path:join(artifacts,`lap-${width}.png`)});
  await page.keyboard.press('e');
  await wait(()=>__townMotion().lap==='hop-down');
  assert.equal((await state()).bench,'seated');
  await wait(()=>__townMotion().lap===null&&__townMotion().bench===null);
  const grounded=await state();assert.equal(grounded.cat.placeAboveBench,undefined);
  await tap(1301,120);
  await wait(()=>__townMotion().door==='approach');
  assert.equal((await state()).doorFrame,0);
  await wait(()=>__townMotion().room.active);
  await page.locator('canvas').screenshot({path:join(artifacts,`room-${width}.png`)});
  assert.equal((await state()).room.reflectionVisible,false);
  await tap(565,390);
  await wait(()=>__townMotion().room.dialog);
  assert.equal((await state()).room.lastTarget,'mirror');
  assert.equal((await state()).room.reflectionVisible,true);
  await page.getByRole('button',{name:'關閉',exact:true}).click();
  await tap(979,389);
  await wait(()=>__townMotion().room.dialog);
  assert.match(await page.getByRole('dialog').innerText(),/When the Question Fades/i);
  assert.equal((await state()).room.catAwake,true);
  await page.getByRole('button',{name:'關閉',exact:true}).click();
  await tap(135,576);
  await wait(()=>!__townMotion().room.active);
  assert.deepEqual([Math.round((await state()).player.x),Math.round((await state()).player.y)],[1262,438]);
  assert.equal(await page.evaluate(()=>document.activeElement.tagName),'CANVAS');
  await wait(()=>__townMotion().doorFrame===0);
  assert.equal((await state()).door,'closed');
  await tap(690,454);
  await wait(()=>__townMotion().patio==='seated');
  await page.waitForTimeout(425); // photograph the finished pose, not the transition
  await page.locator('canvas').screenshot({path:join(artifacts,'patio-'+width+'.png')});
  await page.keyboard.press('e');
  await wait(()=>__townMotion().patio===null);
  await tap(950,454);
  await wait(()=>__townMotion().patio==='seated');
  await page.keyboard.press('e');
  await wait(()=>__townMotion().patio===null);
  await page.keyboard.press('Home');
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({width,leafContrast,plants:resting.plants.stems,lap:true,grounding:true,room:true,manuscript:true,doorRestored:true}));
  await page.close();
 }
}finally{await browser?.close();server.close();}
