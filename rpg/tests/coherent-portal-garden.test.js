import test from 'node:test';import assert from 'node:assert/strict';
import {dimensions,oakFloorPolygon} from '../target-coherent-portal-assembly.js';
import {exteriorPressureContacts,coherentExteriorOakColumn,coherentExteriorCaseCenter,coherentExteriorCrossClear} from '../target-coherent-portal-garden.js';
import {exteriorEntryGrips,exteriorEntryPreparedScale} from '../target-exterior-entry-reach.js';
import {heroExteriorEntry} from '../target-exterior-entry-art.js';
test('both complete painted exterior palms occupy actual moving wood with a modest material slide',()=>{
 const all=Array.from({length:361},(_,i)=>exteriorPressureContacts(i/1000));
 for(const [i,contacts] of all.entries())for(const [k,c] of contacts.entries()){
  assert.ok(c.surface.u>1&&c.surface.u<dimensions.width);
  assert.ok(c.surface.height>.31&&c.surface.height<.64);
  const q=exteriorEntryGrips(i/1000)[k];
  assert.ok(Math.hypot(q.x-c.screen.x,q.y-c.screen.y)<1e-10);
  if(i>0)assert.ok(Math.hypot(c.surface.u-all[i-1][k].surface.u,c.surface.height-all[i-1][k].surface.height)<.003);
 }
 for(let k=0;k<2;k++){
  const x=all.map(c=>c[k].surface.u);assert.ok(Math.max(...x)-Math.min(...x)<.05);
 }
});
test('the shared held outdoor volume clears all original full case pixels by the proven margins',()=>{
 const [,toe,backToe]=oakFloorPolygon(dimensions.angle,'garden');
 assert.ok(Math.abs(coherentExteriorOakColumn(1,.695).x-toe.x)<1e-10);
 assert.ok(backToe.x<toe.x);
 for(const [l,r] of heroExteriorEntry.frames.slice(21,25).map(f=>f.span)){
  const left=l*exteriorEntryPreparedScale,right=r*exteriorEntryPreparedScale;
  assert.ok(coherentExteriorCrossClear({x:coherentExteriorCaseCenter},.695,{left,right}));
  assert.ok(coherentExteriorCaseCenter+left-Math.max(toe.x,backToe.x)>2.7);
  assert.ok(1323-coherentExteriorCaseCenter-right>1.98);
 }
});
