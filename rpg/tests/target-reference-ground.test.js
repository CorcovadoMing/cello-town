import test from 'node:test';
import assert from 'node:assert/strict';
import {continuousOakCoverage,groundLeafOccluderPose} from '../target-reference-ground.js';
test('the oak main shadow has no seam from roots through the furniture or the path',()=>{
 for(let x=170;x<=817;x+=3)for(const y of [412,450,479]){
  assert.ok(continuousOakCoverage(x,y)>.31,`unexpected break at ${x},${y}`);
 }
 for(let x=264;x<=692;x+=4)assert.ok(continuousOakCoverage(x,543)>.20);
 for(const [x,y] of [[52,444],[962,446],[556,655],[606,250],[1045,412]])assert.equal(continuousOakCoverage(x,y),0);
});
test('leaf silhouettes surrounding the same opening can close from different sides',()=>{
 const pose=(t,id,leaf)=>groundLeafOccluderPose(t,id,leaf);
 for(const id of [0,11,19,26,33,56,68,81,90]){
  const group=Array.from({length:7},(_,k)=>[pose(1460,id,k),pose(3090,id,k)]);
  assert.ok(group.some(([a,b])=>a.u>b.u)&&group.some(([a,b])=>a.u<b.u));
  assert.ok(group.every(([a,b])=>Math.abs(a.tilt-b.tilt)>.001&&a.r!==b.r));
  const separations=group.map((pair,j)=>j>0?pair.map((p,i)=>Math.hypot(p.u-group[0][i].u,p.v-group[0][i].v)):null).slice(1);
  assert.ok(separations.some(([a,b])=>Math.abs(a-b)>.10));
 }
});
test('occlusion motion has stable reduced motion and no frame-boundary jumps',()=>{
 for(let id=0;id<60;id++)for(let k=0;k<7;k++){
  assert.deepEqual(groundLeafOccluderPose(0,id,k),groundLeafOccluderPose(0,id,k));
  for(const t of [875,1432,2520,3120,4390]){
   const a=groundLeafOccluderPose(t,id,k),b=groundLeafOccluderPose(t+16,id,k);
   assert.ok(Math.hypot(a.u-b.u,a.v-b.v)<.023&&Math.abs(b.r-a.r)<.01);
   assert.ok(a.r>0&&b.r>0);
  }
 }
});
