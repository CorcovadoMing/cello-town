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
 for(let i=0;i<6;i++){
  const p=r.sample(640+i*29,{departing:true});
  assert.equal(p?.phase,'release');c.push(p.cel);
 }
 assert.deepEqual(c,[5,4,3,2,1,0]);
 assert.equal(r.sample(815,{departing:true}),null);
 const s=createRoomCatEastWash({quiet:0});s.sample(0,{eligible:true});s.sample(630,{eligible:true});
 assert.equal(s.sample(640,{eligible:true,hardReset:true}),null);
});
