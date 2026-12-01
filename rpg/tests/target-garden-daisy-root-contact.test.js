import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';

test('the aligned white-daisy art keeps broad leaf roots and shadow in the same transparent layer',()=>{
 const img=decodePng(readFileSync(new URL('../../art/next/source/reference-match-01/garden-daisy-aligned.png',import.meta.url)));
 assert.deepEqual([img.width,img.height,img.bpp],[388,226,4]);
 const rgba=(x,y)=>[...img.pixels.subarray((y*img.width+x)*img.bpp,(y*img.width+x)*img.bpp+4)];
 const anchors=[[187,166,[25,32,13]],[236,190,[114,130,47]],[149,212,[95,97,62]]];
 for(const [x,y,rgb] of anchors){
  assert.deepEqual(rgba(x,y).slice(0,3),rgb,'reference-registered leaf and overlap pigment');
  assert.ok(rgba(x,y)[3]>=230,'no hard soil hole across a living leaf');
 }
 assert.equal(rgba(211,223)[3],0,'do not attach the soil to the moving plant');
});
