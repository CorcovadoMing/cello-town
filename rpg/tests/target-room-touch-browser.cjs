const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const {createServer}=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const repo=process.argv[2] || path.join(__dirname,'..');
const server=createServer(async(req,res)=>{try{
 const f=new URL(req.url,'http://localhost').pathname.slice(1)||'visual-walk.html';
 if(!/^[a-z0-9-]+\.(?:js|html|png|css)$/.test(f))throw Error('filename');
 const b=await fs.readFile(path.join(repo,f));
 res.writeHead(200,{'Content-Type':{'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png'}[path.extname(f)],'Cache-Control':'no-store'});res.end(b);
}catch{res.writeHead(404).end();}});
const assert=require('node:assert/strict');
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const br=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);try{
 const ctx=await br.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
 const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.addInitScript(()=>{window.__trusted=[];window.addEventListener('pointerup',e=>window.__trusted.push([e.isTrusted,e.pointerType]),true);});
 await p.goto('http://127.0.0.1:'+server.address().port+'/visual-walk.html');
 await p.waitForFunction(()=>window.__townMotion?.().ready&&!document.querySelector('canvas').inert,null,{timeout:25000});
 const box=await p.locator('canvas').boundingBox();
 const tap=(x,y)=>p.touchscreen.tap(box.x+box.width*x/1672,box.y+box.height*y/941);
 const native=(x,y)=>tap(x*1672/1080,y*1672/1080);
 const wait=(fn,arg)=>p.waitForFunction(fn,arg,{timeout:17000});
 const view=()=>p.evaluate(()=>window.__townMotion().room);
 await tap(1256,312);await wait(()=>window.__townMotion().room.active);
 const entered=await view();assert.equal(entered.heroRunFrames,64);
 const strapFrames=new Set();
 await p.waitForFunction(()=>window.__townMotion().room.heroStrapFrame!==null,null,{timeout:12000});
 for(let i=0;i<4;i++){
  const r=await view();assert.equal(r.player.x,entered.player.x);assert.equal(r.player.y,entered.player.y);
  strapFrames.add(r.heroStrapFrame);await p.waitForTimeout(90);
 }
 assert.ok(strapFrames.size>=2);

 await native(680,537);
 await wait(()=>{const r=window.__townMotion().room;return r.player.walking&&r.player.locomotionMode==='walk'&&r.heroPose>=8&&r.heroStrapFrame===null});
 const walking=await view();
 await native(680,537);
 await wait(()=>{const r=window.__townMotion().room;return r.player.walking&&r.player.locomotionMode==='run'&&r.heroPose>=8});
 const running=await view();
 await wait(()=>{const r=window.__townMotion().room;return !r.route&&!r.player.walking});
 assert.ok((await view()).player.travel>300);
 await native(765,381);await native(765,381);
 await wait(()=>{const r=window.__townMotion().room;return r.pending==='music-chair'&&r.player.locomotionMode==='run'});
 await p.getByRole('heading',{name:'琴椅',exact:true}).waitFor({timeout:17000});assert.equal((await view()).lastTarget,'music-chair');
 await p.getByRole('button',{name:'關閉'}).tap();
 await native(965,358);await p.getByRole('heading',{name:'大提琴',exact:true}).waitFor({timeout:17000});
 await p.getByRole('button',{name:'關閉'}).tap();
 await native(367,231);await p.getByRole('heading',{name:'全身鏡',exact:true}).waitFor({timeout:17000});
 const visible=(await view()).reflectionVisible;
 await p.getByRole('button',{name:'關閉'}).tap();
 await native(245,241);await p.getByRole('heading',{name:'衣櫃',exact:true}).waitFor({timeout:17000});
 await p.getByRole('button',{name:'關閉'}).tap();
 // Use the shared visible recall control, not a script-only call.
 const call=p.getByRole('button',{name:'呼喚貓咪'});
 await native(680,537);
 await wait(()=>{const r=window.__townMotion().room;return !r.route&&!r.player.walking&&r.catAwake;});
 await p.waitForFunction(()=>window.__townMotion().room.catBehavior?.mode==='explore',null,{timeout:26000});
 const exploring=await view();
 assert.ok(exploring.catBehavior.outing);
 await call.tap();
 await wait(()=>{const b=window.__townMotion().room.catBehavior;return ['called','follow'].includes(b?.mode)&&!b.outing;});
 assert.match(await p.locator('#status').textContent(),/呼喚/);
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.waitForTimeout(7200);
 assert.notEqual((await view()).catBehavior.mode,'explore');
 await native(62,480);await wait(()=>!window.__townMotion().room.active);
 const trusted=await p.evaluate(()=>window.__trusted);
 assert.ok(trusted.length>=8&&trusted.every(([ok,kind])=>ok&&kind==='touch'));
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({viewport:390,walkPose:walking.heroPose,runPose:running.heroPose,roomEntered:true,strapCels:strapFrames.size,strapCanceledOnMovement:true,catExplored:true,catRecalled:true,reducedMotionNoOuting:true,chairInspection:true,celloInspection:true,mirrorInspection:true,reflectionVisible:visible,wardrobeInspection:true,exited:true,trustedTouches:trusted.length,errors}));
}finally{await br.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
