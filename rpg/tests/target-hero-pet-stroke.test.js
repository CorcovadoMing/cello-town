import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {heroPetStrokeAt,heroPetStrokePlan,heroPetStrokeWithdrawal,catBackPetPose,petStrokeSockets} from '../target-hero-pet-stroke.js';
import {heroPetApproach,createHeroPetContact,petWalkStandHold,contactHold} from '../target-hero-pet-contact.js';
import {outdoorActorScale} from '../target-authored-walk.js';
import {idleDisplacement} from '../target-actor-idle.js';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroPetStroke} from '../target-authored-hero-pet-stroke.js';
const nav={isWalkable:()=>true,lineClear:()=>true};
const cat={x:737,y:555,heading:1,walking:false};
test('original forehand glides from forehead, down over the back, and lifts at the root; outdoor and room projections agree',()=>{
 for(const scale of [outdoorActorScale,y=>Math.max(.9,Math.min(1.63,1.17+(y-650)*.00123))]){
  const hero=heroPetApproach(cat,nav,scale),plan=heroPetStrokePlan(hero,cat,scale);
  assert.ok(plan);
  const marks=plan.slice(0,7);
  assert.ok(marks.every(m=>m.error<=3&&m.contact));
  assert.ok(marks.slice(1).every((m,i)=>m.hand.x<marks[i].hand.x&&m.hand.y>marks[i].hand.y));
  assert.deepEqual(petStrokeSockets[6],[-14,-27]);
  assert.ok(plan.slice(7).every((m,i)=>m.hand.y<plan[6+i].hand.y&&!m.contact));
  assert.deepEqual([0,100,205,310,420,525,640,765,900,1040].map(t=>heroPetStrokeAt(t,plan).frame),[0,1,2,3,4,5,6,7,8,9]);
 }
});
test('native strokes preserve the exact published feet/case, and pressure follows without moving paws',()=>{
 const data=readFileSync(new URL('../../art/next/source/actors/hero-pet-stroke.png',import.meta.url));
 assert.ok(data.equals(Buffer.from(heroPetStroke.source.split(',')[1],'base64')));
 assert.deepEqual(heroPetStroke.frames.map(f=>[f.foot,f.rect[3]-f.yRise]),Array.from({length:10},()=>[85,171]));
 const source=decodePng(readFileSync(new URL('../../art/next/source/actors/hero-pet-contact.png',import.meta.url)));
 const sheet=decodePng(data);
 for(const frame of heroPetStroke.frames){
  const [sx]=frame.rect;
  for(let y=146;y<171;y++)for(let x=57;x<=107;x++){
   const a=(y*source.width+380+x)*4,b=(y*sheet.width+sx+x)*4;
   if(source.pixels[a+3]===255)assert.deepEqual(sheet.pixels.subarray(b,b+4),source.pixels.subarray(a,a+4));
  }
  for(let y=117;y<143;y++)for(let x=38;x<95;x++){
   const a=(y*source.width+380+x)*4,b=(y*sheet.width+sx+x)*4;
   if(source.pixels[a+3]===255)assert.deepEqual(sheet.pixels.subarray(b,b+4),source.pixels.subarray(a,a+4));
  }
 }
 const plan=heroPetStrokePlan(heroPetApproach(cat,nav),cat,outdoorActorScale),stroke=heroPetStrokeAt(640,plan);
 const body=catBackPetPose(stroke),dx=(x,y)=>idleDisplacement('cat',1,x,y,45,51,body,true);
 assert.deepEqual(dx(8,24),[0,0]);
 assert.ok(Math.abs(dx(14,28)[1])>2);
 for(let y=39;y<51;y++)for(let x=0;x<45;x++)assert.deepEqual(dx(x,y),[0,0]);
 assert.equal(heroPetStrokeWithdrawal(plan,6,0).mark.contact,false);
 assert.equal(heroPetStrokeWithdrawal(plan,6,136),null);
});
test('all waypoints can be rejected by the renderer; latest tap leaves a supported stroke with no extra time',()=>{
 const hero=heroPetApproach(cat,nav),act=createHeroPetContact(),clear={clear:true,wholeStroke:true};
 assert.equal(act.begin(0,hero,cat,{...clear,strokeVisible:plan=>{assert.equal(plan.length,10);return false;}}),true);
 assert.equal(act.sample(290,hero,cat,clear).stroke,undefined);
 act.cancel();
 assert.equal(act.begin(0,hero,cat,clear),true);
 assert.ok(act.sample(290,hero,cat,clear).stroke);
 assert.equal(act.sample(935,hero,cat,clear).stroke.frame,6);
 const seen=[];act.queue(936,()=>seen.push('previous'));
 const lift=act.sample(936,hero,cat,clear);assert.equal(lift.stroke.frame,7);
 assert.equal(lift.contact,null);
 act.queue(970,()=>seen.push('latest'));
 assert.equal(act.sample(936+contactHold[4],hero,cat,clear).frame,5);
 assert.equal(act.sample(936+contactHold[4]+petWalkStandHold,hero,cat,clear),null);
 act.takeReady()?.();assert.deepEqual(seen,['latest']);
});

test('an early interrupted forehead stroke keeps the actual pressure socket and recovers via the planted half-rise',()=>{
 const hero=heroPetApproach(cat,nav),act=createHeroPetContact(),opts={clear:true,wholeStroke:true};
 assert.equal(act.begin(0,hero,cat,opts),true);
 act.sample(290,hero,cat,opts);
 const from=act.sample(456,hero,cat,opts).stroke;
 assert.equal(from.frame,1);
 act.queue(457,()=>{});
 const kept=act.sample(457,hero,cat,opts).stroke;
 assert.deepEqual(kept,from);
 const lifted=act.sample(517,hero,cat,opts).stroke;
 assert.equal(lifted.frame,9);
 assert.equal(lifted.mark.contact,false);
 assert.ok(lifted.track.weight>0&&lifted.track.weight<from.track.weight);
 assert.deepEqual([lifted.track.x,lifted.track.y,lifted.track.progress],[from.track.x,from.track.y,from.track.progress]);
 assert.equal(act.sample(609,hero,cat,opts).frame,1);
 assert.equal(act.sample(660,hero,cat,opts).frame,4);
 assert.equal(act.sample(682,hero,cat,opts).frame,5);
 assert.equal(act.sample(724,hero,cat,opts),null);
});

test('a natural floor pet budgets actual contact separately and ends after complete strokes',async()=>{
 const {minimumFloorPetContactMs,wholePetStrokeCount,wholePetStrokeMs}=await import('../target-hero-pet-contact.js');
 const {petFullStrokeContactMs,petFullStrokePeriod}=await import('../target-hero-pet-stroke.js');
 assert.ok(wholePetStrokeCount*petFullStrokeContactMs>=minimumFloorPetContactMs);
 assert.ok((wholePetStrokeCount-1)*petFullStrokeContactMs<minimumFloorPetContactMs);
 assert.equal(wholePetStrokeMs,petFullStrokePeriod*wholePetStrokeCount);
 const scaleAt=()=>1,nav={isWalkable:()=>true,lineClear:()=>true},cat={x:300,y:400,heading:1};
 const hero=heroPetApproach(cat,nav,scaleAt),pet=createHeroPetContact({scaleAt}),opts={clear:true,wholeStroke:true};
 assert.equal(pet.begin(0,hero,cat,opts),true);
 const intro=contactHold[0]+contactHold[1]; let ms=0,previous=null,strokes=0;
 for(let t=intro;t<intro+wholePetStrokeMs;t++){
  const pose=pet.sample(t,hero,cat,opts);
  if(pose?.stroke?.mark?.contact)ms++;
  if(pose?.stroke?.frame===0&&previous!==0)strokes++;
  previous=pose?.stroke?.frame;
 }
 assert.equal(ms,wholePetStrokeCount*petFullStrokeContactMs);
 assert.equal(strokes,wholePetStrokeCount);
 assert.equal(previous,9);
 assert.equal(pet.sample(intro+wholePetStrokeMs,hero,cat,opts).frame,4);
});
