import test from 'node:test';
import assert from 'node:assert/strict';
import {roomPetEastPreparation} from '../target-room-pet-side.js';
import {createRoomNavigation,roomPetPointCovered} from '../target-room.js';
import {heroPetRoute} from '../target-hero-pet-contact.js';
import {heroPetStrokePlan} from '../target-hero-pet-stroke.js';
import {mirrorProjection} from '../target-room-optics.js';

test('room East preparation keeps the painted ground root and rejects other orientations or unsafe pivots',()=>{
 const c={x:503,y:903,heading:2,walking:false};
 assert.deepEqual(roomPetEastPreparation(c,()=>true),{...c,heading:1});
 assert.equal(c.heading,2);
 assert.equal(roomPetEastPreparation(c),null);
 assert.equal(roomPetEastPreparation(c,()=>false),null);
 assert.equal(roomPetEastPreparation({...c,walking:true},()=>true),null);
 assert.equal(roomPetEastPreparation({...c,heading:4},()=>true),null);
});
test('observed East cat floor lane has clearance and all seven original palm contacts after the pivot',()=>{
 const c={x:503,y:903,heading:2,walking:false},h={x:519,y:846,heading:4,walking:false};
 const nav=createRoomNavigation(),scaleAt=y=>Math.max(.9,Math.min(1.63,1.17+(y-650)*.00123));
 const target=roomPetEastPreparation(c,()=>true),options={scaleAt,maxRange:175,catClearance:30*scaleAt(c.y)};
 assert.equal(heroPetRoute(h,c,nav,options),null);
 const p=heroPetRoute(h,target,nav,options),stroke=heroPetStrokePlan(p.goal,target,scaleAt);
 assert.equal(stroke.filter(m=>m.contact).length,7);
 assert.ok(stroke.filter(m=>m.contact).every(m=>m.error<2.2&&!roomPetPointCovered(p.goal,m.hand)&&!roomPetPointCovered(target,m.head)));
 assert.equal(mirrorProjection(p.goal,150,169,scaleAt(p.goal.y)),null);
 assert.equal(mirrorProjection(target,68,51,scaleAt(target.y)),null);
});
