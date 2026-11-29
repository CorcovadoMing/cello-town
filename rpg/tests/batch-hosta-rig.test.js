import {test} from 'node:test';
import assert from 'node:assert/strict';
import {batchHostaLeaves,batchHostaPose} from '../target-batch-hosta-rig.js';

test('each visible blade has a fixed petiole and deterministic, individually bending tip',()=>{
 assert.equal(batchHostaLeaves.length,18);
 const displacements=[];
 for(let i=0;i<batchHostaLeaves.length;i++){
  const fixed=batchHostaPose(0,i,0),b=batchHostaPose(1280,i,0),c=batchHostaPose(2450,i,0);
  assert.deepEqual(fixed,b);assert.deepEqual(fixed,c);
  const still=batchHostaPose(0,i,1),wind=batchHostaPose(1280,i,1);
  assert.deepEqual([still.x,still.y],batchHostaLeaves[i].tip);
  const d=Math.hypot(still.x-wind.x,still.y-wind.y);assert.ok(d>.03&&d<12,d);
  displacements.push(wind.x-still.x);
  assert.deepEqual(wind,batchHostaPose(1280,i,1));
 }
 assert.ok(displacements.some(d=>d>0)&&displacements.some(d=>d<0));
});
