import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation,roomAt,roomObjects,roomSpawn} from '../target-room.js';
import {roomMusicStandParts} from '../target-room-music-stand.js';
test('the stand foot does not extend sideways or onto rug beyond the actual wooden heel',()=>{
 const stand=roomObjects.find(o=>o.id==='stand');
 const heel=roomMusicStandParts.find(o=>o.id==='forward foot').depth;
 assert.equal(Math.max(...stand.foot.map(p=>p.y)),heel+3);
 const nav=createRoomNavigation();
 for(const [x,y] of [[1321,682],[1328,684]]){
  assert.equal(roomAt(x,y),undefined);
  assert.equal(nav.isWalkable(x,y),true);
  assert.ok(nav.findPath(roomSpawn,{x,y}));
 }
 assert.equal(roomAt(1326,644)?.id,'stand');
 assert.equal(nav.isWalkable(1326,644),false);
 assert.equal(roomAt(1286,473)?.id,'stand');
 assert.equal(roomAt(1255,618)?.id,'music-chair');
 assert.equal(nav.isWalkable(1354,671),true);
});
