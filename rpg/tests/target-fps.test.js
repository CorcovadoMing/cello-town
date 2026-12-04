import test from 'node:test';
import assert from 'node:assert/strict';
import {makeTownFps} from '../target-fps.js';
test('separates callbacks, actual paints and walking sprite changes',()=>{
 const fps=makeTownFps({interval:1000});
 for(let i=0;i<=60;i++)fps.mark(i*1000/60+1,i%2===0,Math.floor(i/6)%4,'outdoor');
 const got=fps.view();
 assert.equal(Math.round(got.fps),60);
 assert.equal(Math.round(got.canvas),30);
 assert.equal(Math.round(got.steps),10);
 assert.ok(got.slowMs>16&&got.slowMs<17);
});
test('no walks show no pose rate; unchanged canvas is not counted and scenes reset',()=>{
 const fps=makeTownFps({interval:250});
 fps.mark(0,true);fps.mark(250,false);
 assert.equal(fps.view().steps,null);assert.equal(fps.view().canvas,0);
 fps.mark(260,true,null,'room');assert.equal(fps.view(),null);
 fps.mark(510,true,null,'room');assert.equal(fps.view().scene,'room');
 fps.reset();assert.equal(fps.view(),null);
});
test('renderer selection and fallback never publish frames from the previous backend',()=>{
 const frames=makeTownFps({interval:800});
 for(let t=0;t<=960;t+=160)frames.mark(t,true,null,'outdoor','0:canvas2d');
 assert.equal(frames.view().canvas,6.25);
 frames.mark(1000,false,null,'outdoor','1:pending');
 frames.mark(1050,true,null,'outdoor','1:webgl2');
 assert.equal(frames.view(),null);
 for(let t=1070;t<=1850;t+=20)frames.mark(t,true,null,'outdoor','1:webgl2');
 assert.equal(frames.view().canvas,50);
 assert.equal(frames.view().slowMs,20);
 frames.mark(1900,true,null,'outdoor','1:lost');
 assert.equal(frames.view(),null);
 for(let t=1940;t<=2700;t+=40)frames.mark(t,true,null,'outdoor','1:lost');
 assert.equal(frames.view().canvas,25);
 assert.equal(frames.view().slowMs,40);
});
