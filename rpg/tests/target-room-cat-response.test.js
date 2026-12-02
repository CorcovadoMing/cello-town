import test from 'node:test';
import assert from 'node:assert/strict';
import {roomCatTapResponse,catRoomTapDuration} from '../target-room-cat-response.js';
test('an acknowledged touch moves only a native ear, leaves neutral endpoints and has a finite response',()=>{
 const f=roomCatTapResponse(4,140);
 assert.ok(f.ear>1);
 assert.deepEqual([f.x,f.y,f.groom,f.loaf,f.tail],[0,0,0,0,0]);
 assert.equal(roomCatTapResponse(4,0).ear,0);
 assert.equal(roomCatTapResponse(4,catRoomTapDuration-1).ear,0);
 assert.equal(roomCatTapResponse(4,catRoomTapDuration),null);
 assert.equal(roomCatTapResponse(null,100),null);
});
