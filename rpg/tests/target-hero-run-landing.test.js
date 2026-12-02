import test from 'node:test';
import assert from 'node:assert/strict';
import {heroRunLanding,heroRunLandingHold,registeredHeroPose} from '../target-hero-pose-registration.js';
test('a run arrival on a flight phase contacts with the next support foot, in place',()=>{
 assert.ok(heroRunLandingHold>33&&heroRunLandingHold<90);
 for(const [flight,contact] of [[3,4],[7,0]]){
  const last={frame:flight,fraction:.5};
  assert.equal(registeredHeroPose(last,2,'run').clearance,7);
  const pose=heroRunLanding(last);
  assert.deepEqual(pose,{frame:contact,fraction:0});
  assert.equal(registeredHeroPose(pose,2,'run').clearance,0);
 }
 for(const frame of [0,1,2,4,5,6])assert.equal(heroRunLanding({frame}),null);
});
