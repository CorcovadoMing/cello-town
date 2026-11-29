import test from 'node:test';import assert from 'node:assert/strict';
import {cottageRetouch,cottageLeafMask,cottageSashWeight,paintCottageRetouch} from '../target-cottage-retouch.js';
test('baked panel is masked without overlapping right bookstand, stone jamb or outer paths',()=>{
 for(const p of [[1220,280],[1223,322],[1236,375]])assert.ok(cottageLeafMask(...p)>.97);
 for(const p of [[1249,290],[1269,300],[1310,375],[1195,299],[1225,413],[1248,244]])assert.equal(cottageLeafMask(...p),0);
});
test('upper sash moves seven source pixels with no edit into roofing or lower doorway',()=>{
 assert.equal(cottageRetouch.shift,7);assert.equal(cottageSashWeight(1256,123),1);
 for(const p of [[1253,40],[1308,98],[1188,142],[1210,166],[1256,224]])assert.equal(cottageSashWeight(...p),0);
});
test('localized atlas draws only the two disjoint source rects',()=>{
 const calls=[],ctx={drawImage:(...v)=>calls.push(v)},asset={};
 paintCottageRetouch(ctx,asset);
 assert.equal(calls.length,2);
 for(const [i,key] of ['sash','opening'].entries()){
  const a=cottageRetouch[key],c=calls[i];
  assert.deepEqual(c,[asset,a.atlasX,a.atlasY,a.width,a.height,a.x,a.y,a.width,a.height]);
 }
});
