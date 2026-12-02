import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {registeredHeroPose} from '../target-hero-pose-registration.js';
const read=id=>decodePng(fs.readFileSync(new URL('../../art/next/source/actors/'+id+'.png',import.meta.url)));
const W=152,H=169;
const pixel=(im,x,y)=>im.pixels.subarray((y*im.width+x)*4,(y*im.width+x+1)*4);
const manifest=JSON.parse(fs.readFileSync(new URL('../../art/next/source/actors/hero-identity-southeast-motion.json',import.meta.url)));
test('southeast gait is full body: distinct material natural movements, separate case and exact resting source',()=>{
 const body=read('hero-identity-southeast-body'),idle=read('hero-strap-body-se'),rig=read('hero-identity-southeast-case'),combined=read('hero-identity-southeast-combination');
 const idleCase=read('hero-strap-case-se'),idleMerged=read('hero-idle-strap');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  assert.deepEqual(pixel(body,x,y),pixel(idle,x,y));
  assert.deepEqual(pixel(rig,x,y),pixel(idleCase,x,y));
  assert.deepEqual(pixel(combined,x,y),pixel(idleMerged,x,y));
 }
 const measure=(row,step)=>{
  let floor=-1;

  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const a=pixel(body,x+W*step,y+H*row)[3];
   if(a>160)floor=Math.max(floor,y);

  }
  return floor;
 };

 for(const row of [1,2])for(let step=0;step<8;step++){
  const a=measure(row,step),flight=row===2&&step%4===3;
  const mode=row===1?'walk':'run',{id,headOffset:[dx,dy]}=manifest.poses[mode][step];
  const {x:x0,y:y0,width,height}=manifest.faceWindow;
  assert.equal(id,`se:${mode}:${step}`);
  for(let y=y0;y<y0+height;y++)for(let x=x0;x<x0+width;x++)
   assert.deepEqual(pixel(body,x+dx+step*W,y+dy+row*H),pixel(idle,x,y));
  for(let y=94;y<=110;y++)assert.ok(pixel(body,step*W+90,row*H+y)[3]>160,'a connected chin, neck, collar and moving body');
  assert.equal(a,flight?160:167);
  assert.equal(pixel(body,step*W+40,row*H+110)[3],0);
  assert.ok(pixel(rig,step*W+40,row*H+110)[3]>120);
  assert.deepEqual(pixel(combined,step*W+40,row*H+110),pixel(rig,step*W+40,row*H+110));
  for(const fraction of [0,.5,1]){
   const pose=registeredHeroPose({frame:step,fraction},1,row===2?'run':'walk');
   assert.equal(pose.lower,0);
   assert.ok(Math.abs(a+pose.y-(167-pose.clearance))<1e-6);
  }
 }
});
