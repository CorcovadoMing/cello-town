import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decodePng} from '../../art/next/scene-png.mjs';
import {createDirectionalBlinkBank} from '../target-hero-blink.js';
import {heroSWNeutralBlink} from '../target-sw-neutral-blink-art.js';
import {heroAuthored} from '../target-authored-actor-assets.js';
import {heroRunAuthored} from '../target-authored-hero-run.js';
const decode=art=>decodePng(Buffer.from(art.source.split(',')[1],'base64'));
test('both Southwest neutral alternatives match accepted complete pose outside the eyelids',()=>{
 const base=[decode(heroAuthored),decode(heroRunAuthored)],packed=decode(heroSWNeutralBlink);
 assert.equal(heroSWNeutralBlink.frames.length,4);
 for(const [i,f] of heroSWNeutralBlink.frames.entries()){
  const orig=[heroAuthored,heroRunAuthored][i>>1].frames[7],im=base[i>>1];
  const [sx,sy,w,h]=orig.rect,[x,y]=f.rect;
  assert.deepEqual(f.rect,[0,h*i,w,h]);assert.equal(f.foot,orig.foot);
  let left=0,right=0;
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const a=((sy+v)*im.width+sx+u)*4,b=((y+v)*packed.width+x+u)*4;
   assert.equal(im.pixels[a+3],packed.pixels[b+3]);
   if(im.pixels.subarray(a,a+3).equals(packed.pixels.subarray(b,b+3)))continue;
   assert.ok(v>=54&&v<=66);
   if(u>=16&&u<=25)left++;else{assert.ok(u>=35&&u<=45);right++;}
  }
  assert.ok(left>30&&right>11);
 }
});
test('Southwest uses one lazy bank across scenes and never replaces any gait frame',async()=>{
 let count=0;const b=createDirectionalBlinkBank(7,()=>{count++;return heroSWNeutralBlink.frames;},{neutralOnly:true});
 await Promise.all([b.warm(),b.warm()]);assert.equal(count,1);
 assert.equal(b.supports(true),false);
 assert.equal(b.pose(7,'walk',false,0),heroSWNeutralBlink.frames[0]);
 assert.equal(b.pose(7,'run',false,1),heroSWNeutralBlink.frames[3]);
 for(const mode of ['walk','run'])for(let k=15;k<=71;k+=8)assert.equal(b.pose(k,mode,true,1),null);
});
