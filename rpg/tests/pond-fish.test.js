import test from 'node:test';
import assert from 'node:assert/strict';
import {inPond} from '../target-ground.js';
import {pondFishPatch,fishPose} from '../target-pond-fish.js';
test('both fish stay under real water, avoid the protected lily region and differ in timing',()=>{
 for(let t=0;t<360000;t+=83){
  const a=fishPose(t,0),b=fishPose(t,1);
  for(const o of [a,b]){
   assert.ok(inPond(o.x,o.y),`fish center left the water at ${t}: ${o.x}, ${o.y}`);
   assert.ok(o.x-34>=pondFishPatch.x);
   assert.ok(o.x+34<pondFishPatch.x+pondFishPatch.width);
   assert.ok(o.y-16>=pondFishPatch.y);
   assert.ok(o.y+16<pondFishPatch.y+pondFishPatch.height);
  }
  assert.notEqual(a.swim,b.swim);
 }
});
