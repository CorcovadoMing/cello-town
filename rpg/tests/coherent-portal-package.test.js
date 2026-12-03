import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import press from '../target-coherent-portal-data-press.js';
import pull from '../target-coherent-portal-data-pull.js';
import stone from '../target-coherent-portal-data-stone.js';
const base=new URL('../../art/next/source/actors/coherent-portal/',import.meta.url);
const bytes=data=>Buffer.from(data.replace(/^data:image\/png;base64,/,''),'base64');
test('flat portal modules reproduce the authored source frames and registrations byte-for-byte',async()=>{
 for(const [kind,atlas] of [['pressure',press],['pull',pull]]){
  const source='whole-body-indoor-'+kind;
  assert.deepEqual(bytes(atlas.sheet),await readFile(new URL(source+'-authored.png',base)));
  assert.deepEqual(atlas.frames,JSON.parse(await readFile(new URL(source+'-registration.json',base),'utf8')));
  assert.equal(atlas.frames.length,29);
 }
 for(const [kind,asset] of Object.entries(stone))
  assert.deepEqual(bytes(asset),await readFile(new URL('coherent-stone-frame-'+kind+'.png',base)));
});
