import {test} from 'node:test';
import assert from 'node:assert/strict';
import {roomSoffitBand,makeRoomStoneSoffit} from '../target-room-soffit.js';
test('soffit edits are confined to the curving inner reveal',()=>{
 assert.equal(roomSoffitBand(234),null);
 assert.equal(roomSoffitBand(322),null);
 let modified=0;
 for(let y=235;y<322;y++){
  const [l,r]=roomSoffitBand(y);
  assert.ok(l>=120&&r<=187&&r>l&&r-l<=27);
  modified+=r-l;
 }
 assert.ok(modified<2200);
});
test('masonry patch derives from the native neighboring stone and no alpha leaves the registered band',()=>{
 let patch,painted,source;
 const buffer=(w,h)=>({getContext:()=>({
  drawImage(...args){source=args;},
  getImageData:()=>({data:new Uint8ClampedArray(w*h*4).fill(185)}),
  createImageData:()=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData:v=>{patch=v.data;},
 })});
 const plate={};const draw=makeRoomStoneSoffit(buffer,plate);
 assert.deepEqual(source,[plate,189,207,61,145,0,0,61,145]);
 draw({drawImage:(_,x,y)=>{painted=[x,y];}});
 assert.deepEqual(painted,[119,235]);
 let count=0;
 for(let y=0;y<87;y++)for(let x=0;x<70;x++){
  if(!patch[(y*70+x)*4+3])continue;
  const [l,r]=roomSoffitBand(y+235);assert.ok(x+119>l&&x+119<r);count++;
 }
 assert.ok(count>1200&&count<2200);
});
