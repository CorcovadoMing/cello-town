import test from 'node:test';
import assert from 'node:assert/strict';
import {breezePulse,gardenPressure,woodyResponse,localFlutter} from '../target-garden-breeze.js';

test('deeper bends build slowly and are followed by a genuine calm',()=>{
 assert.equal(breezePulse(0,400,650,2100),0);
 assert.equal(breezePulse(400,400,650,2100),1);
 assert.ok(breezePulse(1650,400,650,2100)>.43);
 assert.ok(gardenPressure(1250)<.3);
 assert.ok(gardenPressure(1800)>.8&&gardenPressure(1800)<1);
 assert.ok(gardenPressure(2800)>1.95);
 assert.ok(gardenPressure(7200)>.7&&gardenPressure(7200)<1.1);
 assert.equal(gardenPressure(14000),0);assert.equal(woodyResponse(14000),0);
 for(const i of [0,1,17,85,140])assert.equal(Math.abs(localFlutter(14000,i)),0);
 assert.notEqual(gardenPressure(2500),gardenPressure(23000));
 assert.ok(gardenPressure(61200)<0);
 // A deliberately deeper peak is still slower per frame than the previous pulse.
 for(let t=0;t<16000;t+=17)assert.ok(Math.abs(gardenPressure(t+50)-gardenPressure(t))<.088);
});
test('heavy branches follow behind the bend and recover after nearby foliage',()=>{
 assert.ok(gardenPressure(2100)>woodyResponse(2100)+.55);
 assert.ok(woodyResponse(7200)>gardenPressure(7200));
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
 const bend=check(3600),calm=check(14000),reverse=check(58600);
 assert.ok(bend.wind>1.9&&bend.shift>2.5);
 assert.equal(calm.wind,0);assert.equal(calm.shift,0);
 assert.ok(reverse.wind<-.45&&reverse.shift<-.6);
});
