import test from 'node:test';import assert from 'node:assert/strict';import {headings,headingFor,walkingFrame,stretchFrame} from '../target-directions.js';
test('eight authored rows follow world heading; staying in place preserves last heading',()=>{
 for(const [i,[x,y]] of [[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]].entries())assert.equal(headingFor(x,y),i,headings[i]);
 assert.equal(headingFor(0,0,6),6);
 assert.equal(headingFor(0.1,-5),4);
});
test('walking advances by displacement and a stretch lingers before the cat returns upright',()=>{
 assert.deepEqual([0,20,39,41].map(d=>walkingFrame(d,20,2)),[0,1,1,0]);
 assert.deepEqual([-1,0,360,600,1399,1550,2050].map(d=>stretchFrame(d)),[-1,0,1,2,2,3,-1]);
});
test('checked-in generated atlases provide eight idle and sixteen walk poses without repeated cells',async()=>{
 const {heroIdle,catIdle,heroSteps,catSteps,catStretch}=await import('../target-direction-assets.js');
 for(const [asset,size] of [[heroIdle,8],[catIdle,8],[heroSteps,16],[catSteps,16],[catStretch,4]]){
  assert.equal(asset.frames.length,size);
  assert.equal(new Set(asset.frames.map(f=>JSON.stringify(f.rect))).size,size);
  for(const f of asset.frames){assert.ok(f.foot>=0&&f.foot<=f.rect[2]);assert.ok(f.rect[2]>0&&f.rect[3]>0);}
  assert.match(asset.source,/^data:image\/webp;base64,/);
 }
});
