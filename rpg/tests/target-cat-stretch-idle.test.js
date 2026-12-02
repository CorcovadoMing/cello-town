import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {catStandingStretch} from '../target-authored-cat-stretch.js';
import {catStretchTiming,createCatStretchIdle} from '../target-cat-stretch-idle.js';
const timing=catStretchTiming(catStandingStretch.frames);
test('idle is a single natural dwell, one complete stretch, and yields immediately to manual intent',()=>{
 const c=createCatStretchIdle(1350);assert.equal(c.sample(0,true,timing),-1);
 assert.equal(c.sample(1349,true,timing),-1);
 assert.equal(c.sample(1350,true,timing),0);
 assert.ok(timing.length>=2200&&timing.length<=4000);
 assert.ok(c.sample(2420,true,timing)>=5);
 assert.equal(c.sample(2450,false,timing),-1);
 assert.equal(c.active(),false);
 assert.equal(c.sample(4900,true,timing),-1);
 assert.equal(c.sample(28000,false,timing),-1);
 assert.equal(c.sample(28000,true,timing),-1);
});
test('native artwork has exact standing endpoints and real registered stretch cels',()=>{
 const src=Buffer.from(catStandingStretch.source.split(',')[1],'base64');
 const root=new URL('../../art/next/source/actors/',import.meta.url);
 const atlas=decodePng(src),old=decodePng(readFileSync(new URL('cat-walk-authored.png',root)));
 const px=(im,x,y)=>im.pixels.subarray((y*im.width+x)*4,(y*im.width+x+1)*4);
 assert.ok(src.equals(readFileSync(new URL('cat-standing-stretch-authored.png',root))));
 assert.equal(catStandingStretch.frames.length,13);
 for(const f of [catStandingStretch.frames[0],catStandingStretch.frames.at(-1)]){
  const [l,t]=f.rect;
  for(let y=0;y<51;y++)for(let x=0;x<45;x++)assert.deepEqual(px(atlas,l+x+4,t+y),px(old,93+x,15+y));
 }
 const m=catStandingStretch.frames[6];const [l,t]=m.rect;
 assert.equal(m.foot,26);
 assert.ok(Array.from({length:10},(_,i)=>px(atlas,l+43+i,t+49)[3]).some(a=>a>140),'forward paw reaches original ground');
 assert.ok(Array.from({length:8},(_,i)=>px(atlas,l+11+i,t+46)[3]).some(a=>a>140),'rear support is still planted');
});

test('an interrupted extended stretch rises on its own paws instead of cutting to gait',async()=>{
 const {createCatStretchReturn}=await import('../target-cat-stretch-idle.js');
 const r=createCatStretchReturn(),out=[];
 for(let t=0;t<470;t+=8){
  const cel=r.sample(t,{from:t===0?6:-1,requested:true});
  if(cel>=0&&out.at(-1)!==cel)out.push(cel);
 }
 assert.deepEqual(out,[6,8,9,10,11,12]);
 assert.equal(r.sample(480,{from:0,requested:true}),-1);
 assert.equal(r.sample(500,{from:2,requested:true}),2);
 assert.equal(r.sample(545),1);
 assert.equal(r.sample(550,{snap:true}),-1);
});

test('manual authored stretch tolerates the RAF timestamp preceding the touch and turns in place',async()=>{
 const {manualCatStretchPose}=await import('../target-cat-stretch-idle.js');
 const p=(now,h)=>manualCatStretchPose(now,100,h,timing);
 assert.deepEqual(p(92,0),{heading:0,cel:-1,finished:false});
 assert.deepEqual(p(164,0),{heading:1,cel:0,finished:false});
 assert.deepEqual(p(92,1),{heading:1,cel:0,finished:false});
 const west=[p(100,6),p(164,6),p(228,6),p(292,6)];
 assert.deepEqual(west.map(k=>k.heading),[6,7,0,1]);
 assert.deepEqual(west.map(k=>k.cel),[-1,-1,-1,0]);
 assert.equal(p(4000,0).finished,true);
});

test('shallow stretch visually unloads the traversed paw placements without reaching the full bow',async()=>{
 const {createCatStretchReturn}=await import('../target-cat-stretch-idle.js');
 for(const from of [4,5]){
  const r=createCatStretchReturn(),out=[];
  for(let t=0;t<=36*(from+1);t+=36){
   out.push(r.sample(t,{from:t===0?from:-1,requested:true}));
  }
  assert.deepEqual(out,[...Array.from({length:from+1},(_,i)=>from-i),-1]);
 }
});

test('the registered stretch staging probes the real deep forehead, muzzle and front paw',async()=>{
 const {readableStandingStretch,stretchReadPoints}=await import('../target-cat-stretch-idle.js');
 const src=Buffer.from(catStandingStretch.source.split(',')[1],'base64'),image=decodePng(src);
 const {rect:[l,t,,h],foot}=catStandingStretch.frames[6];
 for(const [dx,dy] of stretchReadPoints)assert.ok(image.pixels[((t+h+dy)*image.width+l+foot+dx)*4+3]>=112);
 assert.ok(readableStandingStretch({x:735,y:576},1,()=>false));
 assert.ok(readableStandingStretch({x:735,y:576},1,p=>p.y>565));
 assert.equal(readableStandingStretch({x:735,y:576},1,p=>p.x>754),false);
});
