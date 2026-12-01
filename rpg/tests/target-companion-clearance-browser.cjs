const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const {createServer}=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const assert=require('node:assert/strict'),here=path.join(__dirname,'..'),baseline=process.env.CAT_BASE;
const server=createServer(async(req,res)=>{try{
 const [,lane,name]=new URL(req.url,'http://localhost').pathname.split('/');
 if(!['before','after'].includes(lane)||!name||!/^[a-z0-9-]+\.(?:js|html|png|css)$/.test(name))throw Error('filename');
 const b=await fs.readFile(path.join(lane==='before'?baseline:here,name));
 res.writeHead(200,{'Content-Type':{'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png'}[path.extname(name)],'Cache-Control':'no-store'});res.end(b);
}catch{res.writeHead(404).end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const br=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);
 try{
 const run=async lane=>{
  const p=await br.newPage({viewport:{width:390,height:820},isMobile:true,hasTouch:true,deviceScaleFactor:2});
  try{
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   await p.goto('http://127.0.0.1:'+server.address().port+'/'+lane+'/visual-walk.html');
   await p.waitForFunction(()=>window.__townMotion?.().ready&&!document.querySelector('canvas').inert);
   const b=await p.locator('canvas').boundingBox(),target={x:643,y:739};
   await p.touchscreen.tap(b.x+b.width*target.x/1672,b.y+b.height*target.y/941);
   await p.waitForFunction(({x,y})=>{
    const t=window.__townMotion();return t.wake&&!t.player.walking&&Math.hypot(t.player.x-x,t.player.y-y)<5&&!t.path;
   },target,{timeout:18000});
   const r=await p.evaluate(()=>new Promise(resolve=>{
    let start;const rows=[];const source=document.querySelector('canvas');
    function frame(now){
     start??=now;const s=__townMotion(),t=now-start;
     rows.push({t,cx:s.cat.x,cy:s.cat.y,travel:s.cat.travel,walking:s.cat.walking,action:s.idle.cat,
                px:s.player.x,py:s.player.y,mode:s.catBehavior.mode});
     if(t>2600){const c=document.createElement('canvas');c.width=246;c.height=223;
      c.getContext('2d').drawImage(source,520,551,246,223,0,0,246,223);
      resolve({rows,png:c.toDataURL().split(',')[1]});return;
     }
     requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
   }));
   assert.deepEqual(errors,[]);
   const rows=r.rows,first=rows[0],last=rows.at(-1);
   const abs=row=>Math.abs(row.cx-row.px);
   assert.ok(rows.every(row=>row.px===last.px&&row.py===last.py));
   const minRadius=Math.min(...rows.map(row=>Math.hypot(row.cx-row.px,row.cy-row.py)));
   assert.equal(last.walking,false);
   if(lane==='after'){
    assert.ok(abs(last)>=53,JSON.stringify({first,last}));
    assert.ok(minRadius>=23.8,minRadius);
    assert.ok(rows.filter(row=>row.t>1100).every(row=>Math.abs(row.travel-last.travel)<.01));
   }
   const dir=process.env.CAT_CLEARANCE_CAPTURE;
   if(dir){
    await fs.mkdir(dir,{recursive:true});
    await fs.writeFile(path.join(dir,lane+'-lateral.png'),Buffer.from(r.png,'base64'));
    await fs.writeFile(path.join(dir,lane+'-lateral.json'),JSON.stringify(rows));
   }
   return {lane,dx:abs(last),dy:last.cy-last.py,minRadius,first,last};
  }finally{await p.close();}
 };
 const r=await Promise.all(baseline?[run('before'),run('after')]:[run('after')]);
 for(const q of r)console.log(JSON.stringify(q));
 if(baseline)assert.ok(r[1].dx-r[0].dx>30,JSON.stringify(r));
 }finally{await br.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
