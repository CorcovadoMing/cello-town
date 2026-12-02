import test from 'node:test';
import assert from 'node:assert/strict';
import {createLapAffection} from '../target-lap-affection.js';
test('both accepted lap rests close eyes slowly before a complete head-to-tail stroke',()=>{
 for(const [style,indices] of [['palms',[12,13,1,2,3,4,5]],['folded',[14,15,7,8,9,10,11]]]){
  const main=createLapAffection(),settings={phase:'lap',poseStyle:style,enabled:true};
  assert.equal(main.sample(0,settings),null);
  assert.equal(main.sample(6549,settings),null);
  assert.deepEqual([6550,6740,7030,7410,7701,8150,8665].map(t=>main.sample(t,settings)?.index),indices);
  assert.equal(main.sample(9000,settings),null);
  assert.equal(main.sample(14000,settings),null);
 }
});
test('new touch shows a bounded arm lift without extending the cat jump',()=>{
 const main=createLapAffection(),settings={phase:'lap',enabled:true};
 main.sample(0,settings);main.sample(7470,settings);
 assert.equal(main.sample(7520,{...settings,phase:'prep-down'}).action,'interrupt');
 assert.equal(main.sample(7604,{...settings,phase:'prep-down'}),null);
 assert.equal(main.sample(7620,{...settings,phase:'hop-down'}),null);
 assert.equal(main.sample(8660,{...settings,enabled:false}),null);
});
