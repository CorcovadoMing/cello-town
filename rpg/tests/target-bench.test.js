import test from 'node:test';import assert from 'node:assert/strict';
import {townBench,benchApproach,benchFeet,benchPose,benchTapHit,benchWoodForeground,benchLapCatPixel} from '../target-bench.js';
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

test('the bench reveals only the right-side wood in front of a ground actor at the east seat edge',()=>{
 assert.deepEqual(benchWoodForeground({x:1566,y:460}),{sx:55,width:95});
 assert.deepEqual(benchWoodForeground({x:1570,y:446}),{sx:0,width:150});
 assert.equal(benchWoodForeground({x:1576,y:493}),null);
 assert.equal(benchWoodForeground({x:1200,y:430}),null);
});
test('sit, stand and above-bench cat use their support layer, not the projected sprite feet',()=>{
 assert.equal(benchWoodForeground({x:1476,y:410,groundY:490}),null);
 for(const seat of [0,1,2])
  assert.equal(benchWoodForeground({x:1476,y:446,groundY:490,seat}),null);
 assert.equal(benchWoodForeground({x:1479,y:432,groundY:491,placeAboveBench:true}),null);
 // A normal floor actor at that same projected depth is not exempt.
 assert.deepEqual(benchWoodForeground({x:1479,y:432}),{sx:0,width:150});
});

test('arrivals turn through adjacent native standing bearings before the southeast sitting pose',async()=>{
 const {benchTurnHeadings,benchTurnStepMs}=await import('../target-bench.js');
 assert.deepEqual(benchTurnHeadings(6),[6,7,0,1]);
 assert.deepEqual(benchTurnHeadings(2),[2,1]);
 assert.deepEqual(benchTurnHeadings(1),[]);
 assert.deepEqual(benchTurnHeadings(-1),[]);
 for(let h=0;h<8;h++){
  const path=benchTurnHeadings(h);
  assert.ok(path.length*benchTurnStepMs<=320);
  if(path.length)assert.equal(path.at(-1),1);
  for(let i=1;i<path.length;i++)assert.ok([1,7].includes((path[i]-path[i-1]+8)%8));
 }
});


test('resting lap cat samples its actual atlas frame instead of claiming a fixed bench rectangle',()=>{
 const root={x:1479,y:432},pose={rect:[64,100,60,50],foot:24};
 assert.deepEqual(benchLapCatPixel({x:1487,y:415},root,pose,1),{x:96,y:133});
 assert.deepEqual(benchLapCatPixel({x:1487,y:415},root,pose,1.2),{x:94,y:135});
 assert.equal(benchLapCatPixel({x:1530,y:430},root,pose,1),null);
 assert.equal(benchLapCatPixel({x:1487,y:434},root,pose,1),null);
 assert.equal(benchLapCatPixel({x:1487,y:415},root,null,1),null);
});

test('standing from a partially played sit reverses from the visible progress, not the final seat',async()=>{
 const {benchSitProgressMs,benchPose,benchSitDuration}=await import('../target-bench.js');
 assert.equal(benchSitProgressMs(-2),0);
 for(const elapsed of [61,161,263]){
  const from=benchSitProgressMs(elapsed);
  assert.equal(from,elapsed);
  assert.equal(benchPose(from),benchPose(elapsed));
  assert.equal(benchPose(from-from),0);
 }
 assert.equal(benchSitProgressMs(800),benchSitDuration);
 assert.equal(benchSitProgressMs(61,true),benchSitDuration);
});
