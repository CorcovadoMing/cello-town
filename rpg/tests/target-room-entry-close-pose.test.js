import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {roomEntryCloseCel,roomEntryCloseKeys} from '../target-room-entry-close-pose.js';
import {heroRoomEntryClose} from '../target-room-entry-close-art.js';
const read=n=>fs.readFileSync(new URL('../../art/next/source/actors/'+n+'.png',import.meta.url));
test('every full character pressure cel paints an opaque hand and keeps a boot planted',()=>{
 const sheet=decodePng(read('hero-room-entry-close'));assert.equal(heroRoomEntryClose.frames.length,29);
 roomEntryCloseKeys.forEach((a,i)=>{
  const f=heroRoomEntryClose.frames[roomEntryCloseCel('push',.5,a)];assert.equal(f.opening,a);
  const [x,y,w,h]=f.rect,[px,py]=f.palm,o=(Math.round(y+h+py)*sheet.width+x+f.foot+Math.round(px))*4,[r,g,b,v]=sheet.pixels.subarray(o,o+4);
  assert.ok(v>235&&r>198&&r-g>35&&g-b>14);
  const foot=(sheet.width*(y+h-3)+x+f.foot+2)*4;
  assert.ok(sheet.pixels[foot+3]>190);
 });
});
test('the first/last open-eye west cels are byte-exact original complete body and case',()=>{
 const sheet=decodePng(read('hero-room-entry-close')),standing=JSON.parse(fs.readFileSync(new URL('../../art/next/source/actors/hero-walk-remade.json',import.meta.url)))[6],original=decodePng(read('hero-walk-remade'));
 assert.equal(roomEntryCloseCel('reach',0,.5),0);assert.equal(roomEntryCloseCel('release',1,0),28);assert.equal(roomEntryCloseCel('faceRoom',.9,0),-1);
 const [ox,oy,w,h]=standing.rect;
 for(const key of [0,28]){
  const f=heroRoomEntryClose.frames[key],[sx,sy,,sh]=f.rect,dx=f.foot-standing.foot;
  for(let row=0;row<h;row++){const a=(original.width*(oy+row)+ox)*4,b=(sheet.width*(sy+sh-h+row)+sx+dx)*4;
   assert.equal(original.pixels.subarray(a,a+w*4).compare(sheet.pixels.subarray(b,b+w*4)),0);}
 }
});
