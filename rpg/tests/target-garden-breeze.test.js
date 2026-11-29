import test from 'node:test';
import assert from 'node:assert/strict';
import {breezePulse,gustPressure,gardenPressure,woodyResponse,localFlutter,localBend} from '../target-garden-breeze.js';
import {treeBreeze} from '../target-tree-wind.js';
import {rightTreeGust} from '../target-right-tree-wind.js';
import {reflectedCanopyShift} from '../target-pond-reflection.js';

const times=Array.from({length:96},(_,i)=>780+i*67);
const range=a=>Math.max(...a)-Math.min(...a);

test('gust attacks, holds and settles while local air keeps moving',()=>{
 assert.equal(breezePulse(0,400,650,2100),0);
 assert.equal(breezePulse(400,400,650,2100),1);
 assert.ok(breezePulse(1650,400,650,2100)>.43);
 assert.equal(gardenPressure(0),0);
 assert.ok(gardenPressure(800)>.4);
 assert.ok(Math.max(...times.map(gustPressure))>1.5);
 assert.ok(range(times.map(gardenPressure))>1);
 assert.ok(range(times.map(t=>localBend(t,61)))>1.2);
 for(const t of times)assert.ok(Math.abs(gardenPressure(t+50)-gardenPressure(t))<.19);
});
test('heavy branches lag, while different pockets carry different phases',()=>{
 assert.ok(times.some(t=>gardenPressure(t)>woodyResponse(t)+.30));
 assert.ok(times.some(t=>woodyResponse(t)>gardenPressure(t)+.30));
 assert.notEqual(localFlutter(2400,42),localFlutter(2400,81));
 assert.equal(localBend(0,42),0);
 const rates=times.map(t=>[61,169,732].map(id=>localBend(t+90,id)-localBend(t,id)));
 assert.ok(rates.filter(v=>v.some(n=>n<-.025)&&v.some(n=>n>.025)).length>30);
});
test('two nearby branches can move apart and return instead of translating together',()=>{
 const step=(t,i)=>rightTreeGust(t+100,0,i).x-rightTreeGust(t,0,i).x;
 const divergent=times.filter(t=>step(t,1)*step(t,4)<-.006);
 assert.ok(divergent.length>12,String(divergent.length));
 const a=times.map(t=>rightTreeGust(t,treeBreeze(t).bough,1));
 assert.ok(range(a.map(p=>p.x))>8);
 assert.ok(range(a.map(p=>p.y))>2);
});
test('pond reflection follows the left canopy in both directions',()=>{
 const x=145,y=675;
 const samples=Array.from({length:310},(_,i)=>i*200).map(t=>{
  const wind=treeBreeze(t);
  return {wind:wind.bough,shift:reflectedCanopyShift(x,y,t,wind).x-reflectedCanopyShift(x,y,t).x};
 });
 assert.deepEqual(samples[0],{wind:0,shift:0});
 assert.ok(samples.some(({wind,shift})=>wind>1.2&&shift>1.5));
 assert.ok(samples.some(({wind,shift})=>wind<-.45&&shift<-.6));
});
