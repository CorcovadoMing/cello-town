import test from 'node:test';
import assert from 'node:assert/strict';
import {createLapAffection} from '../target-lap-affection.js';
const until=(m,s,t)=>{for(let i=0;i<t;i+=5)m.sample(i,s);return m.sample(t,s);};
test('both accepted lap rests close eyes slowly before a complete head-to-tail stroke',()=>{
 for(const [style,indices] of [['palms',[12,13,1,2,3,4,5]],['folded',[14,15,7,8,9,10,11]]]){
  const main=createLapAffection(),settings={phase:'lap',poseStyle:style,enabled:true};
  assert.equal(main.sample(0,settings),null);
  assert.equal(main.sample(6549,settings),null);
  const seen=[],strokes=Array.from({length:4},()=>[]);
  for(let t=6550;t<=16000;t+=5){
   const a=main.sample(t,settings);
   if(!a)continue;
   if(a.stroke)strokes[a.stroke-1].push(a.action);
   if(!a.stroke||a.stroke===1)if(seen.length<7&&seen.at(-1)!==a.index)seen.push(a.index);
  }
  assert.deepEqual(seen,indices);
  for(const r of strokes)assert.deepEqual([...new Set(r)],['forehead','shoulders','tail-root','release']);
  assert.equal(main.sample(17000,settings),null);
  assert.equal(main.sample(26000,settings),null);
 }
});
test('new touch shows a bounded arm lift without extending the cat jump',()=>{
 const main=createLapAffection(),settings={phase:'lap',enabled:true};
 until(main,settings,7470);
 assert.equal(main.sample(7520,{...settings,phase:'prep-down'}).action,'interrupt');
 assert.equal(main.sample(7604,{...settings,phase:'prep-down'}),null);
 assert.equal(main.sample(7620,{...settings,phase:'hop-down'}),null);
 assert.equal(main.sample(8660,{...settings,enabled:false}),null);
});

test('departing from forehead withdraws the actual hand and cat poses without jumping to the tail exit',()=>{
 for(const [style,cels] of [['palms',[2,1,13,12]],['folded',[8,7,15,14]]]){
  const m=createLapAffection(),s={phase:'lap',poseStyle:style,enabled:true};
  assert.equal(until(m,s,7420)?.index,cels[0]);
  const down={...s,phase:'prep-down'};
  assert.deepEqual([7440,7460,7480,7500].map(t=>m.sample(t,down)?.index),cels);
  assert.equal(m.sample(7523,down),null);
  assert.equal(m.sample(7580,{...s,phase:'hop-down'}),null);
 }
});
test('a later stroke starts on its actual shoulder or tail contact cel before raising the hand',()=>{
 for(const [at,from] of [[7780,3],[8240,4]]){
  const m=createLapAffection(),s={phase:'lap',enabled:true};
  assert.equal(until(m,s,at)?.index,from);
  const down={...s,phase:'prep-down'};
  assert.equal(m.sample(at+20,down)?.index,from);
  assert.equal(m.sample(at+40,down)?.index,5);
 }
});

test('a slow paint retains the first withdrawal intermediate without increasing the handoff',()=>{
 const m=createLapAffection(),s={phase:'lap',enabled:true};
 until(m,s,7420);
 const down={...s,phase:'prep-down'};
 assert.equal(m.sample(7440,down)?.index,2);
 assert.equal(m.sample(7483,down)?.index,1);
 assert.equal(m.sample(7507,down)?.index,13);
 assert.equal(m.sample(7523,down),null);
});

test('a stalled paint never silently drops the four contact actions',()=>{
 const m=createLapAffection(),s={phase:'lap',enabled:true};
 m.sample(0,s);
 const seen=[];
 for(let t=6550;t<30000;t+=900){const a=m.sample(t,s);if(a?.stroke)seen.push([a.stroke,a.action]);}
 assert.deepEqual(seen,Array.from({length:4},(_,i)=>['forehead','shoulders','tail-root','release'].map(a=>[i+1,a])).flat());
});
