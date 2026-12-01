import test from 'node:test';
import assert from 'node:assert/strict';
import {fishPose} from '../target-pond-fish.js';
import {surfaceWakeBands,surfaceWakeTile} from '../target-fish-surface-wake.js';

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
 assert.ok(!surfaceWakeBands(6600).some(x=>x.i===0&&x.type==='tail'&&x.birth===selected.birth));
 assert.ok(reference.find(x=>x.type==='bow'&&x.i===0)?.birth===6480);
});
test('finite footprints are local and band count is bounded',()=>{
 const {x,y,w,h}=surfaceWakeTile;
 for(let t=0;t<97000;t+=77){
  const b=surfaceWakeBands(t);
  assert.ok(b.length<=8);
  for(const q of b){
   assert.ok(q.x>=x&&q.x<x+w&&q.y>=y&&q.y<y+h&&q.amp<1);
   assert.ok(Math.abs(Math.hypot(q.ux,q.uy)-1)<1e-8);
  }
 }
});
