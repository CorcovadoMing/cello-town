import test from 'node:test';
import assert from 'node:assert/strict';
import {cottageStep,createCottageDoor,cottageDoorHit,ajarDoorPose} from '../target-cottage-door.js';
import {createTargetNavigation,objectAt} from '../target-ground.js';
test('starts closed and remains shut during the approach, then opens and closes smoothly',()=>{
 const door=createCottageDoor();
 assert.equal(door.advance(0),0);
 door.approach();
 assert.equal(door.advance(2000),0);
 assert.equal(door.arrive(3000),true);
 assert.equal(door.advance(3280),.5);
 assert.equal(door.advance(3560),1);
 assert.equal(door.advance(7299),1);
 assert.equal(door.advance(7580),.5);
 assert.equal(door.advance(7860),0);
});
test('leaving cancels an incomplete approach; reduce motion opens without transition',()=>{
 const door=createCottageDoor();
 door.approach();door.leave(100);
 assert.equal(door.arrive(200),false);
 assert.equal(door.advance(201),0);
 door.approach();assert.equal(door.arrive(400,true),true);
 assert.equal(door.advance(400,true),1);
 door.leave(500,true);assert.equal(door.advance(500,true),0);
});
test('routes to walkable doorstep, not into stone wall',()=>{
 const nav=createTargetNavigation();
 assert.equal(cottageDoorHit({x:1256,y:300}),true);
 assert.equal(objectAt(1256,300).id,'cottage');
 assert.equal(nav.isWalkable(cottageStep.x,cottageStep.y),true);
 assert.deepEqual(nav.findPath({x:643,y:569},cottageStep)?.at(-1),cottageStep);
 assert.equal(nav.findPath({x:643,y:569},{x:1256,y:300}),null);
});

test('reference half-open panel starts unscaled and recedes inward without translating the hinge',()=>{
 const rest=ajarDoorPose(0),half=ajarDoorPose(.5),open=ajarDoorPose(1);
 assert.deepEqual(rest,{width:1,depth:1,opacity:1});
 assert.ok(open.width>0 && open.width<half.width && half.width<rest.width);
 assert.ok(open.depth<half.depth && half.depth<rest.depth);
 assert.equal(open.opacity,0);
});
