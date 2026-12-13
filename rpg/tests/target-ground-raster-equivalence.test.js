import test from 'node:test';
import assert from 'node:assert/strict';
import {createTargetNavigation,objectAt,targetSize} from '../target-ground.js';
import {previewPatioLayout} from '../target-patio.js';

test('outdoor raster preserves each blocked cell, including partial edge cells and excluded objects',()=>{
 const {width,height}=targetSize, layout=previewPatioLayout.objects, margin=13;
 const offsets=[[0,0],[margin,0],[-margin,0],[0,margin],[0,-margin],[margin*.707,margin*.707],[margin*.707,-margin*.707],[-margin*.707,margin*.707],[-margin*.707,-margin*.707]];
 for(const skip of [new Set(),new Set(['patio-table','planter'])]){
  const nav=createTargetNavigation(margin,skip,layout);
  for(let y=2;y<height+2;y+=4)for(let x=2;x<width+2;x+=4){
   const free=!offsets.some(([dx,dy])=>{
    const a=x+dx,b=y+dy;
    return a<0||a>=width||b<0||b>=height||!!objectAt(a,b,skip,layout);
   });
   assert.equal(nav.isWalkable(x,y),free,x+','+y);
  }
 }
});
