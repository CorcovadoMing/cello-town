import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {decodePng} from '../../art/next/scene-png.mjs';
import {roomEntryCloseCel,roomEntryCloseKeys} from '../target-room-entry-close-pose.js';
import {projectRoomOakPoint} from '../target-room-door-leaf.js';
import {heroRoomEntryClose} from '../target-room-entry-close-art.js';
const read=n=>fs.readFileSync(new URL('../../art/next/source/actors/'+n+'.png',import.meta.url));
test('every full character pressure cel paints an opaque hand and keeps a boot planted',()=>{
 const sheet=decodePng(read('hero-room-entry-close'));assert.equal(heroRoomEntryClose.frames.length,29);
 assert.equal(Buffer.from(heroRoomEntryClose.source.split(',')[1],'base64').compare(read('hero-room-entry-close')),0);
 const anchors=[[148,671],[161,695]], bootEdges=[];
 roomEntryCloseKeys.forEach(a=>{
  const f=heroRoomEntryClose.frames[roomEntryCloseCel('push',.5,a)];assert.equal(f.opening,a);
  const [x,y,w,h]=f.rect,[high,low]=f.palms;
  assert.ok(Math.hypot(high[0]-low[0],high[1]-low[1])>=14);
  for(let i=0;i<2;i++){
   const [px,py]=f.palms[i],wood=projectRoomOakPoint(...anchors[i],a);
   assert.ok(Math.hypot(220+1.3422*px-wood.x,790+1.3422*py-wood.y)<.015);
   const o=((y+h+Math.round(py))*sheet.width+x+f.foot+Math.round(px))*4,[r,g,b,v]=sheet.pixels.subarray(o,o+4);
   assert.ok(v>235&&r>166&&r-g>28&&g-b>14,'both distinct palms contain opaque flesh, not sleeve or alpha');
  }
  const front=Array.from({length:w},(_,i)=>i-f.foot).filter(i=>sheet.pixels[((y+h-4)*sheet.width+x+f.foot+i)*4+3]>190)[0];
  assert.ok(front<=-30&&front>=-34);bootEdges.push(front);
 });
 assert.ok(Math.max(...bootEdges)-Math.min(...bootEdges)<=2);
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


test('the west pressure profile does not morph and non-pressure cels are unchanged',()=>{
 const atlas=decodePng(read('hero-room-entry-close')),authored=decodePng(read('hero-room-two-palm-source'));
 const root=JSON.parse(fs.readFileSync(new URL('../../art/next/source/actors/hero-room-two-palm-source.json',import.meta.url)))[5];
 const [ox,oy]=root.rect;
 const regular=createHash('sha256');
 let previous=null,pixels=0;
 for(const phase of heroRoomEntryClose.frames){
  const [sx,sy,w,h]=phase.rect;
  if(phase.phase!=='press'){
   for(let y=sy;y<sy+h;y++)regular.update(atlas.pixels.subarray((y*atlas.width+sx)*4,(y*atlas.width+sx+w)*4));
   continue;
  }
  const t=Math.max(0,Math.min(1,(phase.opening-.08)/(.6-.08))),flex=2.7*t*t*(3-2*t);
  const [x0,y0]=phase.palms[0],dx=Math.round(x0-root.palms[0][0]-flex),dy=Math.round((y0-root.palms[0][1])*.25);
  if(previous)assert.ok(Math.abs(dx-previous[0])<=2&&Math.abs(dy-previous[1])<=1);
  previous=[dx,dy];
  for(let y=64;y<102;y++)for(let x=34;x<62;x++){
   const a=((sy+y+dy)*atlas.width+sx+x+dx)*4,b=((oy+y)*authored.width+ox+x)*4;
   assert.ok(atlas.pixels.subarray(a,a+4).equals(authored.pixels.subarray(b,b+4)),`cranial geometry ${phase.opening} ${x},${y}`);
   pixels++;
  }
 }
 assert.equal(pixels,21*38*28);
 assert.equal(regular.digest('hex'),'d8e0ee5fbbc21e0de97503e36cfee73d5a2fa5d4c0da31a7543a5564742ba33f');
});
