import test from 'node:test';
import assert from 'node:assert/strict';
import {roomObjects,roomAt,roomSize,roomSpawn,catSpawn,roomOpeningCatHit,createRoomNavigation,roomLocomotionSpeed} from '../target-room.js';
const n=createRoomNavigation();
const p=(x,y)=>({x:x*roomSize.width/1080,y:y*roomSize.width/1080});
test('every interactive prop has a reachable floor approach',()=>{
 for(const o of roomObjects){
  const path=n.findPath(roomSpawn,o.approach);
  assert.ok(path,o.id);
  let prev=roomSpawn;
  for(const q of path){assert.ok(n.lineClear(prev,q),o.id);prev=q;}
 }
 assert.ok(n.isWalkable(catSpawn.x,catSpawn.y));
});
test('props are depth separated and their footprint is solid while rug is walkable',()=>{
 for(const q of [p(765,438),p(846,423),p(935,448),p(970,557),p(699,335)])assert.equal(n.isWalkable(q.x,q.y),false);
 for(const q of [p(580,529),p(855,522)])assert.ok(n.isWalkable(q.x,q.y));
 assert.equal(roomAt(p(624,252).x,p(624,252).y).id,'manuscript');
 assert.equal(roomAt(p(927,383).x,p(927,383).y).id,'cello');
 assert.equal(roomAt(p(62,480).x,p(62,480).y).id,'exit');
 const manuscript=roomObjects.find(o=>o.id==='manuscript');
 assert.equal(manuscript.dialog[0],'When the Question Fades');
});
test('a diagonal through the foreground music chair routes around it',()=>{
 const a=p(675,435),b=p(852,462);
 assert.equal(n.lineClear(a,b),false);
 const q=n.findPath(a,b);assert.ok(q&&q.length>1);
});

test('foreground desk chair receives its own visible hit without stealing the manuscript',()=>{
 const native=(x,y)=>[x*1672/1080,y*1672/1080];
 assert.equal(roomAt(...native(596,296))?.id,'desk-chair');
 assert.equal(roomAt(...native(632,251))?.id,'manuscript');
});

test('room keeps its approved walk speed and shares the outdoor 1.6x run ratio',()=>{
 assert.equal(roomLocomotionSpeed('walk'),219);
 assert.ok(Math.abs(roomLocomotionSpeed('run')-350.4)<1e-9);
 assert.equal(roomLocomotionSpeed('unknown'),219);
});

test('chest return and desk center apron stop a ground traverse without blocking the aisles',()=>{
 const probes=[
  {from:p(894,510),to:p(950,510),solid:p(930,510)},
  {from:p(650,388),to:p(650,346),solid:p(650,351)},
 ];
 for(const {from,to,solid} of probes){
  assert.ok(n.isWalkable(from.x,from.y));
  assert.equal(n.isWalkable(solid.x,solid.y),false);
  assert.equal(n.lineClear(from,to),false);
 }
 assert.ok(n.lineClear(p(640,383),p(681,383)));
 assert.ok(n.lineClear(p(892,510),p(899,532)));
});

test('the indoor right jamb routes around its stone toe in both directions',()=>{
 const inside=p(183,477),threshold=p(152,510),stone=p(173,479);
 for(const point of [inside,threshold])assert.ok(n.isWalkable(point.x,point.y));
 assert.equal(n.isWalkable(stone.x,stone.y),false);
 for(const [from,to] of [[inside,threshold],[threshold,inside]]){
  assert.equal(n.lineClear(from,to),false);
  const around=n.findPath(from,to);assert.ok(around?.length>1);
  let previous=from;
  for(const next of around){assert.ok(n.lineClear(previous,next));previous=next;}
 }
});

test('the left jamb and wood leaf stay solid without blocking the actual threshold',()=>{
 for(const wood of [p(45,590),p(88,548)])assert.equal(n.isWalkable(wood.x,wood.y),false);
 const threshold=p(63,589),exit=roomObjects.find(o=>o.id==='exit');
 assert.ok(n.lineClear(threshold,exit.approach));
 assert.ok(n.findPath(roomSpawn,exit.approach));
 assert.equal(roomAt(p(60,527).x,p(60,527).y)?.id,'exit');
});

test('live cat threshold restoration never sources pixels from the baked paws',async()=>{
 const {roomCatFloorDonor}=await import('../target-room.js');
 assert.ok(new Set(Array.from({length:30},(_,i)=>roomCatFloorDonor(i+37,61,211))).size>12);
 for(let x=37;x<140;x++)for(const delta of [61,68]){
  const donor=roomCatFloorDonor(x,delta,211);
  assert.ok(donor>=139&&donor<211);
  if(x+delta>=176)assert.equal(donor,x+delta);
 }
});

test('seated opening cat hit follows the approved silhouette, not the exit or nearby floor',()=>{
 assert.ok(roomOpeningCatHit(276,739));
 assert.ok(roomOpeningCatHit(234,765)); // tail
 assert.equal(roomOpeningCatHit(212,748),false);
 assert.equal(roomOpeningCatHit(320,746),false);
 assert.equal(roomOpeningCatHit(276,799),false);
 assert.equal(roomOpeningCatHit(98,814),false);
});

test('the exposed garden paving at the bottom of the doorway takes exits, not the indoor landing',()=>{
 assert.equal(roomAt(117,923)?.id,'exit');
 assert.equal(roomAt(75,913)?.id,'exit');
 assert.equal(roomAt(192,906),undefined);
 assert.equal(roomAt(249,908),undefined);
 assert.equal(roomAt(20,930),undefined);
 assert.ok(n.findPath(roomSpawn,roomAt(117,923).approach));
 assert.ok(n.findPath(roomSpawn,{x:192,y:906}));
});

test('manuscript inspection faces the actual desk paper, not the latest walking bearing',async()=>{
 const {roomInspectionHeading,roomObjects}=await import('../target-room.js');
 const actor={...roomObjects.find(o=>o.id==='manuscript').approach,heading:5};
 assert.equal(roomInspectionHeading('manuscript',actor),4);
 assert.equal(roomInspectionHeading('manuscript',{...actor,heading:3}),4);
 assert.equal(roomInspectionHeading('desk-chair',actor),null);
 const mirror={...roomObjects.find(o=>o.id==='mirror').approach,heading:6};
 assert.equal(roomInspectionHeading('mirror',mirror),4);
});

test('cello inspection faces the instrument contact rather than the east aisle',async()=>{
 const {roomInspectionHeading,roomObjects}=await import('../target-room.js');
 const actor={...roomObjects.find(o=>o.id==='cello').approach,heading:2};
 assert.equal(roomInspectionHeading('cello',actor),4);
 assert.equal(roomInspectionHeading('chest',actor),null);
});

test('the reading stance looks at the stand, not the neighboring cello or arrival bearing',async()=>{
 const {roomInspectionHeading}=await import('../target-room.js');
 const stand=roomObjects.find(o=>o.id==='stand');
 assert.equal(roomAt(1287,488)?.id,'stand');
 assert.equal(roomAt(1467,685)?.id,'cello');
 assert.equal(roomInspectionHeading('stand',{...stand.approach,heading:3}),4);
 assert.equal(roomInspectionHeading('stand',{...stand.approach,heading:5}),4);
 assert.equal(roomInspectionHeading('music-chair',stand.approach),null);
});

test('stand neither targets nor occludes the air below its visible page',async()=>{
 const {roomDepthShapes}=await import('../target-room.js');
 const stand=roomObjects.find(o=>o.id==='stand'),ch=roomObjects.find(o=>o.id==='music-chair');
 assert.equal(roomAt(1339,553),undefined); // empty space does not steal floor taps
 const inside=(poly,x,y)=>poly.reduce((hit,b,i)=>{const a=poly[(i+poly.length-1)%poly.length];return (a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x?!hit:hit;},false);
 const occludes=(x,y)=>roomDepthShapes(stand).some(p=>inside(p,x,y));
 assert.equal(occludes(1339,553),false); // empty space, right of the turned post
 assert.equal(occludes(1301,553),true);  // real wooden post
 assert.equal(occludes(1307,487),true);  // solid paper/backing
 assert.equal(occludes(1318,650),true);  // front leg
 assert.notEqual(roomDepthShapes(ch)[0],ch.hit);
});

test('room planner routes around the exact 5px blocked corner that stalled the real aisle touch',()=>{
 const goal={x:1360.00001565,y:615.0000453};
 assert.equal(roomAt(goal.x,goal.y),undefined);
 const blockedShortcut={x:1275,y:585};
 assert.equal(n.lineClear(roomSpawn,blockedShortcut),false);
 const route=n.findPath(roomSpawn,goal);
 assert.deepEqual(route,[{x:1245,y:585},goal]);
 // Same fixed movement budget that reliably found the old sliver after
 // its preflight approval. All frame-length moves now agree with planning.
 let p=roomSpawn,frame=0;
 for(const waypoint of route){
  for(;;){
   const dx=waypoint.x-p.x,dy=waypoint.y-p.y,d=Math.hypot(dx,dy);
   if(d<.00001)break;
   const u=Math.min(1,2.005859375/d);
   const next={x:p.x+dx*u,y:p.y+dy*u};
   assert.equal(n.lineClear(p,next),true);
   p=next;frame++;
  }
 }
 assert.ok(frame>400&&frame<700);
 assert.ok(Math.hypot(p.x-goal.x,p.y-goal.y)<1e-7);
 assert.deepEqual(n.findPath(roomSpawn,{x:530,y:914}),[{x:530,y:914}]);
});
