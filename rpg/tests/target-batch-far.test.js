import test from 'node:test';
import assert from 'node:assert/strict';
import {farCrownShift,farSkyOpacity,farTreeCount} from '../target-batch-far.js';
test('individual distance-scaled breezes have stationary roots and different crowns',()=>{
 assert.ok(farTreeCount>12);
 for(let i=0;i<farTreeCount;i++){
  assert.equal(farCrownShift(0,i,1),0);
  assert.equal(farCrownShift(876,i,0),0);
  assert.ok(Math.abs(farCrownShift(876,i,1))<=2.58);
 }
 assert.notEqual(farCrownShift(876,2,1),farCrownShift(876,5,1));
});
test('sky matte leaves warmer timber, roof and vegetation in front',()=>{
 assert.ok(farSkyOpacity(165,188,200)>.9);
 assert.ok(farSkyOpacity(154,168,158)>.8);
 for(const rgb of [[170,130,84],[209,131,53],[101,135,30],[68,100,81]])assert.ok(farSkyOpacity(...rgb)<.05);
});
