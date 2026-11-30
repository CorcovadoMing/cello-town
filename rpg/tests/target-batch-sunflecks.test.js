import assert from 'node:assert/strict';
import test from 'node:test';
import {paintedLightMotion} from '../target-reference-light.js';

test('reference-matched patches stay anchored at rest and drift independently in motion',()=>{
 assert.deepEqual(paintedLightMotion(0,2),{x:0,y:0,lit:1});
 const motions=Array.from({length:10},(_,i)=>paintedLightMotion(1240,i,2.6));
 assert.equal(new Set(motions.map(m=>m.x)).size,10);
 for(const {x,y,lit} of motions)assert.ok(Math.abs(x)<=2.6&&Math.abs(y)<=1.015&&lit>=.72&&lit<=1);
});
