import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation,roomAt,roomExitAt,roomSpawn} from '../target-room.js';
test('stone sides do not activate the otherwise open room exit',()=>{
 for(const p of [[219,695],[65,850],[270,800]]){
  assert.equal(roomExitAt(...p),false);
  assert.notEqual(roomAt(...p)?.id,'exit');
 }
 for(const p of [[97,741],[179,690],[118,904],[111,600]]){
  assert.equal(roomExitAt(...p),true);
  assert.equal(roomAt(...p)?.id,'exit');
 }
 const nav=createRoomNavigation();
 assert.equal(nav.isWalkable(65,850),false);
 assert.ok(nav.findPath(roomSpawn,{x:270,y:800}));
});
