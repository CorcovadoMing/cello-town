import test from 'node:test';
import assert from 'node:assert/strict';
import {crownWeight,shadeWeight,treeBreeze,crownPatch,shadePatch,makeTreeWind} from '../target-tree-wind.js';
test('crown and shade share one gust, but fine leaf motion is not rigidly linked to the trunk',()=>{
 assert.deepEqual(treeBreeze(0),{bough:0,tip:0,shade:0});
 for(let t=0;t<12000;t+=113){
  const f=treeBreeze(t); assert.equal(f.bough,f.shade);
  assert.ok(Math.abs(f.tip)<1.2&&Math.abs(f.bough)<1.35);
 }
 const f=treeBreeze(1210);assert.notEqual(f.tip,f.bough);
});
test('tree roots and patch seams stay still; airy leaves and dappled grass can move',()=>{
 assert.ok(crownWeight(125,95)>.5);
 assert.ok(shadeWeight(425,362)>.5);
 assert.ok(shadeWeight(275,355)<.02);
 assert.equal(crownWeight(0,80),0);
 assert.equal(crownWeight(280,273),0);
 for(const x of [45,134,479,519])assert.equal(crownWeight(x,196),0);
 assert.equal(shadeWeight(420,522),0);
 assert.equal(shadeWeight(557,430),0);
 assert.equal(crownPatch.height,shadePatch.y);
});
test('tree wind writes only its masked rectangles and restores source pixels at rest',()=>{
 const surfaces=[];
 function canvas(w,h){
  const initial=new Uint8ClampedArray(w*h*4);
  for(let i=0;i<initial.length;i+=4){
   initial[i]=(i*17)%247;initial[i+1]=(i*67)%251;initial[i+2]=(i*97)%239;initial[i+3]=255;
  }
  const pixels=initial.slice(),writes=[];
  const g={
   drawImage(){},
   getImageData(){return {data:pixels.slice()};},
   createImageData(){return {data:new Uint8ClampedArray(pixels.length),width:w,height:h};},
   putImageData({data},dx,dy,x,y,ww,hh){
    assert.equal(dx,0);assert.equal(dy,0);
    assert.ok(x>=0&&y>=0&&ww>0&&hh>0&&x+ww<=w&&y+hh<=h);
    writes.push({x,y,ww,hh});
    for(let j=y;j<y+hh;j++){
     const l=(j*w+x)*4,r=l+ww*4;pixels.set(data.subarray(l,r),l);
    }
   }
  };
  const c={getContext(){return g;}};surfaces.push({initial,pixels,writes,w,h});
  return c;
 }
 const wind=makeTreeWind({},canvas);
 wind.advance(2123);
 for(const {initial,pixels,writes,w,h} of surfaces){
  assert.equal(writes.length,1);assert.ok(writes[0].ww*writes[0].hh<w*h);
  assert.notDeepEqual(pixels,initial);
 }
 wind.advance(0);
 for(const {initial,pixels,writes} of surfaces){
  assert.deepEqual(writes[1],writes[0]);assert.deepEqual(pixels,initial);
 }
});
