import test from 'node:test';
import assert from 'node:assert/strict';
import {exitReachRoot,exitReleaseRoot,exitPullTo,exitCrossAt,exitDetour,roomExitDoorClock,exitPullFootRoot,exitPullMs,exitClearOfDoor,exitDoorClearance,exitDoorFloorEdge} from '../target-room-exit-action.js';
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

test('after the physical pull, the lowering sweep never cuts across the planted toes',()=>{
 const stop=exitPullFootRoot(exitPullTo),out=exitReleaseRoot;
 const nav=createRoomNavigation(10,{ignoreOldDoorLeaf:true});
 let previous=exitDoorClearance(stop,exitCrossAt);
 assert.ok(previous>0);
 for(let i=0;i<=100;i++){
  const f=i/100,p=exitPullTo+(exitCrossAt-exitPullTo)*f;
  assert.ok(exitDoorClearance(stop,p)>0);
  const at={x:stop.x+(out.x-stop.x)*f,y:stop.y+(out.y-stop.y)*f};
  assert.ok(nav.lineClear(stop,at));
  const clearance=exitDoorClearance(at,exitCrossAt);
  assert.ok(clearance>=previous);previous=clearance;
 }
 assert.ok(exitDoorClearance(out,exitCrossAt)>=18);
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
