import test from 'node:test';
import assert from 'node:assert/strict';
import {roomPetPointCovered} from '../target-room.js';
import {heroPetApproach,petContacts} from '../target-hero-pet-contact.js';
import {createRoomNavigation} from '../target-room.js';
test('clear recorded front-of-chair contacts are not hidden by old tap hull',()=>{
 const cat={x:1112.198365622039,y:761.2927218124789,heading:1};
 const scale=y=>Math.max(.9,Math.min(1.63,1.17+(y-650)*.00123));
 const h=heroPetApproach(cat,createRoomNavigation(),scale);
 assert.ok(h);
 for(const m of petContacts(h,cat,scale).filter(Boolean)){
  assert.ok(m.error<2);
  assert.equal(roomPetPointCovered(h,m.hand),false);
  assert.equal(roomPetPointCovered(cat,m.head),false);
 }
});
test('front chair wood and unconverted objects still hide contact points',()=>{
 assert.equal(roomPetPointCovered({y:708},{x:1159,y:718}),true);
 assert.equal(roomPetPointCovered({y:728},{x:1159,y:718}),false);
 assert.equal(roomPetPointCovered({y:640},{x:1307,y:487}),true);
});
