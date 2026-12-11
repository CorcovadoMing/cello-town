import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createTouchRoute,touchLocomotionSpeed} from '../target-touch-route.js';
const p=(t,x=30,y=30,id=1,primary=true)=>({clientX:x,clientY:y,timeStamp:t,pointerId:id,isPrimary:primary,pointerType:'touch'});
test('first touch immediately walks; every further rapid tap sustains the same-target run',()=>{
 const r=createTouchRoute();
 assert.equal(r.destination(p(50)),'walk');
 assert.equal(r.destination(p(120,42,45)),'run');
 assert.equal(r.destination(p(170)),'run');
 assert.equal(r.destination(p(190)),'run');
 assert.equal(r.destination(p(491)),'walk');
 assert.equal(r.destination(p(560)),'run');
 assert.deepEqual(['walk','run',null].map(touchLocomotionSpeed),[185,296,185]);
});
test('a different spot walks and immediately starts its own double-tap cluster',()=>{
 const r=createTouchRoute();
 assert.equal(r.destination(p(100)),'walk');
 assert.equal(r.destination(p(200,55,30)),'walk');
 assert.equal(r.destination(p(250,59,30)),'run');
 assert.equal(r.destination(p(290)),'walk');
 r.interrupt();
 assert.equal(r.destination(p(310)),'walk');
});
test('drag, hold, cancellation, outside release, and multi-touch never become walks or arm a double',()=>{
 const r=createTouchRoute();
 const begin=(...a)=>r.begin(p(...a),true),end=(...a)=>r.end(p(...a),true);
 begin(0);assert.equal(end(31),true);r.destination(p(31));
 begin(90);r.move(p(110,45));assert.equal(end(150),false);
 begin(169);assert.equal(end(186),true);assert.equal(r.destination(p(186)),'walk');
 begin(202);assert.equal(end(543),false);
 begin(600);r.cancel(p(625));assert.equal(end(626),false);
 begin(650);assert.equal(r.end(p(680),false),false);
 begin(690);begin(700,34,30,2,false);assert.equal(end(721),false);assert.equal(end(722,34,30,2,false),false);
 begin(736);assert.equal(end(759),true);assert.equal(r.destination(p(759)),'walk');
});

test('interactions pair by object, without joining a nearby seat or ground tap',()=>{
 const r=createTouchRoute();
 assert.equal(r.destination(p(10,11,12),'cottage'),'walk');
 assert.equal(r.destination(p(100,64,80),'cottage'),'run');
 assert.equal(r.destination(p(140,62,80),'cottage'),'run');
 assert.equal(r.destination(p(170,63,81),'patio-chair-west'),'walk');
 assert.equal(r.destination(p(200,63,82),'patio-chair-east'),'walk');
 assert.equal(r.destination(p(240,63,80),'patio-chair-east'),'run');
 assert.equal(r.destination(p(270,64,82)),'walk');
});

test('scene handoff clears pairing but does not discard a canvas tap already in flight',()=>{
 const outgoing=createTouchRoute(),incoming=createTouchRoute();
 for(const r of [outgoing,incoming]){r.destination(p(80));r.begin(p(100),true);r.interrupt();}
 assert.equal(outgoing.end(p(300),false),false);
 assert.equal(incoming.end(p(300),true),true);
 assert.equal(incoming.destination(p(300)),'walk');
 assert.equal(incoming.destination(p(345)),'run');
});

test('scene handoff still rejects a long hold, drag, and multiple pointers',()=>{
 const r=createTouchRoute();
 r.begin(p(0),true);r.interrupt();assert.equal(r.end(p(345),true),false);
 r.begin(p(400),true);r.move(p(410,60));r.interrupt();assert.equal(r.end(p(500,60),true),false);
 r.begin(p(550),true);r.begin(p(560,30,30,2,false),true);r.interrupt();
 assert.equal(r.end(p(610),true),false);assert.equal(r.end(p(620,30,30,2,false),true),false);
});


test('four rapid object taps run until target changes or the actual 300 millisecond gap ends',()=>{
 const r=createTouchRoute(),target='bench';
 assert.deepEqual([10,80,160,240,540].map(t=>r.destination(p(t),target)),['walk','run','run','run','run']);
 assert.equal(r.destination(p(841),target),'walk');
 assert.equal(r.destination(p(850),'cottage'),'walk');
 assert.equal(r.destination(p(880),'cottage'),'run');
 r.interrupt();
 assert.equal(r.destination(p(900),'cottage'),'walk');
});

test('a canvas resize during one contact drops the tap and clears an existing run pair',()=>{
 const r=createTouchRoute(), wide={left:0,top:20,width:800,height:400}, narrow={left:0,top:20,width:390,height:195};
 const tap=(t,a,b)=>{r.begin(p(t),true,a);return r.end(p(t+20),true,b);};
 assert.equal(tap(10,wide,wide),true);assert.equal(r.destination(p(30)),'walk');
 assert.equal(tap(50,wide,narrow),false);
 assert.equal(tap(80,narrow,narrow),true);assert.equal(r.destination(p(100)),'walk');
 assert.equal(tap(130,narrow,narrow),true);assert.equal(r.destination(p(150)),'run');
});

test('completed taps across moved canvas geometry do not start a run',()=>{
 const r=createTouchRoute(), first={left:1,top:20,width:390,height:195};
 const tap=(t,a,b)=>{r.begin(p(t),true,a);assert.equal(r.end(p(t+20),true,b),true);return r.destination(p(t+20),'cottage');};
 assert.equal(tap(10,first,{...first,left:1.2}),'walk');
 const moved={...first,top:21};
 assert.equal(tap(50,moved,moved),'walk');
 assert.equal(tap(90,moved,moved),'run');
});
