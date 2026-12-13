import test from 'node:test';
import assert from 'node:assert/strict';
import {roomCatTapResponse,catRoomTapDuration} from '../target-room-cat-response.js';
import {createRoomCatWakeLook,roomCatWakeStep} from '../target-room-cat-response.js';
import {catSpawn,createRoomNavigation} from '../target-room.js';
import {idleDisplacement} from '../target-actor-idle.js';

test('real room touch gives anticipation, a larger listen tilt, and an opposite ear rebound in the same time',()=>{
 const a=roomCatTapResponse(4,32),f=roomCatTapResponse(4,145),end=roomCatTapResponse(4,355);
 assert.ok(a.look<0&&roomCatTapResponse(4,190).look>.22&&end.look<0);
 assert.ok(f.ear>2&&end.ear<0&&f.nod>0);
 assert.ok(roomCatTapResponse(4,286).tail<-.8);
 assert.deepEqual([f.x,f.y,f.groom,f.loaf],[0,0,0,0]);
 for(const ms of [0,catRoomTapDuration-1]){
  const reset=roomCatTapResponse(4,ms);
  assert.deepEqual([reset.ear,reset.look,reset.nod,reset.tail],[0,0,0,0]);
 }
 assert.equal(catRoomTapDuration,525);
 assert.equal(roomCatTapResponse(4,catRoomTapDuration),null);
 assert.equal(roomCatTapResponse(null,100),null);
});

test('listening moves the head silhouette without moving any paw or lower-body sample',()=>{
 let largest=0;
 for(let heading=0;heading<8;heading++)for(let y=1;y<51;y++)for(let x=0;x<64;x++){
  const d=idleDisplacement('cat',heading,x,y,64,51,roomCatTapResponse(heading,145),true);
  if(y>=39)assert.deepEqual(d,[0,0]);
  largest=Math.max(largest,Math.hypot(...d));
 }
 assert.ok(largest>=5&&largest<8);
});

test('the mirror paints the listening gesture from its own native atlas heading inside the existing glass clip',async()=>{
 const {makeRoomOptics,mirrorProjection}=await import('../target-room-optics.js');
 const log=[],grad={addColorStop(){}};
 const g=new Proxy({},{
  get(_,method){
   if(method==='createLinearGradient'||method==='createRadialGradient')return ()=>grad;
   if(method==='getImageData')return (_x,_y,w,h)=>({data:new Uint8ClampedArray(w*h*4)});
   return (...args)=>log.push([method,...args]);
  }
 });
 const mirror=makeRoomOptics(()=>({getContext:()=>g}),[]);
 const actor={x:698,y:800,heading:2,walking:false};
 const layer={idle:Array.from({length:8},(_,h)=>({rect:[0,0,54,50],foot:27,sheet:{h}})),stride:16};
 const projected=mirrorProjection(actor,54,50,1.1);
 assert.ok(projected&&projected.heading!==actor.heading);
 const original={name:'original glass'};
 const descriptor={actor,layer,sprite:heading=>({pose:layer.idle[heading]})};
 log.length=0;
 assert.ok(mirror.drawMirror(g,original,[{...descriptor,paintPose:(ctx,pose,heading)=>
  log.push(['planted listen',pose.sheet.h,roomCatTapResponse(heading,145)])}],()=>1.1));
 const clipped=log.findIndex(([m])=>m==='clip'),animated=log.findIndex(([m])=>m==='planted listen');
 const glaze=log.findIndex(([m,img])=>m==='drawImage'&&img===original);
 assert.ok(clipped>=0&&clipped<animated&&animated<glaze);
 assert.equal(log[animated][1],projected.heading);
 assert.deepEqual(log[animated][2],roomCatTapResponse(projected.heading,145));
 assert.notEqual(log[animated][2].look,roomCatTapResponse(actor.heading,145).look);
 log.length=0;
 assert.ok(mirror.drawMirror(g,original,[descriptor],()=>1.1));
 assert.ok(log.some(([m,img])=>m==='drawImage'&&img===layer.idle[projected.heading].sheet));
 assert.ok(!log.some(([m])=>m==='planted listen'));
});

test('a stationary off-axis close listener receives a full native direction change, not an away-facing tilt',async()=>{
 const {roomCatTapFocus,roomCatTapSample}=await import('../target-room-cat-response.js');
 const c={x:503,y:903,heading:2},h={x:519,y:846};
 const plan=roomCatTapFocus(c,h);
 assert.deepEqual(plan,[2,3,4]);
 assert.deepEqual([0,72,130,131,300,510].map(t=>roomCatTapSample(2,t,plan)?.heading),[2,3,3,4,4,4]);
 assert.equal(roomCatTapSample(2,72,plan)?.cueTime,null);
 assert.equal(roomCatTapSample(2,525,plan),null);
 assert.deepEqual(roomCatTapFocus(c,h,()=>false),[]);
 assert.deepEqual(roomCatTapFocus(c,{x:511,y:900}),[]);
 assert.deepEqual(roomCatTapFocus(c,{x:519,y:620}),[]);
 assert.equal(roomCatTapSample(2,260,[]).key,roomCatTapResponse(2,260).key);
});

test('a tucked doorway cat can step onto visible floor without entering the pianist’s ground space',()=>{
 const h={x:220,y:790},c={...catSpawn,heading:1},nav=createRoomNavigation(),clear=(a,b)=>nav.lineClear(a,b);
 const goal=roomCatWakeStep(c,h,clear);
 assert.deepEqual(goal,{x:c.x,y:803});
 assert.ok(nav.lineClear(c,goal));
 assert.ok(Math.hypot(goal.x-h.x,goal.y-h.y)>55);
 assert.equal(roomCatWakeStep(c,h,()=>false),null);
 assert.equal(roomCatWakeStep({...c,x:235},h,clear),null);
 assert.equal(roomCatWakeStep({...c,y:805},h,clear),null);
});
test('the cold-touch look waits for a real rise and step and advances one complete pose at a time',()=>{
 const plan=createRoomCatWakeLook(),h={x:220,y:790},c={x:274,y:803,heading:0};
 const request=()=>plan.request(c,h,()=>true);
 request();assert.equal(plan.sample(0),null);
 request();assert.equal(plan.sample(100,{rising:true}),null);
 assert.equal(plan.sample(310,{rising:true}),null);
 assert.equal(plan.sample(390),0);
 assert.equal(plan.sample(535),7); // even one late paint cannot skip the three-quarter pose
 assert.equal(plan.sample(610),6);
 assert.equal(plan.sample(680),6);
 assert.equal(plan.sample(726),null);
 request();plan.sample(800,{rising:true});
 assert.equal(plan.sample(820,{blocked:true}),null);
 assert.equal(plan.sample(840),null);
});
