import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const read=(file)=>readFile(new URL('../'+file,import.meta.url),'utf8');
const packs=['target-motion-assets.js','target-patio-art.js','target-pond-stones-art.js'];
const urls=(html)=>Array.from(html.matchAll(/<link\s+rel="modulepreload"\s+href="([^"]+)"/g),m=>m[1]);

test('only explicit legacy previews preload the exact legacy bitmap import URLs',async()=>{
 const motion=await read('target-motion.js'),canonical=urls(await read('visual-walk.html'));
 const previews=await Promise.all(['visual-concept-walk.html','visual-batch-01.html'].map(async p=>urls(await read(p))));
 const explicitHtml=await Promise.all(['visual-concept-walk.html','visual-batch-01.html'].map(read));
 for(const pack of packs){
  const dynamic=Array.from(motion.matchAll(/\bimport\('([^']+)'\)/g),m=>m[1]).filter(u=>u.startsWith('./'+pack+'?'));
  assert.equal(dynamic.length,1,pack+' must be dynamically imported exactly once');
  assert.ok(!canonical.some(u=>u.includes(pack)),pack+' must not preload on native startup');
  for(const [i,hints] of previews.entries()){
   assert.deepEqual(hints.filter(u=>u.includes(pack)),dynamic);
   assert.ok(explicitHtml[i].includes('href="'+dynamic[0]+'" fetchpriority="low"'));
  }
  assert.ok(!motion.split('\n').some(line=>/^import\s/.test(line)&&line.includes(pack)),pack+' must not be a static native dependency');
 }
});
