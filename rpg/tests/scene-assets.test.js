import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildCatalog,replacementPlan} from '../../art/next/scene-assets.mjs';
import {cropPng,decodePng} from '../../art/next/scene-png.mjs';

const {registry,records}=buildCatalog();
const file=p=>fs.readFileSync(new URL('../../'+p,import.meta.url));
const record=id=>registry.get(id)?.record;
test('named door, independent lantern and wall bind exact runtime modules',()=>{
 for(const id of ['cottage-door-ajar-native','cottage-lantern-native','cottage-lantern-wall-native']){
  const r=record(id);
  assert.ok(r.replaceable&&r.hash.length===64&&r.placement.topLeftInScenePx);
  assert.ok(r.runtime.some(x=>x.module.endsWith(id+'.js')&&x.consumers.includes('rpg/target-batch-01.js')));
 }
 assert.equal(records.filter(r=>r.kind==='baked-region').length,5);
 assert.ok(record('composite:cottage-shell').paths.every(x=>file(x).length));
 assert.equal(record('composite:cottage-shell').replaceable,false);
 assert.equal(record('runtime:rpg/target-room-art.png').replaceable,false);
 assert.equal(record('runtime:3D/rural-window.webp').replaceable,false);
});
test('named bloom exports its registered unscaled pixel rectangle, not the sheet or pond',()=>{
 const r=record('atlas:pond-lilies:bloom'),source=file(r.path), full=decodePng(source),a=decodePng(cropPng(source,r.rectangle));
 assert.deepEqual([a.width,a.height],[46,33]);assert.equal(r.replaceable,false);
 for(let y=0;y<a.height;y++){
  const src=((r.rectangle.sy+y)*full.width+r.rectangle.sx)*full.bpp;
  assert.deepEqual(a.pixels.subarray(y*a.width*a.bpp,(y+1)*a.width*a.bpp),full.pixels.subarray(src,src+a.width*a.bpp));
 }
});
test('standalone replacement rejects dimensions and corrupt PNG, carries original geometry',()=>{
 const r=record('cottage-lantern-native'),original=file(r.path);
 const plan=replacementPlan(r,original);
 assert.equal(plan.oldSha,plan.newSha);assert.deepEqual(plan.placement,r.placement);
 assert.throws(()=>replacementPlan(r,cropPng(original,{sx:0,sy:0,w:16,h:16})),/exact source size/);
 const corrupt=Buffer.from(original);corrupt[29]^=255;
 assert.throws(()=>replacementPlan(r,corrupt),/Corrupt PNG/);
 assert.throws(()=>replacementPlan(record('composite:cottage-shell'),original),/Not independently replaceable/);
});
