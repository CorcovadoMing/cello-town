import test from 'node:test';
import assert from 'node:assert/strict';
import {createCottageDoor} from '../rpg/target-cottage-door.js';
import {roomDoorInUse} from '../rpg/target-room-door-leaf.js';
import {roomExitAt} from '../rpg/target-room.js';
test('outside leaf is closed at rest and on return; approach alone does not open',()=>{
 const door=createCottageDoor();
 assert.equal(door.state(),'closed');assert.equal(door.advance(100),0);
 door.approach();assert.equal(door.advance(200),0);
 assert.equal(door.arrive(200,false),true);
 assert.ok(door.advance(480)>0&&door.advance(480)<1);assert.equal(door.advance(760),1);
 door.leave(820);assert.equal(door.advance(1380),0);assert.equal(door.state(),'closed');
 door.approach();door.arrive(2000,true);assert.equal(door.advance(2000,true),1);
 assert.equal(door.advance(6500,true),0);
});
test('room leaf opens only briefly after entry or when a committed exit is near',()=>{
 assert.equal(roomDoorInUse(100,0),true);assert.equal(roomDoorInUse(390,0),false);
 assert.equal(roomDoorInUse(120,0,Infinity,true),false);
 assert.equal(roomDoorInUse(9000,0,180),false);assert.equal(roomDoorInUse(9000,0,75),true);
 assert.equal(roomDoorInUse(9300,0),false);
 assert.equal(roomExitAt(155,471),true);
 assert.equal(roomExitAt(15,471),false);
});
test('an indoor entry has readable intermediate swing and a new target can reverse exit smoothly',async()=>{
 const {createRoomDoorSwing,roomDoorSwingMs}=await import('../rpg/target-room-door-leaf.js');
 const door=createRoomDoorSwing();door.enter(1000);
 assert.equal(door.advance(1110,false),1);
 const tm=1155+roomDoorSwingMs/2;
 assert.equal(door.advance(tm,false),.5);
 assert.equal(door.advance(9000,false),0);
 assert.equal(door.advance(9100,true),0);
 assert.equal(door.advance(9100+roomDoorSwingMs/2,true),.5);
 assert.equal(door.advance(9100+roomDoorSwingMs/2,false),.5);
 assert.equal(door.advance(9000+roomDoorSwingMs*2,false),0);
 door.enter(12000,true);assert.equal(door.advance(12001,false,true),0);assert.equal(door.advance(12002,true,true),1);
});
