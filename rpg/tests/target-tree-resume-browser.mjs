// Optional real Chromium regression: node rpg/tests/target-tree-resume-browser.mjs [public-root]
import {createRequire} from 'node:module';
const PW=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
import assert from 'node:assert/strict';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {join} from 'node:path';
const root=process.argv[2]??'rpg';
const server=createServer(async(req,res)=>{try{
 const f=new URL(req.url,'http://127.0.0.1').pathname;
 if(!/^\/[a-z0-9-]+\.(html|js)$/.test(f)){res.writeHead(404);return res.end()}
 const b=await readFile(join(root,f));res.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':'text/html'});res.end(b);
}catch(e){res.writeHead(404);res.end(String(e));}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
const browser=await PW.chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE});
try{for(const width of [390,1180]){
 const p=await browser.newPage({viewport:{width,height:820},reducedMotion:'no-preference',isMobile:width<500,hasTouch:width<500});
 await p.addInitScript(()=>{let next=null;
  window.requestAnimationFrame=cb=>{next=cb;return 1};
  window.step=t=>{const cb=next;if(!cb)throw Error('pending render absent');next=null;cb(t);};
 });
 await p.goto(base+'/visual-concept-walk.html');
 await p.waitForFunction(()=>!!window.__townMotion?.().ready,undefined,{polling:20});
 const measure=async t=>p.evaluate(t=>{
  const {width,height}=document.querySelector('canvas'),c=document.querySelector('canvas').getContext('2d');
  const original=globalThis.sampleOriginal??=c.getImageData(0,0,width,height).data;
  window.step(t);const a=c.getImageData(0,0,width,height).data;
  let crown=0,shadow=0,other=0;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const k=(y*width+x)*4;if(a[k]===original[k]&&a[k+1]===original[k+1]&&a[k+2]===original[k+2])continue;
   if(x<690&&y<274)crown++;else if(x>=111&&x<558&&y>=274&&y<523)shadow++;else other++;
  }
  return {crown,shadow,other,frames:__townMotion().treePaints,active:__townMotion().treeVisible};
 },t);
 const first=await measure(0);await measure(2100);const windy=await measure(4200);
 await p.emulateMedia({reducedMotion:'reduce'});const paused=await measure(4230);
 await p.emulateMedia({reducedMotion:'no-preference'});const resume=await measure(6150);const next=await measure(8050);
 assert(first.crown===0&&windy.crown>1000&&windy.shadow>1000&&paused.crown===0&&paused.shadow===0);
 assert(resume.crown===0&&resume.shadow===0,JSON.stringify(resume));
 assert(next.crown>1000&&next.shadow>1000);
 assert([first,windy,paused,resume,next].every(s=>s.other===0));
 console.log(JSON.stringify({width,first,windy,paused,resume,next}));await p.close();
}}finally{await browser.close();server.close();}
