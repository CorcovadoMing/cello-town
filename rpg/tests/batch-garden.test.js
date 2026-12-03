import test from 'node:test';
import assert from 'node:assert/strict';
import {gardenPatches,peripheralFlowerPatches,gardenBend,gardenPoseIndex,gardenWindEntry} from '../target-batch-garden.js';

test('the flowerbed stages all four original plant families without scaled duplicates',()=>{
 const byId=Object.fromEntries(gardenPatches.map(p=>[p.id,p]));
 const bounds=id=>{const p=byId[id];return [p.x-p.w/2,p.y-p.h,p.w,p.h];};
 assert.equal(gardenPatches.length,5);
 assert.deepEqual(bounds('white-arc-aligned'),[930,502,388,226]);
 assert.deepEqual(bounds('gold-front-aligned'),[917,715,183,122]);
 assert.deepEqual(bounds('pink-front-aligned'),[1078,628,492,215]);
 assert.ok(byId['white-arc-aligned'].depth<byId['pink-front-aligned'].depth);
 assert.equal(new Set(gardenPatches.map(p=>p.phase)).size,gardenPatches.length);
});
test('stems retain their root and their broad tops move independently',()=>{
 const phases=new Set();
 for(const p of gardenPatches){
  assert.equal(gardenPoseIndex(0,p),-1);
  const pose=gardenPoseIndex(1170,p);
  phases.add(pose);
  assert.ok(Math.hypot(...gardenBend(p.kind,pose,.36,0))===0);
  assert.ok(Math.hypot(...gardenBend(p.kind,pose,.36,1))<4.5);
  assert.notDeepEqual(gardenBend(p.kind,pose,.24,1),gardenBend(p.kind,pose,.87,1));
 }
 assert.ok(phases.size===gardenPatches.length);
});


test('independent fence ivy is registered below the central rail and anchored in wind',()=>{
 const ivy=peripheralFlowerPatches.filter(p=>p.id==='fence-ivy-climb');
 assert.equal(ivy.length,1);assert.deepEqual([ivy[0].x,ivy[0].y],[581,270]);
 assert.ok(ivy[0].h<72&&ivy[0].shadowAlpha>0);
 const pose=gardenPoseIndex(2000,ivy[0]);
 assert.deepEqual(gardenBend('ivy',pose,.3,0).map(x=>Math.abs(x)),[0,0]);
 assert.notDeepEqual(gardenBend('ivy',pose,.24,.85),gardenBend('ivy',pose,.75,.85));
});



test('shade border groups use different species, with roots outside the walking path',()=>{
 const oak=peripheralFlowerPatches.filter(p=>p.id.startsWith('oak-shade-'));
 assert.equal(oak.length,3);
 assert.equal(new Set(oak.map(p=>p.kind)).size,3);
 assert.ok(oak.every(p=>p.y<433&&p.shadowAlpha>0));
 const hedge=peripheralFlowerPatches.find(p=>p.id==='fence-shade-open-center');
 assert.ok(hedge.kind==='hedge'&&hedge.y<303);
 assert.deepEqual(gardenBend(hedge.kind,gardenPoseIndex(2000,hedge),.5,0).map(Math.abs),[0,0]);
});

test('pose is continuous every 1/60s at a former cache threshold and at the wrapped cycle',()=>{
 const p=gardenPatches.find(p=>p.id==='white-arc-aligned');
 const wrapped=(1-p.phase/(2*Math.PI))/.28*1000;
 for(const base of [2067,wrapped-23]){
  const samples=Array.from({length:6},(_,i)=>gardenBend(p.kind,gardenPoseIndex(base+i*1000/60,p),.57,.98));
  for(let i=1;i<samples.length;i++){
   const d=Math.hypot(samples[i][0]-samples[i-1][0],samples[i][1]-samples[i-1][1]);
   assert.ok(d>0&&d<.19,d);
  }
 }
});



test('the rear flowers and low heart-shaped leaves keep the native reference sheet, with elevation split',()=>{
 const stems=gardenPatches.find(p=>p.kind==='bedPinkExact');
 const leaf=gardenPatches.find(p=>p.kind==='bedLeafExact');
 for(const p of [stems,leaf])assert.deepEqual([p.x-p.w/2,p.y-p.h,p.w,p.h],[706,640,284,143]);
 assert.ok(stems.depth<leaf.depth);
 assert.notEqual(stems.phase,leaf.phase);
 assert.ok(!gardenPatches.some(p=>['back-pink-ribbon','pink-white-transition','leaf-low-back','leaf-low-front','leaf-low-right'].includes(p.id)));
});

test('the native right verge is an upright rooted plant, not a flattened flower strip',async()=>{
 const {rightVergeSedgePin:p}=await import('../target-batch-garden.js');
 const {source}=await import('../target-batch-01-right-oak-verge-sedge-native.js');
 assert.deepEqual([p.x-p.w/2,p.y-p.h,p.w,p.h],[1563,510,87,110]);
 const png=Buffer.from(source.split(',')[1],'base64');
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20),png[25]],[87,110,6]);
 assert.deepEqual(gardenBend(p.kind,gardenPoseIndex(875,p),.41,.0),[0,0]);
 assert.ok(Math.abs(gardenBend(p.kind,gardenPoseIndex(875,p),.41,1)[0])>0.1);
});

test('garden motion blends from the planted still pose and keeps authored steady strength',()=>{
 assert.equal(gardenWindEntry(0),0);
 assert.equal(gardenWindEntry(Infinity),0);
 assert.ok(gardenWindEntry(1000/60)<.002);
 assert.equal(gardenWindEntry(390),.5);
 assert.equal(gardenWindEntry(780),1);
 assert.equal(gardenWindEntry(16000),1);
 const values=Array.from({length:80},(_,i)=>gardenWindEntry(i*10));
 assert.ok(values.every((v,i)=>i===0||v>=values[i-1]));
});

test('complete gold shoot restores the interrupted stalk but leaves the adjacent soil gap transparent',async()=>{
 const {source}=await import('../target-batch-01-garden-gold-east-whole-rooted-cosmos-native.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const png=decodePng(Buffer.from(source.split(',')[1],'base64'));
 assert.deepEqual([png.width,png.height,png.bpp],[32,43,4]);
 const alpha=(x,y)=>png.pixels[((y-745)*32+x-1042)*4+3];
 assert.ok(alpha(1058,754)>200);
 for(let y=762;y<=780;y++)assert.ok(alpha(1056,y)>90);
 assert.equal(alpha(1062,770),0);
 assert.equal(gardenPatches.filter(x=>x.id==='gold-front-aligned').length,1);
});

test('complete lower blade cuts out only its own material and retains the surrounding soil void',async()=>{
 const {source}=await import('../target-batch-01-garden-gold-east-whole-lower-blade-native.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const png=decodePng(Buffer.from(source.split(',')[1],'base64'));
 assert.deepEqual([png.width,png.height,png.bpp],[15,16,4]);
 const alpha=(x,y)=>png.pixels[((y-784)*15+x-1061)*4+3];
 for(const [x,y] of [[1065,787],[1067,789],[1067,791]])assert.ok(alpha(x,y)>145);
 for(const [x,y] of [[1062,786],[1074,789],[1062,795],[1074,795]])assert.equal(alpha(x,y),0);
});
