import test from 'node:test';
import assert from 'node:assert/strict';
import {arrivalOpeningFor,arrivalRoomStance,arrivalWoodPoint,sampleRoomArrivalClose} from '../target-room-arrival-close.js';
import {projectRoomOakPoint} from '../target-room-door-leaf.js';
import {createRoomNavigation,roomSpawn} from '../target-room.js';

test('outside and inside share hinge degrees, not equal normalized angles',()=>{
 for(const outside of [.42,.56,.60,.72,1]){
  const inside=arrivalOpeningFor(outside);
  assert.ok(Math.abs(inside*.57*Math.PI-outside*.475*Math.PI)<1e-10);
 }
});
test('contact precedes close, release follows it, and there is no planned step',()=>{
 const sample=Array.from({length:2500},(_,t)=>sampleRoomArrivalClose(t,.56));
 const push=sample.findIndex(q=>q.progress<.56),released=sample.findIndex(q=>q.phase==='release');
 assert.ok(push>sample.findIndex(q=>q.phase==='contact')+140);
 assert.equal(sample[released].progress,0);
 assert.ok(sample.every((q,i)=>i===0||q.progress<=sample[i-1].progress));
 const n=createRoomNavigation();
 assert.deepEqual(n.findPath(roomSpawn,arrivalRoomStance).at(-1),arrivalRoomStance);
 const {x,y}=arrivalWoodPoint,open=projectRoomOakPoint(x,y,.56),closed=projectRoomOakPoint(x,y,0);
 assert.ok(open.x>x);
 assert.equal(closed.x,x);assert.ok(Math.abs(closed.y-y)<1e-10);
 assert.equal(sampleRoomArrivalClose(0,.56,true).progress,.56);
 assert.equal(sampleRoomArrivalClose(260,.56,true).phase,'done');
});
