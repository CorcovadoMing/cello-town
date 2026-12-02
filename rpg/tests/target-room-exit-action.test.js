import test from 'node:test';
import assert from 'node:assert/strict';
import {exitReachRoot,exitReleaseRoot,exitPullTo,exitCrossAt,exitDetour,roomExitDoorClock,exitClearOfDoor,exitDoorFloorEdge} from '../target-room-exit-action.js';
import {createRoomNavigation,roomSpawn} from '../target-room.js';

test('full wood swing never passes the fixed authored opening target',()=>{
 const fractions=[0,170,340,510,680].map(t=>roomExitDoorClock('pull',t));
 assert.deepEqual(fractions.map(q=>q.fraction),[0,.25,.5,.75,1]);
 assert.equal(fractions.at(-1).progress,exitPullTo);
 assert.equal(roomExitDoorClock('lower',100).progress,exitPullTo);
 assert.equal(roomExitDoorClock('cross',1000).progress,exitCrossAt);
 assert.equal(roomExitDoorClock('reach',0,true).fraction,1);
 assert.ok(exitPullTo<exitCrossAt&&exitCrossAt<1);
});

test('the dedicated exit route respects stone and furniture and skirts both the oak and its thickness',()=>{
 const n=createRoomNavigation(10,{ignoreOldDoorLeaf:true});
 assert.deepEqual(n.findPath(roomSpawn,exitReachRoot).at(-1),exitReachRoot);
 assert.ok(n.lineClear(exitReachRoot,exitReleaseRoot));
 assert.ok(exitReleaseRoot.y>exitReachRoot.y);
 const route=[exitReleaseRoot,...exitDetour];
 for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i];
  assert.ok(n.lineClear(a,b));
  for(let f=0;f<=1;f+=.01){
   const pt={x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f};
   assert.ok(exitClearOfDoor(pt,exitCrossAt,18),JSON.stringify(pt));
  }
 }
 const {latch}=exitDoorFloorEdge(exitCrossAt);
 assert.ok(exitDetour.at(-1).x+18<latch.x);
 assert.ok(exitDetour.at(-1).y<755);
});
