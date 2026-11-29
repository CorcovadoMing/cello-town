import test from 'node:test';
import assert from 'node:assert/strict';
import {vegetationDepth,depthVegetationPose,vegetationKeepOut} from '../target-vegetation-depth.js';
import {plantStems} from '../target-plant-wind.js';

test('apparent deflection shrinks with distance and never freezes the far crown',()=>{
 assert.ok(vegetationDepth.far<vegetationDepth.middle&&vegetationDepth.middle<vegetationDepth.near);
 const times=Array.from({length:60},(_,i)=>500+i*100);
 const range=kind=>{const a=times.map(t=>depthVegetationPose(t,9,kind).x);return Math.max(...a)-Math.min(...a);};
 assert.ok(range('near')>range('middle')&&range('middle')>range('far')&&range('far')>1);
 const tick=(id,t)=>depthVegetationPose(t+130,id,'far').x-depthVegetationPose(t,id,'far').x;
 assert.ok(times.some(t=>tick(8,t)*tick(11,t)<-.01));
});
test('fixed fence, cabin roof, walls, chimney and main oak are excluded',()=>{
 for(const point of [[220,107],[620,76],[674,60],[740,21],[155,54]])assert.equal(vegetationKeepOut(...point,'crown'),true);
 for(const point of [[341,23],[459,30],[805,18]])assert.equal(vegetationKeepOut(...point,'crown'),false);
});
test('lower right leaves have separate anchored stems; window box is petals only',()=>{
 const corner=plantStems.filter(x=>x.name==='near-right-shrub');
 assert.ok(corner.length>=13&&new Set(corner.map(x=>x.tx)).size>=12);
 assert.ok(corner.every(s=>s.y>s.ty));
 assert.ok(plantStems.filter(x=>x.name==='anchored-window-petals').every(x=>x.kind==='flowers'));
});
