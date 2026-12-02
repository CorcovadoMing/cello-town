import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,createRoomNavigation} from '../target-room.js';
import {roomDoorLeafParts,doorLeafDepthAt,makeRoomDoorLeaf} from '../target-room-door-leaf.js';
test('the oak leaf projects continuously from the nearer free toe to the recessed hinge',()=>{
 assert.equal(roomDoorLeafParts.length,5);
 assert.equal(doorLeafDepthAt(119),869);
 assert.ok(doorLeafDepthAt(205)<825);
 assert.ok(doorLeafDepthAt(156)>849);
 const nav=createRoomNavigation();
 assert.equal(roomAt(97,741)?.id,'exit');
 assert.equal(roomAt(205,825),undefined);
 assert.ok(nav.isWalkable(205,825));
 assert.ok(!nav.isWalkable(148,845));
});
test('cached wood depth shrinks continuously in front of the recessed ironwork',()=>{
 const draws=[],plate={};
 const door=makeRoomDoorLeaf(plate,(w,h)=>({w,h,getContext:()=>({
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(img){assert.equal(img,plate);},
 })}));
 const g={drawImage(src,fromX,fromY,w,h,x,y){assert.notEqual(src,plate);draws.push({x,w});}};
 door.paintOver(g,{x:205,y:825});assert.equal(draws.length,3);const first=draws[0];
 draws.length=0;door.paintOver(g,{x:201,y:849});
 assert.ok(first.w>draws[0].w+10);
 draws.length=0;door.paintOver(g,{x:172,y:876});assert.equal(draws.length,0);
});
