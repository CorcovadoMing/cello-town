import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,roomObjects,roomDepthShapes} from '../target-room.js';
import {windowChestAt,windowChestParts,makeWindowChest} from '../target-room-window-chest.js';
test('the floor wedge at the trunk lid is not part of the chest hit or depth',()=>{
 assert.equal(roomAt(1432,770),undefined);
 assert.equal(windowChestAt(1432,770),false);
 assert.equal(roomAt(1545,775)?.id,'chest');
 assert.equal(roomAt(1445,577)?.id,'cello');
 assert.equal(roomAt(1307,487)?.id,'stand');
 assert.equal(roomDepthShapes(roomObjects.find(p=>p.id==='chest')).length,9);
 assert.equal(new Set(windowChestParts.map(p=>p.depth)).size,7);
});
test('the front oak volume remains solid after the plants and books have receded behind the actor',()=>{
 const plate={},parts=[];
 const model=makeWindowChest(plate,(w,h)=>({w,h,getContext:()=>({
   beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(src){assert.equal(src,plate);},
   getImageData(){return {data:new Uint8ClampedArray(w*h*4)};},
   createImageData(){return {data:new Uint8ClampedArray(w*h*4)};},putImageData(){}
 })}));
 const probe={drawImage(img){assert.notEqual(img,plate);parts.push(img);}};
 model.paintOver(probe,{x:1405,y:875});
 assert.equal(parts.length,4); // Three projected pieces plus the original-size treatment.
 const overlay=parts.at(-1);assert.deepEqual([overlay.w,overlay.h],[254,48]);
 parts.length=0;
 model.paintOver(probe,{x:800,y:790});model.paintOver(probe,{x:1551,y:941});
 assert.equal(parts.length,0);
 model.paintSurface(probe);
 assert.deepEqual(parts,[overlay]);
});
