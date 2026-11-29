import test from 'node:test';import assert from 'node:assert/strict';
import {humanBoots,humanWalkSample,humanLegOffset,outdoorStepDistance,indoorStepDistance} from '../target-human-walk.js';
test('stance follows actual authored sole instead of alternating screen side',()=>{
 assert.equal(humanBoots.length,16);
 assert.ok(humanBoots[4].sole>humanBoots[4].split&&humanBoots[5].sole>humanBoots[5].split);
 assert.ok(humanBoots[12].sole<humanBoots[12].split&&humanBoots[13].sole<humanBoots[13].split);
 const g=humanWalkSample(outdoorStepDistance*.50,outdoorStepDistance,2),r=humanBoots[4];
 assert.deepEqual(humanLegOffset(r.sole,45,r,g),[0,0]);
 assert.ok(humanLegOffset(r.swing,45,r,g)[1]<0);
});
test('human midstance is world-planted with no body bob or stretching; only the swing clears the floor',()=>{
 for(let h=0;h<8;h++) {
  const d=outdoorStepDistance,z=1.21,a=humanWalkSample(d*.36,d,h,z),b=humanWalkSample(d*.63,d,h,z),r=humanBoots[h*2];
  for(const g of [a,b]){
   assert.equal(g.bob,0);assert.ok(Math.abs(g.swingLift)<=1.55);
   for(const y of [30,38,44])assert.ok(humanLegOffset(r.sole,y,r,g).every((v,i)=>Math.abs(v-[g.supportX,g.supportY][i])<1e-12));
   assert.ok(humanLegOffset(r.sole,0,r,g).every(x=>x===0));
  }
  assert.ok(Math.abs(d*.36*a.dx+a.supportX*z-d*.63*b.dx-b.supportX*z)<1e-10);
  assert.ok(Math.abs(d*.36*a.dy+a.supportY*z-d*.63*b.dy-b.supportY*z)<1e-10);
 }
});
test('slower purely visual footfalls; reaching a pose transition does not lift either sole',()=>{
 for(const d of [outdoorStepDistance,indoorStepDistance]){
  assert.ok(d>23);
  assert.deepEqual([0,d/2,d,d*2].map(x=>humanWalkSample(x,d,2).pose),[0,0,1,0]);
  for(const v of [0,d*.98,d,d*1.98])assert.ok(humanWalkSample(v,d,2).swingLift===0);
 }
});
