import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation,roomAt,roomDepthShapes,roomObjects} from '../target-room.js';
import {roomBookshelfParts} from '../target-room-bookshelf.js';

test('the writing desk owns its exposed drawer and book stack, not the broad shelf',()=>{
 assert.equal(roomAt(805,463)?.id,'manuscript');
 assert.equal(roomAt(853,380)?.id,'manuscript');
 assert.equal(roomAt(691,266)?.id,'shelf');
 assert.equal(roomAt(615,425)?.id,'shelf');
 assert.equal(roomAt(550,390)?.id,'mirror');
 assert.equal(roomAt(902,450),undefined);
});

test('bookshelf uses independent bays and plinth without changing the floor entrance',()=>{
 const shelf=roomObjects.find(o=>o.id==='shelf');
 assert.deepEqual(roomDepthShapes(shelf),roomBookshelfParts.map(p=>p.outline));
 assert.equal(roomBookshelfParts.length,9);
 assert.equal(new Set(roomBookshelfParts.map(p=>p.depth)).size,8);
 const nav=createRoomNavigation();
 assert.equal(nav.isWalkable(691,500),false);
 assert.equal(nav.isWalkable(695,550),true);
 assert.ok(nav.findPath({x:753,y:595},{x:695,y:550}));
 assert.equal(roomAt(695,550),undefined);
});
