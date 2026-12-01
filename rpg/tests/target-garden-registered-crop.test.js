import test from 'node:test';
import assert from 'node:assert/strict';
import {decodePng} from '../../art/next/scene-png.mjs';
import {registeredGardenCrop} from '../target-batch-garden.js';
import {source as daisy} from '../target-batch-01-garden-daisy.js';
import {source as leaf} from '../target-batch-01-garden-leaf.js';

test('registered outdoor alpha crops match the pixels of their current atlas',()=>{
 for(const [key,src] of Object.entries({daisy,leaf})){
  const {pixels,width:w,height:h,bpp}=decodePng(Buffer.from(src.split(',')[1],'base64'));
  assert.equal(bpp,4);
  let l=w,t=h,r=-1,b=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]>=94){
   l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);
  }
  l=Math.max(0,l-2);t=Math.max(0,t-2);
  assert.deepEqual(registeredGardenCrop[key],[l,t,Math.min(w,r+3)-l,Math.min(h,b+3)-t]);
 }
});
