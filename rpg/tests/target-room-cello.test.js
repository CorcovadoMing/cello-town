import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,roomDepthShapes,roomObjects} from '../target-room.js';
import {roomCelloAt,roomCelloFrontAt,roomCelloParts,makeRoomCello} from '../target-room-cello.js';

test('foreground cello strings, pegbox, cloth, and wooden support have distinct modeled components',()=>{
 const prop=roomObjects.find(x=>x.id==='cello');
 assert.equal(new Set(roomCelloParts.map(x=>x.id)).size,7);
 assert.equal(roomDepthShapes(prop).length,7);
 assert.ok(new Set(roomCelloParts.map(x=>x.depth)).size>3);
 for(const p of [[1445,577],[1513,375],[1532,600],[1467,685],[1494,554]])assert.equal(roomAt(...p)?.id,'cello');
 assert.equal(roomAt(1307,487)?.id,'stand');
 assert.notEqual(roomAt(1625,383)?.id,'cello');
});
test('bare wall at waist and floor under cradle never paint over an actor or capture touch',()=>{
 for(const p of [[1360,615],[1381,592],[1400,700],[1416,710],[1424,705]]){
  assert.equal(roomCelloAt(...p),false);
  assert.equal(roomCelloFrontAt(...p,625),false);
  assert.notEqual(roomAt(...p)?.id,'cello');
 }
 assert.equal(roomCelloFrontAt(1445,577,650),true);
 assert.equal(roomCelloFrontAt(1445,577,689),false);
 assert.equal(roomCelloFrontAt(1467,685,689),true);
 assert.equal(roomCelloFrontAt(1467,685,720),false);
});
test('independent small texture layers repaint only relevant pieces',()=>{
 const cached=[],paint=[],plate={};
 const model=makeRoomCello(plate,(w,h)=>({w,h,getContext(){return {
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){cached.push([w,h]);},
  drawImage(source){assert.equal(source,plate);},
 };}}));
 assert.equal(cached.length,7);
 assert.ok(cached.every(([w,h])=>w<130&&h<262));
 model.paintOver({drawImage(a){assert.notEqual(a,plate);paint.push(a);}},{x:1445,y:680});
 assert.ok(paint.length>0&&paint.length<7);
});
