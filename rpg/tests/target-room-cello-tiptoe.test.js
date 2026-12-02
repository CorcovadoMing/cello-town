import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {decodePng} from '../../art/next/scene-png.mjs';
import {celloGestureFor,celloTiptoeApproach,celloTiptoeHeading,celloTiptoeContact,celloTiptoeCel,celloTiptoeMs} from '../target-room-cello-tiptoe.js';
import {roomCelloParts} from '../target-room-cello.js';
import {createRoomNavigation,roomObjects,roomInspectionHeading} from '../target-room.js';
const W=152,H=169;
const read=n=>decodePng(fs.readFileSync(new URL('../../art/next/source/actors/hero-room-cello-'+n+'.png',import.meta.url)));
const alpha=(im,f,x,y)=>im.pixels[(y*im.width+f*W+x)*4+3];
test('rear gesture plants, lifts, reaches, lowers and ends with neutral, without replacing the side approach',()=>{
 assert.equal(celloTiptoeHeading,4);
 assert.equal(celloTiptoeMs,750);
 assert.deepEqual([-1,0,57,58,173,291,465,595,695,750].map(celloTiptoeCel),[-1,0,0,1,2,3,4,5,0,-1]);
 const approaches=roomObjects.find(o=>o.id==='cello').approach;
 assert.notDeepEqual(approaches,celloTiptoeApproach);
 assert.equal(roomInspectionHeading('cello',{...approaches,heading:2}),2);
 const path=createRoomNavigation().findPath({x:900,y:891},celloTiptoeApproach);
 assert.deepEqual(path.at(-1),celloTiptoeApproach);
});
test('independently registered boots lift at the heels but retain their toe floor line, and the case follows shoulder weight',()=>{
 const body=read('rear-body'),caseRig=read('rear-case-rig'),composite=read('tiptoe');
 const measured=(im,frame)=>{
  let top=H,floor=-1,load=0,fx=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(alpha(im,frame,x,y)>145){
   top=Math.min(y,top);floor=Math.max(floor,y);
   if(y>=165){load++;fx+=x;}
  }
  return {top,floor,load,footCenter:fx/load};
 };
 const faces=Array.from({length:6},(_,i)=>measured(body,i));
 assert.deepEqual(faces.map(f=>f.floor),[167,167,167,167,167,167]);
 assert.deepEqual(faces.map(f=>f.top),[38,40,36,32,36,39]);
 const canonical=decodePng(fs.readFileSync(new URL('../../art/next/source/actors/hero-strap-body-n.png',import.meta.url)));
 const sample=(im,f,x,y)=>im.pixels.subarray((y*im.width+f*W+x)*4,(y*im.width+f*W+x+1)*4);
 for(const [f,[dx,dy]] of [[0,0],[0,2],[0,-2],[1,-6],[0,-2],[0,1]].entries()){
  for(let y=40;y<77;y++)for(let x=35;x<108;x++)
   assert.deepEqual(sample(body,f,x+dx,y+dy),sample(canonical,0,x,y));
 }
 assert.ok(faces.every(f=>Math.abs(f.footCenter-76.5)<2));
 assert.ok(faces[3].load<faces[0].load*.75&&faces[3].load<faces[1].load*.72,'less floor contact when heels are visibly raised');
 assert.deepEqual([0,1,2,3,4,5].map(f=>measured(caseRig,f).top),[19,21,17,13,17,20]);
 // The near hair stays in front of the forearm; the exposed palm farther
 // out remains byte-identical to its accepted native contact art.
 assert.ok(alpha(canonical,0,110,79)>=250);
 assert.ok(sample(canonical,0,110,79).subarray(0,3).every((n,k)=>Math.abs(n-sample(body,3,111,73)[k])<=3));
 const palm=createHash('sha256');
 for(let y=60;y<69;y++)for(let x=118;x<128;x++)palm.update(sample(body,3,x,y));
 assert.equal(palm.digest('hex'),'6fb3e489c3f8cea78e604bf6801efe066604edec05cbbf7f5619cbd207ae44c8');
 const linen=(f,x,y)=>{const [r,g,b,a]=sample(composite,f,x,y);return a>210&&r>180&&g>150&&r>g&&g>b;};
 for(const [f,x,y] of [[2,115,87],[3,120,70],[3,119,77],[3,119,82],[4,115,87]])
  assert.ok(linen(f,x,y),'the bent sleeve remains readable between lift, touch, and return');
 for(const f of [0,1,5])assert.equal(alpha(composite,f,119,77),0,'the sleeve does not remain outside the hair after lowering');
 assert.equal(alpha(caseRig,3,120,64),0,'the case does not hide palm contact');
 assert.ok(alpha(composite,3,120,64)>145);
 const stance=celloTiptoeApproach,z=1.17+(stance.y-650)*.00123;
 const point={x:stance.x+(120.5-W/2)*z,y:stance.y+(64.5-H)*z};
 assert.ok(Math.hypot(point.x-celloTiptoeContact.x,point.y-celloTiptoeContact.y)<1);
 const at=roomCelloParts.find(p=>p.id==='body-and-tailpiece');
 assert.ok(at.outline.reduce((hit,p,i,all)=>{const q=all.at(i-1);return ((p.y>point.y)!==(q.y>point.y)&&point.x<(q.x-p.x)*(point.y-p.y)/(q.y-p.y)+p.x)?!hit:hit;},false));
});

test('the actual front aisle is the only rear-selection zone; side remains the default',()=>{
 for(const point of [{x:1390,y:850},{x:1350,y:858},{x:1400,y:811},celloTiptoeApproach]){
  assert.equal(celloGestureFor(point),'rear');
  assert.ok(createRoomNavigation().findPath(point,celloTiptoeApproach));
 }
 for(const point of [null,{x:900,y:891},{x:1300,y:814},{x:1420,y:811},{x:1466,y:818},{x:1361.98,y:750.07},{x:1390,y:920}]){
  assert.equal(celloGestureFor(point),'side');
 }
});
