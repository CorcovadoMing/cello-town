import test from 'node:test';
import assert from 'node:assert/strict';
import {breezePulse,gardenPressure,woodyResponse,localFlutter} from '../target-garden-breeze.js';
test('gust eases in quickly, settles longer, and leaves a real inter-gust calm',()=>{
 assert.equal(breezePulse(0,400,650,2100),0);
 assert.equal(breezePulse(400,400,650,2100),1);
 assert.ok(breezePulse(1650,400,650,2100)>.43);
 assert.equal(gardenPressure(6000),0);assert.equal(woodyResponse(6000),0);
 for(const i of [0,1,17,85,140])assert.equal(Math.abs(localFlutter(6000,i)),0);
 assert.notEqual(gardenPressure(1500),gardenPressure(8700));
 assert.ok(gardenPressure(25000)<0);
});
test('branch weight lags the onset and settles after leaf pressure drops',()=>{
 assert.ok(gardenPressure(1500)>woodyResponse(1500)+.4);
 assert.ok(woodyResponse(3650)>gardenPressure(3650));
 assert.ok(woodyResponse(1700)>woodyResponse(1700,340));
 assert.notEqual(localFlutter(1720,42),localFlutter(1720,81));
});
