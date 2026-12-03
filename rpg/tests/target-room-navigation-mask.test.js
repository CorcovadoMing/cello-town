import test from 'node:test';
import assert from 'node:assert/strict';
import { createRoomNavigation, roomSize, buildRoomNavigationMask, roomNavGeometryKey } from '../target-room.js';
import { roomNavigationMasks, unpackRoomNavigationMask } from '../target-room-navigation-mask.js';
test('prebuilt regular and open-leaf room collision cells exactly match the live geometry',()=>{
 assert.equal(roomNavGeometryKey(),roomNavigationMasks.key);
 for(const [data,ignoreOldDoorLeaf] of [[roomNavigationMasks.standard,false],[roomNavigationMasks.withoutLeaf,true]]){
  const live=buildRoomNavigationMask(10,{ignoreOldDoorLeaf});
  assert.deepEqual(unpackRoomNavigationMask(data,live.length),live);
 }
});
test('noncanonical room footprint and actor radii use runtime raster',()=>{
 const prior=roomSize.width;
 try{
  roomSize.width=prior-6;
  assert.notEqual(roomNavGeometryKey(),roomNavigationMasks.key);
  for(const radius of [10,13])for(const ignoreOldDoorLeaf of [false,true]){
   const options={ignoreOldDoorLeaf};
   const actual=createRoomNavigation(radius,options),expected=createRoomNavigation(radius,{...options,forceLive:true});
   for(let y=2.5;y<roomSize.height;y+=5)for(let x=2.5;x<roomSize.width;x+=5)assert.equal(actual.isWalkable(x,y),expected.isWalkable(x,y));
  }
 }finally{roomSize.width=prior;}
});
