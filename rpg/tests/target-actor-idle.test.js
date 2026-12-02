import test from 'node:test';
import assert from 'node:assert/strict';
import {createActorIdle,catLoaf,idleDisplacement,neutralIdle,createCatLap,catLapGroundContact} from '../target-actor-idle.js';
test('idle begins at rest; interruptions and reduced-motion eligibility release to exact original pixels',()=>{
 const h=createActorIdle('hero',45),c=createActorIdle('cat',74);
 assert.equal(h.sample(0,true),neutralIdle);
 assert.equal(h.sample(630,true),neutralIdle);
 assert.notEqual(h.sample(1200,true),neutralIdle);
 assert.equal(h.sample(1230,false),neutralIdle);
 assert.equal(h.sample(1231,true),neutralIdle);
 assert.equal(c.sample(1231,false),neutralIdle);
});
test('independently seeded cat idles actually perform face wash, lick and rest',()=>{
 const c=createActorIdle('cat',74),d=createActorIdle('cat',290),actions=new Set;
 let independent=0;
 for(let t=0;t<120000;t+=33){
  const v=c.sample(t,true),w=d.sample(t,true);
  if(v.action)actions.add(v.action);
  if(v.key!==w.key)independent++;
 }
 for(const key of ['wash','lick','rest'])assert.ok(actions.has(key),key);
 assert.ok(independent>100);
});
test('hero boots are anchored; cat face, ears and body move for different actions',()=>{
 const h={...neutralIdle,key:'h',x:1.7,y:-.9};
 assert.deepEqual(idleDisplacement('hero',1,54,150,80,151,h),[0,0]);
 assert.notDeepEqual(idleDisplacement('hero',1,54,18,80,151,h),[0,0]);
 const wash={...neutralIdle,key:'wash',action:'wash',groom:1};
 const lick={...wash,key:'lick',action:'lick'};
 assert.notDeepEqual(idleDisplacement('cat',2,39,16,55,49,wash),idleDisplacement('cat',2,39,16,55,49,lick));
 assert.deepEqual(idleDisplacement('cat',1,22,50,44,50,catLoaf(1)),[0,0]);
 assert.equal(idleDisplacement('cat',1,22,8,44,50,catLoaf(1))[1]>9,true);
});
const launch={x:90,y:110},lap={x:106,y:62},cat={x:35,y:110,travel:11};
test('lap sequence is route-checked, arcs, dwells, and lets the heroine stand only after confirmed ground contact',()=>{
 const nav={findPath:()=>[{x:55,y:115},launch],isWalkable:()=>true,lineClear:()=>true};
 const r=createCatLap({navigation:nav}),phases=new Set();let prior=null,release=null,upAt=null;
 for(let t=0;t<17000;t+=20){
  const r0=r.sample(t,{cat,benchSeated:true,exitRequested:t>9000,launch,lap});
  if(!r0)continue;
  phases.add(r0.phase);
  if(r0.release){release=r0;break;}
  if(prior)assert.ok(Math.hypot(r0.x-prior.x,r0.y-prior.y)<8,'no teleport');
  if(r0.phase==='hop-up'&&upAt==null)upAt=t;
  if(t>upAt+90&&r0.phase==='hop-up')assert.ok(r0.y<launch.y);
  prior=r0;
  assert.equal(r0.canStand,false);
 }
 for(const p of ['approach','anticipate','hop-up','settle','lap','prep-down','hop-down','land','release'])assert.ok(phases.has(p),p);
 assert.deepEqual(release.release,launch);
 assert.equal(release.canStand,true);
});
test('blocked/disabled lap routes never create an airborne cat',()=>{
 const r=createCatLap({navigation:{findPath:()=>null,isWalkable:()=>true,lineClear:()=>true}});
 for(let t=0;t<22000;t+=200)assert.equal(r.sample(t,{cat,benchSeated:true,launch,lap,reduced:t<5000}),null);
});
test('exit requested in flight completes a continuous return; reduced motion never starts a visit',()=>{
 const nav={findPath:()=>[launch],isWalkable:()=>true,lineClear:()=>true};
 const r=createCatLap({navigation:nav});
 let requested=false,previous=null,phaseAtExit,ended=null;
 for(let t=0;t<18000;t+=16){
  const q=r.sample(t,{cat,benchSeated:true,exitRequested:requested,launch,lap});
  if(!q)continue;
  if(q.release){ended=q;break;}
  if(q.phase==='hop-up'&&q.y<launch.y-4){requested=true;phaseAtExit=q.phase;}
  if(previous)assert.ok(Math.hypot(q.x-previous.x,q.y-previous.y)<8);
  previous=q;
 }
 assert.equal(phaseAtExit,'hop-up');
 assert.deepEqual(ended.release,launch);
 r.reset();
 for(let t=0;t<20000;t+=250)assert.equal(r.sample(t,{cat,benchSeated:true,reduced:true,launch,lap}),null);
});
test('authored cat tail and ear map use their own pixels, not the old atlas joints',()=>{
 const tail={...neutralIdle,key:'tail',tail:2.1};
 const rightEar={...neutralIdle,key:'ear',ear:1.2};
 // The tail tip moved between the old WebP and the shipped native SE atlas.
 assert.ok(idleDisplacement('cat',1,12,4,45,51,tail).every(v=>v===0));
 assert.ok(Math.hypot(...idleDisplacement('cat',1,12,4,45,51,tail,true))>2);
 assert.ok(idleDisplacement('cat',1,39,3,45,51,rightEar,true)[0]>1);
 assert.ok(idleDisplacement('cat',1,34,16,45,51,rightEar,true).every(v=>v===0));
 for(const [x,y] of [[4,30],[26,24],[35,24],[29,47],[22,50]])
  assert.ok(idleDisplacement('cat',1,x,y,45,51,tail,true).every(v=>v===0));
 assert.deepEqual(idleDisplacement('cat',0,16,3,32,51,tail,true),[0,0]);
});
test('native outdoor suppresses only the inherited ground rest, never squashing its standing sprite',()=>{
 const legacy=createActorIdle('cat',0xc4a628);
 const outdoor=createActorIdle('cat',0xc4a628,{ambientLoaf:false});
 let suppressed=0;
 for(let t=0;t<=130000;t+=25){
  const a=legacy.sample(t,true),b=outdoor.sample(t,true);
  if(a.action==='rest'){
   suppressed++;
   assert.equal(b,neutralIdle);
  }else assert.deepEqual(a,b);
 }
 assert.ok(suppressed>100,'exercise more than one old ambient rest');
 assert.ok(catLoaf(1).loaf>0,'bench lap still has its explicit pose');
});

test('bench contact uses native curled poses only after landing, with breathing and a short release',async()=>{
 const {catLapLoafCel}=await import('../target-actor-idle.js');
 assert.deepEqual([0,180,330,510,760].map(t=>catLapLoafCel('settle',t)),[1,2,3,4,5]);
 assert.deepEqual([0,440,870,1300,3210,3360].map(t=>catLapLoafCel('lap',t)),[5,6,7,8,5,5]);
 assert.deepEqual([0,60,130,200].map(t=>catLapLoafCel('prep-down',t)),[5,11,3,12]);
 for(const phase of ['approach','anticipate','hop-up','hop-down','land','release'])assert.equal(catLapLoafCel(phase,100),-1);
});

test('native cat schedules ear responses instead of the legacy standing face wash',async()=>{
 const {createActorIdle}=await import('../target-actor-idle.js');
 const legacy=createActorIdle('cat',0xc4a628),native=createActorIdle('cat',0xc4a628,{ambientWash:false});
 const actions=[new Set(),new Set()];
 for(let t=0;t<140000;t+=16){
  actions[0].add(legacy.sample(t,true).action);
  const q=native.sample(t,true);actions[1].add(q.action);
  if(q.action==='ear')assert.equal(q.groom,0);
 }
 assert.ok(actions[0].has('wash'));
 assert.ok(actions[1].has('ear'));
 assert.equal(actions[1].has('wash'),false);
});

test('natural landing displays real contact and weight transfer only on the existing ground hold',()=>{
 const nav={findPath:()=>[launch],isWalkable:()=>true,lineClear:()=>true};
 const r=createCatLap({navigation:nav});let land=null,shapes=[];
 for(let t=0;t<=16000;t+=20){
  const q=r.sample(t,{cat,benchSeated:true,exitRequested:t>=9000,launch,lap});
  if(q?.release){assert.deepEqual(q.release,launch);assert.ok(land!==null);assert.ok(t-land>=480);break;}
  if(q?.phase==='land'){
   land??=t;
   assert.deepEqual({x:q.x,y:q.y},launch);
   shapes.push(q.landingStride?.frame??null);
  }else if(q)assert.equal(q.landingStride,null);
 }
 assert.deepEqual([...new Set(shapes)],[2,1,null]);
 assert.equal(catLapGroundContact('hop-down',25),null);
});

test('the native west lick turns the muzzle down toward the chest without displacing paws or tail',()=>{
 const lick={...neutralIdle,key:'lick',action:'lick',groom:1};
 const dip=(x,y)=>idleDisplacement('cat',6,x,y,57,49,lick,true);
 const chin=dip(8,23),neck=dip(23,25);
 assert.ok(chin[0]>0&&chin[1]>6,'muzzle moves down and in');
 assert.ok(chin[1]>neck[1],'angle changes about neck, not a bob of the whole cat');
 assert.deepEqual(dip(49,18),[0,0],'tail remains still');
 for(let x=0;x<57;x++)for(let y=35;y<49;y++)assert.deepEqual(dip(x,y),[0,0]);
});

test('bench launch plants, turns inward, and loads the original paw-root before moving into the leap',async()=>{
 const {catLapTakeoff}=await import('../target-actor-idle.js');
 const turn=[5,4,3,2];
 assert.deepEqual(catLapTakeoff('anticipate',0,turn),{heading:5,cel:-1});
 assert.deepEqual(catLapTakeoff('anticipate',82,turn),{heading:3,cel:-1});
 assert.deepEqual(catLapTakeoff('anticipate',190,turn),{heading:2,cel:0});
 assert.deepEqual(catLapTakeoff('anticipate',382,turn),{heading:2,cel:3});
 assert.deepEqual(catLapTakeoff('hop-up',84,turn),{heading:2,cel:4});
 assert.equal(catLapTakeoff('hop-up',180,turn),null);
 assert.equal(catLapTakeoff('hop-down',30,turn),null);
 assert.equal(catLapTakeoff('anticipate',210,null),null);
 const fs=await import('node:fs');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const p=decodePng(fs.readFileSync(new URL('../../art/next/source/actors/cat-bench-coil-east.png',import.meta.url)));
 for(let i=1;i<5;i++)for(let y=53;y<58;y++){
  const start=y*p.width*4,frame=start+i*74*4;
  assert.deepEqual(p.pixels.subarray(frame,frame+74*4),p.pixels.subarray(start,start+74*4));
 }
});

test('lap dismount turns left on the lap, descends aligned, and preserves the existing landing root',async()=>{
 const {catLapDismount}=await import('../target-actor-idle.js');
 assert.equal(catLapDismount('lap',500),null);
 assert.equal(catLapDismount('prep-down',30),null);
 for(const [t,heading,cel] of [[60,0,0],[115,7,1],[180,6,2]]){
  assert.deepEqual(catLapDismount('prep-down',t),{heading,cel});
 }
 assert.deepEqual(catLapDismount('hop-down',50),{heading:6,cel:3});
 assert.deepEqual(catLapDismount('hop-down',280),{heading:6,cel:4});
 assert.deepEqual(catLapDismount('land',150),{heading:6,cel:-1});
 assert.equal(catLapDismount('hop-up',100),null);
});
