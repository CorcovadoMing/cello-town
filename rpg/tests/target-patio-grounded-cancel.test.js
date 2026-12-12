import test from 'node:test';
import assert from 'node:assert/strict';
import {createPatioCat} from '../target-patio-cat.js';
test('canceling furniture jumps before lift leaves the paws on the ground',()=>{
 for(const kind of ['lap','bench','table','table-play','long-bench']){
  for(const dt of [0,81,162,163,240,400]){
   const driver=createPatioCat(),root={x:4,y:6};
   const seat={id:'west'},o={kind,launch:root,land:{x:23,y:-10},surfaceId:'west',drawDepth:2,heading:1,pose:kind==='table-play'?'play':'rest'};
   const props={seat,cat:root,options:[o],walkable:()=>true};
   driver.sample(0,props);
   assert.equal(driver.sample(3200,props).phase,'approach');
   assert.equal(driver.sample(3200,props).phase,'up');
   const cancelled=driver.sample(3200+dt,{...props,blocked:true});
   if(dt<163)assert.equal(cancelled,null);
   else {
    assert.equal(cancelled.phase,'down');
    assert.equal(driver.sample(3699+dt,props).phase,'down');
   }
   assert.equal(driver.sample(3701+dt,props),null);
  }
 }
});

test('a cancelled airborne climb falls from the current body position, without a second lift',()=>{
 const driver=createPatioCat(),launch={x:4,y:42},seat={id:'west'},o={kind:'bench',launch,land:{x:23,y:20},surfaceId:'west',drawDepth:40,heading:1,pose:'rest'};
 const props={seat,cat:launch,options:[o],walkable:()=>true};
 driver.sample(0,props);driver.sample(3200,props);driver.sample(3200,props);
 const up=driver.sample(3500,props),first=driver.sample(3500,{...props,blocked:true});
 assert.deepEqual([first.x,first.y],[up.x,up.y]);
 for(let t=3501,previous=first;t<4000;t+=10){
  const falling=driver.sample(t,{...props,blocked:true});
  assert.equal(falling.phase,'down');assert.ok(falling.y>previous.y&&falling.x<previous.x);previous=falling;
 }
 assert.equal(driver.sample(4000,props),null);
});
