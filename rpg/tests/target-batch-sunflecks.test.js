import assert from 'node:assert/strict';
import test from 'node:test';
import {oakSunfleckOpacity} from '../target-batch-sun.js';

test('bright transmission is bounded to open live leaf gaps inside the light field',()=>{
 assert.equal(oakSunfleckOpacity(0,1),0);
 assert.equal(oakSunfleckOpacity(1,0),0);
 assert.ok(oakSunfleckOpacity(.35,.8)>oakSunfleckOpacity(.20,.8)*1.6);
 assert.ok(oakSunfleckOpacity(.35,.6)>oakSunfleckOpacity(.35,.3));
 for(let x=0;x<=1;x+=.01){
  const a=oakSunfleckOpacity(x,.75),b=oakSunfleckOpacity(x+.01,.75);
  assert.ok(a>=0&&a<=1&&b-a>=0&&b-a<.05);
 }
});
