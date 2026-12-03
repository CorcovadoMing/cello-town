import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {source} from '../target-batch-01-shore-front-fan-broad-blade-native.js';

test('the distinct small shoreline sedge has a separately registered root and intact open blade shapes',()=>{
 const a=decodePng(Buffer.from(source.split(',')[1],'base64'));
 const data=JSON.parse(readFileSync(new URL('../../art/next/manifest.json',import.meta.url))).assets;
 const p=data.find(p=>p.id==='shore-front-fan-broad-blade-native');
 assert.deepEqual([a.width,a.height,a.bpp],[82,116,4]);
 assert.deepEqual(p.primaryRectInAtlasPx,[0,0,82,69]);
 assert.deepEqual(p.placement.boxPx,{width:82,height:69});
 const s=p.secondaryPlacement;
 assert.deepEqual(s.rectInAtlasPx,[0,69,82,47]);
 assert.deepEqual([s.topLeftInScenePx.x+s.pivotInBoxPx.x,s.topLeftInScenePx.y+s.pivotInBoxPx.y],[468,928]);
 const alpha=(x,y)=>a.pixels[((y-889+69)*a.width+x-433)*4+3];
 for(const p of [[447,909],[483,909],[470,928]])assert.ok(alpha(...p)>=200);
 for(const p of [[438,897],[493,918],[503,924]])assert.equal(alpha(...p),0);
});
