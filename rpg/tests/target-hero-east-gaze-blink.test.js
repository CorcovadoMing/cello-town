import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroNoticeE} from '../target-authored-hero-notice-e.js';
import {heroEastGazeBlink} from '../target-hero-east-gaze-blink-art.js';
const decode=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
const {keys}=JSON.parse(readFileSync(new URL('../../art/next/source/actors/east-gaze-blink-authority.json',import.meta.url)));
test('all eleven native East gaze stages carry registered complete options without changing hair, case or planted silhouette',()=>{
 const open=decode(heroNoticeE),blink=decode(heroEastGazeBlink);
 assert.equal(heroEastGazeBlink.frames.length,22);
 for(const [i,f] of heroEastGazeBlink.frames.entries()){
  const base=heroNoticeE.frames[i>>1], [dx,dy]=keys[i>>1], [sx,sy,w,h]=base.rect,[ox,oy]=f.rect;
  assert.deepEqual(f.rect.slice(2),base.rect.slice(2));assert.equal(f.foot,base.foot);let n=0;
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const p=((sy+v)*open.width+sx+u)*4,q=((oy+v)*blink.width+ox+u)*4;
   assert.equal(open.pixels[p+3],blink.pixels[q+3]);
   if(open.pixels.subarray(p,p+3).equals(blink.pixels.subarray(q,q+3)))continue;
   assert.ok(u>=99+dx&&u<=109+dx&&v>=74+dy&&v<=83+dy);n++;
  }
  assert.ok(n>=25&&n<=110);
 }
});
