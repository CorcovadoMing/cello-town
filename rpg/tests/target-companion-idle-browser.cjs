const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright');
const {createServer}=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const assert=require('node:assert/strict'),here=path.join(__dirname,'..');
const base=process.env.CAT_IDLE_BASE;
const server=createServer(async(req,res)=>{try{
 const [,lane,name]=new URL(req.url,'http://localhost').pathname.split('/');
 if(!['before','after'].includes(lane)||!name||!/^[a-z0-9-]+\.(?:js|html|png|css)$/.test(name))throw Error('filename');
 const f=lane==='before'?base:here;
 if(!f)throw Error('baseline root');
 const b=await fs.readFile(path.join(f,name));
 res.writeHead(200,{'Content-Type':{'.js':'text/javascript','.html':'text/html','.css':'text/css','.png':'image/png'}[path.extname(name)],'Cache-Control':'no-store'});res.end(b);
}catch{res.writeHead(404).end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const br=await chromium.launch(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:undefined);
 const run=async(lane)=>{
  const p=await br.newPage({viewport:{width:390,height:820},isMobile:true,hasTouch:true,deviceScaleFactor:2});
  try{
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   await p.goto('http://127.0.0.1:'+server.address().port+'/'+lane+'/visual-walk.html');
   await p.waitForFunction(()=>window.__townMotion?.().ready);
   const res=await p.evaluate(()=>new Promise(resolve=>{
    const samples=[],screens=[],canvas=document.querySelector('canvas'),crop=document.createElement('canvas');crop.width=265;crop.height=100;
    const c=crop.getContext('2d');let start;
    function frame(now){
     const s=__townMotion(),a=s.player,b=s.cat;
     if(!s.wake||!a||!b){requestAnimationFrame(frame);return;}
     start??=now;
     const prev=samples.at(-1),t=now-start;
     samples.push({t,x:b.x,y:b.y,travel:b.travel,walk:b.walking,mode:s.catBehavior.mode,heading:s.catHeading,
      gap:s.catBehavior.desiredGap,distance:Math.hypot(a.x-b.x,a.y-b.y),action:s.idle.cat,hero:[a.x,a.y,a.travel,a.walking]});
     if(t>9500&&t<22000&&screens.length<8&&(!screens.length||t-screens.at(-1).t>1250)){
      c.drawImage(canvas,550,490,265,100,0,0,265,100);screens.push({t,png:crop.toDataURL().split(',')[1]});
     }
     if(t>23000){resolve({samples,screens});return;}
     requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
   }));
   const groups=[];let active=null;
   for(let i=1;i<res.samples.length;i++){
    const a=res.samples[i-1],b=res.samples[i],distance=Math.hypot(b.x-a.x,b.y-a.y);
    if(distance<.00001){active=null;continue;}
    const mode=a.mode==='return'&&b.mode==='follow'?'return':b.mode;
    if(!active||active.mode!==mode){active={mode,t:+(b.t/1000).toFixed(2),end:0,len:0,ticks:0};groups.push(active);}
    active.end=+(b.t/1000).toFixed(2);active.len+=distance;active.ticks++;
   }
   const nudges=groups.filter(g=>g.mode==='follow'&&g.t>4&&g.ticks<=4&&g.len<15);
   assert.ok(res.samples.every(s=>s.hero[0]===res.samples[0].hero[0]&&s.hero[1]===res.samples[0].hero[1]&&!s.hero[3]));
   assert.deepEqual(errors,[]);
   const out=process.env.CAT_IDLE_CAPTURE;
   if(out){
    await fs.mkdir(out,{recursive:true});
    for(const [i,f] of res.screens.entries())await fs.writeFile(path.join(out,lane+'-'+i+'.png'),Buffer.from(f.png,'base64'));
    await fs.writeFile(path.join(out,lane+'.json'),JSON.stringify({groups,nudges,samples:res.samples}));
   }
   return {lane,groups,nudges};
  }finally{await p.close();}
 };
 try{
  const r=await Promise.all(base?[run('before'),run('after')]:[run('after')]);
  for(const q of r)console.log(JSON.stringify(q));
  const old=r.find(q=>q.lane==='before'),next=r.find(q=>q.lane==='after');
  if(old)assert.ok(old.nudges.length>=2,JSON.stringify(old));
  assert.equal(next.nudges.length,0,JSON.stringify(next));
  assert.ok(next.groups.some(q=>q.mode==='explore')&&next.groups.some(q=>q.mode==='return'),JSON.stringify(next));
 }finally{await br.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
