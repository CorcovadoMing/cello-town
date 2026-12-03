import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decodePng} from '../../art/next/scene-png.mjs';
import {source} from '../target-batch-01-cottage-east-eave-fascia-return-native.js';
import {loadPackedTownArt} from '../target-outdoor-pack.js';

test('east eave timber corbel is connected and tapered without painting the neighboring wall',async()=>{
 const a=decodePng(Buffer.from(source.split(',')[1],'base64'));
 assert.deepEqual([a.width,a.height,a.bpp],[128,32,4]);
 const pixel=(x,y)=>a.pixels.subarray(((y-184)*a.width+x-1493)*4,((y-184)*a.width+x-1493)*4+4);
 const k=pixel(1588,206),l=pixel(1587,210);
 assert.ok(k[3]===255&&l[3]===255&&k[0]>k[1]&&k[1]>k[2]);
 assert.ok(pixel(1593,213)[3]>120&&pixel(1593,213)[3]<230);
 for(const p of [[1584,214],[1601,205],[1597,212],[1586,215]])assert.equal(pixel(...p)[3],0);
 const packed=await loadPackedTownArt('target-batch-01-cottage-east-eave-fascia-return-native.js',()=>{throw Error('Missing fascia in packed artwork')});
 assert.equal(packed.source,source);
});
