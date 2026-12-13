import test from 'node:test';
import assert from 'node:assert/strict';
import {idleDisplacement} from '../target-actor-idle.js';
import {canFinishAutonomousPondWatch,createCatPondWatch,pondWatchTarget,pondCatHitDiameter,pondCatOpaqueTouch} from '../target-cat-pond-watch.js';
const cat={x:477,y:873,heading:5}, fish=[{x:213,y:788},{x:252,y:859}];
test('pond watch chooses a visible nearby fish from the dry southeast approach',()=>{
 assert.equal(pondWatchTarget(cat,fish)?.index,1);
 assert.equal(pondWatchTarget({...cat,x:650},fish),null);
 assert.equal(pondWatchTarget(cat,[{x:155,y:844}]),null);
});
test('the watch keeps the priority of fresh input and retains its quiet cooldown',()=>{
 const a=createCatPondWatch(),input={eligible:true,cat,fish};
 assert.equal(a.sample(0,input),null);
 assert.equal(a.sample(269,input),null);
 const first=a.sample(270,input);assert.equal(first.heading,5);assert.equal(first.body.action,'pond-watch');
 const still=a.sample(1050,input);assert.equal(still.heading,6);assert.ok(still.body.nod<-2);
 assert.ok(still.body.reachX<-4);a.markBendPainted(1050);
 assert.ok(idleDisplacement('cat',6,19,14,57,49,still.body,true)[0]<-3);
 assert.deepEqual(idleDisplacement('cat',6,19,43,57,49,still.body,true),[0,0]);
 assert.deepEqual(a.sample(1120,{...input,fish:[fish[0],{x:244,y:861}]}).target,{x:244,y:861});
 assert.equal(a.sample(1220,{...input,eligible:false}),null);
 assert.equal(a.holding(),false);a.reset();
 assert.equal(a.sample(3000,input),null);
 assert.equal(a.sample(30*60*1000+1049,input),null);
 assert.equal(a.sample(30*60*1000+1050,input),null);
 assert.ok(a.sample(30*60*1000+1320,input));
});

test('a new floor move releases the drawn neck first, retaining bearings and planted paws',()=>{
 const a=createCatPondWatch(),input={eligible:true,cat,fish};
 a.sample(0,input);a.sample(270,input);
 const bent=a.sample(1000,input);assert.ok(bent.body.reachX<-4);
 const first=a.recover(1010,{requested:true});
 assert.equal(first.heading,bent.heading);
 for(const k of ['look','nod','ear','tail','reachX'])assert.equal(first.body[k],bent.body[k]);
 assert.equal(a.holding(),false);
 assert.equal(a.sample(1010,{...input,eligible:false}),null);
 const midway=a.recover(1094,{requested:true});assert.ok(midway.body.reachX<0&&midway.body.reachX>first.body.reachX);
 assert.deepEqual(idleDisplacement('cat',midway.heading,19,43,57,49,midway.body,true),[0,0]);
 assert.ok(a.recover(1177,{requested:true}));
 assert.equal(a.recover(1178,{requested:true}),null);
 assert.equal(a.sample(1600,input),null);
});

test('an unextended glance and close or reduced input never hold follow',()=>{
 const a=createCatPondWatch(),input={eligible:true,cat,fish};
 a.sample(0,input);a.sample(270,input);
 assert.equal(a.recover(300,{requested:true}),null);
 const b=createCatPondWatch();b.sample(0,input);b.sample(270,input);
 b.sample(1000,input);assert.ok(b.recover(1010,{requested:true}));
 assert.equal(b.recover(1011,{requested:true,snap:true}),null);
 assert.equal(b.recover(1035,{requested:true,snap:true}),null);
});

test('a shoreline glance owns the painted cat plus a small touch margin, not its transparent box',()=>{
 const n=pondCatHitDiameter,data=new Uint8ClampedArray(n*n*4);
 const set=(x,y,a)=>{data[(y*n+x)*4+3]=a;};
 set(0,0,255);set(3,3,111);
 assert.equal(pondCatOpaqueTouch(data),false);
 set(3,3,255);
 assert.equal(pondCatOpaqueTouch(data),true);
 set(3,3,0);set(0,3,255);
 assert.equal(pondCatOpaqueTouch(data),true);
 assert.equal(pondCatOpaqueTouch(new Uint8ClampedArray(n*n*4)),false);
});

test('nonpainted fish is not selectable and does not shift the tracked fish index',()=>{
 assert.equal(pondWatchTarget(cat,[null,fish[1]])?.index,1);
 assert.equal(pondWatchTarget(cat,[null,null]),null);
 const a=createCatPondWatch(),input={eligible:true,cat,fish:[null,fish[1]]};
 a.sample(0,input);a.sample(270,input);
 assert.deepEqual(a.sample(500,input)?.target,fish[1]);
 const hidden=a.sample(700,{...input,fish:[fish[0],null]});
 assert.equal(hidden.body.action,'pond-watch');assert.equal(hidden.target,undefined);
 assert.equal(a.sample(981,{...input,fish:[fish[0],null]}),null);
});

test('a brief submerged fish keeps the planted pose without reporting an invisible target',()=>{
 const a=createCatPondWatch(),input={eligible:true,cat,fish:[null,fish[1]]};
 a.sample(0,input);a.sample(270,input);const before=a.sample(1030,input);
 const dip=a.sample(1047,{...input,fish:[]});
 assert.deepEqual(dip.body,before.body);assert.equal(dip.target,undefined);
 assert.deepEqual(a.sample(1247,input).target,fish[1]);
 a.sample(1260,{...input,fish:[]});
 const release=a.sample(1540,{...input,fish:[]});
 assert.equal(release.body.action,'pond-lift');
 assert.deepEqual(idleDisplacement('cat',release.heading,19,43,57,49,release.body,true),[0,0]);
 assert.equal(a.recover(1708),null);
});

test('losing one fish allows one nearby gaze transfer, not a second jump or extended hold',()=>{
 const a=createCatPondWatch(), cat={x:480,y:844,heading:6},
   first={x:334,y:830}, near={x:323,y:837}, lessNear={x:310,y:841};
 const see=(t,fish)=>a.sample(t,{eligible:true,cat,fish});
 see(0,[first,null,null]);see(300,[first,null,null]);
 const before=see(900,[first,null,null]);assert.deepEqual(before.target,first);
 const dip=see(950,[null,lessNear,near]);assert.equal(dip.target,undefined);assert.deepEqual(dip.body,before.body);
 assert.deepEqual(see(1230,[null,lessNear,near]).target,first);
 const between=see(1360,[null,lessNear,near]);assert.ok(between.target.x>near.x&&between.target.x<first.x);
 assert.deepEqual(see(1490,[null,lessNear,near]).target,near);
 assert.equal(see(1550,[first,lessNear,null]).body.action,'pond-watch');
 assert.equal(see(1830,[first,lessNear,null]).body.action,'pond-lift');
 assert.equal(see(3800,[first,near,lessNear]),null);
});

test('transferred gaze respects a fresh touch without running a new watch',()=>{
 const a=createCatPondWatch(), cat={x:480,y:844,heading:6},
   first={x:334,y:830}, near={x:323,y:837};
 const see=(t,fish)=>a.sample(t,{eligible:true,cat,fish});
 see(0,[first]);see(300,[first]);see(900,[first]);see(950,[null,near]);
 see(1230,[null,near]);const cue=see(1360,[null,near]);
 const lift=a.recover(1365,{requested:true});assert.equal(lift.heading,cue.heading);
 assert.equal(lift.body.reachX,cue.body.reachX);assert.equal(lift.body.action,'pond-lift');
 assert.equal(see(1500,[first,near]),null);
});

test('an uninterrupted visible fish holds the lean before a full natural release',()=>{
 const a=createCatPondWatch(),input={eligible:true,cat,fish};
 assert.equal(a.sample(0,input),null);
 assert.ok(a.sample(270,input));
 assert.ok(a.sample(4270,input).body.reachX<-4);
 const easing=a.sample(5470,input).body.reachX;
 assert.ok(easing<0&&easing>-4);
 assert.equal(a.sample(5670,input),null);
 assert.equal(a.holding(),false);
});

test('a fish wavering at the compass boundary never toggles the whole cat',()=>{
 const w=createCatPondWatch(),cat={x:480,y:850,heading:6};
 const draw=(t,dy)=>w.sample(t,{eligible:true,cat,fish:dy===null?[]:[{x:320,y:850+dy}]});
 draw(0,65);draw(270,65);draw(570,65);
 for(let t=600;t<3000;t+=20){
  const dy=Math.floor((t-600)/240)%2?65:68;
  assert.equal(draw(t,dy).heading,6);
 }
 assert.equal(draw(3000,74).heading,6);
 assert.equal(draw(3299,74).heading,6);
 assert.equal(draw(3300,74).heading,7);
 const lifted=w.recover(3301,{requested:true});assert.equal(lifted.body.action,'pond-lift');
 assert.equal(lifted.heading,7);
});
test('a submerged fish cannot accumulate time to turn the cat',()=>{
 const w=createCatPondWatch(),cat={x:480,y:850,heading:6};
 const draw=(t,dy)=>w.sample(t,{eligible:true,cat,fish:dy===null?[]:[{x:320,y:850+dy}]});
 draw(0,65);draw(270,65);draw(600,65);
 assert.equal(draw(700,74).heading,6);
 assert.equal(draw(900,null).heading,6);
 assert.equal(draw(1010,74).heading,6);
 assert.equal(draw(1309,74).heading,6);
 assert.equal(draw(1310,74).heading,7);
});

test('autonomous pond attention yields to fresh movement, scene changes and reduced motion',()=>{
 assert.equal(canFinishAutonomousPondWatch({}),true);
 for(const reason of ['departing','walking','route','input','sceneChange','reduced','hidden'])
  assert.equal(canFinishAutonomousPondWatch({[reason]:true}),false,reason);
});

test('a fish briefly dipping during the first turn does not cancel watch or fake a target',()=>{
 const a=createCatPondWatch(),input={eligible:true,cat,fish:[null,fish[1]]};
 a.sample(0,input);const opening=a.sample(270,input);
 const dip=a.sample(370,{...input,fish:[]});
 assert.equal(dip.body,opening.body);assert.equal(dip.target,undefined);
 assert.equal(a.holding(),true);
 assert.deepEqual(a.sample(560,input).target,fish[1]);
 assert.equal(a.recover(562,{requested:true})?.body.action??null,'pond-lift');
 assert.equal(a.holding(),false);
});

test('visibly alternating fish do not share the pre-watch dwell',()=>{
 const w=createCatPondWatch(),cat={x:480,y:850,heading:6},a={x:301,y:820},b={x:320,y:918};
 const sample=(t,fish)=>w.sample(t,{eligible:true,cat,fish});
 for(const [t,f] of [[0,[a,null]],[130,[null,b]],[270,[a,null]],[400,[null,b]],[669,[null,b]]])assert.equal(sample(t,f),null);
 assert.deepEqual(sample(670,[null,b]).target,b);
});
test('a closer fish does not reset dwell for a still visible eligible target',()=>{
 const w=createCatPondWatch(),cat={x:480,y:850,heading:6},a={x:301,y:820},b={x:330,y:876};
 const sample=(t,fish)=>w.sample(t,{eligible:true,cat,fish});
 assert.equal(sample(0,[a,null]),null);assert.equal(sample(140,[a,b]),null);
 assert.deepEqual(sample(270,[a,b]).target,a);
});

test('reappearing fish continues from the last look, even after a second short dip',()=>{
 const w=createCatPondWatch(),cat={x:480,y:850,heading:6},f={x:310,y:790},g={x:330,y:902};
 const see=(t,fish)=>w.sample(t,{eligible:true,cat,fish});
 assert.equal(see(0,[f]),null);see(270,[f]);const watch=see(980,[f]);
 assert.equal(see(1050,[]).body,watch.body);assert.deepEqual(see(1210,[g]).target,f);
 const mid=see(1340,[g]);assert.deepEqual(mid.target,{x:320,y:846});
 assert.equal(see(1350,[]).body,mid.body);assert.deepEqual(see(1450,[g]).target,mid.target);
 assert.deepEqual(see(1710,[g]).target,g);
});
test('a reappearance near the end does not lengthen the watch or use a previous gaze after input',()=>{
 const w=createCatPondWatch(),cat={x:480,y:850,heading:6},f={x:310,y:790},g={x:330,y:902};
 const see=(t,fish)=>w.sample(t,{eligible:true,cat,fish});
 see(0,[f]);see(270,[f]);see(5290,[f]);see(5340,[]);assert.deepEqual(see(5490,[g]).target,f);
 assert.equal(see(5670,[g]),null);assert.equal(w.holding(),false);
});

test('an interruption before the unmistakable neck bend does not consume the half-hour cooldown',()=>{
 const player={eligible:true,cat,fish};
 for(const stage of ['unpainted','paintedTooEarly','paintedBend']){
  const a=createCatPondWatch();a.sample(0,player);a.sample(270,player);
  if(stage==='paintedTooEarly')a.markBendPainted(270);
  else a.sample(720,player);
  if(stage==='paintedBend')a.markBendPainted(720);
  a.recover(730,{requested:true});
  assert.equal(a.sample(2629,player),null);assert.equal(a.sample(2630,player),null);
  assert.equal(a.sample(2900,player)?.body?.action??null,stage==='paintedBend'?null:'pond-watch');
 }
});
