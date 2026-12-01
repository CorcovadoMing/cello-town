import test from 'node:test';
import assert from 'node:assert/strict';
import {decodePng} from '../../art/next/scene-png.mjs';
import {source as bend} from '../target-batch-01-pond-bend-ripple-trace-native.js';
import {source as upper} from '../target-batch-01-pond-upper-rock-ripples-native.js';

test('unused ripple strips and their interpolation guard are transparent',()=>{
 for(const [src,omitted] of [[bend,[0]],[upper,[0,2,24]]]){
  const p=decodePng(Buffer.from(src.split(',')[1],'base64'));
  assert.equal(p.bpp,4);
  for(const y of omitted)for(let dy=Math.max(0,y-1);dy<Math.min(p.height,y+3);dy++)
   for(let x=0;x<p.width;x++)assert.equal(p.pixels[(dy*p.width+x)*4+3],0);
 }
});
