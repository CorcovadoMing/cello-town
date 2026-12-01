const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const {createServer}=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),output=process.env.CARRY_CAPTURE_DIR;
const server=createServer(async(req,res)=>{try{
 const f=new URL(req.url,'http://localhost').pathname.slice(1)||'visual-walk.html';
 if(!/^[a-z0-9-]+\.(?:js|html|png|css)$/.test(f))throw Error('filename');
 const b=await fs.readFile(path.join(root,f));
 res.writeHead(200,{'Content-Type':{'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png'}[path.extname(f)],'Cache-Control':'no-store'});res.end(b);
}catch{res.writeHead(404).end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const br=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);
 const run=async(mode,expected)=>{
  const p=await br.newPage({viewport:{width:390,height:820},isMobile:true,hasTouch:true,deviceScaleFactor:2});
  try{
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   await p.goto('http://127.0.0.1:'+server.address().port+'/visual-walk.html?carryPreview='+mode);
   await p.waitForFunction(()=>window.__townMotion?.().ready&&!document.querySelector('canvas').inert);
   const box=await p.locator('canvas').boundingBox();
   const tap=(x,y)=>p.touchscreen.tap(box.x+box.width*x/1672,box.y+box.height*y/941);
   await tap(1256,312);await p.waitForFunction(()=>__townMotion().room.active);
   const y=expected===5?750:720,x=expected===5?650:526;
   await tap(x-45,y);
   await p.waitForFunction(({x,y})=>{const r=__townMotion().room;return !r.player.walking&&Math.hypot(r.player.x-x,r.player.y-y)<9;},{x:x-45,y});
   await tap(x,y);
   await p.waitForFunction(({x,y})=>{const r=__townMotion().room;return !r.player.walking&&r.player.heading===2&&Math.hypot(r.player.x-x,r.player.y-y)<9;},{x,y});
   const result=await p.evaluate(async({mode,expected})=>{
    const A=await import('./target-authored-hero-strap.js?v=226-carry-eight');
    const B=await import('./target-hero-carry-preview-art.js?v=226');
    const names=new Map();
    for(const [name,set] of [['attached',A.heroStrapByFacing],['body',B.heroCleanBodyByFacing]])for(const [head,asset] of Object.entries(set))names.set(asset.source,{name,head:+head});
    names.set(B.heroCaseDetachedSE.source,{name:'parked',head:-1});
    return new Promise((resolve,reject)=>{
     const canvas=document.querySelector('canvas'),proto=CanvasRenderingContext2D.prototype,old=proto.drawImage;
     const start=__townMotion().room.player,reflected={},direct={},proof={};let parked=false;
     function finish(err){proto.drawImage=old;clearTimeout(timeout);if(err)reject(Error(err));else resolve({reflected,direct,parked,start,proof});}
     const timeout=setTimeout(()=>finish(JSON.stringify({reflected,direct,parked,start,actual:__townMotion().room})),12000);
     proto.drawImage=function(...args){
      const res=old.apply(this,args), label=names.get(args[0]?.src);
      if(this.canvas!==canvas||!label)return res;
      const f=__townMotion().room.heroStrapFrame;
      if(label.name==='parked'){parked=true;return res;}
      const live=__townMotion().room.player,m=this.getTransform();
      if(f===null||live.heading!==2||Math.hypot(live.x-start.x,live.y-start.y)>.01)return res;
      if(args[1]===152*f&&m.a<0&&label.head===expected)reflected[f]=label.name;
      if(args[1]===152*f&&m.a>0&&label.head===2)direct[f]=label.name;
      return res;
     };
     function tick(){
      const f=__townMotion().room.heroStrapFrame;
      if(f!==null&&reflected[f]&&direct[f]&&(f===0||f===3||f===5)&&!proof[f]){
       const g=document.createElement('canvas');g.width=340;g.height=480;
       g.getContext('2d').drawImage(canvas,390,282,340,480,0,0,340,480);
       proof[f]=g.toDataURL().split(',')[1];
      }
      if(Object.keys(reflected).length===6&&Object.keys(direct).length===6&&proof[3]){finish();return;}
      requestAnimationFrame(tick);
     }
     requestAnimationFrame(tick);
    });
   },{mode,expected});
   const want=mode==='attached'?'attached':'body';
   assert.deepEqual(Object.values(result.direct),Array(6).fill(want));
   assert.deepEqual(Object.values(result.reflected),Array(6).fill(want));
   assert.equal(result.parked,mode==='parked');
   assert.deepEqual(errors,[]);
   if(output){await fs.mkdir(output,{recursive:true});for(const [f,data] of Object.entries(result.proof))await fs.writeFile(path.join(output,`east-reflect-${expected}-${mode}-${f}.png`),Buffer.from(data,'base64'));}
   return {mode,expected,direct:result.direct,reflected:result.reflected,parked:result.parked,x:result.start.x,y:result.start.y};
  }finally{await p.close();}
 };
 try{
  const cases=process.env.MIRROR_MODES?
   process.env.MIRROR_MODES.split(',').map(k=>[k.split(':')[0],+k.split(':')[1]]):
   [['attached',5],['attached',6],['hidden',5],['parked',5]];
  const results=await Promise.all(cases.map(([m,h])=>run(m,h)));
  console.log(JSON.stringify(results));
 }finally{await br.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
