import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {lapAffectionAsset} from '../target-lap-affection-art.js';
import {lapAffectionBlink} from '../target-lap-affection-blink-art.js';
const decode=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
const {eyes}=JSON.parse(readFileSync(new URL('../../art/next/source/actors/lap-affection-blink-authority.json',import.meta.url)));
test('all fourteen active paired lapse keys own complete native alternates without changing the cat or her hand',()=>{
 const original=decode(lapAffectionAsset),blink=decode(lapAffectionBlink),keys=new Set();
 assert.equal(lapAffectionBlink.frames.length,28);
 for(const f of lapAffectionBlink.frames){
  const i=f.key>>1;assert.ok(!keys.has(f.key));keys.add(f.key);
  const src=lapAffectionAsset.frames[i],[x,y,w,h]=f.rect,[sx,sy]=src.rect;
  assert.deepEqual(f.rect.slice(2),src.rect.slice(2));assert.equal(f.foot,src.foot);
  const n=[0,0];
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const a=((sy+v)*original.width+sx+u)*4,b=((y+v)*blink.width+x+u)*4;
   assert.equal(original.pixels[a+3],blink.pixels[b+3]);
   if(original.pixels.subarray(a,a+3).equals(blink.pixels.subarray(b,b+3)))continue;
   const which=eyes[i].findIndex(([l,t,r,b])=>u>=l&&u<=r&&v>=t&&v<=b);assert.ok(which>=0);n[which]++;
  }
  assert.ok(n[0]>=28&&n[1]>=8&&n[0]<=87&&n[1]<=39);
 }
 for(const [i,box] of eyes.entries())assert.deepEqual([keys.has(i*2),keys.has(i*2+1)],[!!box,!!box]);
});
