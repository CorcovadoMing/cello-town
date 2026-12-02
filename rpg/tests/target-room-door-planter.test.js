import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,roomObjects,roomDepthShapes} from '../target-room.js';
import {roomDoorPlanterAt,roomDoorPlanterParts,makeRoomDoorPlanter} from '../target-room-door-planter.js';
test('the room planter takes its actual petals, leaves and ceramic before the adjacent wardrobe',()=>{
 assert.equal(roomAt(327,578)?.id,'door-flowers');
 assert.equal(roomAt(330,676)?.id,'door-flowers');
 assert.equal(roomAt(409,430)?.id,'wardrobe');
 assert.equal(roomAt(100,650)?.id,'exit');
 for(const p of [[399,626],[404,612],[318,714]])assert.equal(roomDoorPlanterAt(...p),false);
 assert.equal(roomDepthShapes(roomObjects.find(x=>x.id==='door-flowers')).length,10);
 assert.ok(new Set(roomDoorPlanterParts.map(x=>x.depth)).size>=5);
});
test('the foreground planter repaints live parts behind its pot, never across the front walkway',()=>{
 const fake={},painted=[];
 const model=makeRoomDoorPlanter(fake,(w,h)=>({w,h,getContext:()=>({
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(p){assert.equal(p,fake);},
 })}));
 const g={drawImage(p){assert.notEqual(p,fake);painted.push(p);}};
 model.paintOver(g,{x:420,y:700});
 assert.ok(painted.length>0&&painted.length<10);
 painted.length=0;model.paintOver(g,{x:286,y:715});
 assert.equal(painted.length,0);
});
