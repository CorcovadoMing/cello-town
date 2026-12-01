import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {inPond} from '../target-ground.js';

test('middle bend refraction backing is a local, water-only alpha mat',()=>{
 const im=decodePng(readFileSync(new URL('../../art/next/source/reference-match-01/pond-bend-contact-native.png',import.meta.url)));
 assert.deepEqual([im.width,im.height,im.bpp],[47,67,4]);
 let coverage=0;
 for(let y=0;y<im.height;y++)for(let x=0;x<im.width;x++){
  const i=(y*im.width+x)*im.bpp,alpha=im.pixels[i+3];
  if(!alpha)continue;
  coverage++;
  assert.ok(inPond(x+351.5,y+786.5),'the mat may not paint above-water stone or roots');
  assert.ok(alpha<220,'the existing water must remain visible behind the mat');
 }
 assert.ok(coverage>1000&&coverage<1500);
});
