import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decodePng} from '../../art/next/scene-png.mjs';
import {createDirectionalBlinkBank} from '../target-hero-blink.js';
import {heroSENeutralBlink} from '../target-se-neutral-blink-art.js';
import {heroAuthored} from '../target-authored-actor-assets.js';
import {heroRunAuthored} from '../target-authored-hero-run.js';
const decode=art=>decodePng(Buffer.from(art.source.split(',')[1],'base64'));
test('both Southeast neutral alternatives match accepted complete pose outside the eyelids',()=>{
 const base=[decode(heroAuthored),decode(heroRunAuthored)],packed=decode(heroSENeutralBlink);
 assert.equal(heroSENeutralBlink.frames.length,4);
 for(const [i,f] of heroSENeutralBlink.frames.entries()){
  const orig=[heroAuthored,heroRunAuthored][i>>1].frames[1],im=base[i>>1];
  const [sx,sy,w,h]=orig.rect,[x,y]=f.rect;
  assert.deepEqual(f.rect,[0,h*i,w,h]);assert.equal(f.foot,orig.foot);
  let left=0,right=0;
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const a=((sy+v)*im.width+sx+u)*4,b=((y+v)*packed.width+x+u)*4;
   assert.equal(im.pixels[a+3],packed.pixels[b+3]);
   if(im.pixels.subarray(a,a+3).equals(packed.pixels.subarray(b,b+3)))continue;
   assert.ok(v>=54&&v<=64);
   if(u>=51&&u<=63)left++;else{assert.ok(u>=71&&u<=79);right++;}
  }
  assert.ok(left>30&&right>11);
 }
});
test('Southeast uses one lazy bank across scenes and never replaces any gait frame',async()=>{
 let count=0;const b=createDirectionalBlinkBank(1,()=>{count++;return heroSENeutralBlink.frames;},{neutralOnly:true});
 await Promise.all([b.warm(),b.warm()]);assert.equal(count,1);
 assert.equal(b.supports(true),false);
 assert.equal(b.pose(1,'walk',false,0),heroSENeutralBlink.frames[0]);
 assert.equal(b.pose(1,'run',false,1),heroSENeutralBlink.frames[3]);
 for(const mode of ['walk','run'])for(let k=9;k<=65;k+=8)assert.equal(b.pose(k,mode,true,1),null);
});
