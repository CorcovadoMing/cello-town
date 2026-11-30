import test from 'node:test';
import assert from 'node:assert/strict';
import {assets,leaves} from '../target-batch-01-hosta-registered.js';
import {nativeHostaPose,makeNativeHostaRig} from '../target-batch-hosta-native.js';
test('registered leaf faces have 15 unique RGBA source masks and independent pivots',()=>{
 assert.equal(leaves.length,15);
 assert.equal(new Set(leaves.map(l=>l.root.join(','))).size,15);
 for(const l of leaves){
  const b=Buffer.from(assets[l.name].split(',')[1],'base64');
  assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20),b[25]],[l.w,l.h,6]);
  assert.ok(l.x>=1298&&l.y>=512&&l.x+l.w<=1594&&l.y+l.h<=666);
  assert.ok(l.opaque>0);
 }
});
test('gust tracks at continuous time and keeps fixed anchor support',()=>{
 assert.deepEqual(nativeHostaPose(1234,0),{turn:0,pitch:0});
 const moving=leaves.slice(1).map((_,i)=>nativeHostaPose(1234,i+1));
 assert.equal(new Set(moving.map(x=>x.turn)).size,14);
 assert.ok(moving.every(x=>Math.abs(x.turn)<.035&&Math.abs(x.pitch)<.027));
 for(const [i,p] of moving.entries()){
  assert.notDeepEqual(p,nativeHostaPose(1240,i+1));
  assert.deepEqual(nativeHostaPose(0,i+1),{turn:0,pitch:0});
 }
});
test('caster uses the exact single shared moving composite without a second plant',()=>{
 const args=[],ctx={clearRect(){args.push('clear');},drawImage(){args.push('leaf');},save(){},restore(){},translate(){},rotate(){},transform(){}};
 const h=makeNativeHostaRig({parts:leaves,buffer(){return {getContext(){return ctx;}};}});
 assert.ok(h.caster.raster(0));
 assert.equal(args.filter(x=>x==='leaf').length,15);
 const exact=h.caster.raster(1530);
 assert.equal(h.caster.raster(1530),exact);
 assert.equal(args.filter(x=>x==='leaf').length,30);
});
