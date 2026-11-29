import test from 'node:test';
import assert from 'node:assert/strict';
import {preparePlantComposite,recomposePlantPixel} from '../target-plant-composite.js';
test('a plant that moves exposes restored backing and has one silhouette',()=>{
 const w=24,h=12,rgba=new Uint8ClampedArray(w*h*4),mask=new Float32Array(w*h);
 for(let i=0;i<w*h;i++){const x=i%w,y=i/w|0,leaf=x>=5&&x<=8&&y>=3&&y<=8;
  mask[i]=+leaf;rgba.set(leaf?[28,180,38,255]:[61,94,123,255],i*4);}
 const plan=preparePlantComposite(rgba,w,h,mask),output=new Uint8ClampedArray(rgba.length);
 for(const i of plan.active)recomposePlantPixel(plan,i,5,0,output);
 for(let y=3;y<=8;y++)for(let x=5;x<=8;x++)
   assert.deepEqual([...output.slice((y*w+x)*4,(y*w+x)*4+4)],[61,94,123,255]);
 for(let y=3;y<=8;y++)for(let x=10;x<=13;x++)
   assert.deepEqual([...output.slice((y*w+x)*4,(y*w+x)*4+4)],[28,180,38,255]);
 assert.equal(output[3],0);
});
test('stationary leaf is copied exactly, fractional edges blend once',()=>{
 const w=12,h=12,rgba=new Uint8ClampedArray(w*h*4),mask=new Float32Array(w*h);
 for(let i=0;i<w*h;i++){const leaf=(i%w>=4&&i%w<7&&i/w>=2&&i/w<8);mask[i]=+leaf;rgba.set(leaf?[25,171,41,255]:[115,92,57,255],i*4);}
 const plan=preparePlantComposite(rgba,w,h,mask),out=new Uint8ClampedArray(rgba.length);
 const n=5*w+4,src=[...rgba.slice(n*4,n*4+4)];
 recomposePlantPixel(plan,n,0,0,out);assert.deepEqual([...out.slice(n*4,n*4+4)],src);
 recomposePlantPixel(plan,n,.5,0,out);assert.ok(out[n*4]>25&&out[n*4]<115);
});
