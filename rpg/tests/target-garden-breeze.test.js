import test from 'node:test';
import assert from 'node:assert/strict';
import {breezePulse,gustPressure,gardenPressure,woodyResponse,localFlutter} from '../target-garden-breeze.js';

test('slower gusts layer on a persistent visible breeze',()=>{
 assert.equal(breezePulse(0,400,650,2100),0);
 assert.equal(breezePulse(400,400,650,2100),1);
 assert.ok(breezePulse(1650,400,650,2100)>.43);
 assert.ok(gustPressure(1250)<.3);
 assert.ok(gustPressure(1800)>.8&&gustPressure(1800)<1);
 assert.ok(gustPressure(2800)>1.95);
 assert.ok(gustPressure(7200)>.7&&gustPressure(7200)<1.1);
 assert.equal(gustPressure(14000),0);
 assert.ok(gardenPressure(14000)>.25&&woodyResponse(14000)>.25);
 assert.ok(gardenPressure(300)>0&&gardenPressure(800)>.4);
 assert.ok(Math.abs(gardenPressure(13500)-gardenPressure(14700))>.02);
 assert.equal(gardenPressure(0),0);
 assert.notEqual(gardenPressure(2500),gardenPressure(23000));
 assert.ok(gustPressure(61200)<0);
 // A deliberately deeper peak is still slower per frame than the previous pulse.
 for(let t=0;t<16000;t+=17)assert.ok(Math.abs(gardenPressure(t+50)-gardenPressure(t))<.16);
});
test('heavy branches follow behind the bend and recover after nearby foliage',()=>{
 assert.ok(gardenPressure(2500)>woodyResponse(2500)+.30);
 assert.ok(woodyResponse(7200)>gustPressure(7200));
 assert.ok(woodyResponse(2700)>woodyResponse(2700,340));
 assert.notEqual(localFlutter(2400,42),localFlutter(2400,81));
});

test('the stronger canopy carries its signed bend to the pond reflection',async()=>{
 const {treeBreeze}=await import('../target-tree-wind.js');
 const {reflectedCanopyShift}=await import('../target-pond-reflection.js');
 const x=145,y=675,check=t=>{
  const wind=treeBreeze(t);
  return {wind:wind.bough,shift:reflectedCanopyShift(x,y,t,wind).x-reflectedCanopyShift(x,y,t).x};
 };
 const bend=check(3600),calm=check(0),reverse=check(58600);
 assert.ok(bend.wind>1.9&&bend.shift>2.5);
 assert.equal(calm.wind,0);assert.equal(calm.shift,0);
 assert.ok(reverse.wind<-.45&&reverse.shift<-.6);
});

test('idle air does not freeze in earlier long calm windows',()=>{
 for(let start=1200;start<65000;start+=1300){
  const values=Array.from({length:20},(_,i)=>woodyResponse(start+i*140));
  assert.ok(Math.max(...values)-Math.min(...values)>.07,String(start));
 }
});
