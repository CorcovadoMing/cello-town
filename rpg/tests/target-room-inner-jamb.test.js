import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation,roomAt} from '../target-room.js';
import {innerJambParts,makeInnerJamb} from '../target-room-inner-jamb.js';
test('inner arch, cut limestone faces and mortared toe are independent depth layers',()=>{
 assert.equal(innerJambParts.length,4);
 assert.equal(new Set(innerJambParts.map(p=>p.depth)).size,4);
 const n=createRoomNavigation();
 assert.ok(n.isWalkable(270,765));
 assert.ok(n.isWalkable(260,780));
 assert.ok(!n.isWalkable(230,748));
 assert.equal(roomAt(97,741)?.id,'exit');
});
test('late stone overdraw never includes the mat ahead of the real plinth',()=>{
 const img={},layers=[];
 const jamb=makeInnerJamb(img,(w,h)=>({w,h,getContext:()=>({
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(source){assert.equal(source,img);},
 })}));
 const g={drawImage(layer){assert.notEqual(layer,img);layers.push(layer);}};
 jamb.paintOver(g,{x:270,y:765});assert.equal(layers.length,0);
 jamb.paintOver(g,{x:278,y:748});assert.equal(layers.length,2);
});
