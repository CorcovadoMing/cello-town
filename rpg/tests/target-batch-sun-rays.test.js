import test from 'node:test';
import assert from 'node:assert/strict';
import {
 BATCH_SUN,BATCH_CAMERA_RAY,BATCH_OFFSCREEN_SUN,
 projectBatchWorld,billboardPoint,traceGroundRay,traceSunToGround,groundShadowTransform,
 traceWaterReflection,waterReflectionTransform,reflectBatchRay,traceSunBox,sunVisibility,rayToSun
} from '../target-batch-sun-rays.js';

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
const xform=([a,b,c,d,e,f],x,y)=>({x:a*x+c*y+e,y:b*x+d*y+f});
const root={x:273,y:438,z:0};
test('upper-left light traces actual sprite points to the ground affine, holding roots still',()=>{
 assert.ok(BATCH_SUN.x<0&&BATCH_SUN.y<0&&BATCH_SUN.z>0);
 close(Math.hypot(...Object.values(BATCH_SUN)),1);
 for(const y of [38,95,162,268,325,438]){
  const p=billboardPoint(273,y,438);
  const screen=projectBatchWorld(p);close(screen.x,273);close(screen.y,y);
  const a=traceSunToGround(p).point,b=xform(groundShadowTransform(438),273,y);
  close(a.x,b.x);close(a.y,b.y);close(a.z,0);
  if(y<438)assert.ok(a.x>273&&a.y>438);
 }
 const {point}=traceSunToGround(root);close(point.x,root.x);close(point.y,root.y);
 assert.equal(traceGroundRay({x:0,y:0,z:30},{x:1,y:0,z:0}),null);
 assert.equal(traceGroundRay({x:0,y:0,z:30},{x:0,y:0,z:1}),null);
});
test('water ray reflection matches a true planar mirror for the default view and clips to a billboard',()=>{
 const pixels={x:0,y:0,width:610,height:438},p={x:130,y:760,z:0};
 const hit=traceWaterReflection(p,438,pixels);assert.ok(hit);
 close(hit.point.y,438);assert.ok(hit.point.z>0);
 close(hit.screen.x,130);close(hit.screen.y,116);
 const reflected=xform(waterReflectionTransform(438),hit.screen.x,hit.screen.y);
 close(reflected.x,p.x);close(reflected.y,p.y);
 assert.equal(traceWaterReflection({x:130,y:422,z:0},438,pixels),null);
 assert.equal(traceWaterReflection({x:651,y:760,z:0},438,pixels),null);
 const b=reflectBatchRay(BATCH_CAMERA_RAY,{x:0,y:0,z:1});
 close(b.y,BATCH_CAMERA_RAY.y);close(b.z,-BATCH_CAMERA_RAY.z);
 assert.notEqual(traceWaterReflection(p,438,pixels,BATCH_CAMERA_RAY,{x:.12,y:.02,z:1}).screen.x,hit.screen.x);
});
test('finite sun has meaningful radiating paths and a roof between eye and light blocks direct sun',()=>{
 const sun={position:{x:-20,y:-10,z:30}},origin={x:0,y:0,z:0};
 const box={min:{x:-11,y:-6,z:14},max:{x:-9,y:-4,z:16}};
 assert.equal(sunVisibility(origin,[],sun),true);
 assert.equal(sunVisibility(origin,[box],sun),false);
 assert.equal(sunVisibility(origin,[box],{position:{x:-8,y:-4,z:12}}),true);
 const r=rayToSun(origin,sun);
 const hit=traceSunBox(origin,r.direction,box,r.distance);
 assert.ok(hit.near>0&&hit.near<hit.far&&hit.far<r.distance);
 assert.equal(traceSunBox(origin,{x:0,y:0,z:1},box),null);
 assert.equal(sunVisibility(origin,[],{position:{x:-5,y:1,z:-20}}),false);
 const finite=traceSunToGround({x:2,y:2,z:5},sun).point;
 assert.ok(finite.x>2&&finite.y>2);close(finite.z,0);
 assert.ok(projectBatchWorld(BATCH_OFFSCREEN_SUN.position).y<0);
 assert.throws(()=>groundShadowTransform(430,sun),/Finite sun/);
});
