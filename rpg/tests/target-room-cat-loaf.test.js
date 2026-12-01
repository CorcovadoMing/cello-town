import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomCatLoaf,roomLoafVisible} from '../target-room-cat-loaf.js';
import {mirrorProjection} from '../target-room-optics.js';

test('room uses exact standing/seated lead-in, then the authored tuck, breathe and the short grounded rise',()=>{
 const r=createRoomCatLoaf({quiet:100,cooldown:67000});
 const eligible={eligible:true};
 let trace=[];
 for(let t=0;t<=4000;t+=20){
  const p=r.sample(t,eligible);if(p?.key!==trace.at(-1)?.key&&p)trace.push(p);
 }
 assert.deepEqual(trace.slice(0,4).map(q=>q.key),['seated:sit:0','seated:sit:1','seated:sit:2','seated:sit:3']);
 assert.ok(trace.some(q=>q.key==='loaf:fold:0'));
 assert.ok(trace.some(q=>q.key==='loaf:rest:8'));
 assert.equal(r.sample(4002,{departing:true}).key,'loaf:rise:10');
 const release=[];
 for(let t=4003;t<4460;t+=10){
  const p=r.sample(t,{departing:true});
  if(p?.cel!==release.at(-1)&&p)release.push(p.cel);
 }
 assert.deepEqual(release,[10,11,3,12,13,14,17,18,19,20,15,16]);assert.equal(r.active(),false);
 assert.equal(r.sample(5000,eligible),null);assert.equal(r.sample(7000,eligible),null);
});

test('call during the seated setup withdraws that pose; reduced motion clears with no hold',()=>{
 const r=createRoomCatLoaf({quiet:0});
 assert.equal(r.sample(0,{eligible:true}).cel,0);
 assert.equal(r.sample(222,{eligible:true}).cel,2);
 assert.equal(r.sample(224,{departing:true}).key,'seated:seat-release:18');
 assert.equal(r.sample(260,{hardReset:true}),null);
 assert.equal(r.active(),false);
});

test('room only loaves in its native SE angle where the mirror would not show an unmatched direction',()=>{
 assert.equal(roomLoafVisible({x:490,y:885,heading:1},1.4),true);
 assert.equal(roomLoafVisible({x:490,y:885,heading:2},1.4),false);
 let reflected;
 for(let y=520;y<900&&!reflected;y+=10)for(let x=250;x<900;x+=10)
  if(mirrorProjection({x,y,heading:1},53,51,1.1)){reflected={x,y,heading:1};break;}
 assert.ok(reflected);
 assert.equal(roomLoafVisible(reflected,1.1),false);
});

test('quiet room wake starts already seated and relinquishes ground to the companion after a short rise',async()=>{
 const {roomOpeningCatRise}=await import('../target-room-cat-loaf.js');
 const cels=[];
 for(let elapsed=0;elapsed<=290;elapsed+=5){
  const p=roomOpeningCatRise(elapsed);
  if(p&&p.cel!==cels.at(-1))cels.push(p.cel);
 }
 assert.deepEqual(cels,[17,18,19,20]);
 assert.equal(roomOpeningCatRise(258),null);
});
