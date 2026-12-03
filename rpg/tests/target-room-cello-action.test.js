import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {celloReachContact,celloReachCel,celloReachMs,celloFirstContactCel,celloFirstContactMs,celloReleaseCel} from '../target-room-cello-action.js';
import {celloTiptoeCel} from '../target-room-cello-tiptoe.js';
import {roomCelloParts} from '../target-room-cello.js';
import {roomObjects} from '../target-room.js';
import {heroRoomCelloReach} from '../target-room-cello-reach-art.js';

const read=n=>decodePng(fs.readFileSync(new URL('../../art/next/source/actors/'+n+'.png',import.meta.url)));
const W=152,H=169;
const sample=(im,f,x,y)=>im.pixels.subarray((y*im.width+f*W+x)*4,(y*im.width+f*W+x+1)*4);
const texel=(im,f,x,y)=>sample(im,f,x,y)[3];

test('the side approach provides registered anticipation, contact and separate release artwork',()=>{
 assert.equal(celloReachMs,771);
 assert.deepEqual([-1,0,55,179,180,325,326,490,491,628,629,715,716,770,771].map(celloReachCel),[-1,0,1,1,2,2,3,3,4,4,1,1,0,0,-1]);
 const [{approach}]=roomObjects.filter(o=>o.id==='cello');
 const [,,w,h]=heroRoomCelloReach.frames[3].rect,z=1.17+(approach.y-650)*.00123;
 const body=read('hero-room-cello-full-body');
 assert.ok(texel(body,3,135,95)>145,'the foremost raised palm is a drawn pixel, not a guessed point');
 const drawn={x:approach.x+(135.5-w/2)*z,y:approach.y+(95.5-h)*z};
 assert.ok(Math.hypot(drawn.x-celloReachContact.x,drawn.y-celloReachContact.y)<1.35);
 const at=roomCelloParts.find(p=>p.id==='body-and-tailpiece');
 const inside=at.outline.reduce((hit,p,i,all)=>{const q=all.at(i-1),y=drawn.y;return ((p.y>y)!==(q.y>y)&&drawn.x<(q.x-p.x)*(y-p.y)/(q.y-p.y)+p.x)?!hit:hit;},false);
 assert.ok(inside,'the held palm is on the painted cello body, not the stand or cloth');
});

test('full-size keys keep the same heroine identity and animate her clothes, boots, and independent case',()=>{
 const body=read('hero-room-cello-full-body'),caseRig=read('hero-room-cello-case-rig'),merged=read('hero-room-cello-reach'),original=read('hero-strap-body-e');
 assert.deepEqual([body.width,body.height],[W*5,H]);
 const varied=(im,i,j,top,bottom)=>{let n=0;for(let y=top;y<bottom;y++)for(let x=0;x<W;x++)if(!sample(im,i,x,y).equals(sample(im,j,x,y)))n++;return n;};
 for(let frame=0;frame<5;frame++){
  const feet=[];
  for(let y=158;y<H;y++)for(let x=0;x<W;x++)if(texel(body,frame,x,y)>145)feet.push([x,y]);
  assert.ok(Math.max(...feet.map(([,y])=>y))>=166&&Math.max(...feet.map(([,y])=>y))<=168);
  const left=Math.min(...feet.map(([x])=>x)),right=Math.max(...feet.map(([x])=>x));
  assert.ok(Math.abs((left+right)/2-87)<2.25);
  // The held head has the same eye, bow and bangs registered to her shoulder,
  // while the complete torso and boots genuinely change during the motion.
  const [dx,dy]=[[0,0],[0,0],[5,1],[5,1],[1,1]][frame];
  for(let y=30;y<86;y++)for(let x=63;x<121;x++)
   assert.deepEqual(sample(body,frame,x+dx,y+dy),sample(original,0,x,y));
  for(const [start,end] of [[99,134],[139,169]]){
   let changed=0;
   for(let y=start;y<end;y++)for(let x=0;x<W;x++)if(!sample(body,frame,x,y).equals(sample(original,0,x,y)))changed++;
   if(frame===0)assert.equal(changed,0);else assert.ok(changed>225);
   if(frame>0)assert.ok(varied(body,frame,0,start,end)>90);
  }
  assert.equal(texel(body,frame,52,130),0);
  assert.ok(texel(caseRig,frame,52,130)>145);
  assert.deepEqual(sample(merged,frame,52,130),sample(caseRig,frame,52,130));
 }
 assert.ok(varied(caseRig,3,0,20,150)>500,'the independent case responds to the shoulder weight shift');
});

test('both live dialogue approaches hold the first registered palm and release through standing art',()=>{
 assert.equal(celloReachCel(celloFirstContactMs.side-1),2);
 assert.equal(celloReachCel(celloFirstContactMs.side),celloFirstContactCel);
 assert.equal(celloTiptoeCel(celloFirstContactMs.rear-1),2);
 assert.equal(celloTiptoeCel(celloFirstContactMs.rear),celloFirstContactCel);
 assert.deepEqual([0,137,138,224,225,279,280].map(t=>celloReleaseCel('side',t)),[4,4,1,1,0,0,-1]);
 assert.deepEqual([0,129,130,229,230,284,285].map(t=>celloReleaseCel('rear',t)),[4,4,5,5,0,0,-1]);
});

test('a pre-contact cello cancellation returns from the exact lifted pose using whole planted keys',async()=>{
 const {celloAbortCel}=await import('../target-room-cello-action.js');
 assert.deepEqual([0,25,26,68,69,103,104].map(t=>celloAbortCel(2,t)),[2,2,1,1,0,0,-1]);
 assert.deepEqual([0,30,31,64,65].map(t=>celloAbortCel(1,t)),[1,1,0,0,-1]);
 // Already-neutral or post-contact poses keep their previous behavior.
 assert.equal(celloAbortCel(0,10),-1);
 assert.equal(celloAbortCel(3,10),-1);
 assert.equal(celloAbortCel(2,NaN),-1);
});

test('the contact preview begins on first rendered contact and can be interrupted without opening information',async()=>{
 const {celloContactPreviewReady,celloUnobscuredContactMs,celloAbortCel}=await import('../target-room-cello-action.js');
 assert.equal(celloUnobscuredContactMs,140);
 assert.equal(celloContactPreviewReady(null,600),false);
 assert.equal(celloContactPreviewReady(600,600),false);
 assert.equal(celloContactPreviewReady(600,739),false);
 assert.equal(celloContactPreviewReady(600,740),true);
 assert.deepEqual([0,21,22,47,48,90,91,125,126].map(t=>celloAbortCel(3,t,true)),[3,3,2,2,1,1,0,0,-1]);
 assert.equal(celloAbortCel(3,0,false),-1);
});
