import test from 'node:test';
import assert from 'node:assert/strict';
import {pondReflectionMask,reflectedCanopyShift} from '../target-pond-reflection.js';

test('reflected canopy remains on original painted water; protects lilies and shore',()=>{
 for(const [x,y] of [[-1,650],[55,574],[133,730],[1,715],[270,677],[300,770],[150,804]]){
  assert.equal(pondReflectionMask(x,y),0,`${x},${y}`);
 }
 assert.ok(pondReflectionMask(60,653)>.6);
 assert.ok(pondReflectionMask(192,692)>.6);
});
test('no displacement at rest; reflected canopy follows and reverses with bough wind',()=>{
 assert.deepEqual(reflectedCanopyShift(120,650,0,{bough:1,tip:1,shade:1}),{x:0,y:0});
 const wind=reflectedCanopyShift(120,650,4000,{bough:1,tip:1,shade:1});
 const reverse=reflectedCanopyShift(120,650,4000,{bough:-1,tip:-1,shade:-1});
 assert.ok(wind.x>1&&reverse.x<-1);
 assert.ok(Math.abs(wind.x)<3.8&&Math.abs(reverse.x)<3.8);
});
