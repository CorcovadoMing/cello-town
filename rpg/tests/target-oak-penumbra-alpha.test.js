import test from 'node:test';
import assert from 'node:assert/strict';
import {createCanopyGust} from '../target-canopy-gust.js';

test('the sparse moving mask is byte-identical to the same full wind raster, also at and beyond edges',()=>{
 let seed=173,total=0;
 const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>24;};
 for(const w of [15,223])for(const h of [11,144])for(const side of ['left','right']){
  const rgba=new Uint8ClampedArray(w*h*4);
  for(let i=0;i<rgba.length;i++)rgba[i]=next()>125?next():0;
  const render=createCanopyGust({rgba,w,h,x:-45,y:-155,side,reuseOutput:true});
  const out=new Uint8ClampedArray(rgba.length),ow=Math.floor(w/2)+2,oh=Math.floor(h/2)+3;
  const params={x0:-1,y0:-3,w:ow,h:oh,stride:ow*2+8};
  const mask=new Uint8Array(params.stride*oh),fill=render.alphaLattice(mask,params);
  for(const t of [0,33.3333,166.6,377,922,1450,2450,4300,12190]){
   render(out,t);fill(t);
   for(let j=0;j<oh;j++)for(let i=0;i<ow;i++){
    const row=params.y0+j*2,col=params.x0+i*2,o=j*params.stride+i*2;
    const valid=row>=0&&col>=0&&row<h&&col<w,k=(row*w+col)*4+3;
    assert.equal(mask[o],valid?out[k]:0);assert.equal(mask[o+1],valid?rgba[k]:0);total++;
   }
  }
 }
 assert.equal(total,182268);
});
