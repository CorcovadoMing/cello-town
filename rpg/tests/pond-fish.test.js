import test from 'node:test';
import assert from 'node:assert/strict';
import {inPond} from '../target-ground.js';
import {pondFishPatch,fishPose,fishSurfaceContact,fishSurfaceLift,fishForward,createPondFish} from '../target-pond-fish.js';
test('both fish stay under real water, avoid the protected lily region and differ in timing',()=>{
 for(let t=0;t<360000;t+=83){
  const a=fishPose(t,0),b=fishPose(t,1);
  for(const o of [a,b]){
   assert.ok(inPond(o.x,o.y),`fish center left the water at ${t}: ${o.x}, ${o.y}`);
   assert.ok(o.x-34>=pondFishPatch.x);
   assert.ok(o.x+34<pondFishPatch.x+pondFishPatch.width);
   assert.ok(o.y-16>=pondFishPatch.y);
   assert.ok(o.y+16<pondFishPatch.y+pondFishPatch.height);
  }
  assert.notEqual(a.swim,b.swim);
 }
});

test('infrequent surface rings stay at the contact point and fade away',()=>{
 assert.equal(fishSurfaceContact(0),null);
 assert.equal(fishSurfaceContact(20000),null);
 for(const [at,i] of [[8100,0],[22600,1],[37100,0],[50600,1],[105100,0]]){
  assert.ok(fishSurfaceLift(at-640,i)>0);assert.equal(fishSurfaceLift(at,i),1);
  assert.equal(fishSurfaceLift(at+900,i),0);
  const near=fishSurfaceContact(at+110),mid=fishSurfaceContact(at+550),last=fishSurfaceContact(at+1500);
  assert.equal(near.i,i);assert.ok(inPond(near.x,near.y));
  assert.deepEqual([near.x,near.y],[last.x,last.y]);
  assert.ok(near.radius<mid.radius&&mid.radius<last.radius);
  assert.ok(mid.alpha>last.alpha&&last.alpha<.04);
  assert.equal(fishSurfaceContact(at+1620),null);
 }
});

test('fish noses face the true direction including vertical turns without backward drift',()=>{
 for(const i of [0,1])for(let t=17;t<97000;t+=67){
  const p=fishPose(t-4,i),q=fishPose(t+4,i),v=fishForward(t,i);
  const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
  assert.ok((dx*v.ux+dy*v.uy)/d>.999999);
  assert.ok(Math.abs(d/.008-v.speed)<.0001);
  // Canvas mirrors a head-left sprite before rotating it.
  assert.ok(Math.abs(v.sign*Math.cos(v.angle)-v.ux)<1e-9);
  assert.ok(Math.abs(v.sign*Math.sin(v.angle)-v.uy)<1e-9);
 }
});

test('watchable fish uses the same clock, surface lift and drawn centers without advancing the renderer',()=>{
 const prior=globalThis.Path2D;
 globalThis.Path2D=class {moveTo(){} lineTo(){} closePath(){}};
 try{
  const quiet={translate(){},clip(){},drawImage(){}};
  const fish=createPondFish({},(width,height)=>({width,height,getContext:()=>quiet}),{surface:true,contactMark:false});
  const painted=[];
  const ctx={save(){},restore(){},clip(){},translate(x,y){painted.push({x,y});},rotate(){},scale(){},drawImage(){}};
  const post=7120; // exactly at the first fish’s full lifted pose
  const centers=fish.visibleCenters(post);
  assert.equal(fish.stats().clock,980);
  assert.equal(centers[0].y,fishPose(8100,0).y-3);
  fish.advance(post);fish.paint(ctx);
  assert.deepEqual(centers,painted);
  assert.equal(fish.stats().clock,8100);
 }finally{if(prior===undefined)delete globalThis.Path2D;else globalThis.Path2D=prior;}
});
