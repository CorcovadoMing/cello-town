import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {registeredHeroPose} from '../target-hero-pose-registration.js';
import {heroAuthored} from '../target-authored-actor-assets.js';
import {heroRunAuthored} from '../target-authored-hero-run.js';
const read=id=>decodePng(fs.readFileSync(new URL('../../art/next/source/actors/'+id+'.png',import.meta.url)));
const W=152,H=169;
const manifest=JSON.parse(fs.readFileSync(new URL('../../art/next/source/actors/hero-identity-south-motion.json',import.meta.url)));
const pixel=(im,x,y)=>im.pixels.subarray((y*im.width+x)*4,(y*im.width+x+1)*4);
test('south gait is full body: distinct material natural movements, separate case and exact resting source',()=>{
 const body=read('hero-identity-south-body'),idle=read('hero-strap-body-s'),rig=read('hero-identity-south-case'),combined=read('hero-identity-south-combination');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)assert.deepEqual(pixel(body,x,y),pixel(idle,x,y));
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
  const [dx,dy]=manifest.poses[row===1?'walk':'run'][step].headOffset;
  const {x:x0,y:y0,width,height}=manifest.faceWindow;
  for(let y=y0;y<y0+height;y++)for(let x=x0;x<x0+width;x++)
   assert.deepEqual(pixel(body,x+dx+step*W,y+dy+row*H),pixel(idle,x,y));

  for(let y=94;y<=108;y++)assert.ok(pixel(body,step*W+76,row*H+y)[3]>165,'continuous chin, neckline and torso');
  assert.equal(a,flight?160:167);
  assert.equal(pixel(body,step*W+40,row*H+110)[3],0);
  assert.ok(pixel(rig,step*W+40,row*H+110)[3]>120);
  assert.deepEqual(pixel(combined,step*W+40,row*H+110),pixel(rig,step*W+40,row*H+110));
  for(const fraction of [0,.5,1]){
   const pose=registeredHeroPose({frame:step,fraction},0,row===2?'run':'walk');
   assert.equal(pose.lower,0);
   assert.ok(Math.abs(a+pose.y-(167-pose.clearance))<1e-6);
  }
 }
});

test('the south case remains a single closed volume behind moving shoulders, without changing the resting art',()=>{
 const rig=read('hero-identity-south-case'),before=read('hero-strap-case-s');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)assert.deepEqual(pixel(rig,x,y),pixel(before,x,y));
 for(const row of [1,2])for(let step=0;step<8;step++){
  for(let y=105;y<=124;y+=3)for(let x=50;x<=102;x++){
   assert.ok(pixel(rig,step*W+x,row*H+y)[3]>20,`disconnected independent case at ${row}:${step}:${x}:${y}`);
  }
 }
});


test('live walk and run bundles use the complete native south source and leave the established east source intact while packing southeast',()=>{
 for(const [row,atlas] of [[1,heroAuthored],[2,heroRunAuthored]]){
  const compiled=decodePng(Buffer.from(atlas.source.split(',')[1],'base64'));
  for(const [heading,tag] of [[0,'south'],[1,'southeast'],[2,'east']]){
   const expected=read('hero-identity-'+tag+'-combination');
   for(let step=0;step<8;step++){
    const frame=atlas.frames[(step+1)*8+heading];
    const [x0,y0,w,h]=frame.rect;
    assert.deepEqual([w,h,frame.foot],[W,H,76]);
    for(let y=0;y<H;y++){
     const off=(compiled.width*(y+y0)+x0)*4,target=(expected.width*(y+row*H)+step*W)*4;
     assert.ok(compiled.pixels.subarray(off,off+W*4).equals(expected.pixels.subarray(target,target+W*4)),`${tag} ${row}/${step}/${y}`);
    }
   }
  }
 }
});
