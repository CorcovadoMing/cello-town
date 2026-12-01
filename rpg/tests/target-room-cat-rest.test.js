import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomCatRest} from '../target-room-cat-rest.js';
import {catFaceGroomFrame,catFaceGroomActiveMs} from '../target-authored-cat-groom.js';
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
