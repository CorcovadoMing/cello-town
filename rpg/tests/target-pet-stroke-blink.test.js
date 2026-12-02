import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroPetStroke} from '../target-authored-hero-pet-stroke.js';
import {heroPetStrokeBlink} from '../target-pet-stroke-blink-art.js';
const decode=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
const {lids}=JSON.parse(readFileSync(new URL('../../art/next/source/actors/hero-pet-stroke-blink-authority.json',import.meta.url)));

test('whole-body pet stroke blink has unchanged alpha, feet and hand contact and preserves both original sockets',()=>{
 const original=decode(heroPetStroke),blink=decode(heroPetStrokeBlink);
 const {frames}=heroPetStrokeBlink;
 assert.equal(frames.length,20);
 for(const [i,f] of frames.entries()){
  const base=heroPetStroke.frames[i>>1],[x,y,w,h]=f.rect,[sx,sy]=base.rect;
  assert.deepEqual(f.rect.slice(2),base.rect.slice(2));assert.equal(f.foot,base.foot);assert.equal(f.yRise,base.yRise);
  const changed=[0,0];
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const a=((sy+v)*original.width+sx+u)*4,b=((y+v)*blink.width+x+u)*4;
   assert.equal(original.pixels[a+3],blink.pixels[b+3]);
   if(original.pixels.subarray(a,a+3).equals(blink.pixels.subarray(b,b+3)))continue;
   const k=lids.findIndex(({x,top,bottom})=>u>=x&&u<x+top.length&&v>=top[u-x]&&v<=bottom[u-x]);
   assert.ok(k>=0);changed[k]++;
  }
  assert.ok(changed[0]>30&&changed[1]>19&&changed[1]<changed[0]);
 }
});
