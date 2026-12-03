import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createCatGroomIdle,createCatFaceWashCadence,catFaceWashCadenceMs} from '../target-cat-groom-idle.js';
import {catFaceGroomFrame,catFaceGroomDuration,catFaceGroomTimeline} from '../target-authored-cat-groom.js';
const yes={eligible:true,heading:1};
const start=()=>{
 const c=createCatGroomIdle();c.sample(10,yes,catFaceGroomFrame);
 assert.equal(c.sample(3100,yes,catFaceGroomFrame),0);return c;
};
test('fixed seated rest follows the groom and stays down until a departure',()=>{
 const c=start();
 assert.equal(c.sample(3100+catFaceGroomDuration,yes,catFaceGroomFrame),14);
 assert.equal(c.sample(25000,yes,catFaceGroomFrame),14);
 assert.equal(c.sample(25016,{...yes,departure:true},catFaceGroomFrame),17);
 assert.equal(c.sample(25200,{...yes,departure:true},catFaceGroomFrame),18);
 assert.equal(c.sample(25800,{...yes,departure:true},catFaceGroomFrame),-1);
});
test('interrupting a raised paw keeps the contact original, lowers paw, then rises',()=>{
 const c=start();
 const before=c.sample(3900,yes,catFaceGroomFrame);
 assert.ok(before>=4&&before<=12);
 const interrupt={...yes,departure:true};
 assert.equal(c.sample(3950,interrupt,catFaceGroomFrame),before);
 assert.equal(c.sample(4010,interrupt,catFaceGroomFrame),15);
 assert.equal(c.sample(4100,interrupt,catFaceGroomFrame),16);
 assert.equal(c.sample(4210,interrupt,catFaceGroomFrame),17);
 assert.equal(c.sample(4300,interrupt,catFaceGroomFrame),18);
 assert.equal(c.sample(4510,interrupt,catFaceGroomFrame),20);
 assert.equal(c.sample(4600,interrupt,catFaceGroomFrame),-1);
});
test('reduced motion skips transitions, and absent asset or wrong heading never starts',()=>{
 const c=start();
 assert.equal(c.sample(3800,{...yes,hardReset:true},catFaceGroomFrame),-1);
 assert.equal(c.active(),false);
 assert.equal(c.sample(3801,{...yes,heading:2},catFaceGroomFrame),-1);
 assert.equal(c.sample(8100,yes,null),-1);
});
test('interrupted over-ear contact has a grounded high-to-low recovery before rising',()=>{
 const c=start(),custom=()=>28;
 assert.equal(c.sample(3900,yes,custom),28);
 const interrupt={...yes,departure:true};
 assert.equal(c.sample(3970,interrupt,custom),28);
 assert.equal(c.sample(4030,interrupt,custom),32);
 assert.equal(c.sample(4130,interrupt,custom),33);
 assert.equal(c.sample(4235,interrupt,custom),17);
 assert.equal(c.sample(4590,interrupt,custom),-1);
});
test('recall from a suspended breath places the working paw before rising',()=>{
 const c=start(),breath=()=>36;
 const interrupt={...yes,departure:true};
 assert.equal(c.sample(4000,yes,breath),36);
 assert.equal(c.sample(4005,interrupt,breath),36);
 assert.equal(c.sample(4060,interrupt,breath),15);
 assert.equal(c.sample(4150,interrupt,breath),16);
 assert.equal(c.sample(4245,interrupt,breath),17);
 assert.equal(c.sample(4320,interrupt,breath),18);
 assert.equal(c.sample(4600,interrupt,breath),-1);
});

test('one face-wash cadence survives route reset, crosses venues, and permits precise repeat expiry',()=>{
 const cadence=createCatFaceWashCadence(),outside=createCatGroomIdle(1,cadence),inside=createCatGroomIdle(2,cadence);
 outside.sample(0,yes,catFaceGroomFrame);assert.equal(outside.sample(3000,yes,catFaceGroomFrame),0);
 assert.equal(outside.sample(3930,yes,catFaceGroomFrame),7);
 outside.reset();inside.reset();
 assert.equal(outside.sample(30_000,yes,catFaceGroomFrame),-1);
 assert.equal(inside.sample(150_000,yes,catFaceGroomFrame),-1);
 const until=3930+catFaceWashCadenceMs;
 assert.equal(inside.canStart(until-1),false);assert.equal(inside.canStart(until),true);
 assert.equal(inside.sample(until,yes,catFaceGroomFrame),-1);
 assert.equal(inside.sample(until+3000,yes,catFaceGroomFrame),0);
});
test('interrupting the pre-wash sit does not spend the pet cadence',()=>{
 const gate=createCatFaceWashCadence(),cat=createCatGroomIdle(1,gate);
 cat.sample(0,yes,catFaceGroomFrame);cat.sample(3000,yes,catFaceGroomFrame);
 assert.equal(cat.sample(3110,yes,catFaceGroomFrame),1);
 cat.sample(3120,{...yes,departure:true},catFaceGroomFrame);
 assert.equal(gate.ready(3120),true);
});

// A browser stall skips the real lick and muzzle contact keys. Interrupting
// this first observed noncontact pose must leave the face-wash slot available.
test('first action sample skipping directly to a suspended paw does not spend face-wash cadence',()=>{
 const gate=createCatFaceWashCadence(),cat=createCatGroomIdle(1,gate);
 cat.sample(0,yes,catFaceGroomFrame);assert.equal(cat.sample(3000,yes,catFaceGroomFrame),0);
 const age=catFaceGroomTimeline.slice(0,catFaceGroomTimeline.findIndex(([cel])=>cel===35)).reduce((t,[,hold])=>t+hold,0);
 const at=3000+age+5;
 assert.equal(cat.sample(at,yes,catFaceGroomFrame),35);
 const leave={...yes,departure:true};
 assert.equal(cat.sample(at+8,leave,catFaceGroomFrame),35);
 assert.equal(cat.sample(at+1100,leave,catFaceGroomFrame),-1);
 assert.equal(gate.ready(at+1101),true);
 cat.sample(at+12_000,yes,catFaceGroomFrame);
 assert.equal(cat.sample(at+15_000,yes,catFaceGroomFrame),0);
});
test('only selected authored contacts commit face-wash; skipped transitions cannot latch',()=>{
 const yesContacts=[7,9,10,21,22,28,29], noContacts=[4,5,6,8,11,12,23,24,25,26,27,30,31,32,33,35,36,37,38];
 for(const cel of [...yesContacts,...noContacts]){
  const clock=createCatFaceWashCadence(),cat=createCatGroomIdle(1,clock);
  cat.sample(0,yes,catFaceGroomFrame);cat.sample(3000,yes,catFaceGroomFrame);
  assert.equal(cat.sample(6000,yes,()=>cel),cel);
  assert.equal(clock.ready(6000+1),!yesContacts.includes(cel),'cel '+cel);
 }
});

test('a missed display cannot skip either native over-ear withdrawal bridge',()=>{
 const c=start(),ear=()=>28;
 assert.equal(c.sample(3900,yes,ear),28);
 const depart={...yes,departure:true};
 assert.equal(c.sample(3970,depart,ear),28);
 assert.equal(c.sample(4170,depart,ear),32,'late sample still displays the descending paw');
 assert.equal(c.sample(4370,depart,ear),33,'later frame still displays planted paw');
 assert.equal(c.sample(4459,depart,ear),33);
 assert.equal(c.sample(4460,depart,ear),17);
 assert.equal(c.sample(5000,depart,ear),-1);
});
