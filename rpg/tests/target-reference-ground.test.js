import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCalibratedGround,oakDappleSites,oakDappleLight} from '../target-reference-ground.js';

test('the few local light groups remain fixed, small and clear of pond and lawn edge',()=>{
 assert.equal(oakDappleSites.length,12);
 for(const [x,y,rx,ry] of oakDappleSites){
  assert.ok(x>140&&x<660&&y>350&&y<510);
  assert.ok(rx<=19&&ry<=7);
 }
});

test('dapple intensity is deterministic, decorrelated and gentle at 60 fps',()=>{
 for(let i=0;i<oakDappleSites.length;i++){
  assert.equal(oakDappleLight(0,i),.095);
  for(let t=0;t<4000;t+=16){
   const v=oakDappleLight(t,i);
   assert.ok(v>.03&&v<.16);
   assert.ok(Math.abs(v-oakDappleLight(t+16,i))<.003);
  }
 }
 const diffs=oakDappleSites.map((_,i)=>oakDappleLight(1680,i)-oakDappleLight(1030,i));
 assert.ok(diffs.some(x=>x<-.008)&&diffs.some(x=>x>.008));
});

test('ground paints only sampled reference and sparse dapple, with no full-frame shadow overlay',()=>{
 function fakeContext(){
  return {draws:[],save(){},restore(){},setTransform(){},fillRect(){},putImageData(){},createRadialGradient(){return {addColorStop(){}};},
   createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)};},
   drawImage(img,x,y){this.draws.push([this.globalCompositeOperation,this.globalAlpha,img.width,img.height,x,y]);}};
 }
 const buffer=(width,height)=>{const c=fakeContext();return {width,height,getContext:()=>c};};
 const ground=makeCalibratedGround(buffer),a=fakeContext(),b=fakeContext();
 ground.paint(a,1150);ground.paint(b,1920);
 assert.deepEqual(a.draws.slice(0,2),[['multiply',.93,960,344,64,274],['screen',.93,960,344,64,274]]);
 assert.deepEqual(a.draws.slice(2,4),[['multiply',1,212,54,76,340],['screen',1,212,54,76,340]]);
 assert.deepEqual(a.draws.slice(4,6),[['multiply',1,380,116,111,347],['screen',1,380,116,111,347]]);
 assert.deepEqual(a.draws[6],['source-over',1,430,140,65,319]);
 assert.deepEqual(a.draws.slice(0,7),b.draws.slice(0,7));
 assert.equal(a.draws.length,19);
 for(let i=7;i<a.draws.length;i++){
  assert.deepEqual(a.draws[i].slice(2),b.draws[i].slice(2));
  assert.notEqual(a.draws[i][1],b.draws[i][1]);
  assert.ok(a.draws[i][2]<=46&&a.draws[i][3]<=20);
 }
});
