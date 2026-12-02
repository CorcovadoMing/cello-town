import test from 'node:test';import assert from 'node:assert/strict';
import {humanBoots,humanWalkSample,humanPoseBlend,consumeWalkRoute,humanLegOffset,outdoorStepDistance,indoorStepDistance} from '../target-human-walk.js';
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

test('midstance support follows off-axis routes indoors and outdoors without changing sprite timing',()=>{
 for(const distance of [outdoorStepDistance,indoorStepDistance])for(const angle of [.17,-.28,.50,-.88,1.89,3.02]){
  const x=Math.cos(angle),y=Math.sin(angle),z=1.22,heading=2;
  const a=humanWalkSample(distance*.37,distance,heading,z,{x,y});
  const b=humanWalkSample(distance*.61,distance,heading,z,{x:x*3,y:y*3});
  const travelDelta=.24*distance;
  assert.ok(Math.abs(travelDelta*x+z*(b.supportX-a.supportX))<1e-8);
  assert.ok(Math.abs(travelDelta*y+z*(b.supportY-a.supportY))<1e-8);
  assert.equal(a.pose,humanWalkSample(distance*.37,distance,heading,z).pose);
 }
 const base=humanWalkSample(20,41,2,1);
 for(const dir of [null,{x:0,y:0},{x:NaN,y:.5}])assert.deepEqual(humanWalkSample(20,41,2,1,dir),base);
});

test('heel contact blends adjacent poses continuously without lifting or changing the step',()=>{
 const d=outdoorStepDistance;
 const a=humanPoseBlend(d*.99999,d,2,1),b=humanPoseBlend(d*1.00001,d,2,1);
 assert.ok(Math.abs(a.mix-b.mix)<.001);
 assert.deepEqual([a.from.pose,a.to.pose,b.from.pose,b.to.pose],[0,1,0,1]);
 assert.ok(a.from.swingLift===0&&b.to.swingLift===0);
 assert.equal(humanPoseBlend(d*.50,d,2,1),null);
});
test('route spends spare movement at waypoints, never through a blocked segment',()=>{
 const queue=[2,4,13];let x=0;
 const tryMove=(q,b)=>{const n=Math.min(q-x,b);x+=n;return {arrived:x===q,spent:n};};
 assert.equal(consumeWalkRoute(queue,8,tryMove),false);
 assert.equal(x,8);assert.deepEqual(queue,[13]);
 assert.equal(consumeWalkRoute(queue,10,()=>({arrived:false,spent:0})),false);assert.equal(x,8);
 assert.equal(consumeWalkRoute(queue,5,tryMove),true);assert.equal(x,13);
});

test('the optional walking blend allocates its scratch canvas only on a usable blend and reuses it',async()=>{
 const {makeHumanWalkPainter}=await import('../target-human-walk.js');
 const allocations=[],draws=[];
 const ctx={drawImage(...args){draws.push(args);},getImageData(_x,_y,w,h){return {data:new Uint8ClampedArray(w*h*4)};},createImageData(w,h){return this.getImageData(0,0,w,h);},
  clearRect(){},save(){},restore(){},translate(){},putImageData(){}};
 const paint=makeHumanWalkPainter((w,h)=>{const c={width:w,height:h,getContext:()=>ctx};allocations.push(c);return c;});
 const gait={pose:0,supportX:0,supportY:0,swingX:0,swingY:0},pose={rect:[0,0,16,32],sheet:{},foot:8};
 const blend={from:gait,to:gait,mix:.5};
 assert.equal(allocations.length,0);
 paint(ctx,pose,gait,0,blend,null);
 assert.equal(allocations.filter(c=>c.width===244&&c.height===275).length,0);
 paint(ctx,pose,gait,0,blend,[pose]);
 paint(ctx,pose,gait,0,blend,[pose]);
 assert.equal(allocations.filter(c=>c.width===244&&c.height===275).length,1);
 assert.ok(draws.length>0);
});
