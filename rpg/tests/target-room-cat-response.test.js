import test from 'node:test';
import assert from 'node:assert/strict';
import {roomCatTapResponse,catRoomTapDuration} from '../target-room-cat-response.js';
import {idleDisplacement} from '../target-actor-idle.js';

test('real room touch gives anticipation, a larger listen tilt, and an opposite ear rebound in the same time',()=>{
 const a=roomCatTapResponse(4,32),f=roomCatTapResponse(4,145),end=roomCatTapResponse(4,355);
 assert.ok(a.look<0&&roomCatTapResponse(4,190).look>.22&&end.look<0);
 assert.ok(f.ear>2&&end.ear<0&&f.nod>0);
 assert.ok(roomCatTapResponse(4,286).tail<-.8);
 assert.deepEqual([f.x,f.y,f.groom,f.loaf],[0,0,0,0]);
 for(const ms of [0,catRoomTapDuration-1]){
  const reset=roomCatTapResponse(4,ms);
  assert.deepEqual([reset.ear,reset.look,reset.nod,reset.tail],[0,0,0,0]);
 }
 assert.equal(catRoomTapDuration,525);
 assert.equal(roomCatTapResponse(4,catRoomTapDuration),null);
 assert.equal(roomCatTapResponse(null,100),null);
});

test('listening moves the head silhouette without moving any paw or lower-body sample',()=>{
 let largest=0;
 for(let heading=0;heading<8;heading++)for(let y=1;y<51;y++)for(let x=0;x<64;x++){
  const d=idleDisplacement('cat',heading,x,y,64,51,roomCatTapResponse(heading,145),true);
  if(y>=39)assert.deepEqual(d,[0,0]);
  largest=Math.max(largest,Math.hypot(...d));
 }
 assert.ok(largest>=5&&largest<8);
});
