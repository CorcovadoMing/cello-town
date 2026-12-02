import test from 'node:test';
import assert from 'node:assert/strict';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroNoticeAsset} from '../target-authored-hero-notice.js';
import {heroSEGazeBlink} from '../target-hero-se-gaze-blink-art.js';
const png=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
test('Both accepted Southeast gaze keys have whole registered variants; no change outside the transformed lids',()=>{
 const a=heroNoticeAsset,b=heroSEGazeBlink,orig=png(a),blink=png(b);
 assert.equal(a.frames.length,22);assert.equal(b.frames.length,44);
 b.frames.forEach(({rect:[u,v,w,h],foot},i)=>{
  const {rect:[s,t,ow,oh],foot:of}=a.frames[i>>1];
  assert.deepEqual([w,h,foot],[ow,oh,of]);let near=0,far=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const p=((t+y)*orig.width+s+x)*4,q=((v+y)*blink.width+u+x)*4;
   assert.equal(orig.pixels[p+3],blink.pixels[q+3]);
   if(orig.pixels[p]===blink.pixels[q]&&orig.pixels[p+1]===blink.pixels[q+1]&&orig.pixels[p+2]===blink.pixels[q+2])continue;
   assert.ok(y>=68&&y<=105&&x>=78&&x<=116);
   if(x<98)near++;else far++;
  }
  assert.ok(near>20&&far>12);
 });
});
