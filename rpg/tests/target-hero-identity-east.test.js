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
test('untouched cels stay pixel-exact; northwest occlusion changes only hair RGB',()=>{
 for(const [label,atl] of [['hero-walk-remade',heroAuthored],['hero-run-authored',heroRunAuthored]]){
  const base=read(label),compiled=decodePng(Buffer.from(atl.source.split(',')[1],'base64')),meta=JSON.parse(source(label,'json'));
  const edited=[];
  for(let i=0;i<72;i++){
   const f=atl.frames[i];
   if(i>=8&&[0,2].includes(i%8)){assert.deepEqual(f.rect.slice(2),[W,H]);assert.equal(f.foot,76);continue;}
   assert.deepEqual(f,meta[i]);
   const [x,y,w,h]=f.rect;
   const nw=i%8===5;
   let changes=0;
   for(let v=0;v<h;v++)for(let u=0;u<w;u++){
    const before=sample(base,x+u,y+v),after=sample(compiled,x+u,y+v);
    if(!before.equals(after)){
     assert.ok(nw&&i>=8&&u>=20&&u<=47&&v>=22&&v<=43,`unexpected change ${label} ${i} ${u},${v}`);
     assert.equal(after[3],before[3]);changes++;
    }
    if(nw&&u>=22&&u<46&&v>=23&&v<44){
     const [r,g,b,a]=after;
     assert.ok(!(a>180&&r>=193&&g>=160&&b>=132),`unoccluded flower ${label} ${i}`);
    }
   }
   if(changes)edited.push((i-5)/8);
  }
  assert.deepEqual(edited,label==="hero-walk-remade"?[4,6,7,8]:[1,2,3,4,5,6,7,8]);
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

test('the moving east bag joins the unchanged original hair on the actual leather layer',()=>{
 const body=read('hero-identity-east-body'),rig=read('hero-identity-east-case'),joined=read('hero-identity-east-combination'),standing=read('hero-strap-case-e');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)assert.deepEqual(sample(rig,x,y),sample(standing,x,y));
 for(const row of [1,2])for(let key=0;key<8;key++){
  let leaks=0,contactRows=0;
  for(let y=42;y<92;y++){
   let l=0,r=0;for(let x=33;x<96;x++){
    if(sample(rig,key*W+x,row*H+y)[3]>115)l=x;
    if(!r&&sample(body,key*W+x,row*H+y)[3]>115)r=x;
   }
   if(l&&r&&r-l<8)contactRows++;
   if(l&&r-l>1&&r-l<8)for(let x=l+1;x<r;x++)if(sample(joined,key*W+x,row*H+y)[3]<125)leaks++;
  }
  assert.ok(contactRows>=46&&leaks<=2,`east seam row ${row}/${key}: ${contactRows} registered rows, ${leaks} translucencies`);
 }
});
