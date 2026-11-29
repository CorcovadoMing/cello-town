import assert from 'node:assert/strict';
import {test} from 'node:test';
import {edgeGrovePlacement,edgeGroveRoots,edgeGroveWind,makeEdgeGrove} from '../target-batch-edge-grove.js';

test('the right crown overlaps the upper trunk and stays out of the lawn and flower beds',()=>{
 const {canopy,trunk,left,right}=edgeGrovePlacement;
 assert.ok(canopy.x<trunk.x&&canopy.x+canopy.w>trunk.x);
 assert.ok(canopy.y<trunk.y&&canopy.y+canopy.h>trunk.y);
 assert.ok(trunk.y+trunk.h>=edgeGroveRoots.tree.y&&edgeGroveRoots.tree.x<1672);
 assert.ok(left.x<0&&left.x+left.w<160&&left.y+left.h>edgeGroveRoots.left.y);
 assert.ok(right.x>1420&&right.y>edgeGroveRoots.tree.y&&right.y+right.h>941);
});
test('wind is stable at rest and at the roots, articulated at the tips, bounded, and follows the shared gust',()=>{
 for(let i=0;i<100;i++){
  assert.deepEqual(edgeGroveWind(0,i,1,1),{x:0,y:0});
  assert.deepEqual(edgeGroveWind(2350,i,0,1),{x:0,y:0});
  const v=edgeGroveWind(2350,i,1,1), calm=edgeGroveWind(2350,i,1,-1);
  assert.ok(v.x>calm.x&&Math.abs(v.x)<6&&Math.abs(v.y)<2);
 }
 assert.notDeepEqual(edgeGroveWind(2100,2,1,.5),edgeGroveWind(2100,5,1,.5));
 assert.ok(Math.abs(edgeGroveWind(5,2,1,.5).x)<.001);
});
test('empty or undecoded cutouts fail clearly, rather than displaying placeholder blocks',()=>{
 const buffer=(w,h)=>({width:w,height:h,getContext:()=>({
  drawImage(){},getImageData:()=>({data:new Uint8ClampedArray(w*h*4)})
 })});
 assert.throws(()=>makeEdgeGrove({buffer}),/decoded art asset/);
 assert.throws(()=>makeEdgeGrove({buffer,rightTrunk:{width:4,height:4}}),/no usable alpha silhouette/);
});
