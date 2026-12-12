
import assert from 'node:assert/strict';
import test from 'node:test';
import {createCatPondWatch} from '../target-cat-pond-watch.js';
const cat={x:477,y:873,heading:6};
const near={x:252,y:859},edge={x:202,y:862},away={x:175,y:862};
const create=()=>{const w=createCatPondWatch();const f=(t,a)=>w.sample(t,{eligible:true,cat,fish:[a]}); f(0,near);f(270,near);f(900,near);return f;};
test('tracking can survive the edge of the initial sight range',()=>{const f=create();assert.deepEqual(f(990,edge).target,edge);});
test('distant fish stops being the gaze target without a jump',()=>{const f=create(),p=f(950,edge);const next=f(990,away);assert.equal(next.target,undefined);assert.deepEqual(next.body,p.body);assert.equal(f(1269,away).body.action,'pond-watch');assert.equal(f(1270,away).body.action,'pond-lift');assert.equal(f(1440,away),null);});
test('brief excursion recovers same fish without restarting',()=>{const f=create();assert.equal(f(1000,away).target,undefined);assert.deepEqual(f(1170,near).target,near);assert.equal(f(5671,near),null);});