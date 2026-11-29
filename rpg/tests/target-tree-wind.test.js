import test from 'node:test';
import assert from 'node:assert/strict';
import {crownWeight,shadeWeight,treeBreeze,crownPatch,shadePatch} from '../target-tree-wind.js';
test('crown and shade share one gust, but fine leaf motion is not rigidly linked to the trunk',()=>{
 assert.deepEqual(treeBreeze(0),{bough:0,tip:0,shade:0});
 for(let t=0;t<12000;t+=113){
  const f=treeBreeze(t); assert.equal(f.bough,f.shade);
  assert.ok(Math.abs(f.tip)<1.2&&Math.abs(f.bough)<1.35);
 }
 const f=treeBreeze(1210);assert.notEqual(f.tip,f.bough);
});
test('tree roots and patch seams stay still; airy leaves and dappled grass can move',()=>{
 assert.ok(crownWeight(125,95)>.5);
 assert.ok(shadeWeight(425,362)>.5);
 assert.ok(shadeWeight(275,355)<.02);
 assert.equal(crownWeight(0,80),0);
 assert.equal(crownWeight(280,273),0);
 for(const x of [45,134,479,519])assert.equal(crownWeight(x,196),0);
 assert.equal(shadeWeight(420,522),0);
 assert.equal(shadeWeight(557,430),0);
 assert.equal(crownPatch.height,shadePatch.y);
});
