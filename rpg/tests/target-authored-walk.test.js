import test from 'node:test';
import assert from 'node:assert/strict';
import {authoredPoseIndex,frameFromStride,advanceBalancedHeroStride,heroEightPhaseCycle,balancedHeroSupport} from '../target-authored-walk.js';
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
test('each direction has its own idle and distinct cyclic walking rectangles per actor',()=>{
 for(const [atlas,steps] of [[heroAuthored,8],[catAuthored,4]]){
  const bytes=Buffer.from(atlas.source.split(',')[1],'base64');
  validateFrames('author atlas',atlas.frames,(steps+1)*8,[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]);
  const all=new Set();
  for(let dir=0;dir<8;dir++){
   const seq=[frameFromStride(dir,null,false),...Array.from({length:steps},(_,frame)=>frameFromStride(dir,{frame},true))];
   if(steps===4)assert.equal(authoredPoseIndex(dir,80,80),seq[1]);
   for(const i of seq){const key=atlas.frames[i].rect.join(',');assert.ok(!all.has(key));all.add(key);}
  }
  assert.equal(all.size,8*(steps+1));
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

test('visual support remains continuous at start, stop and heading changes',async()=>{
 const {settleAuthoredSupport}=await import('../target-authored-walk.js');
 const s=(prev,now,desired,moving,heading=2,snap=false)=>settleAuthoredSupport(prev,{now,desired,moving,heading,snap});
 const travelling=s(null,0,3.5,true);
 const stop=s(travelling,16,0,false);
 assert.equal(stop.offset,3.5,'the first stationary draw retains the last rendered translation');
 assert.equal(s(stop,66,0,false).offset,1.75);
 assert.equal(s(stop,116,0,false).offset,0);
 const start=s(stop,117,-3,true,6);
 assert.equal(start.offset,stop.offset);
 assert.equal(s(start,217,-3,true,6).offset,-3);
 const turn=s(travelling,16,-3,true,6);
 assert.equal(turn.offset,travelling.offset);
 assert.equal(s(turn,116,-3,true,6).offset,-3);
 assert.equal(s(turn,20,0,false,2,true).offset,0,'reduced-motion switch restores a stable pose immediately');
});

test('remade hero walks equally far on both halves at every heading and keeps turn phase',()=>{
 for(let h=0;h<8;h++){
  const perHalf=heroEightPhaseCycle[h]/2, z=advanceBalancedHeroStride(null,0,h);
  const a=advanceBalancedHeroStride(z,perHalf,h);
  const b=advanceBalancedHeroStride(a,2*perHalf,h);
  assert.deepEqual([a.frame,a.fraction,b.frame,b.fraction],[4,0,0,0]);
  const c=advanceBalancedHeroStride(z,perHalf*.75,h);
  const turn=advanceBalancedHeroStride(c,c.travel,(h+1)%8);
  assert.deepEqual(turn,c);
  for(let frame=0;frame<8;frame++){
   const offset=(k,f)=>balancedHeroSupport({frame:k,fraction:f},1);
   assert.ok(Math.abs(offset(frame,1)-offset((frame+1)%8,0))<1e-12);
   assert.ok(Math.abs(offset(frame,0.25)-offset((frame+4)%8,0.25))<1e-12);
  }
 }
});

test('walk keeps 185 speed, run is faster, both have slower balanced foot cadence',async()=>{
 const {heroLocomotionSpeed: speed,heroLocomotionCycles: cycles,heroEightPhaseCycle: old,advanceHeroLocomotion: advance}=await import('../target-authored-walk.js');
 assert.deepEqual(speed,{walk:185,run:296});
 for(let h=0;h<8;h++){
  for(const mode of ['walk','run']){
   const distance=cycles[mode][h], a=advance(null,0,h,1,mode);
   const opposite=advance(a,distance/2,h,1,mode);
   assert.deepEqual([opposite.frame,opposite.fraction],[4,0]);
   assert.deepEqual(advance(opposite,distance,h,1,mode),{frame:0,fraction:0,travel:distance});
   const paced=advance(a,distance*2/13,h,1,mode);
   assert.deepEqual(advance(paced,paced.travel,(h+1)%8,1,mode==='run'?'walk':'run'),paced);
   assert.ok(speed[mode]*8/distance<speed.walk*8/old[h]);
  }
 }
});

test('only run flight cels clear their sole, symmetrically and without a discontinuity',async()=>{
 const {registeredHeroPose:pose}=await import('../target-hero-pose-registration.js');
 for(const heading of Array.from({length:8},(_,i)=>i)){
  for(const frame of [0,1,2,4,5,6])assert.equal(pose({frame,fraction:.5},heading,'run').clearance,0);
  for(const frame of [3,7]){
   assert.equal(pose({frame,fraction:0},heading,'run').clearance,0);
   assert.ok(Math.abs(7-pose({frame,fraction:.5},heading,'run').clearance)<1e-9);
   assert.ok(pose({frame,fraction:1},heading,'run').clearance<1e-9);
   assert.equal(pose({frame,fraction:.5},heading,'walk').clearance,0);
  }
 }
});

test('the independent eight-way RUN atlas is tracked, distinct from WALK, and within native bounds',async()=>{
 const {heroRunAuthored:run}=await import('../target-authored-hero-run.js');
 const bytes=Buffer.from(run.source.split(',')[1],'base64');
 validateFrames('run',run.frames,72,[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]);
 assert.notEqual(run.source,heroAuthored.source);
 const poses=new Set();
 for(let d=0;d<8;d++) for(let p=0;p<8;p++){
  const key=run.frames[frameFromStride(d,{frame:p},true)].rect.join(',');
  assert.ok(!poses.has(key));
  poses.add(key);
 }
 assert.equal(poses.size,64);
});

test('locomotion registration cancels the measured run tuck and southwest walk wrap art jumps',async()=>{
 const {registeredHeroPose:pose}=await import('../target-hero-pose-registration.js');
 for(const [mode,heading,rawContact,rawFlight] of [['run',2,-154,-143],['run',4,-156,-136],['walk',7,-153,-145]]){
  const contact=pose({frame:0,fraction:0},heading,mode);
  const wrap=pose({frame:7,fraction:1},heading,mode);
  assert.ok(Math.abs(rawContact+contact.y-(rawFlight+wrap.y))<1e-8);
 }
});
