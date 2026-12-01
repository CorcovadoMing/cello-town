import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {inPond} from '../target-ground.js';

test('the partly buried daisy anchor contains only the dry stone, with a partial-alpha surround',()=>{
 const art=decodePng(readFileSync(new URL('../../art/next/source/reference-match-01/shore-daisy-rear-anchor-native.png',import.meta.url)));
 assert.deepEqual([art.width,art.height,art.bpp],[40,24,4]);
 let solid=0,feather=0;
 for(let y=0;y<art.height;y++)for(let x=0;x<art.width;x++){
  const a=art.pixels[(y*art.width+x)*4+3];
  if(!a)continue;
  assert.equal(inPond(452.5+x,656.5+y),false);
  if(a===255)solid++;else feather++;
 }
 assert.ok(solid>250&&solid<420);
 assert.ok(feather>20);
});
