import assert from 'node:assert/strict';
import test from 'node:test';
import {makeAlphaMaskReader} from '../target-batch-sun.js';

function fakeBuffer(stats,{failAtlas=false}={}){
 return (width,height)=>{
  const surface={width,height,data:new Uint8Array(width*height),getContext(){return ctx;}};
  const ctx={
   clearRect(){surface.data=new Uint8Array(surface.width*surface.height);},
   drawImage(src,x,y,w,h){
    assert.equal(src.width,w);assert.equal(src.height,h);
    for(let j=0;j<h;j++)surface.data.set(src.data.slice(j*w,j*w+w),(y+j)*surface.width+x);
   },
   getImageData(_x,_y,w,h){
    stats.push({width:surface.width,read:[w,h]});
    if(failAtlas&&surface.width===4)throw new RangeError('fake atlas failure');
    const data=new Uint8ClampedArray(w*h*4);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++)data[(j*w+i)*4+3]=surface.data[j*surface.width+i];
    return {data};
   }
  };
  return surface;
 };
}
const caster=(buffer,w,h,values)=>{const alpha=buffer(w,h);
 return {surface:{width:w,height:h,data:Uint8Array.from(values)},alpha,alphaContext:alpha.getContext('2d')};
};
test('a single atlas read preserves alpha, pose revisions, and updated crop positions',()=>{
 const log=[],buffer=fakeBuffer(log),read=makeAlphaMaskReader(buffer,{width:4,maxHeight:4});
 const a=caster(buffer,3,2,[1,2,3,4,5,6]),b=caster(buffer,2,1,[231,9]);
 read(new Map());assert.equal(log.length,0);
 read(new Map([[a,8],[b,21]]));assert.equal(log.length,1);assert.deepEqual(log[0].read,[3,3]);
 assert.deepEqual([...a.alphaMask],[1,2,3,4,5,6]);assert.deepEqual([...b.alphaMask],[231,9]);
 assert.deepEqual([a.alphaStamp,b.alphaStamp],[8,21]);
 b.surface.data.set([22,0]);read(new Map([[b,22]]));
 assert.deepEqual([...b.alphaMask],[22,0]);assert.deepEqual([a.alphaStamp,b.alphaStamp],[8,22]);
});
test('size-limit and unavailable atlas both retain exact per-caster reads',()=>{
 for(const failAtlas of [false,true]){
  const log=[],buffer=fakeBuffer(log,{failAtlas}),read=makeAlphaMaskReader(buffer,{width:4,maxHeight:failAtlas?4:2});
  const a=caster(buffer,3,2,[0,255,0,255,0,255]),b=caster(buffer,2,1,[31,15]);
  read(new Map([[a,4],[b,2]]));
  assert.deepEqual(log.map(x=>x.width),failAtlas?[4,3,2]:[3,2]);
  assert.deepEqual([...a.alphaMask],[0,255,0,255,0,255]);assert.deepEqual([...b.alphaMask],[31,15]);
  assert.deepEqual([a.alphaStamp,b.alphaStamp],[4,2]);
 }
});

test('normal atlas reads never allocate lazy per-caster contexts; fallback allocates each once',()=>{
 for(const failAtlas of [false,true]){
  const log=[],allocations=[],base=fakeBuffer(log,{failAtlas});
  const buffer=(w,h)=>{allocations.push([w,h]);return base(w,h);};
  const read=makeAlphaMaskReader(buffer,{width:4,maxHeight:4});
  const a={surface:{width:2,height:1,data:Uint8Array.of(11,255)},alpha:{width:2,height:1}};
  read(new Map([[a,1]]));
  read(new Map([[a,2]]));
  assert.deepEqual([...a.alphaMask],[11,255]);
  assert.equal(a.alphaStamp,2);
  assert.equal(!!a.alphaContext,failAtlas);
  assert.deepEqual(allocations,failAtlas?[[4,4],[2,1]]:[[4,4]]);
 }
});
