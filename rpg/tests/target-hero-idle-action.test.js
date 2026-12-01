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

test('a movement request during the grip displays held, release and settle cels before handing back input',()=>{
 const idle=createHeroStrapIdle({delay:0});
 idle.sample(0,{eligible:true,heading:1});
 assert.equal(idle.sample(560,{eligible:true,heading:1}).frame,3);
 const release=(time,requested=true)=>idle.recover(time,{requested});
 assert.deepEqual(release(570),{key:'strap:3',action:'strap',frame:3,releasing:true});
 assert.equal(release(610).frame,3);
 assert.equal(release(620).frame,4);
 // A second route or a key release must not restart/shorten recovery.
 assert.equal(release(680,false).frame,4);
 assert.equal(release(710).frame,5);
 assert.equal(release(767).frame,5);
 assert.equal(release(768),null);
 assert.equal(idle.active(),false);
});

test('interruption on reach reverses the existing cels and reduced motion goes immediately',()=>{
 const idle=createHeroStrapIdle({delay:0});
 idle.sample(0,{eligible:true,heading:1});
 assert.equal(idle.sample(380,{eligible:true,heading:1}).frame,2);
 assert.equal(idle.recover(400,{requested:true}).frame,2);
 assert.equal(idle.recover(550,{requested:true}).frame,1); // skipped render can't skip the next visual cel
 assert.equal(idle.recover(610,{requested:true}).frame,0);
 assert.equal(idle.recover(620,{requested:true,snap:true}),null);
 assert.equal(idle.active(),false);
});

test('after a suspended tick, obsolete holding artwork does not block fresh movement',()=>{
 const idle=createHeroStrapIdle({delay:0});
 idle.sample(0,{eligible:true,heading:1});
 idle.sample(560,{eligible:true,heading:1});
 assert.equal(idle.recover(1500,{requested:true}),null);
 assert.equal(idle.active(),false);
});
