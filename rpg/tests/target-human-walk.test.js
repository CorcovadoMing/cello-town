import test from 'node:test';import assert from 'node:assert/strict';
import {humanBoots,humanWalkSample,humanLegOffset,outdoorStepDistance,indoorStepDistance} from '../target-human-walk.js';
test('both authored phases alternate the contact boot in every world heading',()=>{
 assert.equal(humanBoots.length,16);
 for(let h=0;h<8;h++){
  const a=humanBoots[h*2],b=humanBoots[h*2+1];
  assert.notEqual(a.stance,b.stance);
  for(const r of [a,b]){
   assert.ok(r.left<r.split&&r.right>=r.split);
   assert.ok(r.leftDrop>=0&&r.rightDrop>=0);
  }
 }
});
test('formerly hovering side contacts the same physical floor in both phases',()=>{
 const raw=[[-1,-14],[-12,-1],[-16,-1],[-11,-1],[-8,-1],[-10,-1],[-1,-19],[-1,-17],
  [-2,-7],[-15,-1],[-10,-1],[-18,-1],[-1,-14],[-1,-15],[-1,-16],[-1,-16]];
 for(let i=0;i<16;i++){
  const r=humanBoots[i],g=humanWalkSample(outdoorStepDistance*((i%2)+.5),outdoorStepDistance,i>>1);
  const ySide=(x,side)=>raw[i][side]+humanLegOffset(x,45+raw[i][side],r,g)[1];
  assert.equal(ySide(r.sole,r.stance),-1);
  const airborne=ySide(r.swing,1-r.stance);
  assert.ok(airborne>-7&&airborne<-3);
 }
});
test('human midstance is world-planted with no body bob or stretching; only the swing clears the floor',()=>{
 for(let h=0;h<8;h++) {
  const d=outdoorStepDistance,z=1.21,a=humanWalkSample(d*.36,d,h,z),b=humanWalkSample(d*.63,d,h,z),r=humanBoots[h*2];
  for(const g of [a,b]){
   assert.equal(g.bob,0);assert.ok(Math.abs(g.swingLift)<=4.15);
   for(const y of [30,38,44])assert.ok(humanLegOffset(r.sole,y,r,g).every((v,i)=>Math.abs(v-[g.supportX,g.supportY+(r.stance?r.rightDrop:r.leftDrop)][i])<1e-12));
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
