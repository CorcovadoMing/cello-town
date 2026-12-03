import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {packedTownArtGroups,packedTownArtEntries,loadPackedTownArt} from '../target-outdoor-pack.js';

test('outdoor pack generation and URL versions are reproducible',()=>{
 const result=spawnSync(process.execPath,[fileURLToPath(new URL('../scripts/pack-outdoor-art.mjs',import.meta.url)),'--check'],{encoding:'utf8'});
 assert.equal(result.status,0,result.stderr);
});

test('each packed source equals the separately editable native image',async()=>{
 const names=Object.keys(packedTownArtEntries);
 assert.ok(names.length>100);
 assert.ok(packedTownArtGroups.length<names.length);
 for(const name of names){
  const original=await import(new URL('../'+name,import.meta.url).href);
  const actual=await loadPackedTownArt(name,()=>assert.fail('unexpected fallback for '+name));
  assert.equal(actual.source,original.source,name);
 }
});

test('a missing asset key keeps the original independent fallback',async()=>{
 let calls=0;
 const result=await loadPackedTownArt('independent-image.js',()=>{calls++;return {source:'original'};});
 assert.equal(calls,1);
 assert.deepEqual(result,{source:'original'});
});
