import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,roomDepthShapes,roomObjects,createRoomNavigation,roomSpawn} from '../target-room.js';
import {roomMusicStandParts} from '../target-room-music-stand.js';

test('the six existing authored stand silhouettes get distinct floor attachment and hit shapes',()=>{
 const stand=roomObjects.find(o=>o.id==='stand');
 assert.equal(roomMusicStandParts.length,6);
 assert.equal(new Set(roomMusicStandParts.map(p=>p.depth)).size,4);
 assert.deepEqual(roomDepthShapes(stand),roomMusicStandParts.map(p=>p.outline));
 for(const [x,y] of [[1286,473],[1305,585],[1338,642]])assert.equal(roomAt(x,y)?.id,'stand');
 for(const [x,y] of [[1349,614],[1275,590],[1228,615]])assert.equal(roomAt(x,y),undefined);
});
test('empty stand gaps are walk targets without changing solid tripod occupancy',()=>{
 const nav=createRoomNavigation();
 for(const [x,y] of [[1349,614],[1275,590],[1354,671]]){
  assert.equal(nav.isWalkable(x,y),true);
  assert.ok(nav.findPath(roomSpawn,{x,y}));
 }
 assert.equal(nav.isWalkable(1320,639),false);
 assert.equal(roomAt(1255,618)?.id,'music-chair');
});
