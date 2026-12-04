import test from 'node:test';
import assert from 'node:assert/strict';
import {createCatExtendedRest} from '../target-cat-rest-extended.js';
const ok={seated:true,fullBodySequence:true};
test('eight complete poses can settle into slow closed-eye rest for at least 23 seconds',()=>{
 const rest=createCatExtendedRest({wait:0});assert.equal(rest.sample(0,ok),0);
 assert.equal(rest.sample(200,ok),1);assert.equal(rest.sample(450,ok),3);
 assert.equal(rest.sample(1000,ok),5);assert.ok([6,7].includes(rest.sample(4600,ok)));
 assert.ok([6,7].includes(rest.sample(27000,ok)));assert.equal(rest.phase(),'rest');
});
test('wake returns from the current posture without repeating the sleeping pose after input',()=>{
 const rest=createCatExtendedRest({wait:0});rest.sample(0,ok);const sleeping=rest.sample(5600,ok);
 const snaps=[0,90,170,260,400,500,625].map(t=>rest.sample(5700+t,{...ok,departing:true}));
 assert.equal(snaps[0],sleeping);assert.equal(snaps.at(-1),-1);assert.equal(rest.active(),false);
 for(let i=1;i<snaps.length;i++)assert.ok(snaps[i]<=snaps[i-1]);
});
test('a reset after opening the door or hiding the app preserves the 30 minute rest cadence',()=>{
 const rest=createCatExtendedRest({wait:0});
 assert.equal(rest.sample(100,ok),0);rest.reset();
 assert.equal(rest.sample(1500,ok),-1);
 assert.equal(rest.sample(30*60*1000+99,ok),-1);
 assert.equal(rest.sample(30*60*1000+100,ok),0);
});
