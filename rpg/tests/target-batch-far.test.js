import test from 'node:test';
import assert from 'node:assert/strict';
import {farBoughPose,farSkyOpacity,farTreeCount,farCanopyWeights,farPoseFrame,farTreeLayoutSummary,fenceGapContact} from '../target-batch-far.js';
test('local bough transport is small, periodic and has different direction by branch',()=>{
 assert.ok(farTreeCount>12);
 for(let shape=0;shape<5;shape++)for(let i=0;i<12;i++){
  const a=farBoughPose(7,shape,i),b=farBoughPose(23,shape,i);
  assert.ok(Math.abs(a[0])<=1.02&&Math.abs(a[1])<=.47);
  assert.ok(a.every((v,c)=>Math.abs(v-b[c])<1e-10));
 }
 assert.notDeepEqual(farBoughPose(7,0,2),farBoughPose(7,0,5));
});
test('sky matte leaves warmer timber, roof and vegetation in front',()=>{
 assert.ok(farSkyOpacity(165,188,200)>.9);
 assert.ok(farSkyOpacity(154,168,158)>.8);
 for(const rgb of [[170,130,84],[209,131,53],[101,135,30],[68,100,81]])assert.ok(farSkyOpacity(...rgb)<.05);
});

test('motion is localized to tapered crown islands and excludes woody lower trees',()=>{
 for(const shape of [0,1,2,3,4]){
  assert.deepEqual(farCanopyWeights(shape,.50,.88),[]);
  assert.deepEqual(farCanopyWeights(shape,.515,.63).filter(([,w])=>w>0),[]);
  assert.deepEqual(farCanopyWeights(shape,.03,.06),[]);
 }
 const left=farCanopyWeights(0,.128,.246);
 const right=farCanopyWeights(0,.84,.223);
 assert.ok(left[0][1]>.95&&right[0][1]>.95);
 assert.notEqual(left[0][0],right[0][0]);
 assert.ok(farCanopyWeights(0,.18,.246)[0][1]<left[0][1]);
});
test('cached sprite phase scheduling still varies by tree and freezes at rest',()=>{
 const phases=Array.from({length:farTreeCount},(_,i)=>farPoseFrame(2345,i));
 assert.ok(phases.every(n=>n>=0&&n<16));
 assert.ok(new Set(phases).size>=12);
 assert.notDeepEqual(phases,phases.map((_,i)=>farPoseFrame(3456,i)));
 assert.equal(farPoseFrame(0,11),-1);
});

test('reference placement uses all five individual tree silhouettes, with occasional warm accents',()=>{
 assert.equal(farTreeLayoutSummary.length,5);
 assert.ok(farTreeLayoutSummary.every(p=>p.count>0));
 assert.equal(farTreeLayoutSummary.reduce((n,c)=>n+c.count,0),farTreeCount);
 assert.ok(farTreeLayoutSummary.find(p=>p.name==='russet-understory').count<farTreeCount*.10);
});

test('split-rail contact tone targets the residual cool gap but not timber, sunlit ivy or lawn',()=>{
 assert.ok(fenceGapContact(388,232,163,174,145)>.5);
 assert.ok(fenceGapContact(985,251,149,176,105)>.1);
 assert.equal(fenceGapContact(540,232,183,152,66),0);
 assert.equal(fenceGapContact(700,227,140,159,52),0);
 assert.equal(fenceGapContact(740,232,220,224,209),0);
 assert.equal(fenceGapContact(575,218,53,84,64),0);
 assert.equal(fenceGapContact(740,282,154,168,158),0);
 assert.equal(fenceGapContact(1080,232,154,168,158),0);
});
