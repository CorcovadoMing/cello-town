import test from 'node:test';
import assert from 'node:assert/strict';
import {catBrakePose,catBrakeMs} from '../target-cat-brake.js';
import {frameFromStride} from '../target-authored-walk.js';
import {catAuthored} from '../target-authored-actor-assets.js';
import {decodePng} from '../../art/next/scene-png.mjs';
test('a lifted side passing phase uses its next physical contact, not another passing frame or a new route',()=>{
 assert.equal(catBrakeMs,78);
 const stride={frame:1,travel:65.2,fraction:.62};
 assert.deepEqual(catBrakePose(stride,2),{frame:2,travel:65.2,fraction:0});
 assert.deepEqual(catBrakePose({...stride,frame:3},6),{frame:0,travel:65.2,fraction:0});
 assert.equal(stride.frame,1);assert.equal(stride.fraction,.62);
 for(const h of [0,1,3,4,5,7])assert.equal(catBrakePose(stride,h),null);
 for(const f of [0,2])assert.equal(catBrakePose({...stride,frame:f},2),null);
});
test('each contact uses the original solid native paw row at its foot-relative anchor',()=>{
 const atlas=decodePng(Buffer.from(catAuthored.source.split(',')[1],'base64'));
 for(const h of [2,6])for(const f of [1,3]){
  const i=frameFromStride(h,catBrakePose({frame:f,travel:12},h),true);
  const {rect:[x,y,w,hg],foot}=catAuthored.frames[i];let solid=0;
  for(let dx=0;dx<w;dx++)if(atlas.pixels[((y+hg-1)*atlas.width+x+dx)*4+3]>150)solid++;
  assert.ok(foot>0&&foot<w);assert.ok(solid>=6);
 }
});
