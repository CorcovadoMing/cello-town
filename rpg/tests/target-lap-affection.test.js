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

test('departing from forehead withdraws the actual hand and cat poses without jumping to the tail exit',()=>{
 for(const [style,cels] of [['palms',[2,1,13,12]],['folded',[8,7,15,14]]]){
  const m=createLapAffection(),s={phase:'lap',poseStyle:style,enabled:true};
  m.sample(0,s);assert.equal(m.sample(7420,s)?.index,cels[0]);
  const down={...s,phase:'prep-down'};
  assert.deepEqual([7440,7460,7480,7500].map(t=>m.sample(t,down)?.index),cels);
  assert.equal(m.sample(7523,down),null);
  assert.equal(m.sample(7580,{...s,phase:'hop-down'}),null);
 }
});
test('a later stroke starts on its actual shoulder or tail contact cel before raising the hand',()=>{
 for(const [at,from] of [[7780,3],[8240,4]]){
  const m=createLapAffection(),s={phase:'lap',enabled:true};
  m.sample(0,s);assert.equal(m.sample(at,s)?.index,from);
  const down={...s,phase:'prep-down'};
  assert.equal(m.sample(at+20,down)?.index,from);
  assert.equal(m.sample(at+40,down)?.index,5);
 }
});

test('a slow paint retains the first withdrawal intermediate without increasing the handoff',()=>{
 const m=createLapAffection(),s={phase:'lap',enabled:true};
 m.sample(0,s);m.sample(7420,s);
 const down={...s,phase:'prep-down'};
 assert.equal(m.sample(7440,down)?.index,2);
 assert.equal(m.sample(7483,down)?.index,1);
 assert.equal(m.sample(7507,down)?.index,13);
 assert.equal(m.sample(7523,down),null);
});
