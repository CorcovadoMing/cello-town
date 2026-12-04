import test from 'node:test';
import assert from 'node:assert/strict';
import {catOutdoorForepawsAsset} from '../target-authored-cat-outdoor-forepaws.js';
import {catLoafAsset} from '../target-authored-cat-loaf.js';

test('full outdoor forepaws sequence keeps the cat foot registration and does not replace indoor doze cels',()=>{
 const {frames,source}=catOutdoorForepawsAsset;
 const png=Buffer.from(source.split(',')[1],'base64');
 assert.equal(png.readUInt32BE(16),63*6);
 assert.equal(png.readUInt32BE(20),51*4);
 assert.equal(frames.length,21);
 assert.equal(catLoafAsset.frames.length,24);
 assert.deepEqual(frames.map(({foot,phase,rect},i)=>[foot,phase,...rect]),
   catLoafAsset.frames.slice(0,21).map(({foot,phase},i)=>[foot,phase,i%6*63,Math.floor(i/6)*51,63,51]));
});
