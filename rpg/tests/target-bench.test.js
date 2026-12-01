import test from 'node:test';import assert from 'node:assert/strict';
import {townBench,benchApproach,benchFeet,benchPose,benchTapHit} from '../target-bench.js';
import {objectAt,createTargetNavigation} from '../target-ground.js';
test('playable bench has a blocked seat and a reachable stand-up point based on its footprint',()=>{
 const nav=createTargetNavigation();
 assert.equal(objectAt(1480,440)?.id,townBench.id);
 assert.equal(nav.isWalkable(1480,440),false);
 assert.equal(nav.isWalkable(benchApproach.x,benchApproach.y),true);
 assert.ok(nav.findPath({x:643,y:569},benchApproach)?.length);
 assert.ok(benchFeet.y<benchApproach.y);
 assert.equal(townBench.model.slats,3);
});
test('bench freezes the final frame when reduced motion is requested',()=>{
 assert.deepEqual([0,120,260,400].map(x=>benchPose(x)),[0,1,2,2]);
 assert.equal(benchPose(0,true),2);
});

test('bench taps reach the visible seat top without changing ground collision or taking nearby cottage taps',()=>{
 assert.notEqual(objectAt(1427,401)?.id,townBench.id);
 assert.equal(benchTapHit({x:1427,y:401}),true);
 assert.equal(benchTapHit({x:1548,y:418}),true);
 assert.equal(benchTapHit({x:1262,y:310}),false);
 assert.equal(benchTapHit({x:1480,y:475}),false);
});
