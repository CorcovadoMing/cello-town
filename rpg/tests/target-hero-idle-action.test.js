import test from 'node:test';
import assert from 'node:assert/strict';
import {createHeroStrapIdle,strapFrameAt,strapHoldMs,strapDuration} from '../target-hero-idle-action.js';

test('an uninterrupted wait plays one complete strap gesture then cools down',()=>{
 const idle=createHeroStrapIdle({delay:1500,cooldown:2500});
 const opts={eligible:true,heading:1};
 for(let t=0;t<1500;t+=200)assert.equal(idle.sample(t,opts),null);
 let time=1500;
 for(let i=0;i<strapHoldMs.length;i++){
  assert.deepEqual(idle.sample(time,opts),{key:'strap:'+i,action:'strap',frame:i});
  time+=strapHoldMs[i];
 }
 assert.equal(time,1500+strapDuration);
 assert.equal(idle.sample(time,opts),null);
 assert.equal(idle.sample(time+100,opts),null);
});
test('navigation, wrong heading, hidden tab, and reduced-motion immediately stop the whole action',()=>{
 const idle=createHeroStrapIdle({delay:3,maxTick:500});
 const opts={eligible:true,heading:1};
 idle.sample(0,opts);assert.equal(idle.sample(5,opts).frame,0);
 assert.equal(idle.sample(6,{eligible:false,heading:1}),null);
 assert.equal(idle.sample(7,opts),null);
 assert.equal(idle.sample(9,{eligible:true,heading:6}),null);
 assert.equal(idle.sample(10,opts),null);
 assert.equal(idle.sample(1010,opts),null);
 assert.equal(strapFrameAt(-1),-1);assert.equal(strapFrameAt(strapDuration),-1);
});

test('all six registered strap cels share the exact standing origin, size and foot pivot',async()=>{
 const {heroStrapAuthored:atlas}=await import('../target-authored-hero-strap.js');
 const {validateFrames}=await import('../../art/next/actor-sprites.mjs');
 const bytes=Buffer.from(atlas.source.split(',')[1],'base64');
 validateFrames('hero strap',atlas.frames,6,[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]);
 assert.deepEqual(atlas.frames.map(f=>[...f.rect.slice(1),f.foot]),Array(6).fill([0,152,169,76]));
});
