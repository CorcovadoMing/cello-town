import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation,roomAt,roomSpawn} from '../target-room.js';
test('cello cradle has two solid ground anchors, with a reachable rug edge in front',()=>{
 const n=createRoomNavigation();
 for(const [x,y] of [[1432,732],[1452,736]]){
  assert.equal(n.isWalkable(x,y),true);
  assert.equal(roomAt(x,y),undefined);
  assert.ok(n.findPath(roomSpawn,{x,y}));
 }
 for(const [x,y,id] of [[1462,713,'cello'],[1370,690,'cello'],[1466,579,'cello'],[1510,744,'chest'],[1286,473,'stand']]){
  assert.equal(n.isWalkable(x,y),false);
  assert.equal(roomAt(x,y)?.id,id);
 }
});
