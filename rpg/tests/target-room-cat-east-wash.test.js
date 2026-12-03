import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomCatEastWash} from '../target-room-cat-east-wash.js';

test('room East wash plays two real contact strokes and does not repeat within thirty minutes',()=>{
 const r=createRoomCatEastWash({quiet:0});
 const cels=[];
 for(let now=0;now<=2900;now+=12){
  const p=r.sample(now,{eligible:true});
  if(p&&p.cel!==cels.at(-1))cels.push(p.cel);
 }
 assert.deepEqual(cels,[0,1,2,3,4,5,4,3,4,5,4,3,2,1,0]);
 r.reset();
 assert.equal(r.sample(50_000,{eligible:true}),null);
 assert.equal(r.sample(30*60*1000,{eligible:true})?.cel,0);
});
test('departure leaves from the live neck pose while reduction or reflection skips the action',()=>{
 const r=createRoomCatEastWash({quiet:0});
 r.sample(0,{eligible:true}); assert.equal(r.sample(630,{eligible:true})?.cel,5);
 const c=[];
 for(const now of [640,686,728,766,800,828]){
  const p=r.sample(now,{departing:true});
  assert.equal(p?.phase,'release');c.push(p.cel);
 }
 assert.deepEqual(c,[5,4,3,2,1,0]);
 assert.equal(r.sample(850,{departing:true}),null);
 const s=createRoomCatEastWash({quiet:0});s.sample(0,{eligible:true});s.sample(630,{eligible:true});
 assert.equal(s.sample(640,{eligible:true,hardReset:true}),null);
});

 test('slow frames show sequential whole cat recovery poses, bounded even on long stalls',()=>{
 const r=createRoomCatEastWash({quiet:0});r.sample(0,{eligible:true});r.sample(630,{eligible:true});
 const got=[640,700,760,820,860,888].map((now,i)=>r.sample(now,{eligible:i===0,departing:i===0})?.cel);
 assert.deepEqual(got,[5,4,3,2,1,0]);assert.equal(r.sample(910,{departing:true}),null);
 const stalled=createRoomCatEastWash({quiet:0});stalled.sample(0,{eligible:true});stalled.sample(630,{eligible:true});
 stalled.sample(640,{departing:true});assert.equal(stalled.sample(942,{departing:true}),null);
 });
