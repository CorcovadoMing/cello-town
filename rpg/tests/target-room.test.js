import test from 'node:test';
import assert from 'node:assert/strict';
import {roomObjects,roomAt,roomSize,roomSpawn,catSpawn,createRoomNavigation,roomLocomotionSpeed} from '../target-room.js';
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
