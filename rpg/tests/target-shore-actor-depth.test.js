import test from 'node:test';
import assert from 'node:assert/strict';
import {rootedShoreFanInFront} from '../target-batch-shore.js';
import {placements} from '../target-batch-01-shore-registered.js';

test('native lower fan overlaps an actor from the rear only when their actual bounds meet',()=>{
 const {x,y,w,h,anchorY}=placements.find(p=>p.name==='shore-fan-lower');
 const fan={x,y,w,h,depth:anchorY};
 assert.equal(rootedShoreFanInFront(874,{x:366,y:668,w:148,h:224},fan),true);
 assert.equal(rootedShoreFanInFront(917,{x:366,y:711,w:148,h:224},fan),false);
 assert.equal(rootedShoreFanInFront(928,{x:366,y:722,w:148,h:224},fan),false);
 assert.equal(rootedShoreFanInFront(874,{x:500,y:668,w:148,h:224},fan),false);
 assert.equal(rootedShoreFanInFront(790,{x:366,y:584,w:148,h:224},fan),false);
});
