import test from 'node:test';
import assert from 'node:assert/strict';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroStrapByFacing} from '../target-authored-hero-strap.js';
import {heroSEStrapBlink} from '../target-hero-se-strap-blink-art.js';
const png=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
test('Southeast strap blink uses complete, anchored original action cels with only two lid apertures changed',()=>{
 const a=heroStrapByFacing[1],base=png(a),asset=heroSEStrapBlink,blink=png(asset);
 assert.equal(asset.frames.length,12);
 asset.frames.forEach(({rect:[bx,by,w,h],foot},index)=>{
  const {rect:[ax,ay,ow,oh],foot:root}=a.frames[index>>1];
  assert.deepEqual([w,h,foot],[ow,oh,root]);let near=0,far=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const p=((ay+y)*base.width+ax+x)*4,q=((by+y)*blink.width+bx+x)*4;
   assert.equal(base.pixels[p+3],blink.pixels[q+3]);
   const different=base.pixels[p]!==blink.pixels[q]||base.pixels[p+1]!==blink.pixels[q+1]||base.pixels[p+2]!==blink.pixels[q+2];
   if(!different)continue;
   assert.ok(y>=73&&y<=84);
   if(x>=83&&x<=93)near++;else if(x>=102&&x<=108)far++;else assert.fail('outside actual eyelids');
  }
  assert.ok(near>25&&far>12);
 });
});
