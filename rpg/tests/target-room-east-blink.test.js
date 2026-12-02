import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroRoomEastBlink} from '../target-room-east-blink-art.js';
import {heroAuthored} from '../target-authored-actor-assets.js';
import {heroRunAuthored} from '../target-authored-hero-run.js';
const decode=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
const meta=JSON.parse(readFileSync(new URL('../../art/next/source/actors/hero-identity-east-motion.json',import.meta.url)));
test('native east blink alternatives only edit eyelid material, preserving every other registered pixel',()=>{
 const a=decode(heroAuthored),b=decode(heroRunAuthored),art=decode(heroRoomEastBlink);
 const originals=[[a,heroAuthored.frames[2],[-32,-19]],[b,heroRunAuthored.frames[2],[-32,-19]],
   ...['walk','run'].flatMap(mode=>meta.poses[mode].map(({headOffset},i)=>
   [mode==='walk'?a:b,(mode==='walk'?heroAuthored:heroRunAuthored).frames[(i+1)*8+2],headOffset]))];
 const at=(im,x,y)=>(y*im.width+x)*4;
 assert.equal(heroRoomEastBlink.frames.length,36);
 for(const [index,f] of heroRoomEastBlink.frames.entries()){
  const [src,{rect:[sx,sy,w,h],foot},[dx,dy]]=originals[index>>1];
  const [x,y]=f.rect;
  assert.deepEqual(f.rect.slice(2),[w,h]);assert.equal(f.foot,foot);
  let changed=0;
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const p=at(src,sx+u,sy+v),q=at(art,x+u,y+v);
   assert.equal(src.pixels[p+3],art.pixels[q+3]);
   if(!src.pixels.subarray(p,p+3).equals(art.pixels.subarray(q,q+3))){
    assert.ok(u>=99+dx&&u<=109+dx&&v>=74+dy&&v<=83+dy);changed++;
   }
  }
  assert.ok(changed>=16&&changed<=110);
 }
});
