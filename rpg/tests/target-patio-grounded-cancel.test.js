import test from 'node:test';
import assert from 'node:assert/strict';
import {createPatioCat,patioCatTakeoffCel} from '../target-patio-cat.js';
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
    const min=dt<170?271:300;
    assert.equal(driver.sample(3200+dt+min-1,props).phase,'down');
    assert.equal(driver.sample(3700+dt,props),null);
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
 let previous=first,landed=0;
 for(let dt=1;dt<=500;dt++){
  const falling=driver.sample(3500+dt,{...props,blocked:true});
  if(!falling){landed=dt;break;}
  assert.equal(falling.phase,'down');assert.ok(falling.y>previous.y&&falling.x<previous.x);
  previous=falling;
 }
 assert.ok(landed>=390&&landed<=500);
 assert.ok(Math.hypot(previous.x-launch.x,previous.y-launch.y)<.005);
});

test('a normal perch descent near the planted touchdown eases into its exact endpoint',()=>{
 const driver=createPatioCat(),cat={x:606,y:450},seat={id:'west'};
 const props={seat,cat,options:[{kind:'bench',launch:cat,land:{x:647,y:408},surfaceId:'bench',drawDepth:452,pose:'rest',heading:2}],walkable:()=>true};
 const frame=(t,blocked=false)=>driver.sample(t,{...props,blocked});
 frame(0);frame(3200);frame(3200);assert.equal(frame(3780).phase,'perch');
 const start=frame(4000,true);assert.deepEqual([start.x,start.y],[647,408]);
 const last=frame(4484,true);assert.equal(last.phase,'down');
 assert.ok(cat.y-last.y>0&&cat.y-last.y<.55);
 assert.equal(frame(4500,true),null);
});

test('fully airborne patio cat silhouettes wait for the physical takeoff',()=>{
 for(let i=0;i<=28;i++)assert.ok(patioCatTakeoffCel(i/100)<=2);
 assert.equal(patioCatTakeoffCel(.280001),3);assert.equal(patioCatTakeoffCel(.52),4);
});
