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
 const model=makeWindowChest(plate,(w,h)=>({w,h,getContext:()=>({beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(src){assert.equal(src,plate);}})}));
 model.paintOver({drawImage(img){assert.notEqual(img,plate);parts.push(img);}},{x:1405,y:875});
 assert.equal(parts.length,3);
});
