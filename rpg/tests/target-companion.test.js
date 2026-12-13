import test from 'node:test';import assert from 'node:assert/strict';
import {createCompanion} from '../target-companion.js';
import {createNavigation} from '../navigation.js';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
test('the original companion pose stays put near the player; walking keeps an independent cat',()=>{
  const navigation=createNavigation({width:600,height:400,tileSize:10});
  const c=createCompanion({navigation,initial:{x:180,y:125},gap:42});
  assert.deepEqual(c.follow({x:155,y:125},.016),{x:180,y:125,facing:'right',walking:false,travel:0});
  let last=c.view(), walked=0;
  for(let i=0;i<140;i++){
   const p={x:155+i*1.9,y:125};const q=c.follow(p,1/60);
   assert.ok(dist(last,q)<4);last=q;if(q.walking)walked++;
  }
  for(let i=0;i<120;i++)c.follow({x:420,y:125},1/60);
  assert.ok(walked>50);
  assert.ok(dist(c.view(),{x:420,y:125})>=25&&dist(c.view(),{x:420,y:125})<58);
});
test('a companion follows around a flower bed, stays on land, and does not teleport',()=>{
  const wall=(x,y)=>x>160&&x<365&&y>130&&y<290;
  const navigation=createNavigation({width:520,height:430,tileSize:10,blocked:wall});
  const player={x:120,y:320};
  const c=createCompanion({navigation,initial:{x:107,y:330},gap:33});
  for(const target of [{x:120,y:100},{x:405,y:100},{x:405,y:252}]){
   while(dist(player,target)>1){
    const len=dist(player,target);const k=Math.min(1,1.25/len);
    player.x+=(target.x-player.x)*k;player.y+=(target.y-player.y)*k;
    const prev=c.view(),state=c.follow(player,1/60);
    assert.ok(!wall(state.x,state.y));assert.ok(dist(state,prev)<3.5);
   }
  }
  for(let i=0;i<150;i++)c.follow(player,1/60);
  assert.ok(dist(c.view(),player)<50);
  assert.ok(c.view().travel>450);
});

test('the companion goes round the actual bench rather than settling nearby on its far side',async()=>{
 const {createTargetNavigation}=await import('../target-ground.js');
 const navigation=createTargetNavigation(),initial={x:1566,y:435},player={x:1566,y:495};
 assert.equal(navigation.lineClear(initial,player),false);
 assert.ok(dist(initial,player)<62);
 assert.ok(navigation.findPath(initial,player)?.length>1);
 const cat=createCompanion({navigation,initial,gap:62,pace:230,catchUp:315});
 let prev=cat.view(), steps=0;
 for(let i=0;i<350;i++){
  const pos=cat.follow(player,.02);
  assert.ok(navigation.isWalkable(pos.x,pos.y));
  assert.ok(navigation.lineClear(prev,pos));
  assert.ok(dist(prev,pos)<=4.6+1e-5);
  if(pos.walking)steps++;
  prev=pos;
 }
 assert.ok(steps>2,'the cat must follow, not get stuck across the solid bench');
 assert.ok(navigation.lineClear(cat.view(),player),'the cat must reach the player’s accessible side');
 assert.ok(dist(cat.view(),player)<62);
 assert.equal(cat.follow(player,.02).walking,false);
});
test('companion matches a steadily walking leader without alternating stop ticks',async()=>{
 const {createTargetNavigation}=await import('../target-ground.js');
 const nav=createTargetNavigation(),cat=createCompanion({navigation:nav,initial:{x:737,y:555},gap:62,pace:230,catchUp:315});
 const trail=[];
 for(let i=1;i<=92;i++)trail.push(cat.follow({x:643-185*i/60,y:569,walking:true},1/60));
 const steady=trail.slice(24,75);
 assert.ok(steady.every(p=>p.walking&&nav.isWalkable(p.x,p.y)));
 for(const [i,p] of steady.slice(1).entries()){
  assert.ok(p.travel>steady[i].travel);
  assert.ok(nav.lineClear(steady[i],p));
 }
 for(let i=0;i<120;i++)cat.follow({x:359,y:569,walking:false},1/60);
 assert.equal(cat.view().walking,false);
});

test('calm cat varies its preferred following distance smoothly on the same route',()=>{
 const n=createNavigation({width:700,height:400,tileSize:10});
 const cat=createCompanion({navigation:n,initial:{x:110,y:200},gap:62,temperament:true});
 const gaps=[],distances=[];
 let prev=cat.view();
 for(let i=0;i<900;i++){
  const p={x:170+i*.40,y:200,walking:true};
  const c=cat.follow(p,1/60);
  gaps.push(cat.behavior().desiredGap); if(i>100)distances.push(dist(c,p));
  assert.ok(dist(prev,c)<3.4);
  prev=c;
 }
 assert.ok(Math.max(...gaps)-Math.min(...gaps)>19);
 assert.ok(Math.max(...distances)-Math.min(...distances)>15);
 assert.ok(gaps.slice(1).every((v,i)=>Math.abs(v-gaps[i])<.35));
 assert.equal(cat.behavior().mode,'follow');
});
test('idle exploration is bounded, navigable and returns to its original pause point',()=>{
 const blocked=(x,y)=>x>220&&x<290&&y>140&&y<250;
 const n=createNavigation({width:470,height:390,tileSize:10,blocked});
 const p={x:179,y:269},origin={x:159,y:260};
 const cat=createCompanion({navigation:n,initial:origin,gap:56,temperament:{idleDelay:.4,radius:92}});
 let sawOut=false,sawBack=false,returned=false,prev=origin;
 for(let i=0;i<360&&!returned;i++){
  const c=cat.follow(p,.02),{mode}=cat.behavior();
  if(mode==='explore')sawOut=true;
  if(mode==='return')sawBack=true;
  if(sawBack&&mode==='follow'){returned=true;assert.ok(dist(c,origin)<1.6);}
  assert.ok(dist(c,p)<=92);
  assert.ok(n.isWalkable(c.x,c.y)&&n.lineClear(prev,c));
  prev=c;
 }
 assert.ok(sawOut&&sawBack&&returned);
});
test('a call or departing leader interrupts exploration without teleporting',()=>{
 const n=createNavigation({width:500,height:400,tileSize:10,blocked:(x,y)=>x>240&&x<278&&y>100&&y<240});
 for(const command of ['call','move']){
  let p={x:179,y:265},prev={x:159,y:256};
  const cat=createCompanion({navigation:n,initial:prev,gap:56,temperament:{idleDelay:.45}});
  for(let i=0;i<36;i++)prev=cat.follow(p,.02);
  assert.equal(cat.behavior().mode,'explore');
  if(command==='call'){assert.equal(cat.call(),true);assert.equal(cat.behavior().mode,'called');}
  for(let i=0;i<210;i++){
   if(command==='move')p={x:179+i*.55,y:265,walking:true};
   const now=cat.follow(p,.02,{roamAllowed:false});
   assert.ok(dist(prev,now)<=3.85&&n.lineClear(prev,now));
   assert.notEqual(cat.behavior().mode,'explore');
   prev=now;
  }
  assert.ok(dist(cat.view(),p)<(command==='call'?33:78));
  assert.equal(cat.behavior().mode,'follow');
 }
});
test('sitting context and lap ground rebase cancel excursions safely',()=>{
 const n=createNavigation({width:500,height:400,tileSize:10}),p={x:179,y:265},start={x:159,y:256};
 const cat=createCompanion({navigation:n,initial:start,gap:56,temperament:{idleDelay:.4}});
 for(let i=0;i<200;i++)cat.follow(p,.025,{roamAllowed:false});
 assert.deepEqual([cat.behavior().mode,cat.view().x,cat.view().y],['follow',start.x,start.y]);
 for(let i=0;i<25;i++)cat.follow(p,.025);
 assert.equal(cat.behavior().mode,'explore');
 assert.equal(cat.rebase({x:174,y:265},42),true);
 assert.equal(cat.behavior().mode,'follow');assert.equal(cat.view().travel,42);
 assert.deepEqual(cat.follow(p,.02,{roamAllowed:false}),cat.view());
});

test('after the initial walk-up, idle-spawn gap holds instead of toggling into single steps',async()=>{
 const {createTargetNavigation}=await import('../target-ground.js');
 const cat=createCompanion({navigation:createTargetNavigation(),initial:{x:737,y:555},gap:62,pace:230,catchUp:315,runPace:315,temperament:true});
 const p={x:643,y:569,walking:false},motion=[];
 for(let i=0;i<30*60;i++){
  const previous=cat.view(),next=cat.follow(p,1/60,{roamAllowed:false});
  if(dist(previous,next)>1e-6)motion.push(i);
 }
 assert.ok(motion.length>5&&motion.length<20,JSON.stringify(motion));
 assert.deepEqual(motion,Array.from({length:motion.length},(_,i)=>i));
 assert.equal(cat.behavior().desiredGap,62);
 assert.equal(cat.view().walking,false);
 const start=cat.view();
 assert.ok(cat.call());
 const approach=[];
 for(let i=0;i<5*60;i++){
  const previous=cat.view(),next=cat.follow(p,1/60,{roamAllowed:false});
  if(dist(previous,next)>1e-6)approach.push(i);
 }
 assert.ok(approach.length>5);
 assert.deepEqual(approach,Array.from({length:approach.length},(_,i)=>i));
 assert.ok(dist(cat.view(),p)<dist(start,p)-15);
 assert.equal(cat.behavior().mode,'follow');
});

test('outdoor cat finds one visibly lateral idle spot and holds it for its next action',()=>{
 const nav=createNavigation({width:650,height:500,tileSize:10}),p={x:300,y:310,walking:false};
 const cat=createCompanion({navigation:nav,initial:{x:304,y:252},gap:62,pace:230,temperament:{idleDelay:600},idleClearance:true});
 const moved=[];
 for(let i=0;i<360;i++){
  const prior=cat.view(),q=cat.follow(p,1/60);
  if(dist(prior,q)>1e-6)moved.push(i);
 }
 const end=cat.view();
 assert.ok(Math.abs(end.x-p.x)>=62&&Math.abs(end.y-p.y)<=32);
 assert.deepEqual(moved,Array.from({length:moved.length},(_,i)=>i));
 assert.ok(moved.length>10&&moved.length<100);
 assert.equal(cat.behavior().mode,'follow');
 assert.equal(end.walking,false);
});

test('outdoor cat routes around live feet when the visible slot is on the opposite side',async()=>{
 const {companionSegmentClear}=await import('../target-companion-clearance.js');
 const nav=createNavigation({width:650,height:500,tileSize:10,blocked:x=>x>=348}),p={x:300,y:310,walking:false};
 const start={x:335,y:310};
 assert.equal(companionSegmentClear(start,{x:238,y:328},p,24),false);
 const cat=createCompanion({navigation:nav,initial:start,gap:62,pace:230,temperament:{idleDelay:600},idleClearance:true});
 const moved=[];
 for(let i=0;i<360;i++){
  const prior=cat.view(),q=cat.follow(p,1/60);
  if(dist(prior,q)>1e-6){assert.ok(companionSegmentClear(prior,q,p,24),JSON.stringify({prior,q}));moved.push(i);}
  assert.ok(nav.isWalkable(q.x,q.y));
 }
 assert.ok(moved.length>20);
 assert.deepEqual(moved,Array.from({length:moved.length},(_,i)=>i));
 assert.ok(cat.view().x<=238&&dist(cat.view(),p)>=62);
 assert.equal(cat.view().walking,false);
});

test('the actual flowerbed can force the cat around the hero to the other visible side',async()=>{
 const {createTargetNavigation}=await import('../target-ground.js');
 const {companionSegmentClear}=await import('../target-companion-clearance.js');
 const nav=createTargetNavigation(),p={x:643,y:734,walking:false},start={x:675,y:734};
 assert.equal(companionSegmentClear(start,{x:581,y:752},p,24),false);
 const cat=createCompanion({navigation:nav,initial:start,gap:62,pace:230,temperament:{idleDelay:600},idleClearance:true});
 let min=Infinity,front=Infinity,back=-Infinity;
 for(let i=0;i<180;i++){
  const prev=cat.view(),q=cat.follow(p,1/60);
  if(dist(prev,q)>.000001)assert.ok(companionSegmentClear(prev,q,p,24));
  if(Math.abs(q.x-p.x)<5){front=Math.min(front,q.y);back=Math.max(back,q.y);}
  min=Math.min(min,dist(q,p));
 }
 assert.ok(min>=24&&back>=p.y+34&&front>=p.y+30,{min,front,back});
 assert.ok(dist(cat.view(),{x:581,y:752})<1);
 assert.equal(cat.view().walking,false);
});

test('only a hidden, settled patio cat takes one grounded step-out; leaving restores ordinary follow',async()=>{
 const {createTargetNavigation}=await import('../target-ground.js');
 const {previewPatioLayout}=await import('../target-patio.js');
 const nav=createTargetNavigation(13,new Set(),previewPatioLayout.objects);
 const initial={x:836.26,y:391.95};
 const seated={x:826,y:449,walking:false}, seat={x:800,y:415,depth:409,id:'patio-chair-east',hidden:true};
 const rest=()=>createCompanion({navigation:nav,initial,gap:62,pace:230,catchUp:315,runPace:315,temperament:true,idleClearance:true});
 const cat=rest(),quiet=rest(),baseline=rest();let previous=cat.view();
 for(let frame=0;frame<150;frame++){
  const next=cat.follow(seated,1/60,{roamAllowed:false,seatedView:seat});
  assert.ok(nav.lineClear(previous,next));
  assert.ok(dist(previous,next)<=230*.56/60+1e-6);
  previous=next;
  const a=quiet.follow(seated,1/60,{roamAllowed:false,seatedView:{...seat,hidden:false}});
  assert.deepEqual(a,baseline.follow(seated,1/60,{roamAllowed:false}));
 }
 assert.equal(previous.x,862);assert.equal(previous.y,445);assert.equal(previous.walking,false);
 for(let tick=0;tick<18000;tick++)assert.deepEqual(cat.follow(seated,.1,{roamAllowed:false,seatedView:seat}),previous);
 assert.equal(cat.behavior().mode,'follow');
 const interrupted=rest();
 for(let frame=0;frame<10;frame++)interrupted.follow(seated,1/60,{roamAllowed:false,seatedView:seat});
 for(let frame=1;frame<=200;frame++)interrupted.follow({x:826-frame*.91,y:449+frame*.71,walking:true},1/60,{roamAllowed:false});
 assert.ok(dist(interrupted.view(),{x:644,y:591})<83);
 assert.ok(dist(interrupted.view(),previous)>100);
});

test('explicit recall can reserve a little more room without changing the default companion',()=>{
 const navigation=createNavigation({width:650,height:450,tileSize:10});
 const player={x:330,y:250,walking:false},initial={x:160,y:250};
 const opts={navigation,initial,gap:59,pace:165,temperament:{idleDelay:60}};
 const run=options=>{
  const cat=createCompanion(options);
  assert.equal(cat.call(),true);
  for(let i=0;i<180;i++)cat.follow(player,1/60);
  assert.equal(cat.behavior().mode,'follow');
  assert.equal(cat.view().walking,false);
  const gap=dist(cat.view(),player);
  const before=cat.view();
  for(let i=1;i<140;i++)cat.follow({x:330+i,y:250,walking:true},1/60);
  assert.ok(dist(before,cat.view())>65);
  return {gap,after:cat.view()};
 };
 const regular=run(opts),explicitDefault=run({...opts,recallGap:null}),indoors=run({...opts,recallGap:44});
 assert.deepEqual(explicitDefault,regular);
 assert.ok(regular.gap>=26&&regular.gap<=31,regular.gap);
 assert.ok(indoors.gap>=40&&indoors.gap<=45,indoors.gap);
});
