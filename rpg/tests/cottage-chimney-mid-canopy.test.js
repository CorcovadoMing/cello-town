import assert from 'node:assert/strict';
import {test} from 'node:test';
import {decodePng} from '../../art/next/scene-png.mjs';
import {source} from '../target-batch-01-cottage-roof-rear-mid-canopy-native.js';

test('chimney-adjacent mid-canopy has anchored blades, not an opaque stone-edge panel',()=>{
 const a=decodePng(Buffer.from(source.split(',')[1],'base64'));
 assert.deepEqual([a.width,a.height,a.bpp],[388,114,4]);
 const rgba=(x,y)=>a.pixels.subarray((y*a.width+x-1284)*4,(y*a.width+x-1284)*4+4);
 for(const p of [[1519,39],[1521,42],[1517,45],[1525,48]]){
  const [r,g,b,alpha]=rgba(...p);
  assert.ok(alpha>=224&&g-b>43&&g>=r*.96);
 }
 for(const p of [[1514,30],[1515,32],[1518,34],[1517,55]])assert.equal(rgba(...p)[3],0);
});
