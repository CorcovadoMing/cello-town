import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {source} from '../target-batch-01-cottage-barrel-rear-climbing-leaves-native.js';
import {loadPackedTownArt} from '../target-outdoor-pack.js';
import {decodePng} from '../../art/next/scene-png.mjs';

test('cottage rear-climber upper fork preserves its absolute stem pivot and packed paint',async()=>{
 const raw=Buffer.from(source.split(',')[1],'base64');
 const a=decodePng(raw);
 const manifest=JSON.parse(readFileSync(new URL('../../art/next/manifest.json',import.meta.url)));
 const part=manifest.assets.find(x=>x.id==='cottage-barrel-rear-climbing-leaves-native');
 assert.deepEqual([a.width,a.height,a.bpp],[36,79,4]);
 assert.deepEqual([part.placement.boxPx.width,part.placement.boxPx.height],[36,79]);
 const {topLeftInScenePx:{x,y},pivotInBoxPx:{x:px,y:py}}=part.placement;
 assert.deepEqual([x+px,y+py],[1417,410]);
 const opacity=(u,v)=>a.pixels[((v-y)*a.width+u-x)*4+3];
 for(const p of [[1418,338],[1419,344],[1432,352]])assert.ok(opacity(...p)>=219);
 assert.ok(opacity(1424,353)>145,'connected rising stem');
 for(const p of [[1419,335],[1409,342],[1435,342],[1427,342]])assert.equal(opacity(...p),0);
 const packed=await loadPackedTownArt('target-batch-01-cottage-barrel-rear-climbing-leaves-native.js',()=>{throw Error('Packed member missing')});
 assert.equal(packed.source,source);
});
