import test from 'node:test';
import assert from 'node:assert/strict';
import {makeRoomDoorPlanter,roomDoorPlanterAt} from '../target-room-door-planter.js';
import {createRoomNavigation} from '../target-room.js';
test('the foreground ceramic, and only that part, uses the cat-clean source once the cat leaves',()=>{
 const opening={plate:'opening'},clean={plate:'clean'},drawn=[];
 function buffer(){const layer={};return {...layer,getContext(){return {
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(source){this.layer.source=source;},layer:this,
 };}};}
 const plan=makeRoomDoorPlanter(opening,buffer,clean);
 const ctx={drawImage(plate){drawn.push(plate.source);}};
 plan.paintOver(ctx,{x:410,y:696},false);
 assert.ok(drawn.length>1);
 assert.ok(drawn.every(source=>source===opening));
 const n=drawn.length;drawn.length=0;
 plan.paintOver(ctx,{x:410,y:696},true);
 assert.equal(drawn.length,n);
 assert.deepEqual(drawn.filter(source=>source!==opening),[clean]);
 drawn.length=0;plan.paintOver(ctx,{x:400,y:731},true);
 assert.deepEqual(drawn,[]);
 assert.equal(roomDoorPlanterAt(330,592),true);
 assert.equal(createRoomNavigation().isWalkable(410,696),true);
});
