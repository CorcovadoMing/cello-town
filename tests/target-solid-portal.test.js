import assert from 'node:assert/strict';
import test from 'node:test';
import fit from '../rpg/target-solid-portal-registration.js';
import {invertSolidRoomGround,solidGardenOffset,solidRoomOffset,solidLeafIsInFront} from '../rpg/target-solid-portal-runtime.js';
const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
test('solid portal samples the original fixed room affine without stretching scale',()=>{
 const {origin,modelX,modelZ}=fit.roomView;
 for(const [x,z] of [[0,0],[.9,.15],[-1.15,.12],[.85,-.55]]){
  const result=invertSolidRoomGround(origin[0]+x*modelX[0]+z*modelZ[0],origin[1]+x*modelX[1]+z*modelZ[1]);
  assert.ok(Math.abs(result.x-x)<1e-10&&Math.abs(result.z-z)<1e-10);
 }
});
test('upper body and planted feet don’t jump at matching press and release endpoints',()=>{
 const end=solidRoomOffset('in','approach',.725,1);
 assert.ok(length(end,solidRoomOffset('in','reach',.725,0))<1e-9);
 assert.ok(length(end,solidRoomOffset('in','close',.725,0))<1e-9);
 assert.ok(length(solidRoomOffset('in','close',0,1),solidRoomOffset('in','release',0,0))<1e-9);
 assert.deepEqual(solidRoomOffset('in','release',0,1).map(Math.abs),[0,0]);
 assert.ok(length(solidRoomOffset('out','pull',.5,1),solidRoomOffset('out','withdraw',.5,0))<1e-9);
 assert.deepEqual(solidRoomOffset('out','withdraw',.5,1).map(Math.abs),[0,0]);
});
test('garden palms use continuously interpolated contact offsets without redraw',()=>{
 for(let j=1;j<fit.garden.length;j++){
  const p=fit.garden[j][0],tight=solidGardenOffset('push',p,0);
  assert.ok(length(tight,solidGardenOffset('push',p-1e-7,1))<1e-3);
 }
});
test('door-plane occlusion is conditional: two actors on opposite physical sides cannot both hide',()=>{
 const {origin,modelX,modelZ}=fit.roomView;
 for(const open of [0,.12,.36,.59,.725]){
  const rad=74*Math.PI/180*open/.725,a=Math.sin(rad),b=Math.cos(rad);
  const signs=[1,-1].map(sign=>solidLeafIsInFront(origin[0]+sign*(a*modelX[0]+b*modelZ[0]),origin[1]+sign*(a*modelX[1]+b*modelZ[1]),open));
  assert.notEqual(signs[0],signs[1]);
 }
});
