import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation,roomAt,roomDepthShapes,roomObjects} from '../rpg/target-room.js';
import {manuscriptDeskAt,manuscriptDeskParts} from '../rpg/target-room-manuscript-desk.js';

test('manuscript desk uses authored solid members instead of its historic use envelope',()=>{
 const desk=roomObjects.find(o=>o.id==='manuscript');
 assert.equal(manuscriptDeskParts.length,9);
 assert.equal(new Set(manuscriptDeskParts.map(p=>p.id)).size,9);
 assert.equal(new Set(manuscriptDeskParts.map(p=>p.depth)).size>=5,true);
 assert.deepEqual(roomDepthShapes(desk),manuscriptDeskParts.map(p=>p.outline));
 for(const [x,y] of [[975,345],[1011,493],[1096,565]]){
  assert.equal(manuscriptDeskAt(x,y),false);
  assert.notEqual(roomAt(x,y)?.id,'manuscript');
 }
 for(const [x,y] of [[982,391],[900,411],[1095,424]]){
  assert.equal(manuscriptDeskAt(x,y),true);
  assert.equal(roomAt(x,y)?.id,'manuscript');
 }
});

test('old sheet, separate chair and knee-clearance gameplay remain independent',()=>{
 const nav=createRoomNavigation();
 assert.equal(roomAt(924,479)?.id,'desk-chair');
 assert.equal(nav.isWalkable(1011,493),false);
 assert.equal(nav.isWalkable(1096,565),true);
 assert.equal(nav.isWalkable(753,575),true);
 assert.ok(nav.findPath({x:1096,y:565},{x:753,y:595}));
});
