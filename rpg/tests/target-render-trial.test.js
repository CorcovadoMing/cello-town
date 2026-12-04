import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRenderTrial} from '../target-render-trial.js';
test('the ordinary Next link always defaults to unchanged Canvas 2D',()=>{
 const t=createRenderTrial('https://example.test/next/?unknown=1');
 assert.deepEqual(t.read(),{selected:'canvas2d',active:'canvas2d',generation:0});
 t.mark('webgl2'); assert.equal(t.read().active,'canvas2d');
});
test('the QA deep link opts in but only an actual pass reports WebGL 2',()=>{
 const t=createRenderTrial('https://example.test/next/?render=webgl2');
 assert.equal(t.read().active,'pending'); t.mark('webgl2'); assert.equal(t.read().active,'webgl2');
 t.mark('lost');assert.equal(t.read().active,'lost'); assert.equal(t.read().selected,'webgl2');
 t.select('canvas2d'); t.select('webgl2');
 assert.deepEqual(t.read(),{selected:'webgl2',active:'pending',generation:2});
 t.mark('unavailable');assert.equal(t.read().active,'unavailable');
});
test('expanded preview reports partial fallback honestly and resets between modes',()=>{
 const t=createRenderTrial('https://example.test/next/?render=webgl2all');
 t.mark('webgl2','flowers');t.mark('unavailable','fence');
 assert.equal(t.read().active,'mixed');
 assert.deepEqual(t.coverage(),{flowers:'webgl2',fence:'unavailable'});
 t.mark('lost','flowers');assert.equal(t.read().active,'lost');
 t.select('canvas2d');assert.deepEqual(t.coverage(),{});
});
