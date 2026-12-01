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
const heading=process.env.STRAP_HEADING==='east'?2:1;
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const br=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);
 try{
 const p=await br.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await p.addInitScript(()=>{
  window.__log=[];window.__trusted=0;window.__contact=[];
  addEventListener('pointerup',e=>{if(e.isTrusted&&e.pointerType==='touch'){window.__trusted++;const s=window.__townMotion?.(),r=s?.room;window.__contact.push({frame:r?.active?r.heroStrapFrame:s?.idle.strap,room:r?.active,releasing:r?.active?r.heroStrapRecovery:s?.idle.strapRecovery});}},true);
  function watch(t){
   const state=window.__townMotion?.(),r=state?.room,room=r?.active;
   if(state?.ready){
    const a=room?r.player:state.player,frame=room?r.heroStrapFrame:state.idle.strap,
     releasing=room?r.heroStrapRecovery:state.idle.strapRecovery;
    window.__log.push({t,room,x:a.x,y:a.y,frame,releasing,heading:a.heading,walking:a.walking});
    if(window.__log.length>2000)window.__log.shift();
   }
   requestAnimationFrame(watch);
  }
  requestAnimationFrame(watch);
 });
 await p.goto('http://127.0.0.1:'+server.address().port+'/visual-walk.html');
 await p.waitForFunction(()=>window.__townMotion?.().ready&&!document.querySelector('canvas').inert,null,{timeout:25000});
 const box=await p.locator('canvas').boundingBox();
 const tap=(x,y)=>p.touchscreen.tap(box.x+box.width*x/1672,box.y+box.height*y/941);
 const wait=(fn,v,ms=20000)=>p.waitForFunction(fn,v,{timeout:ms});
 async function verify(room,a,b){
  await wait(({room,heading})=>{const s=window.__townMotion(),a=room?s.room.player:s.player;return s.room.active===room&&a.heading===heading&&(room?s.room.heroStrapFrame:s.idle.strap)===3;},{room,heading});
  const start=await p.evaluate(room=>{window.__log=[];window.__contact=[];const s=window.__townMotion(),p=room?s.room.player:s.player;return {x:p.x,y:p.y};},room);
  await tap(...a);await tap(...b);
  await wait(room=>{const s=window.__townMotion(),p=room?s.room.player:s.player;return p.walking&&window.__log.some(r=>r.room===room&&r.walking);},room);
  const log=await p.evaluate(()=>window.__log.slice()),first=log.findIndex(r=>r.walking),beforeWalk=log.slice(0,first),release=beforeWalk.filter(r=>r.releasing);
  const seen=[...new Set(release.map(r=>r.frame))],contacts=await p.evaluate(()=>window.__contact);
  assert.ok([3,4].includes(contacts[0].frame),JSON.stringify({contacts,seen}));
  assert.ok(seen.length>=2&&seen.at(-2)===4&&seen.at(-1)===5,JSON.stringify({contacts,seen}));
  assert.ok(release.every(r=>r.x===start.x&&r.y===start.y&&r.heading===heading));
  assert.ok(!log[first].releasing);
  await wait(room=>{const s=window.__townMotion(),p=room?s.room.player:s.player;return !p.walking&&!(room?s.room.route:s.path);},room);
  const end=await p.evaluate(room=>{const s=window.__townMotion(),p=room?s.room.player:s.player;return {x:p.x,y:p.y};},room);
  assert.ok(Math.hypot(end.x-b[0],end.y-b[1])<8,JSON.stringify({end,b}));
  return {room,cels:seen,inputFrame:contacts[0].frame,stationary:true,latestTarget:true,recoveryMs:Math.round(log[first].t-release[0].t)};
 }
 if(heading===2){
  const start=await p.evaluate(()=>__townMotion().player);
  await tap(start.x+38,start.y);
  await wait(()=>__townMotion().player.heading===2&&!__townMotion().player.walking);
 }
 const outdoor=await verify(false,[930,636],[701,674]);
 await tap(1256,312);await wait(()=>window.__townMotion().room.active);
 if(heading===2){
  await p.locator('canvas').focus();await p.keyboard.down('ArrowRight');
  await wait(()=>__townMotion().room.player.heading===2&&__townMotion().room.player.travel>20);
  await p.keyboard.up('ArrowRight');
 }
 const scale=1672/1080,inside=await verify(true,[683*scale,537*scale],[556*scale,529*scale]);
 const trustedTouch=await p.evaluate(()=>window.__trusted);
 assert.equal(trustedTouch,heading===2?6:5);
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({outdoor,inside,errors,trustedTouch,heading}));
 }finally{await br.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
