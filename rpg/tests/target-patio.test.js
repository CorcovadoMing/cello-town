import test from 'node:test';import assert from 'node:assert/strict';
import {generatedPatioParts,patioObjects,patioSeats,patioAt,patioFootAt,createPatioSeat} from '../target-patio.js';
import {createTargetNavigation,targetObjects} from '../target-ground.js';
import {cottageStep} from '../target-cottage-door.js';
import {benchApproach} from '../target-bench.js';
const nav=createTargetNavigation(),start={x:643,y:569};
test('patio solids, both chair approaches, existing bench and cat lap launch are connected to main path',()=>{
 for(const o of patioObjects){const q=o.solid[0];assert.equal(nav.isWalkable(q[0],q[1]),false);}
 for(const target of [...patioSeats.map(o=>o.approach),benchApproach,cottageStep,{x:benchApproach.x-48,y:benchApproach.y+1},{x:1638,y:501}]){
  assert.ok(nav.findPath(start,target),JSON.stringify(target));assert.ok(nav.findPath(target,start));
 }
 for(const o of patioSeats)assert.notEqual(patioAt(o.seat.x,o.seat.y)?.id,null);
 assert.equal(patioFootAt(830,443),undefined);
});
test('chair seating keeps physical feet at approach and reverses an interrupted sit without a jump',()=>{
 const o=patioSeats[0],seq=createPatioSeat();
 assert.ok(seq.go(o,start,nav));assert.equal(seq.arrive(0,start),false);
 assert.ok(seq.arrive(100,o.approach));
 const b=seq.figure(210,o.approach);assert.ok(b.seatId===o.id&&b.y>o.approach.y);
 assert.ok(seq.leave(210));assert.equal(seq.figure(210,o.approach).y,b.y);
 assert.equal(seq.figure(450,o.approach),o.approach);
 assert.equal(seq.phase(),null);
});
test('reduced motion without a physical furniture collision',()=>{
 const o=patioSeats[1],seq=createPatioSeat();
 assert.ok(seq.go(o,start,nav));assert.ok(seq.arrive(100,o.approach));
 assert.equal(seq.figure(100,o.approach,true).y,o.seat.y);
 seq.leave(100);assert.equal(seq.figure(101,o.approach,true),o.approach);
});

test('adult-size wood table sits in central lawn and both poses face inward',()=>{
 const table=patioObjects.find(o=>o.kind==='patio-table');
 assert.ok(Math.max(...table.solid.map(p=>p[0]))-Math.min(...table.solid.map(p=>p[0]))>=181);
 assert.ok(table.hit.every(([x,y])=>x>700&&x<930&&y>390&&y<535));
 assert.equal(patioAt(825,438).id,table.id);
 for(const o of patioSeats){
  const seq=createPatioSeat();assert.ok(seq.go(o,start,nav));assert.ok(seq.arrive(100,o.approach));
  const seat=seq.figure(560,o.approach);
  assert.equal(seat.heading,o.seat.x<825?2:6);
  assert.equal(seat.drawDepth,o.seat.depth);
  assert.ok(seat.drawDepth<table.depth);
  assert.equal(seat.groundY,o.approach.y);
 }
});

test('adult-size artwork is visibly enlarged and does not close the original lawn bypass or the main road',()=>{
 const top=generatedPatioParts['patio-table'].dest;
 assert.ok(top.width>=190&&top.height>=110);
 const chairs=['patio-chair-west','patio-chair-east'].map(id=>generatedPatioParts[id].dest);
 assert.ok(chairs.every(c=>c.width>=70&&c.height>=95));
 assert.equal(patioAt(770,385),undefined);
 assert.ok(nav.lineClear({x:500,y:566},{x:870,y:558}));
 assert.ok(nav.findPath(start,{x:1040,y:495}));
 assert.ok(nav.findPath(cottageStep,{x:493,y:518}));
});

test('latest seat tap during standing waits for release, then supersedes the earlier destination',()=>{
 const [a,b]=patioSeats,seq=createPatioSeat();
 assert.ok(seq.go(a,start,nav));assert.ok(seq.arrive(100,a.approach));
 assert.ok(seq.leave(500));assert.ok(seq.go(a,a.approach,nav));assert.ok(seq.go(b,a.approach,nav));
 assert.equal(seq.phase(),'standing');
 assert.equal(seq.figure(620,a.approach).seatId,a.id);
 assert.equal(seq.figure(900,a.approach),a.approach);
 assert.equal(seq.phase(),'approach');assert.ok(seq.arrive(950,b.approach));
 assert.equal(seq.figure(1345,b.approach).seatId,b.id);
});

test('patio chair aligns through native compass headings on fixed feet before lowering',()=>{
 const o=patioSeats[0],actor={...o.approach,heading:4},seq=createPatioSeat();
 seq.go(o,actor,nav);assert.ok(seq.arrive(100,actor));
 for(const [t,h] of [[100,4],[164,3],[228,2]]){
  assert.equal(seq.phase(),'turning');
  assert.equal(seq.figure(t,actor),actor);assert.equal(actor.heading,h);
  assert.deepEqual({x:actor.x,y:actor.y},o.approach);
 }
 assert.equal(seq.figure(292,actor).seatId,o.id);assert.equal(seq.phase(),'seated');
 seq.leave(500);assert.equal(seq.figure(900,actor),actor);assert.equal(actor.heading,2);
});

test('a new ground input cancels the dry turn without committing a seated frame, and reduced motion skips it',()=>{
 const o=patioSeats[0],actor={...o.approach,heading:4},seq=createPatioSeat();
 seq.go(o,actor,nav);seq.arrive(100,actor);seq.figure(164,actor);
 assert.equal(seq.leave(170),false);assert.equal(seq.phase(),null);
 assert.equal(seq.figure(410,actor),actor);assert.equal(actor.heading,3);
 seq.go(o,actor,nav);seq.arrive(500,actor,true);
 assert.equal(seq.figure(500,actor,true).y,o.seat.y);assert.equal(actor.heading,2);
});

test('one different chair intent waits for standing, but the latest floor input still takes priority',()=>{
 const [a,b]=patioSeats,seq=createPatioSeat();const actor={...a.approach,heading:a.seat.heading};
 seq.go(a,actor,nav);seq.arrive(10,actor);
 assert.ok(seq.seatedOn(a.id));
 assert.equal(seq.go(a,actor,nav,500),null);
 assert.equal(seq.go(b,actor,{findPath:()=>null},500),null);
 assert.ok(seq.seatedOn(a.id));
 assert.ok(seq.go(b,actor,nav,500));
 assert.equal(seq.figure(600,actor).seatId,a.id);
 assert.equal(seq.figure(900,actor),actor);
 assert.equal(seq.phase(),'approach');
 const second={...b.approach,heading:b.seat.heading};
 seq.arrive(950,second);assert.ok(seq.seatedOn(b.id));
 assert.ok(seq.go(a,second,nav,1400));
 assert.ok(seq.leave(1440));
 assert.equal(seq.figure(1810,second),second);
 assert.equal(seq.phase(),null);
});

test('east chair’s authored turn is planted and early next input does not wait for a rise',()=>{
 const o=patioSeats[1],actor={...o.approach,heading:6},seq=createPatioSeat({eastAnticipation:()=>true});
 seq.go(o,actor,nav);seq.arrive(100,actor);
 for(const [now,cel] of [[100,0],[138,1],[190,2],[230,4],[259,6]]){
  const f=seq.figure(now,actor);
  assert.deepEqual([f.x,f.y,f.heading],[actor.x,actor.y,6]);
  assert.equal(f.chairAnticipation,cel);
 }
 const transfer=seq.figure(341,actor);
 assert.equal(transfer.chairAnticipation,null);
 assert.ok(transfer.x<actor.x&&transfer.x>o.seat.x);
 assert.equal(seq.figure(490,actor).x,o.seat.x);
 seq.reset();seq.go(o,actor,nav);seq.arrive(600,actor);
 assert.equal(seq.figure(690,actor).chairAnticipation,2);
 assert.equal(seq.leave(691),false);assert.equal(seq.phase(),null);
 seq.go(o,actor,nav);seq.arrive(800,actor,true);
 assert.equal(seq.figure(800,actor,true).chairAnticipation,null);
 assert.equal(seq.figure(800,actor,true).x,o.seat.x);
});
