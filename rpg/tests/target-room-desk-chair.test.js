import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,roomDepthShapes,roomObjects} from '../target-room.js';
import {deskChairAt,deskChairFrontAt,deskChairParts} from '../target-room-desk-chair.js';
test('the visible four-backed-slat chair components are distinct and have separate ground planes',()=>{
 assert.equal(deskChairParts.filter(p=>p.id.endsWith('-slat')).length,4);
 assert.notEqual(roomDepthShapes(roomObjects.find(o=>o.id==='desk-chair')).length,1);
 assert.ok(new Set(deskChairParts.map(p=>p.depth)).size>=6);
 assert.equal(roomAt(933,480)?.id,'desk-chair');
 assert.equal(roomAt(902,450)?.id,'manuscript');
 assert.equal(roomAt(960,382)?.id,'manuscript');
 assert.ok(!deskChairAt(902,450));
 assert.ok(!deskChairAt(900,518));
 assert.equal(deskChairFrontAt(934,537,565),true);
 assert.equal(deskChairFrontAt(934,537,575),false);
});
