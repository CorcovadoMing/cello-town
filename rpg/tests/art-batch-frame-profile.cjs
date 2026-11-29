const {createServer}=require('node:http');
const {readFile}=require('node:fs/promises');
const {join,extname}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=process.argv[2], width=Number(process.argv[3]||390), variants=process.argv.slice(4);
const app=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,'http://localhost').pathname.slice(1);
  if(!/^[a-z0-9-]+\.(js|html|css|png)$/.test(path))throw Error('bad path');
  const bytes=await readFile(join(root,path));
  res.writeHead(200,{'Content-Type':({'.html':'text/html','.js':'text/javascript','.png':'image/png','.css':'text/css'})[extname(path)]});
  res.end(bytes);
 }catch{res.writeHead(404);res.end();}
});
(async()=>{
 await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox']});
 try{
  for(const variant of variants){
   const p=await browser.newPage({viewport:{width,height:820},hasTouch:width===390});
   await p.addInitScript(()=>{
    const original=CanvasRenderingContext2D.prototype.drawImage,raf=requestAnimationFrame;
    window.__frameRuns=[];window.__drawRuns=[];
    let frame=-1,last=-1;
    window.requestAnimationFrame=function(callback){return raf.call(window,t=>{
     if(frame!==t){frame=t;window.__frameRuns.push(t);}
     callback(t);
    });};
    CanvasRenderingContext2D.prototype.drawImage=function(img,...args){
     if((img.width===1672||img.naturalWidth===1672)&&this.canvas.isConnected&&this.canvas.parentElement?.tagName==='MAIN'&&last!==frame){
      last=frame;window.__drawRuns.push(frame);
     }
     return original.call(this,img,...args);
    };
   });
   await p.goto('http://127.0.0.1:'+app.address().port+'/visual-batch-01.html?'+variant);
   await p.waitForFunction(()=>window.__townMotion?.().ready&&window.__townMotion().artBatch==='01');
   const box=await p.locator('canvas').boundingBox();
   const tap=(x,y)=>p.mouse.click(box.x+box.width*x/1672,box.y+box.height*y/941);
   await p.waitForTimeout(Number(process.env.TOWN_PROFILE_WARMUP_MS)||700);
   const sample=async (period,mode)=>{
    await p.evaluate(()=>{window.__frameRuns.length=0;window.__drawRuns.length=0;});
    if(mode==='walk')await tap(425,359);
    if(mode==='tree')await tap(331,324);
    await p.waitForTimeout(period);
    const data=await p.evaluate(()=>({raw:window.__frameRuns.slice(),drawn:window.__drawRuns.slice(),lighting:window.__townMotion().lighting}));
    const stats=arr=>{
     const diff=arr.slice(1).map((n,i)=>n-arr[i]),s=[...diff].sort((a,b)=>a-b);
     return {fps:diff.length?1000*diff.length/(arr.at(-1)-arr[0]):0,p50:s[Math.floor(s.length*.50)],p95:s[Math.floor(s.length*.95)],max:s.at(-1),total:arr.length};
    };
    console.log(JSON.stringify({width,variant,mode,callback:stats(data.raw),render:stats(data.drawn),lighting:data.lighting}));
   };
   await sample(1450,'idle');await sample(1450,'walk');await sample(1250,'tree');await p.close();
  }
 }finally{await browser.close();app.close();}
})().catch(e=>{console.error(e);process.exit(1)});
