import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {heroAuthored,catAuthored,quietFaceAlpha} from '../target-authored-actor-assets.js';
test('quiet face bitsets match the exact authored RGBA PNG and registered standing cels',()=>{
 assert.doesNotThrow(()=>execFileSync(process.execPath,[fileURLToPath(new URL('../scripts/quiet-face-alpha.mjs',import.meta.url)),'--check']));
 assert.deepEqual(quietFaceAlpha.hero.frames.map(p=>p.i),[0,1,2,3,4,5,6,7]);
 assert.deepEqual(quietFaceAlpha.cat.frames.map(p=>p.i),[2]);
 for(const [set,asset] of [[quietFaceAlpha.hero,heroAuthored],[quietFaceAlpha.cat,catAuthored]])for(const p of set.frames){
  const pose=asset.frames[p.i],alpha=Buffer.from(p.mask,'base64');
  assert.deepEqual(p.rect,pose.rect);assert.equal(p.foot,pose.foot);
  assert.equal(alpha.length,Math.ceil(p.rect[2]*p.rect[3]/8));
  assert.ok(alpha.some(x=>x!==0)&&alpha.some(x=>x!==255));
 }
});
