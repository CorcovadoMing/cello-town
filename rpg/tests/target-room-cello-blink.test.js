import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {createHeroBlink} from '../target-hero-blink.js';
import {heroRoomCelloBlink} from '../target-room-cello-blink-art.js';
test('pause, act or move without resetting the absolute blink cadence; respect motion and visibility',()=>{
 const sample=createHeroBlink({initial:3200,minGap:3900,spread:0});
 assert.deepEqual([0,3199,3200,3238,3303,3351,7251,7300].map(t=>sample(t)),[-1,-1,0,1,0,-1,0,1]);
 assert.equal(sample(7300,{reduced:true}),-1);
 assert.equal(sample(7300,{hidden:true}),-1);
 assert.equal(sample(7300),1);
});
test('every blink is a complete registered pose; eye RGB alone differs from the live open pose',()=>{
 const old=decodePng(readFileSync(new URL('../../art/next/source/actors/hero-room-cello-reach.png',import.meta.url)));
 const newImage=decodePng(Buffer.from(heroRoomCelloBlink.source.split(',')[1],'base64'));
 const offsets=[[0,0],[0,0],[5,1],[5,1],[1,1]];
 const px=(im,x,y)=>(y*im.width+x)*4;
 assert.equal(heroRoomCelloBlink.frames.length,10);
 for(const [i,frame] of heroRoomCelloBlink.frames.entries()){
  const [ox,oy,w,h]=frame.rect,f=i>>1,[dx,dy]=offsets[f];
  assert.deepEqual([ox,oy,w,h,frame.foot],[f*152,(i%2)*169,152,169,76]);
  let changed=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const a=px(old,ox+x,y),b=px(newImage,ox+x,oy+y);
   assert.equal(old.pixels[a+3],newImage.pixels[b+3]);
   if(old.pixels.subarray(a,a+3).equals(newImage.pixels.subarray(b,b+3)))continue;
   assert.ok(x>=99+dx&&x<=109+dx&&y>=74+dy&&y<=83+dy);changed++;
  }
  assert.ok(changed>=16&&changed<=110);
 }
});
