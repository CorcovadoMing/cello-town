import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroAuthored} from '../target-authored-actor-assets.js';
import {heroRunAuthored} from '../target-authored-hero-run.js';
import {registeredHeroPose} from '../target-hero-pose-registration.js';
const source=(id,ext='png')=>fs.readFileSync(new URL('../../art/next/source/actors/'+id+'.'+ext,import.meta.url));
const read=id=>decodePng(source(id));
const W=152,H=169;
const authority=JSON.parse(source('hero-identity-east-motion','json'));
const sample=(im,x,y)=>im.pixels.subarray((y*im.width+x)*4,(y*im.width+x+1)*4);
const median=a=>a.sort((a,b)=>a-b)[Math.round(a.length/2)-1];
test('the canonical new east standing cell is exactly the established whole standing heroine',()=>{
 const body=read('hero-identity-east-body'),old=read('hero-strap-body-e'),rig=read('hero-identity-east-case'),composite=read('hero-identity-east-combination');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)assert.deepEqual(sample(body,x,y),sample(old,x,y));
 for(let y=0;y<H;y++)assert.equal(sample(body,42,y)[3],0);
 assert.ok(sample(rig,49,108)[3]>180);
 assert.deepEqual(sample(composite,49,108),sample(rig,49,108));
});
test('the reauthored east walk and run maintain reference cheek coverage and palette without changing planted soles',()=>{
 const body=read('hero-identity-east-body');
 const meas=(r,i)=>{
  const [dx,dy]=r?authority.poses[r===1?'walk':'run'][i].headOffset:[0,0];
  const crop=[];
  let bottom=-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const [R,G,B,A]=sample(body,i*W+x,r*H+y);
   if(A>160)bottom=Math.max(bottom,y);
   if(y-dy>=79&&y-dy<89&&x-dx>=98&&x-dx<114&&A>220&&R>175&&G>109&&R-G>20&&R-G<84&&G-B>13&&G-B<64)crop.push([R,G,B]);
  }
  return {bottom,count:crop.length,median:[0,1,2].map(i=>median(crop.map(v=>v[i])))};
 };
 const idle=meas(0,0);
 for(const row of [1,2])for(let i=0;i<8;i++){
  const f=meas(row,i),flight=row===2&&i%4===3;
  assert.ok(Math.abs(f.count-idle.count)/idle.count<.24,String(JSON.stringify(f)));
  assert.ok(f.median.every((v,j)=>Math.abs(v-idle.median[j])<=7),JSON.stringify(f));
  assert.equal(f.bottom,flight?160:167);
  for(const fraction of [0,.5,1]){
   const p=registeredHeroPose({frame:i,fraction},2,row===2?'run':'walk');
   assert.equal(p.lower,0);
   assert.ok(Math.abs(f.bottom+p.y+p.lower-(167-p.clearance))<1e-6);
  }
 }
});
test('the current bundle updates south, southeast and east locomotion only; all 48 unedited cells retain their exact native pixels and anchors',()=>{
 for(const [label,atl] of [['hero-walk-remade',heroAuthored],['hero-run-authored',heroRunAuthored]]){
  const base=read(label),compiled=decodePng(Buffer.from(atl.source.split(',')[1],'base64')),meta=JSON.parse(source(label,'json'));
  for(let i=0;i<72;i++){
   const f=atl.frames[i];
   if(i>=8&&[0,1,2].includes(i%8)){assert.deepEqual(f.rect.slice(2),[W,H]);assert.equal(f.foot,76);continue;}
   assert.deepEqual(f,meta[i]);
   const [x,y,w,h]=f.rect;
   for(let j=y;j<y+h;j++)assert.ok(base.pixels.subarray((j*base.width+x)*4,(j*base.width+x+w)*4).equals(compiled.pixels.subarray((j*compiled.width+x)*4,(j*compiled.width+x+w)*4)));
  }
 }
});

test('every complete gait pose carries the same exact open east eye window, with bounded natural registration',()=>{
 const body=read('hero-identity-east-body'),master=read(authority.authority);
 const f=authority.faceWindow;
 for(const [index,mode] of ['walk','run'].entries())for(let i=0;i<8;i++){
  const row=index+1,{id,headOffset:[dx,dy]}=authority.poses[mode][i];
  assert.equal(id,`e:${mode}:${i}`);
  assert.ok(Math.max(Math.abs(dx),Math.abs(dy))<=1);
  for(let y=f.y;y<f.y+f.height;y++)for(let x=f.x;x<f.x+f.width;x++){
   assert.deepEqual(sample(body,i*W+x+dx,row*H+y+dy),sample(master,x,y),`${id}:${x},${y}`);
  }
  for(let y=95;y<=111;y++)assert.ok(sample(body,i*W+90,row*H+y)[3]>170,`disconnected neckline ${id}:${y}`);
 }
});
