import test from 'node:test';
import assert from 'node:assert/strict';
import {projectExitRing,doorReachTarget,exitReachStance,roomExitReachCel} from '../target-room-exit-reach.js';
test('ring projection follows the real hinge at clamped staged use',()=>{
 assert.deepEqual(projectExitRing(0),{x:108,y:592});
 assert.ok(Math.abs(projectExitRing(.5).x-140.3)<2.5);
 assert.ok(Math.abs(projectExitRing(.5).y-594.7)<3);
 assert.deepEqual(exitReachStance,{x:176,y:785});
 assert.ok(doorReachTarget(0).y<-140);
});
test('idle and cross are normal motion; whole reach/hold/recovery are bounded',()=>{
 assert.equal(roomExitReachCel('approach',.44),-1);
 assert.equal(roomExitReachCel('reach',0),0);
 assert.equal(roomExitReachCel('reach',1),4);
 assert.equal(roomExitReachCel('pull',1),14);
 assert.equal(roomExitReachCel('lower',1),18);
 assert.equal(roomExitReachCel('cross',.5),-1);
});
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {exitPullFootRoot} from '../target-room-exit-action.js';
import {gripOpenings} from '../target-room-exit-reach.js';
import {heroRoomExitReach} from '../target-room-exit-reach-art.js';
test('every whole grip cel places opaque painted fingers at the projected black ring',()=>{
 const bytes=Buffer.from(heroRoomExitReach.source.split(',')[1],'base64');
 const art=decodePng(bytes),cels=heroRoomExitReach.frames;
 assert.equal(cels.length,19);
 assert.equal(bytes.compare(fs.readFileSync(new URL('../../art/next/source/actors/hero-room-exit-reach.png',import.meta.url))),0);
 for(const [j,p] of gripOpenings.entries()){
  const key=cels[j+4],[x,y,w,h]=key.rect, expected=doorReachTarget(p,exitPullFootRoot(p));
  assert.ok(Math.hypot(key.palm[0]-expected.x,key.palm[1]-expected.y)<.015);
  const mx=Math.round(x+key.foot+key.palm[0]),my=Math.round(y+h+key.palm[1]),o=(my*art.width+mx)*4;
  assert.ok(art.pixels[o+3]>=246&&art.pixels[o]>art.pixels[o+1]+50);
  // World actor foot is fixed by the controller. The painted support point
  // transfers to the rear boot when the lead foot actually lifts.
  assert.equal(key.toe[1],-1);
  if(j<=3)assert.ok(key.toe[0]>=-10&&key.toe[0]<=-3);
  else if(j+4===11||j+4===12)assert.ok(key.toe[0]>=7&&key.toe[0]<=25);
  else assert.ok(key.toe[0]>=-6&&key.toe[0]<=-2);
  assert.equal(key.foot,70);
  const toe=( (y+h-2)*art.width+x+key.foot+key.toe[0])*4;
  assert.ok(art.pixels[toe+3]>150,'painted toe on common registered contact');
  for(let dx=0;dx<w;dx++)assert.ok(art.pixels[((y+h-1)*art.width+x+dx)*4+3]<=60,'last row has only the natural antialias fringe');
 }
});

test('complete regenerated pull shows rear landing and a planted-foot transfer rather than a rigid slide',()=>{
 const art=decodePng(Buffer.from(heroRoomExitReach.source.split(',')[1],'base64'));
 const opaque=(i,x,y)=>{
  const [sx,sy]=heroRoomExitReach.frames[i].rect;
  return art.pixels[((sy+y)*art.width+sx+x)*4+3]>150;
 };
 // The real early planted toe has a narrow silhouette, not an upward
 // translation of an entire flat-soled sprite.
 const row=(i,y)=>Array.from({length:148},(_,x)=>x).filter(x=>opaque(i,x,y));
 for(const i of [4,5,6,7]){
  const toe=row(i,180),raised=row(i,176);
  assert.ok(toe.length>=4&&toe.length<=9,'narrow toe contact');
  assert.ok(raised.some(x=>x>toe.at(-1)+5&&!opaque(i,x,180)),'heel visibly elevated behind the toe');
 }
 assert.ok(row(8,180).length>=15,'lead heel is lowered during swing');
 assert.ok(row(14,180).length>=24,'both heels settle after transfer');
 // Before the rear landing, the right boot is lifted above the ground row.
 assert.ok(!Array.from({length:34},(_,k)=>k+84).some(x=>opaque(9,x,178)));
 assert.ok(Array.from({length:20},(_,k)=>k+90).some(x=>opaque(10,x,178)));
 // The opposite boot now lifts, then returns to carrying support.
 assert.ok(!opaque(11,66,180)&&opaque(11,88,180));
 assert.ok(!opaque(12,66,180)&&opaque(12,78,180));
 assert.ok(opaque(13,66,180)&&opaque(14,66,180));
});