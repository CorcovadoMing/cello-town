import test from 'node:test';
import assert from 'node:assert/strict';
import {groundAperturePose} from '../target-reference-ground.js';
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
