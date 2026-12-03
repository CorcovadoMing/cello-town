import test from 'node:test';
import assert from 'node:assert/strict';
import {exitReachRoot,exitReleaseRoot,exitPullTo,exitCrossAt,exitDetour,roomExitDoorClock,exitPullFootRoot,exitPullMs,exitClearOfDoor,exitDoorFloorEdge} from '../target-room-exit-action.js';
import {createRoomNavigation,roomSpawn} from '../target-room.js';

test('full wood swing never passes the fixed authored opening target',()=>{
 const fractions=[0,.25,.5,.75,1].map(t=>roomExitDoorClock('pull',t*exitPullMs));
 assert.deepEqual(fractions.map(q=>q.fraction),[0,.25,.5,.75,1]);
 assert.equal(fractions.at(-1).progress,exitPullTo);
 assert.equal(roomExitDoorClock('lower',0).progress,exitPullTo);
 assert.equal(roomExitDoorClock('lower',330).progress,exitCrossAt);
 for(let t=0;t<=1200;t+=10){
  assert.equal(roomExitDoorClock('step',t).progress,exitCrossAt);
  assert.equal(roomExitDoorClock('cross',t).progress,exitCrossAt);
 }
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

test('the settled slab leaves the withdrawal leg clear before crossing',()=>{
 const s=exitReachRoot,r=exitReleaseRoot,d=exitDetour[0];
 let previous=-Infinity;
 for(let f=0;f<=1;f+=.01){
  const at={x:s.x+(r.x-s.x)*f,y:s.y+(r.y-s.y)*f},c=exitDoorFloorEdge(exitPullTo);
  const cross=(c.latch.x-c.hinge.x)*(at.y-c.hinge.y)-(c.latch.y-c.hinge.y)*(at.x-c.hinge.x);
  assert.ok(cross<0&&-cross>=previous);previous=-cross;
 }
 for(let f=0;f<=1;f+=.01){
  const at={x:r.x+(d.x-r.x)*f,y:r.y+(d.y-r.y)*f};
  assert.ok(exitClearOfDoor(at,exitCrossAt,18));
 }
});

test('the heroine backs away during loaded contact on a continuous, walkable trajectory',()=>{
 const nav=createRoomNavigation(10,{ignoreOldDoorLeaf:true});
 let previous=exitPullFootRoot(0);
 assert.deepEqual(previous,exitReachRoot);
 for(let k=1;k<=100;k++){
  const opening=.5*k/100,next=exitPullFootRoot(opening),step=Math.hypot(next.x-previous.x,next.y-previous.y);
  assert.ok(step<.34&&nav.lineClear(previous,next));
  assert.ok(exitClearOfDoor(next,opening,5.18));
  assert.ok(next.x>=previous.x&&next.y>=previous.y);
  previous=next;
 }
 assert.deepEqual(previous,{x:189,y:796});
 assert.ok(nav.lineClear(previous,exitReleaseRoot));
});
