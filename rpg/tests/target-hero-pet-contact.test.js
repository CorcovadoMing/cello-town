import test from 'node:test';
import assert from 'node:assert/strict';
import {createHeroPetContact,heroPetApproach,petContacts,contactHold,petStrokeMs,petWalkStandHold,petPrepareHold} from '../target-hero-pet-contact.js';
const cat={x:737,y:555,heading:1,walking:false};
const nav={isWalkable:()=>true,lineClear:()=>true};
test('perspective-aware adjacent roots put both drawn palm cels on the same cat forehead',()=>{
 const hero=heroPetApproach(cat,nav),marks=petContacts(hero,cat);
 assert.ok(marks[2].error<1.6 && marks[3].error<1.6);
 assert.equal(marks.filter(Boolean).length,2);
 assert.equal(heroPetApproach(cat,{...nav,lineClear:()=>false}),null);
});
test('petting starts only after both live endpoints settle and contact actually fits',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true};
 assert.equal(action.begin(0,{...hero,x:hero.x+8},cat,clear),false);
 assert.equal(action.begin(0,hero,{...cat,walking:true},clear),false);
 assert.equal(action.begin(0,hero,{...cat,heading:7},clear),false);
 assert.equal(action.begin(0,hero,cat,{...clear,reduced:true}),false);
 assert.equal(action.begin(0,hero,cat),false);
 assert.equal(action.begin(0,hero,cat,clear),true);
 const intro=contactHold[0]+contactHold[1],finish=intro+petStrokeMs;
 assert.equal(action.sample(0,hero,cat,clear).frame,0);
 assert.equal(action.sample(contactHold[0],hero,cat,clear).frame,4);
 assert.equal(action.sample(contactHold[0]+petPrepareHold,hero,cat,clear).frame,1);
 assert.equal(action.sample(intro,hero,cat,clear).frame,2);
 assert.equal(action.sample(intro+contactHold[2],hero,cat,clear).frame,3);
 for(let t=intro;t<finish;t+=11)assert.ok([2,3].includes(action.sample(t,hero,cat,clear).frame));
 assert.equal(action.sample(finish,hero,cat,clear).frame,4);
 assert.equal(action.sample(finish+contactHold[4],hero,cat,clear).frame,5);
 assert.equal(action.sample(finish+contactHold[4]+contactHold[5],hero,cat,clear),null);
 assert.equal(action.active(),false);
});
test('a move or click cancels instead of moving either ground root',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true};
 action.begin(0,hero,cat,clear);
 assert.equal(action.sample(402,{...hero,x:hero.x+1},cat,clear),null);
 action.begin(402,hero,cat,clear);action.cancel();
 assert.equal(action.sample(403,hero,cat,clear),null);
});

test('contact route faces southeast on an ordinary final approach, and never routes seated/far/blocked actors',async()=>{
 const {heroPetRoute}=await import('../target-hero-pet-contact.js');
 const walk={...nav,findPath:(from,to)=>[to]};
 const hero={x:643,y:569,heading:1};
 const p=heroPetRoute(hero,cat,walk);
 const [a,b]=p.route;
 assert.deepEqual([b.x-a.x,b.y-a.y],[17,17]);
 assert.deepEqual(heroPetRoute(p.goal,cat,walk).route,[]);
 assert.equal(heroPetRoute({...hero,x:hero.x-200},cat,walk),null);
 assert.equal(heroPetRoute({...hero,seat:0},cat,walk),null);
 assert.equal(heroPetRoute(hero,cat,{...walk,findPath:()=>null}),null);
});

test('the indoor scale fits contact without shifting the cat or borrowing the outdoor planar offset',()=>{
 const camera=y=>Math.max(.9,Math.min(1.63,1.17+(y-650)*.00123));
 const inside={...cat,x:710,y:810},hero=heroPetApproach(inside,nav,camera);
 assert.ok(Math.abs((inside.x-hero.x)-53)>8);
 assert.ok(petContacts(hero,inside,camera).every(m=>!m||m.error<2.2));
 assert.ok(petContacts(hero,inside).some(m=>m&&m.error>3));
 const action=createHeroPetContact({scaleAt:camera});
 assert.equal(action.begin(0,hero,inside,{clear:true}),true);
 assert.equal(action.sample(350,hero,inside,{clear:true}).frame,2);
 assert.equal(action.sample(351,hero,inside,{clear:false}),null);
});

test('the latest interruption takes effect only after withdraw and standing frames',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true}, ran=[];
 action.begin(0,hero,cat,clear);
 assert.equal(action.sample(370,hero,cat,clear).frame,2);
 action.queue(380,()=>ran.push('old'));
 assert.equal(action.sample(389,hero,cat,clear).frame,4);
 assert.equal(action.takeReady(),null);
 action.queue(420,()=>ran.push('latest'));
 assert.equal(action.sample(389+contactHold[4],hero,cat,clear).frame,5);
 assert.equal(action.takeReady(),null);
 assert.equal(action.sample(389+contactHold[4]+petWalkStandHold-1,hero,cat,clear).frame,5);
 assert.equal(action.sample(389+contactHold[4]+petWalkStandHold,hero,cat,clear),null);
 action.takeReady()?.();action.takeReady()?.();
 assert.deepEqual(ran,['latest']);
});

test('a late sample cannot skip either of the two exit cels',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true};
 action.begin(0,hero,cat,clear);
 action.queue(400,()=>{});
 assert.equal(action.sample(3000,hero,cat,clear).frame,4);
 assert.equal(action.sample(6000,hero,cat,clear).frame,5);
 assert.equal(action.takeReady(),null);
 assert.equal(action.sample(6200,hero,cat,clear),null);
 assert.equal(typeof action.takeReady(),'function');
});

test('a tap while still standing never creates a withdrawal that was not needed',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true},ran=[];
 assert.equal(action.begin(0,hero,cat,clear),true);
 assert.equal(action.sample(8,hero,cat,clear).frame,0);
 action.queue(20,()=>ran.push('previous'));
 action.queue(23,()=>ran.push('latest'));
 assert.equal(action.sample(30,hero,cat,clear),null);
 assert.equal(action.active(),false);
 action.takeReady()?.();action.takeReady()?.();
 assert.deepEqual(ran,['latest']);
});

test('cancelling after the hand has started reaching still draws withdrawal',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true};
 action.begin(0,hero,cat,clear);
 assert.equal(action.sample(210,hero,cat,clear).frame,1);
 action.queue(219,()=>{});
 assert.equal(action.sample(230,hero,cat,clear).frame,4);
 assert.equal(action.takeReady(),null);
});

test('the piano-room pet approach walks around the planted cat without changing its authored hand socket', async()=>{
 const {heroPetRoute}=await import('../target-hero-pet-contact.js');
 const {companionSegmentClear}=await import('../target-companion-clearance.js');
 const {createRoomNavigation}=await import('../target-room.js');
 const navigation=createRoomNavigation(),scaleAt=y=>Math.max(.9,Math.min(1.63,1.17+(y-650)*.00123));
 const hero={x:1080,y:920},cat={x:1036.08,y:885.91,heading:1};
 const base=heroPetRoute(hero,cat,navigation,{scaleAt,maxRange:175});
 const radius=30*scaleAt(cat.y),safe=heroPetRoute(hero,cat,navigation,{scaleAt,maxRange:175,catClearance:radius});
 assert.ok(!companionSegmentClear(hero,base.route[0],cat,radius));
 assert.deepEqual(safe.goal,base.goal);
 assert.deepEqual(safe.route.slice(-2),base.route.slice(-2)); // final SE alignment is identical
 assert.ok(safe.route.length>base.route.length);
 const from=[hero,...safe.route];
 for(let i=1;i<from.length;i++){
  assert.ok(navigation.lineClear(from[i-1],from[i]));
  assert.ok(companionSegmentClear(from[i-1],from[i],cat,radius));
 }
 assert.ok(petContacts(safe.goal,cat,scaleAt).filter(Boolean).every(mark=>mark.error<=3));
});

test('garden petting takes the visible rear arc while keeping the planted target and same contact pose',async()=>{
 const {heroPetRoute}=await import('../target-hero-pet-contact.js');
 const {aroundCompanionLeader,companionSegmentClear}=await import('../target-companion-clearance.js');
 const {createTargetNavigation}=await import('../target-ground.js');
 const {previewPatioLayout}=await import('../target-patio.js');
 const navigation=createTargetNavigation(13,undefined,previewPatioLayout.objects);
 const hero={x:791,y:617},cat={x:735.90,y:576.33,heading:1};
 const {outdoorActorScale}=await import("../target-authored-walk.js");
 const radius=30*outdoorActorScale(cat.y);
 const usual=heroPetRoute(hero,cat,navigation,{catClearance:radius});
 const visible=heroPetRoute(hero,cat,navigation,{catClearance:radius,preferBehindCat:true});
 assert.ok(usual.route[0].y>cat.y+20);
 assert.ok(visible.route[0].y<=cat.y&&visible.route[1].y<cat.y-20);
 assert.deepEqual(visible.route.slice(-2),usual.route.slice(-2));
 for(let i=0;i<visible.route.length;i++){
  const from=i?visible.route[i-1]:hero,to=visible.route[i];
  assert.ok(navigation.lineClear(from,to)&&companionSegmentClear(from,to,cat,radius));
 }
 // A blocked rear arc does not make otherwise walkable petting impossible.
 const northWall={isWalkable:(_x,y)=>y>=-2,lineClear:(p,q)=>p.y>=-2&&q.y>=-2};
 const front=aroundCompanionLeader(northWall,{x:-45,y:10},{x:45,y:10},{x:0,y:0},23,{preferBehind:true});
 assert.ok(front&&front.every(q=>q.y>=-2));
});

test('interrupting the half-bent anticipation returns to planted standing directly',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true},seen=[];
 assert.equal(action.begin(0,hero,cat,clear),true);
 assert.equal(action.sample(4,hero,cat,clear).frame,0);
 assert.equal(action.sample(122,hero,cat,clear).frame,4);
 action.queue(128,()=>seen.push('old'));
 const stand=action.sample(131,hero,cat,clear);
 assert.deepEqual([stand.frame,stand.contact],[5,null]);
 action.queue(143,()=>seen.push('latest'));
 assert.equal(action.sample(131+petWalkStandHold-1,hero,cat,clear).frame,5);
 assert.equal(action.sample(131+petWalkStandHold,hero,cat,clear),null);
 action.takeReady()?.();
 assert.deepEqual(seen,['latest']);
});

test('a spontaneous crouch visibly studies the cat before true contact; direct petting stays responsive',()=>{
 const hero=heroPetApproach(cat,nav),clear={clear:true};
 const slow=createHeroPetContact();
 assert.equal(slow.begin(0,hero,cat,{...clear,studyHold:620}),true);
 for(const t of [185,300,600,905]){const p=slow.sample(t,hero,cat,clear);assert.equal(p.studying,true);assert.equal(p.contact,null);}
 assert.ok(slow.sample(910,hero,cat,clear).contact);
 const manual=createHeroPetContact();manual.begin(0,hero,cat,clear);
 assert.ok(manual.sample(290,hero,cat,clear).contact);
 const interrupted=createHeroPetContact();let moved=false;
 interrupted.begin(0,hero,cat,{...clear,studyHold:620});interrupted.sample(400,hero,cat,clear);
 assert.ok(interrupted.queue(401,()=>moved=true));
 for(let t=402;t<906;t+=11){assert.equal(interrupted.sample(t,hero,cat,clear)?.contact??null,null);interrupted.takeReady()?.();}
 assert.equal(moved,true);
});

test('only precontact study releases the next touch early, regardless of frame rate',()=>{
 const hero=heroPetApproach(cat,nav),opt={clear:true,studyHold:620};
 for(const dt of [8,16,33]){
  function handoff(start){
   const a=createHeroPetContact();a.begin(0,hero,cat,opt);
   for(let t=0;t<start;t+=dt)a.sample(t,hero,cat,opt);
   const p=a.sample(start,hero,cat,opt);let accepted=false;
   a.queue(start,()=>{throw Error('superseded touch reached route');});
   a.queue(start+1,()=>accepted=true);
   let leg=[];
   for(let t=start;t<start+440;t+=dt){
    const out=a.sample(t,hero,cat,opt);if(out)leg.push(out.frame);
    a.takeReady()?.();
    if(accepted)return {delay:t-start,leg,p};
   }return null;
  }
  const early=handoff(450),touch=handoff(1125);
  assert.ok(early.p.studying&&!early.p.contact&&early.delay<=175&&early.leg.includes(4)&&early.leg.includes(5));
  assert.ok(touch.p.contact&&touch.delay>=265&&touch.leg.includes(4)&&touch.leg.includes(5));
 }
});

test('long autonomous crouch still waits before contact and yields to a tap',()=>{
 const hero=heroPetApproach(cat,nav),a=createHeroPetContact(),b=createHeroPetContact();
 const clear={clear:true},intro=contactHold[0]+contactHold[1];
 assert(a.begin(0,hero,cat,{...clear,studyHold:1800}));
 const held=a.sample(intro+1799,hero,cat,clear);
 assert.equal(held.studying,true);assert.equal(held.contact,null);
 assert(a.sample(intro+1800,hero,cat,clear).contact);
 assert(b.begin(0,hero,cat,{...clear,studyHold:1800}));
 assert(b.sample(410,hero,cat,clear).studying);
 let routed=false;b.queue(411,()=>{routed=true;});
 assert.equal(b.sample(411,hero,cat,clear).contact,null);
 assert.equal(b.sample(507,hero,cat,clear).frame,5);
 assert.equal(b.sample(549,hero,cat,clear),null);
 b.takeReady()?.();assert(routed);
});
