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
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(){},
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  getImageData:(_x,_y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){},
 })}));
 const g={drawImage(p){assert.notEqual(p,fake);painted.push(p);}};
 model.paintOver(g,{x:420,y:707});
 assert.equal(painted.length,1);
 assert.notEqual(painted[0].w,80);
 painted.length=0;model.paintOver(g,{x:286,y:715});
 assert.equal(painted.length,0);
 model.paintOver(g,{x:505,y:670});
 assert.equal(painted.length,0);
});

import {createHash} from "node:crypto";
const n=(w,h)=>{const data=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4,r=113+(x*17+y*13)%52;data[k]=r;data[k+1]=Math.round(r*.73);data[k+2]=Math.round(r*.53);data[k+3]=255;}return {data};};
const paintPlanterPixels=(make)=>{
 let raw;
 make({},(w,h)=>({getContext:()=>({beginPath(){},save(){},restore(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(){},getImageData(){return n(w,h);},createImageData(){return {data:new Uint8ClampedArray(w*h*4)};},putImageData(value){if(w===80&&h===66)raw=value.data;}})}));
 return raw;
};
test('cached crossings preserve every pixel of the glazed ceramic mask',()=>{const p=paintPlanterPixels(makeRoomDoorPlanter);assert.ok(p.some(x=>x));assert.equal(createHash('sha256').update(p).digest('hex'),'20850968d6129c52f7db9ec66826a040ef88a1bbf2d52422745637dd1e157188');});
