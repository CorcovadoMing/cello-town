import test from 'node:test';
import assert from 'node:assert/strict';
import {batchShorePatches,batchShoreWind} from '../target-batch-shore.js';

test('shore art is restricted to the exact six bank pockets in the stage',()=>{
 assert.equal(batchShorePatches.length,6);
 assert.deepEqual(batchShorePatches.map(({x,y})=>[x,y]),[[96,547],[171,598],[324,669],[422,719],[473,865],[422,923]]);
 assert.equal(batchShorePatches.filter(p=>p.kind==='reed').length,3);
 assert.equal(batchShorePatches.filter(p=>p.kind==='flowers').length,3);
});
test('tip motion varies within and across patches but does not move roots',()=>{
 const phases=new Set();
 for(const p of batchShorePatches){
  const pose=batchShoreWind(1130,p,.25,1);
  phases.add(pose.dx.toFixed(3));
  assert.deepEqual(batchShoreWind(0,p,.25,1),{dx:0,dy:0});
  assert.ok(batchShoreWind(1130,p,.25,0).dx===0&&batchShoreWind(1130,p,.25,0).dy===0);
  assert.ok(Math.abs(pose.dx)<6.1);
  assert.notDeepEqual(pose,batchShoreWind(1130,p,.8,1));
 }
 assert.equal(phases.size,batchShorePatches.length);
});
