import test from 'node:test';
import assert from 'node:assert/strict';
import {visiblyPaintedCatColor,roomCatOutsideStandingTouch} from '../target-room-moving-cat-touch.js';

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

test('only an opaque displayed extension outside the old standing bounds adds a touch',()=>{
 const root={x:518,y:836},z=1.4;
 const ear={x:root.x+15.5*z,y:root.y-49.5*z};
 const inBody={x:ear.x,y:root.y-46*z};
 assert.equal(roomCatOutsideStandingTouch(ear,root,z),true);
 assert.equal(roomCatOutsideStandingTouch(inBody,root,z),false);
 assert.equal(visiblyPaintedCatColor([97,51,35,249],[96,51,35,255]),true);
 assert.equal(visiblyPaintedCatColor([97,51,35,0],[96,51,35,255]),false);
 assert.equal(visiblyPaintedCatColor([97,51,35,249],[55,33,26,255]),false);
});
