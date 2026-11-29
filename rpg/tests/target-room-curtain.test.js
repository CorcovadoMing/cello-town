import test from 'node:test';
import assert from 'node:assert/strict';
import {curtainBreeze,curtainWeight} from '../target-room-curtain.js';
test('room fabric responds after entry, then settles into a quieter draft',()=>{
 assert.equal(curtainBreeze(0,1),0);
 assert.ok(Math.abs(curtainBreeze(1550,1))>Math.abs(curtainBreeze(25020,1)));
 assert.notEqual(curtainBreeze(3100,1),curtainBreeze(3100,-1));
});
test('cloth moves without shifting tiebacks, window glass or stone',()=>{
 assert.equal(curtainWeight(0,1350,348),0);
 assert.equal(curtainWeight(1,1642,355),0);
 assert.equal(curtainWeight(0,1387,261),0);
 assert.equal(curtainWeight(1,1559,262),0);
 assert.ok(curtainWeight(1,1646,273)>.3);
 assert.ok(curtainWeight(0,1352,250)>.3);
});
