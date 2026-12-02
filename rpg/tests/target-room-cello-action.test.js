import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {celloReachContact,celloReachCel,celloReachMs} from '../target-room-cello-action.js';
import {roomCelloParts} from '../target-room-cello.js';
import {roomObjects} from '../target-room.js';
import {heroRoomCelloReach} from '../target-room-cello-reach-art.js';

test('the room hand follows the existing near cello rim for 160 ms and returns to rest before the note',()=>{
 assert.equal(celloReachMs,708);
 assert.deepEqual([-1,0,80,160,230,307,465,470,600,675,708].map(celloReachCel),[-1,0,1,2,3,4,4,3,1,0,-1]);
 const [{approach}]=roomObjects.filter(o=>o.id==='cello');
 const [,,w,h]=heroRoomCelloReach.frames[4].rect,z=1.17+(approach.y-650)*.00123;
 const drawn={x:approach.x+(122-w/2)*z,y:approach.y+(70.9-h)*z};
 assert.ok(Math.hypot(drawn.x-celloReachContact.x,drawn.y-celloReachContact.y)<1);
 const at=roomCelloParts.find(p=>p.id==='body-and-tailpiece');
 const inside=at.outline.reduce((hit,p,i,all)=>{const q=all.at(i-1),y=drawn.y;return ((p.y>y)!==(q.y>y)&&drawn.x<(q.x-p.x)*(y-p.y)/(q.y-p.y)+p.x)?!hit:hit;},false);
 assert.ok(inside,'the held palm is on the painted cello body, not the stand or cloth');
});

test('cello reach neutral is canonical while the full lower body and planted boots stay byte-exact',()=>{
 const read=n=>decodePng(fs.readFileSync(new URL('../../art/next/source/actors/'+n+'.png',import.meta.url)));
 const atlas=read('hero-room-cello-reach'),original=read('hero-idle-strap-n');
 for(let y=0;y<169;y++){
  const a=y*atlas.width*4,b=y*original.width*4;
  assert.ok(atlas.pixels.subarray(a,a+152*4).equals(original.pixels.subarray(b,b+152*4)));
  const width=y>=118?152:105;
  for(let k=1;k<5;k++)assert.ok(atlas.pixels.subarray(a,a+width*4).equals(atlas.pixels.subarray(a+k*152*4,a+(k*152+width)*4)));
 }
});

test('all four reach cels have real hand color at their keyed tips and retain rim contact',()=>{
 const atlas=decodePng(fs.readFileSync(new URL('../../art/next/source/actors/hero-room-cello-reach.png',import.meta.url)));
 const tracked=decodePng(Buffer.from(heroRoomCelloReach.source.split(',')[1],'base64'));
 assert.ok(atlas.pixels.equals(tracked.pixels));
 const isSkin=([r,g,b,a])=>a>170&&r-g>=36&&g-b>=26;
 const at=(k,x,y)=>atlas.pixels.subarray((y*atlas.width+k*152+x)*4,(y*atlas.width+k*152+x)*4+4);
 for(const [k,x,y] of [[1,120,96],[2,123,85],[3,123,76],[4,122,72]]){
  assert.ok(isSkin(at(k,x,y)),'an actual rounded knuckle pad for cel '+k);
  let count=0;
  for(let dx=-5;dx<=5;dx++)for(let dy=-1;dy<10;dy++)if(isSkin(at(k,x+dx,y+dy)))count++;
  assert.ok(count>=19,'rounded palm and thumb in cel '+k);
 }
 assert.ok(at(4,122,71)[3]>170,'the rounded pad reaches the original rim contact');
 for(let y=69;y<76;y++)for(let x=126;x<131;x++)assert.equal(at(4,x,y)[3],0,'no fingertip spur extends into the visible cello');
});
