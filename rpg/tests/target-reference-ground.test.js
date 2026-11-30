import test from 'node:test';
import assert from 'node:assert/strict';
import {continuousOakCoverage,oakFringeCoverage,groundLeafOccluderPose} from '../target-reference-ground.js';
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

test('the shade breaks inward and outward instead of tracing a uniform rim',()=>{
 const edge=(coverage,x)=>Array.from({length:170},(_,i)=>480+i).findLast(y=>coverage(x,y)>.12);
 const offsets=[110,206,304,401,505,601,704,799,869].map(x=>edge(oakFringeCoverage,x)-edge(continuousOakCoverage,x));
 assert.ok(Math.min(...offsets)<-12&&Math.max(...offsets)>12);
 assert.ok(new Set(offsets).size>6);
});
test('the broken outline leaves the dark core connected and has no rectangular clipping edge',()=>{
 for(const y of [416,436,458,476])for(let x=175;x<806;x+=4){
  const base=continuousOakCoverage(x,y),shade=oakFringeCoverage(x,y);
  assert.ok(shade>.25);
  if(base>.88)assert.equal(shade,base);
 }
 for(let y=260;y<650;y+=2){
  assert.equal(oakFringeCoverage(54,y),0);
  assert.equal(oakFringeCoverage(956,y),0);
  assert.ok(oakFringeCoverage(55,y)<.004&&oakFringeCoverage(955,y)<.004);
 }
});
