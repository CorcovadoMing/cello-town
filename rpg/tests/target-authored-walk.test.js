import test from 'node:test';
import assert from 'node:assert/strict';
import {authoredPoseIndex} from '../target-authored-walk.js';
import {heroAuthored,catAuthored} from '../target-authored-actor-assets.js';
import {validateFrames} from '../../art/next/actor-sprites.mjs';
import {heroSupportOffset} from '../target-authored-walk.js';

test('support correction lowers sole drift, reconciles all cel boundaries, and stays out of front walks',()=>{
 for(const dir of [-1,1]){
  const d={x:dir};
  for(let frame=0;frame<4;frame++){
   const start=heroSupportOffset({frame,fraction:0},d),end=heroSupportOffset({frame,fraction:1},d);
   assert.equal(end,heroSupportOffset({frame:(frame+1)%4,fraction:0},d));
   if(!(frame%2))assert.equal(Math.abs(26*dir+end-start),19);
  }
 }
 assert.ok(Math.abs(heroSupportOffset({frame:0,fraction:.25},{x:.64}))===0);
 assert.equal(heroSupportOffset(null,{x:1}),0);
});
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

test('contact frames use different travel lengths and turning preserves foot phase',async()=>{
 const {advanceAuthoredStride,walkTraversal,stableWalkHeading,frameFromStride}=await import('../target-authored-walk.js');
 const east=advanceAuthoredStride(null,0,2,'hero');
 assert.equal(advanceAuthoredStride(east,20.5,2,'hero').frame,0);
 assert.equal(advanceAuthoredStride(east,26,2,'hero').frame,1);
 const pause=advanceAuthoredStride(east,10,2,'hero'), turn=advanceAuthoredStride(pause,10,3,'hero');
 assert.equal(pause.frame,turn.frame);assert.equal(pause.fraction,turn.fraction);
 assert.notEqual(frameFromStride(2,pause,true),frameFromStride(3,turn,true));
 assert.notEqual(walkTraversal.hero[2][0],walkTraversal.cat[2][0]);
 assert.equal(stableWalkHeading(3,1,-.43,2),2);
 assert.equal(stableWalkHeading(3,1,-1,2),3);
});

test('horizontal cat contact offsets follow measured paw size and do not alter turns',async()=>{
 const {catSupportOffset,walkTraversal}=await import('../target-authored-walk.js');
 for(const heading of [2,6]){
  const direction=heading===2?1:-1;
  for(const frame of [0,2]){
   const start=catSupportOffset({frame,fraction:0},heading),end=catSupportOffset({frame,fraction:1},heading);
   const unchanged=direction*walkTraversal.cat[heading][frame];
   assert.ok(Math.abs(unchanged+end-start)<Math.abs(unchanged));
   assert.equal(catSupportOffset({frame:frame+1,fraction:0},heading),end);
   assert.ok(Math.abs(start)<2);
  }
 }
 for(const heading of [0,1,3,4,5,7])assert.equal(catSupportOffset({frame:2,fraction:.25},heading),0);
 assert.equal(catSupportOffset(null,2),0);
});
