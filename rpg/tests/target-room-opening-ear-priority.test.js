import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,roomOpeningCatOwnsTouch,roomOpeningCatHit} from '../target-room.js';

test('planted opening-cat ear takes priority only where the painted fur crosses the planter',()=>{
 const tip=[305.8,703.35],bare=[309,704];
 assert.equal(roomAt(...tip)?.id,'door-flowers');
 assert.equal(roomAt(...bare)?.id,'door-flowers');
 assert.equal(roomOpeningCatHit(...tip),true);
 assert.equal(roomOpeningCatOwnsTouch(...tip,'door-flowers'),true);
 assert.equal(roomOpeningCatOwnsTouch(...bare,'door-flowers'),false);
 assert.equal(roomOpeningCatOwnsTouch(307,701,'door-flowers'),false);
 assert.equal(roomOpeningCatOwnsTouch(...tip,'mirror'),false);
 assert.equal(roomOpeningCatOwnsTouch(288,715,undefined),true);
 assert.equal(roomOpeningCatOwnsTouch(336,658,'door-flowers'),false);
});
