import test from 'node:test';
import assert from 'node:assert/strict';
import {visiblyPaintedCatColor} from '../target-room-moving-cat-touch.js';

test('a displayed opaque moving cat texel owns the tap, not its transparent rectangle',()=>{
 const cat=[228,153,82,255];
 assert.equal(visiblyPaintedCatColor(cat,cat),true);
 assert.equal(visiblyPaintedCatColor([228,153,82,0],cat),false);
 assert.equal(visiblyPaintedCatColor([228,153,82,180],cat),false);
 assert.equal(visiblyPaintedCatColor(cat,[0,0,0,0]),false);
});
test('a painted case or floor covering the cat does not become a cat touch',()=>{
 const cat=[243,205,155,255];
 assert.equal(visiblyPaintedCatColor(cat,[81,53,38,255]),false);
 assert.equal(visiblyPaintedCatColor(cat,[184,128,80,255]),false);
 assert.equal(visiblyPaintedCatColor(cat,[239,202,154,255]),true);
});
