import {test} from 'node:test';
import assert from 'node:assert/strict';
import {projectRoomDoorOak,roomDoorGroundCorners,roomDoorGroundClearance} from '../target-room-door-ground.js';
test('all four rigid floor corners are exactly the projected base positions at every angle',()=>{
 const coords=[[1,0],[0,0],[0,30],[1,30]];
 for(let i=0;i<=725;i++){
  const at=i/1000,corners=roomDoorGroundCorners(at);
  for(let k=0;k<4;k++){
   const [u,z]=coords[k],p=projectRoomDoorOak(u,755+96*(1-u),at,z);
   assert.deepEqual(corners[k],{x:p.x,y:p.y});
  }
  assert.deepEqual(corners[0],{x:206,y:755});
  const mid={x:0,y:0};for(const p of corners){mid.x+=p.x/4;mid.y+=p.y/4;}
  assert.ok(roomDoorGroundClearance(mid,at)<0);
 }
});
