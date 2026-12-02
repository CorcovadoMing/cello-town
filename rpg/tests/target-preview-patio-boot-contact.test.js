import test from 'node:test';
import assert from 'node:assert/strict';
import {createPatioSeat,patioBootContact,patioObjects,previewPatioLayout} from '../target-patio.js';

test('preview-only stool contact adds eight ground pixels, but never changes anticipation',()=>{
 assert.equal(patioBootContact(8,0),0);
 assert.equal(patioBootContact(8,.65),0);
 assert.ok(Math.abs(patioBootContact(8,.825)-4)<1e-9);
 assert.equal(patioBootContact(8,1),8);
 assert.equal(patioBootContact(undefined,1),0);
 assert.equal(patioObjects.filter(o=>o.seat).some(o=>o.bootFloorOffset),false);
});

test('both preview seats leave registration roots and depth untouched while grounding boots',()=>{
 for(const o of previewPatioLayout.objects.filter(o=>o.seat)){
  const chair=createPatioSeat(),actor={...o.approach,heading:o.seat.heading};
  assert.ok(chair.go(o,actor,{findPath:()=>[]},0));
  assert.equal(chair.arrive(0,actor,true),true);
  const figure=chair.figure(390,actor,true);
  assert.equal(figure.x,o.seat.x);
  assert.equal(figure.y,o.seat.y);
  assert.equal(figure.drawDepth,o.seat.depth);
  assert.equal(figure.groundY,actor.y);
  assert.equal(figure.bootContact,8);
  assert.equal(chair.leave(1000),true);
  assert.equal(chair.figure(1001,actor,true),actor);
 }
});
