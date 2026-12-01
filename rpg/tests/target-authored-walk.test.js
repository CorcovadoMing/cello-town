import test from 'node:test';
import assert from 'node:assert/strict';
import {authoredPoseIndex} from '../target-authored-walk.js';
import {heroAuthored,catAuthored} from '../target-authored-actor-assets.js';
import {validateFrames} from '../../art/next/actor-sprites.mjs';
test('each direction has its own idle and four cyclic walking rectangles per actor',()=>{
 for(const atlas of [heroAuthored,catAuthored]){
  const bytes=Buffer.from(atlas.source.split(',')[1],'base64');
  validateFrames('author atlas',atlas.frames,40,[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]);
  const all=new Set();
  for(let dir=0;dir<8;dir++){
   const seq=[authoredPoseIndex(dir,0,80,false),...[0,20,40,60].map(t=>authoredPoseIndex(dir,t,80))];
   assert.equal(authoredPoseIndex(dir,80,80),seq[1]);
   for(const i of seq){const key=atlas.frames[i].rect.join(',');assert.ok(!all.has(key));all.add(key);}
  }
  assert.equal(all.size,40);
 }
});
