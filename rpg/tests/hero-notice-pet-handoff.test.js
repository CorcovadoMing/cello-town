import test from 'node:test';
import assert from 'node:assert/strict';
import {createHeroNotice} from '../target-hero-notice.js';
const aim={heading:1,side:1,clockwise:true}, args={enabled:true,target:aim,origin:1,hasDip:true};
test('a full planted look signals once and a handoff retains cooldown',()=>{
 const n=createHeroNotice({quiet:0,lookHold:2000,cooldown:26500});
 n.sample(0,args);n.sample(2810,args);
 assert.equal(n.takeFullDwell(),null);
 const pose=n.sample(2930,args);assert.equal(pose.frame,7);
 assert.deepEqual(n.takeFullDwell(),aim);assert.equal(n.takeFullDwell(),null);
 n.recover(2930,{snap:true});assert.equal(n.sample(3325,args),null);
 assert.equal(n.takeCompletedLook(),null);assert.equal(n.sample(29431,args).phase,'look');
});
test('a cat leaving the sightline does not emit an abandoned look',()=>{
 const n=createHeroNotice({quiet:0,lookHold:2000});
 n.sample(0,args);let p=n.sample(1100,args);assert.equal(p.phase,'look');
 n.sample(1125,{...args,target:null});
 n.sample(3400,{...args,target:null});
 assert.equal(n.takeFullDwell(),null);assert.equal(n.takeCompletedLook(),null);
});
test('gaze without a matching animated atlas still completes normally',()=>{
 const n=createHeroNotice({quiet:0,lookHold:2000}), fallback={...args,hasDip:false};
 n.sample(0,fallback);n.sample(2960,fallback);
 assert.equal(n.takeFullDwell(),null);assert.deepEqual(n.takeCompletedLook(),aim);
});
