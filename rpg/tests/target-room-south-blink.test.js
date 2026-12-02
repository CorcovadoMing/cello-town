import {createDirectionalBlinkBank} from "../target-hero-blink.js";

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroRoomSouthBlink} from '../target-room-south-blink-art.js';
import {heroAuthored} from '../target-authored-actor-assets.js';
import {heroRunAuthored} from '../target-authored-hero-run.js';
const decode=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
const meta=JSON.parse(readFileSync(new URL('../../art/next/source/actors/hero-identity-south-motion.json',import.meta.url)));
test('native south blink alternatives only edit eyelid material, preserving every other registered pixel',()=>{
 const a=decode(heroAuthored),b=decode(heroRunAuthored),art=decode(heroRoomSouthBlink);
 const originals=[[a,heroAuthored.frames[0],[-37,-19]],[b,heroRunAuthored.frames[0],[-37,-19]],
   ...['walk','run'].flatMap(mode=>meta.poses[mode].map(({headOffset},i)=>
   [mode==='walk'?a:b,(mode==='walk'?heroAuthored:heroRunAuthored).frames[(i+1)*8],headOffset]))];
 const at=(im,x,y)=>(y*im.width+x)*4;
 assert.equal(heroRoomSouthBlink.frames.length,36);
 for(const [index,f] of heroRoomSouthBlink.frames.entries()){
  const [src,{rect:[sx,sy,w,h],foot},[dx,dy]]=originals[index>>1];
  const [x,y]=f.rect;
  assert.deepEqual(f.rect.slice(2),[w,h]);assert.equal(f.foot,foot);
  let left=0,right=0;
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){
   const p=at(src,sx+u,sy+v),q=at(art,x+u,y+v);
   assert.equal(src.pixels[p+3],art.pixels[q+3]);
   if(!src.pixels.subarray(p,p+3).equals(art.pixels.subarray(q,q+3))){
    assert.ok(v>=74+dy&&v<=84+dy);
    if(u>=61+dx&&u<=74+dx)left++;else{assert.ok(u>=84+dx&&u<=95+dx);right++;}
   }
  }
  assert.ok(left>=16&&right>=16&&left<=150&&right<=150);
 }
});

test('South shares one promise only for valid front-facing gait indices',async()=>{
 const frames=Array.from({length:36},(_,i)=>i);
 let loads=0; const b=createDirectionalBlinkBank(0,()=>{loads++;return frames;});
 await Promise.all([b.warm(),b.warm()]);
 assert.equal(loads,1);
 assert.equal(b.pose(0,'walk',false,1),1);
 assert.equal(b.pose(8,'walk',true,0),4);
 assert.equal(b.pose(64,'run',true,1),35);
 assert.equal(b.pose(10,'walk',true,0),null);
 assert.equal(b.pose(0,'walk',true,1),null);
});
