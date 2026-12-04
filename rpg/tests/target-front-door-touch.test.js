
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cottageDoorHit,solidFrontDoorTouchHit} from '../target-cottage-door.js';
test('touch accepts both edges and the front step at narrow and wide views',()=>{
 for(const w of [320,390,768])for(const [x,y] of [[1185,350],[1338,355],[1246,436],[1296,439],[1262,209]]){
  assert.equal(cottageDoorHit({x,y}),false);
  assert.equal(solidFrontDoorTouchHit({x,y},w),true);
 }
});
test('touch does not capture the path, barrel, bench or square over the arch crown',()=>{
 for(const p of [[1256,458],[1362,417],[1435,425],[1140,420],[1182,206]]){
  assert.equal(solidFrontDoorTouchHit({x:p[0],y:p[1]},390),false);
 }
});
