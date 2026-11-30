import test from 'node:test';
import assert from 'node:assert/strict';
import {continuousOakCoverage,groundAperturePose} from '../target-reference-ground.js';
test('fixed leaf openings change shape independently rather than using a translation',()=>{
 for(const id of [0,11,19,26,33]){
  const a=groundAperturePose(431,id),b=groundAperturePose(611,id);
  assert.equal(a.phase,b.phase);assert.notEqual(a.wide,b.wide);assert.notEqual(a.high,b.high);
  assert.ok(a.wide>0&&a.high>0&&b.wide>0&&b.high>0);
  assert.equal(a.x,undefined);assert.equal(a.y,undefined);
 }
 const drift=id=>groundAperturePose(611,id).wide-groundAperturePose(431,id).wide;
 assert.notEqual(Math.sign(drift(0)),Math.sign(drift(2)));
});
test('the oak main shadow has no seam from roots through the furniture or the path',()=>{
 for(let x=170;x<=817;x+=3)for(const y of [412,450,479]){
  assert.ok(continuousOakCoverage(x,y)>.31,`unexpected break at ${x},${y}`);
 }
 for(let x=264;x<=692;x+=4)assert.ok(continuousOakCoverage(x,543)>.20);
 for(const [x,y] of [[52,444],[962,446],[556,655],[606,250],[1045,412]])assert.equal(continuousOakCoverage(x,y),0);
});
test('leaf holes move locally with independent direction, contour and size',()=>{
 const at=[0,11,19,26,33,56,68].map(i=>[groundAperturePose(2150,i),groundAperturePose(3560,i)]);
 const directions=new Set(at.map(([a,b])=>Math.sign(b.dx-a.dx)));
 assert.ok(directions.has(-1)&&directions.has(1));
 for(const [a,b] of at){
  assert.notEqual(a.twist,b.twist);assert.notEqual(a.fold,b.fold);
  assert.ok(Math.abs(a.dx)<11&&Math.abs(a.dy)<6&&Math.abs(b.dx)<11&&Math.abs(b.dy)<6);
 }
});
