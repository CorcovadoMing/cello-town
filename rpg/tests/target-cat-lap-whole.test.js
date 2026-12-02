import test from 'node:test';
import assert from 'node:assert/strict';
import {benchLapSupport} from '../target-bench.js';
import {fullLapCel} from '../target-cat-lap-whole.js';
test('lap paths use distinct whole cels, then meet the same released dismount',()=>{
 for(const [row,style] of [[0,'palms'],[6,'folded']]){
  assert.equal(fullLapCel('anticipate',330,style),row);
  assert.deepEqual([10,290].map(t=>fullLapCel('hop-up',t,style)),[12,13]);
  assert.deepEqual([0,260,600].map(t=>fullLapCel('settle',t,style)),[row+1,row+2,row+3]);
  assert.equal(fullLapCel('lap',12000,style),row+3);
  assert.deepEqual([10,60,100,150,209].map(t=>fullLapCel('prep-down',t,style)),[row+4,row+5,14,14,15]);
  assert.deepEqual([120,444].map(t=>fullLapCel('hop-down',t,style)),[16,15]);
  assert.equal(fullLapCel('land',100,style),15);
  assert.equal(fullLapCel('land',150,style),-1);
 }
 assert.equal(fullLapCel('lap',0,null),-1);
 assert.equal(fullLapCel('lap',Infinity,'folded'),-1);
});

test('the approved art is supported on the thighs without moving its lateral pivot or fallback',()=>{
 assert.deepEqual(benchLapSupport(1476,true),{x:1479,y:441});
 assert.deepEqual(benchLapSupport(1476,false),{x:1479,y:432});
});
