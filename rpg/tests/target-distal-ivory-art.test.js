import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
const dir=new URL('../../art/next/source/registered-fence-01/',import.meta.url);
const registrations=JSON.parse(readFileSync(new URL('manifest.json',dir)));
const art=(name)=>decodePng(readFileSync(new URL(name+'.png',dir)));
test('distal ivory petals and the pale sprig remain separate anchored cutouts',()=>{
 const white=registrations.find(p=>p.name==='fence-distal-white-shrub');
 const sprig=registrations.find(p=>p.name==='fence-distal-pale-sprig');
 assert.deepEqual([white.x,white.y,white.anchorX,white.anchorY],[887,96,949,192]);
 assert.deepEqual([sprig.x,sprig.y,sprig.anchorX,sprig.anchorY],[960,75,985,131]);
 assert.ok(sprig.paintDepth<white.anchorY);
 for(const pin of [white,sprig]){
  const image=art(pin.name);
  assert.equal(image.bpp,4);
  assert.deepEqual([image.width,image.height],[pin.w,pin.h]);
  assert.ok(image.transparent>pin.w*pin.h*.60,'not a rectangle of backing pixels');
 }
 const plant=art(sprig.name),at=(x,y)=>plant.pixels[(y*plant.width+x)*4+3];
 assert.equal(at(1,1),0,'do not transport the large trunk behind the new sprig');
 assert.ok(plant.visible>220,'actual leaves remain, not just a few stem pixels');
});
