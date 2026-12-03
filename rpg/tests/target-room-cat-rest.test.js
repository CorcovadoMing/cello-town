import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomCatRest} from '../target-room-cat-rest.js';
import {catFaceGroomFrame,catFaceGroomActiveMs,catFaceGroomTimeline} from '../target-authored-cat-groom.js';
const frame=catFaceGroomFrame;
const options={eligible:true,groomFrame:frame};
test('the piano room keeps the exact continuous wash timeline, then transfers already seated',()=>{
 const r=createRoomCatRest(),seen=[];
 for(let t=0;t<24000;t+=10){
  const p=r.sample(t,options);if(p?.key!==seen.at(-1)?.key&&p)seen.push({...p,t});
 }
 const first=seen.find(e=>e.key==='wash:action:7'), lastWipe=seen.findLast(e=>e.key==='wash:action:10');
 const firstRest=seen.findIndex(e=>e.atlas==='loaf');
 assert.ok(catFaceGroomActiveMs>=15000);
 assert.ok(lastWipe.t-first.t>14800);
 assert.ok(firstRest>0);
 assert.equal(seen[firstRest-1].key,'wash:action:14');
 assert.equal(seen[firstRest].key,'loaf:fold:0');
 assert.ok(seen.some(e=>e.key==='loaf:rest:8'));
 assert.equal(seen.filter(e=>e.key==='wash:action:7').length,12);
});
test('a call mid same-paw high stroke performs the original grounded release, without a new wash',()=>{
 const r=createRoomCatRest();let t;
 for(t=0;t<13000;t+=10)if(r.sample(t,options)?.key==='wash:action:28')break;
 assert.ok(t<13000);
 const trace=[];
 for(let i=t+10;i<t+1000;i+=10){
  const p=r.sample(i,{...options,departing:i<t+30});
  if(p&&p.key!==trace.at(-1))trace.push(p.key);
 }
 assert.deepEqual(trace,[28,32,33,17,18,19,20].map(i=>'wash:release:'+i));
 // A new visit can choose its own distinct standalone loaf, without a wash.
 r.reset();let action;
 for(let i=14000;i<17200;i+=10)if((action=r.sample(i,options)))break;
 assert.equal(action.key,'seated:sit:0');
 assert.equal(r.sample(17201,{...options,hardReset:true}),null);
});

test('shared alert plays once per visit and does not displace a seated action',()=>{
 const r=createRoomCatRest(),timing={frame:t=>t<2400?Math.floor(t/200):-1};
 const opts={...options,alertTiming:timing};
 assert.equal(r.sample(0,opts),null);
 assert.equal(r.sample(619,opts),null);
 assert.deepEqual(r.sample(620,opts),{atlas:'alert',cel:0,phase:'action',key:'alert:0'});
 assert.equal(r.sample(2820,opts)?.key,'alert:11');
 let firstWash=null,seen=[];
 for(let t=3020;t<99000;t+=10){
  const p=r.sample(t,opts);
  if(p?.atlas==='seated')firstWash??=p;
  if(p?.atlas==='alert')seen.push(t);
 }
 assert.equal(firstWash.key,'wash:action:0');
 assert.deepEqual(seen,[]);
});
test('early interrupted alert recovers; reduced motion clears it and preserves idle choice',()=>{
 const r=createRoomCatRest(),opts={...options,alertTiming:{frame:()=>3}};
 r.sample(0,opts);assert.equal(r.sample(620,opts)?.key,'alert:3');
 assert.equal(r.sample(630,{...opts,departing:true})?.phase,'release');
 assert.equal(r.sample(640,{...opts,hardReset:true}),null);
 for(let t=650;t<6000;t+=10){
  const p=r.sample(t,opts);if(p){assert.equal(p.key,'wash:action:0');return;}
 }
 assert.fail('a cancelled alert should allow ordinary wash later');
});

test('a later room visit alternates into real stretch only with clear forepaw space',()=>{
 const r=createRoomCatRest(),tim={frame:t=>t<2400?Math.floor(t/200):-1};
 const opts={...options,alertTiming:tim,stretchTiming:tim};
 r.sample(0,opts); assert.equal(r.sample(620,opts)?.key,'alert:0');
 r.reset();
 r.sample(1000,{...opts,stretchClear:()=>false});
 assert.equal(r.sample(1620,{...opts,stretchClear:()=>false})?.key,'alert:0');
 r.reset();
 r.sample(2000,opts); assert.equal(r.sample(2620,opts)?.key,'stretch:0');
 assert.equal(r.sample(3820,opts)?.key,'stretch:6');
 const seen=[];
 for(let t=3836;t<4210;t+=16){
  const pose=r.sample(t,{...opts,eligible:false,departing:t===3836});
  if(pose?.phase==='release'&&pose.cel!==seen.at(-1))seen.push(pose.cel);
 }
 assert.deepEqual(seen,[6,8,9,10,11,12]);
 assert.equal(r.sample(4210,{...opts,departing:true}),null);
 // A changed motion preference removes even an in-progress release.
 const fast={...opts,stretchTiming:{frame:()=>6}};
 r.reset();r.sample(5000,opts);assert.equal(r.sample(5620,opts)?.atlas,'alert');
 r.reset();r.sample(6000,fast);assert.equal(r.sample(6620,fast)?.key,'stretch:6');
 assert.equal(r.sample(6636,{...fast,departing:true})?.phase,'release');
 assert.equal(r.sample(6652,{...fast,hardReset:true}),null);
});

test('a departure during strong looking-across preserves the native planted recenter cels',()=>{
 const r=createRoomCatRest(),opts={...options,alertTiming:{frame:t=>t<10?0:9}};
 r.sample(0,opts);
 assert.equal(r.sample(620,opts)?.key,'alert:0');
 assert.equal(r.sample(950,opts)?.key,'alert:9');
 const seen=[];
 for(let t=966;t<1140;t+=8){
  const p=r.sample(t,{...opts,eligible:false,departing:true});
  if(p?.key&&p.key!==seen.at(-1))seen.push(p.key);
 }
 assert.deepEqual(seen,['alert:10','alert:11','alert:12']);
 assert.equal(r.sample(1142,{...opts,departing:true}),null);
 r.reset();r.sample(0,opts);r.sample(620,opts);r.sample(950,opts);
 assert.equal(r.sample(966,{...opts,departing:true,hardReset:true}),null);
});

test('interrupt the first attentive turn without ever using the opposite alert side',()=>{
 const r=createRoomCatRest(),opts={...options,alertTiming:{frame:()=>4}};
 r.sample(0,opts);assert.equal(r.sample(620,opts)?.key,'alert:4');
 const drawn=[];
 for(let ms=661;ms<970;ms+=8){
  const pose=r.sample(ms,{...opts,eligible:false,departing:true});
  if(pose&&pose.cel!==drawn.at(-1)){assert.equal(pose.phase,'release');drawn.push(pose.cel);}
 }
 assert.deepEqual(drawn,[4,3,2,1,0]);
 r.reset();r.sample(0,opts);r.sample(620,opts);
 assert.equal(r.sample(661,{...opts,departing:true})?.cel,4);
 assert.equal(r.sample(669,{...opts,departing:true,hardReset:true}),null);
});

test('the second-sound lean has its own planted release into the already-seen near orientation',()=>{
 const r=createRoomCatRest(),opts={...options,alertTiming:{frame:()=>6}};
 r.sample(0,opts);assert.equal(r.sample(620,opts)?.key,'alert:6');
 const frames=[];
 for(let ms=636;ms<915;ms+=8){
  const p=r.sample(ms,{...opts,eligible:false,departing:true});
  if(p&&frames.at(-1)!==p.cel){assert.equal(p.phase,'release');frames.push(p.cel);}
 }
 assert.deepEqual(frames,[6,5,4,3,2,1,0]);
 assert.equal(r.sample(920,{...opts,departing:true}),null);
 r.reset();r.sample(0,opts);r.sample(620,opts);
 assert.equal(r.sample(638,{...opts,departing:true,hardReset:true}),null);
});

test('the first cross-turn finishes the small committed rotation, not the far held look',()=>{
 const r=createRoomCatRest(),opts={...options,alertTiming:{frame:()=>7}};
 r.sample(0,opts);assert.equal(r.sample(620,opts)?.key,'alert:7');
 const drawn=[];
 for(let ms=641;ms<900;ms+=8){
  const pose=r.sample(ms,{...opts,eligible:false,departing:true});
  if(pose&&pose.cel!==drawn.at(-1)){
   assert.equal(pose.phase,'release');
   drawn.push(pose.cel);
  }
 }
 assert.deepEqual(drawn,[7,8,10,11,12]);
 assert.equal(r.sample(904,{...opts,departing:true}),null);
 r.reset();r.sample(0,opts);r.sample(620,opts);
 assert.equal(r.sample(641,{...opts,departing:true,hardReset:true}),null);
});

test('early head-turn restores the original planted pose instead of replacing it with gait',()=>{
 const r=createRoomCatRest(),opts={...options,alertTiming:{frame:()=>3}};
 r.sample(0,opts);assert.equal(r.sample(620,opts)?.key,'alert:3');
 const drawn=[];
 for(let t=630;t<800;t+=8){
  const pose=r.sample(t,{...opts,eligible:false,departing:true});
  if(pose&&pose.cel!==drawn.at(-1)){assert.equal(pose.phase,'release');drawn.push(pose.cel);}
 }
 assert.deepEqual(drawn,[3,2,1,0]);
 assert.equal(r.sample(808,{...opts,departing:true}),null);
});

test('a face wash already seen outdoors leaves indoor sitting and resting available',async()=>{
 const {createCatFaceWashCadence}=await import('../target-cat-groom-idle.js');
 const clock=createCatFaceWashCadence();clock.sawContact(20);
 const room=createRoomCatRest({faceWashCadence:clock}),seen=[];
 for(let t=100;t<=10000;t+=20){
  const p=room.sample(t,options);
  if(p&&seen.at(-1)!==p.key)seen.push(p.key);
 }
 assert.ok(seen.includes('seated:sit:0'));
 assert.ok(seen.some(k=>k.startsWith('loaf:')));
 assert.ok(seen.every(k=>!k.startsWith('wash:')));
});

test('room first observed suspended paw and immediate departure leave same-cat face-wash eligible',async()=>{
 const {createCatFaceWashCadence}=await import('../target-cat-groom-idle.js');
 const cadence=createCatFaceWashCadence(),room=createRoomCatRest({faceWashCadence:cadence});
 let first;
 for(let at=0;at<3500;at+=10)if(room.sample(at,options)?.key==='wash:action:0'){first=at;break;}
 assert.ok(Number.isFinite(first));
 const age=catFaceGroomTimeline.slice(0,catFaceGroomTimeline.findIndex(([cel])=>cel===35)).reduce((t,[,hold])=>t+hold,0);
 const at=first+age+5;
 assert.equal(room.sample(at,options)?.key,'wash:action:35');
 assert.equal(room.sample(at+8,{...options,departing:true})?.key,'wash:release:35');
 assert.equal(room.sample(at+1100,{...options,departing:true}),null);
 assert.equal(cadence.ready(at+1101),true);
 const newVenue=createRoomCatRest({faceWashCadence:cadence});
 let next;
 for(let dt=0;dt<3500;dt+=10)if((next=newVenue.sample(at+12_000+dt,options)))break;
 assert.equal(next?.key,'wash:action:0');
});
