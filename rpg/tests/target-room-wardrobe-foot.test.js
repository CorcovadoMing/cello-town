import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation,roomAt,roomSpawn} from '../target-room.js';
test('exposed board beside the wardrobe slopes away from the solid cabinet plinth',()=>{
 const n=createRoomNavigation();
 for(const [x,y] of [[410,699],[430,689]]){
  assert.equal(n.isWalkable(x,y),true);
  assert.equal(roomAt(x,y),undefined);
  assert.ok(n.findPath(roomSpawn,{x,y}));
 }
 for(const [x,y,id] of [[415,665,'wardrobe'],[432,653,'wardrobe'],[330,592,'door-flowers'],[565,423,'mirror']]){
  assert.equal(n.isWalkable(x,y),false);
  assert.equal(roomAt(x,y)?.id,id);
 }
});
