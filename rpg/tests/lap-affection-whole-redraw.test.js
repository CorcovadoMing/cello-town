import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {wholeLapRedrawAsset} from '../target-lap-affection-whole-redraw-art.js';
import {lapAffectionAsset} from '../target-lap-affection-art.js';
import {decodePng} from '../../art/next/scene-png.mjs';

const source=new URL('../../art/next/source/actors/lap-affection-whole-redraw-registered.png',import.meta.url);
const bytes=asset=>Buffer.from(asset.source.split(',')[1],'base64');
const raster=decodePng(bytes(wholeLapRedrawAsset));
const rect=(atlas,frame)=>{
 const [x,y,w,h]=frame.rect,out=Buffer.alloc(w*h*4);
 for(let row=0;row<h;row++){
  const p=((y+row)*atlas.width+x)*4;
  atlas.pixels.copy(out,row*w*4,p,p+w*4);
 }
 return out;
};

test('full two-style redraw has independent source and unchanged complete-cell registration',()=>{
 assert.ok(bytes(wholeLapRedrawAsset).equals(readFileSync(source)));
 assert.ok(!bytes(wholeLapRedrawAsset).equals(bytes(lapAffectionAsset)));
 assert.deepEqual(wholeLapRedrawAsset.frames.map(({rect,foot})=>({rect,foot})),lapAffectionAsset.frames);
 assert.equal(wholeLapRedrawAsset.frames.length,16);
 for(const frame of wholeLapRedrawAsset.frames){
  const src=rect(raster,frame);
  const alpha=(x,y)=>src[(y*112+x)*4+3];
  // Same feet anchor, with no trim on the cropped native playing cell.
  assert.ok([61,65,69,73].some(x=>alpha(x,143)>100));
  assert.ok([59,62,72,76].some(x=>alpha(x,146)>169));
  assert.ok([0,111].every(x=>Array.from({length:147},(_,y)=>alpha(x,y)).every(a=>a===0)));
 }
});

test('eyes and stroke stages are authored in distinct complete dyads for both sitting styles',()=>{
 const cels=wholeLapRedrawAsset.frames.map(f=>rect(raster,f));
 for(const [neutral,close,forehead,shoulder,tail,release] of [[12,1,2,3,4,5],[14,7,8,9,10,11]]){
  const a=cels[neutral],b=cels[forehead];
  assert.equal(new Set([close,forehead,shoulder,tail,release].map(i=>cels[i].toString('base64'))).size,5);
  // Whole-sprite redraw, not a face or hand overlay: head and case regions both differ from rest.
  for(const [x0,x1,y0,y1] of [[54,80,46,68],[12,39,10,39]]){
   let diffs=0;
   for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const k=(y*112+x)*4; if(a[k+3]>170&&b[k+3]>170&&!a.subarray(k,k+3).equals(b.subarray(k,k+3)))diffs++;
   }
   assert.ok(diffs>130);
  }
 }
 assert.ok(!cels[2].equals(cels[8])); // Both complete poses, not a mirrored/duplicated style.
});

import {wholePairCatFacePixel} from '../target-lap-affection.js';
import {benchLapCatPixel,benchTapHit} from '../target-bench.js';
import {outdoorActorScale} from '../target-authored-walk.js';
import {catWholeLap} from '../target-cat-lap-whole-art.js';
test('visible paired cheek owns the touch that the concealed single cat would leak to the bench',()=>{
 const single=decodePng(bytes(catWholeLap));
 for(const [style,cel,solo,point] of [['palms',3,3,{x:1491,y:415}],['folded',9,9,{x:1492,y:413}]]){
  const pose=wholeLapRedrawAsset.frames[cel],p=benchLapCatPixel(point,{x:1476,y:465},pose,outdoorActorScale(490));
  assert.equal(benchTapHit(point),true);
  const {ax,ay,by,foot,height}=pose.benchRegistration;
  const px=p.x-pose.rect[0],py=p.y-pose.rect[1];
  assert.equal(wholePairCatFacePixel((px-foot)/ax+foot,(py-height-by)/ay+height,style),true);
  assert.ok(raster.pixels[(p.y*raster.width+p.x)*4+3]>225);
  const old=benchLapCatPixel(point,{x:1479,y:441},catWholeLap.frames[solo],outdoorActorScale(491));
  assert.ok(!old||single.pixels[(old.y*single.width+old.x)*4+3]<112);
  for(const [x,y] of [[64,94],[65,82],[69,91],[77,110],[105,97],[54,142]])
   assert.equal(wholePairCatFacePixel(x,y,style),false);
 }
});

test('every complete paired acting cel meets the true resting boot plane and cello case limits',()=>{
 for(const f of wholeLapRedrawAsset.frames){
  const c=rect(raster,f),[,,w,h]=f.rect;
  let caseX=Infinity,caseTop=Infinity,bootBottom=-Infinity;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   if(c[(y*w+x)*4+3]<170)continue;
   const rx=x-f.foot,ry=y-h;
   if(rx<-26&&ry<-34){caseX=Math.min(caseX,rx);caseTop=Math.min(caseTop,ry);}
   if(rx>=-21&&rx<=21&&ry>=-15)bootBottom=Math.max(bootBottom,ry);
  }
  assert.deepEqual([caseX,caseTop,bootBottom],[-60,-137,-1]);
 }
});

test('full-cel registration introduces no softened texels or outline colors',()=>{
 const source=decodePng(readFileSync(new URL('../../art/next/source/actors/lap-affection-whole-redraw.png',import.meta.url)));
 for(const f of wholeLapRedrawAsset.frames){
  const pixels=rect(raster,f),raw=rect(source,f),palette=new Set([0]);
  for(let i=0;i<raw.length;i+=4)palette.add(raw.readUInt32BE(i));
  for(let i=0;i<pixels.length;i+=4)assert.ok(palette.has(pixels.readUInt32BE(i)));
 }
});
