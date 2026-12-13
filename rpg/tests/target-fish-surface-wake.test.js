import test from 'node:test';
import assert from 'node:assert/strict';
import {fishPose,fishForward} from '../target-pond-fish.js';
import {makeFishSurfaceWake,surfaceWakeBands,surfaceWakeTile} from '../target-fish-surface-wake.js';

test('motion disabled or loading is exact still; invalid coordinates are rejected',()=>{
 assert.deepEqual(surfaceWakeBands(0),[]);
 assert.deepEqual(surfaceWakeBands(NaN),[]);
 assert.deepEqual(surfaceWakeBands(5000,()=>false),[]);
});
test('bow follows the head but emitted wake packets widen, move independently and vanish',()=>{
 const reference=surfaceWakeBands(5500),early=surfaceWakeBands(5000);
 const selected=early.find(x=>x.type==='tail'&&x.i===0&&x.birth===5830);
 assert.ok(selected,'known active wake at 5s');
 const later=reference.find(x=>x.type==='tail'&&x.i===0&&x.birth===selected.birth);
 assert.ok(later.span>selected.span);
 const shift=Math.hypot(later.x-selected.x,later.y-selected.y),fishDelta=Math.hypot(fishPose(6480,0).x-fishPose(5980,0).x,fishPose(6480,0).y-fishPose(5980,0).y);
 assert.ok(shift>=2&&Math.abs(shift-fishDelta)>.1);
 assert.ok(!surfaceWakeBands(6850).some(x=>x.i===0&&x.type==='tail'&&x.birth===selected.birth));
 assert.ok(reference.find(x=>x.type==='bow'&&x.i===0)?.birth===6480);
});
test('finite footprints are local and band count is bounded',()=>{
 const {x,y,w,h}=surfaceWakeTile;
 for(let t=0;t<97000;t+=77){
  const b=surfaceWakeBands(t);
  assert.ok(b.length<=10);
  for(const q of b){
   assert.ok(q.x>=x&&q.x<x+w&&q.y>=y&&q.y<y+h&&q.amp<1);
   assert.ok(Math.abs(Math.hypot(q.ux,q.uy)-1)<1e-8);
  }
 }
});

test('the pressure crest leads the actual nose, including turns',()=>{
 let turns=0;
 for(let t=700;t<97000;t+=73)for(const b of surfaceWakeBands(t)){
  if(b.type!=='bow')continue;
  const p=fishPose(b.birth,b.i),v=fishForward(b.birth,b.i);
  const along=(b.x-p.x)*v.ux+(b.y-p.y)*v.uy;
  assert.ok(along>v.width*.48);
  assert.ok(Math.abs(b.ux*v.ux+b.uy*v.uy)<1e-8);
  if(Math.abs(v.uy)>.9)turns++;
 }
 assert.ok(turns>10);
});

test('trailing waves remain visible long enough to spread independent of the fish',()=>{
 const at=35000;
 const a=surfaceWakeBands(at,()=>true).filter(b=>b.i===0&&b.type==='tail');
 const b=surfaceWakeBands(at+325,()=>true);
 const old=new Map(a.map(x=>[x.birth,x]));
 assert.ok(b.some(x=>x.i===0&&x.type==='tail'&&old.has(x.birth)&&x.span-old.get(x.birth).span>2));
 assert.ok(a.some(x=>at+980-x.birth>1220&&x.span>14));
});

test('the same wake phase still resamples the water on every paint',()=>{
 const captured=[],world={canvas:{water:1}};
 const brush=new Proxy(world,{get(target,key){return target[key]??(()=>{});}});
 const wake=makeFishSurfaceWake(()=>({getContext:()=>({drawImage(source){captured.push(source.water);}})}),{});
 assert.equal(wake.paint(brush,0),false);
 assert.equal(wake.paint(brush,7400),true);
 world.canvas.water=2;
 assert.equal(wake.paint(brush,7400),true);
 assert.deepEqual(captured,[1,2]);
 assert.equal(wake.stats().frames,2);
 assert.equal(wake.stats().cells,surfaceWakeBands(7400).length);
 assert.equal(wake.paint(brush,0),false);
});

test('a mature packet fades smoothly as its footprint reaches the water edge',()=>{
 const tail=(t,k=14850)=>surfaceWakeBands(t).find(q=>q.i===1&&q.birth===k&&q.type==='tail')?.amp??0;
 const series=Array.from({length:21},(_,i)=>tail(14688+i*16));
 assert.ok(series[0]>.15);
 assert.ok(series.at(-1)<.04);
 for(let i=1;i<series.length;i++)assert.ok(Math.abs(series[i]-series[i-1])<.075);
 const earlier=surfaceWakeBands(5000).find(q=>q.i===0&&q.birth===5830&&q.type==='tail');
 const unrestricted=surfaceWakeBands(5000,()=>true).find(q=>q.i===0&&q.birth===5830&&q.type==='tail');
 assert.deepEqual(earlier,unrestricted,'away from a bank, do not dim the wake');
});
