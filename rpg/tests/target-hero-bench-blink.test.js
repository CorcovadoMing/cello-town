import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroSeating} from '../target-bench-art.js';
import {heroBenchBlink} from '../target-hero-bench-blink-art.js';

test('held bench hero blink modifies only the two eyes in entire original registered pose',()=>{
 const old=decodePng(fs.readFileSync(new URL('../../art/next/source/actors/hero-bench-blink-open.png',import.meta.url)));
 const art=decodePng(Buffer.from(heroBenchBlink.source.split(',')[1],'base64'));
 const {rect:[,,width,height],foot}=heroSeating.frames[2];
 assert.equal(heroBenchBlink.frames.length,2);
 for(const [phase,cel] of heroBenchBlink.frames.entries()){
  assert.deepEqual(cel,{rect:[0,phase*height,width,height],foot});
  let left=0,right=0;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const a=(y*width+x)*4,b=((phase*height+y)*width+x)*4;
   assert.equal(old.pixels[a+3],art.pixels[b+3]);
   if(old.pixels.subarray(a,a+3).equals(art.pixels.subarray(b,b+3)))continue;
   assert.ok(y>=51&&y<=62);
   if(x>=49&&x<=61)left++;else{assert.ok(x>=66&&x<=74);right++;}
  }
  assert.ok(left>=20&&right>=12);
 }
});
