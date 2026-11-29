import test from 'node:test';import assert from 'node:assert/strict';import{createRainPets,samplePetVisit,drawPetPondReach,chooseCasualCatVisit}from'../ambience.js';import{createNavigation}from'../navigation.js';import{roomBlocks}from'../music-room-art.js';
const trees=[[45,99,1.5],[115,105,1.3],[210,83,1.2],[325,87,1.4],[435,91,1.6],[870,103,1.8],[930,178,1.4],[65,250,1.8],[139,279,1.2],[848,281,1.4],[919,356,1.2],[340,476,1.2],[585,495,1.3],[690,500,1]];
const blocked=(x,y)=>roomBlocks(x,y)||(x>=478&&x<=542&&y>=214&&y<=245)||(x>=450&&x<=470&&y>=225&&y<=237)||(x>=550&&x<=570&&y>=225&&y<=237)||x<30||x>930||y<130||y>542||(x<275&&y>380)||(x>174&&x<330&&y>170&&y<240);
const navigation=createNavigation({trees:trees.map(([x,y,s])=>({x:x+.5*s,y:y+32*s})),blocked});const canopies=trees.map(([x,y,s])=>({left:x-29*s,columns:new Float32Array(Math.ceil(58*s)).fill(y-25*s)}));
const factory=(options={})=>createRainPets({navigation,canopies,trees,...options});
test('rain responses are staggered and reach reachable tree edges without teleport or blocked segments',()=>{const a=factory();let last=a.update(0,{weather:'rain'}),seenDog=false,seenCat=false;for(let t=50;t<=18000;t+=50){const r=a.update(t,{weather:'rain'});for(const name of['dog','cat']){const p=name==='dog'?r.dog:r.life.cat,q=name==='dog'?last.dog:last.life.cat;assert.ok(Math.hypot(p.x-q.x,p.y-q.y)<=3.36);assert.ok(navigation.lineClear({x:q.x,y:q.groundY??q.y},{x:p.x,y:p.groundY??p.y}));}if(t===1000){assert.equal(r.dog.moving,true);assert.equal(r.life.cat.running,false);}seenDog||=r.covered.dog&&!r.dog.moving;seenCat||=r.covered.cat&&!r.life.cat.running;last=r;}assert.ok(seenDog);assert.ok(seenCat);});
test('only nearby fully open player umbrella attracts cat and closing returns to shelter',()=>{const a=factory();let r;for(let t=0;t<=2000;t+=50)r=a.update(t,{weather:'rain',player:{x:830,y:520},playerUmbrella:{x:840,y:520,opening:.5}});assert.notEqual(r.life.cat.phase,'follow');for(let t=2050;t<=5000;t+=50)r=a.update(t,{weather:'rain',player:{x:830,y:520},playerUmbrella:{x:840,y:520,opening:1}});assert.equal(r.life.cat.phase,'follow');assert.ok(Math.abs(r.life.cat.x-840)+13<35);assert.ok(Math.hypot(r.life.cat.x-830,r.life.cat.y-520)>10);r=a.update(5050,{weather:'rain',player:{x:830,y:520},playerUmbrella:{x:840,y:520,opening:0}});assert.equal(r.life.cat.phase,'shelter');});
test('dry dog and bench calico have distinct finite visits and return without modifying caller inputs',()=>{const a=factory({storyHistory:{perch:0,playDog:0,greet:0,groom:0}}),seen=new Set(),player={x:460,y:425},before=JSON.stringify(player);let r;for(let t=0;t<=100000;t+=50){r=a.update(t,{weather:'sun',player});seen.add(r.dog.mode);seen.add(r.benchCat.mode);if(r.dog.mode==='dryRest'&&r.benchCat.mode==='dryRest')assert.ok(Math.hypot(r.dog.x-r.benchCat.x,r.dog.y-r.benchCat.y)>=46);assert.ok(Number.isFinite(r.benchCat.x));if(!['home','stretch','jumpUp','jumpDown'].includes(r.benchCat.mode))assert.ok(navigation.isWalkable(r.benchCat.x,r.benchCat.y));}for(const mode of['stretch','jumpDown','dryStroll','dryRest','jumpUp','dryStretch'])assert.ok(seen.has(mode),mode);assert.equal(r.benchCatActive,false);assert.equal(r.dogActive,false);assert.equal(JSON.stringify(player),before);});
test('reduced motion avoids decorative pet relocations',()=>{const a=factory();const start=a.update(0,{weather:'rain',reduced:true});let r;for(let t=50;t<30000;t+=50)r=a.update(t,{weather:'rain',reduced:true});assert.equal(r.dog.x,start.dog.x);assert.equal(r.life.cat.x,start.life.cat.x);assert.equal(r.benchCat.mode,'home');});
const pondGoal=({x,y})=>x===282&&y===481;
const pondRoutes=(allow)=>({...navigation,findPath(from,to){
 return pondGoal(to)&&!allow(from)?null:navigation.findPath(from,to);
}});
test('each cat waits at the pond, reaches three times, and only the wet paw starts a ripple',async()=>{
 const {OPEN_POND_BANK}=await import('../town-shore.js');
 const inside=(x,y)=>{let odd=false;for(let i=0,j=OPEN_POND_BANK.length-1;i<OPEN_POND_BANK.length;j=i++){
  const [a,b]=OPEN_POND_BANK[i],[c,d]=OPEN_POND_BANK[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)odd=!odd;
 }return odd;};
 for(const who of ['garden','bench'])for(const seed of [0,10,31]){
  const show=f=>who==='garden'?{...f.life.cat,y:f.life.cat.navY,mode:f.life.cat.phase}:f.benchCat;
  const a=factory({navigation:pondRoutes(p=>(p.x>620)===(who==='garden')),gestureSeed:seed}),starts=[];let r,last=null,arrival=0,leave=0,returned=false;
  for(let t=0;t<=200000;t+=50){
   r=a.update(t,{weather:'sun'});const c=show(r),previous=last&&show(last);
   if(c.mode==='pondWatch'&&previous?.mode!=='pondWatch')arrival=t;
   if(previous?.mode==='pondWatch'&&c.mode!=='pondWatch')leave=t;
   if(c.mode.startsWith('pond')){
    assert.equal(r.pondActor,who);
    assert.ok(navigation.isWalkable(c.x,c.y)&&!inside(c.x,c.y));
    if(previous?.mode.startsWith('pond')){
     assert.ok(Math.hypot(c.x-previous.x,c.y-previous.y)<2.36);
     assert.ok(navigation.lineClear(previous,c));
    }
   }
   if(r.pondContact&&!last?.pondContact){
    const {x,y}=r.pondContact,{tip}=r.pondReach;starts.push(t);
    assert.deepEqual([tip.x,tip.z,tip.height],[x,y,2.4]);
    assert.ok(inside(x,y)&&inside(x+6,y)&&x<261&&y===481);
    assert.ok(c.x-x<=39&&c.facing==='left');
    const marks=[];drawPetPondReach({fillRect:(x,y)=>marks.push([x,y])},r.pondReach);
    assert.deepEqual(marks.at(-1),[x,y]);
   }
   if(leave&&!(who==='garden'?r.catActive:r.benchCatActive))returned=true;
   last=r;
  }
  assert.equal(starts.length,3);
  assert.ok(starts[0]-arrival>=4000&&leave-starts[2]>2700&&returned);
  assert.ok(starts.slice(1).every((t,i)=>t-starts[i]>=4000));
 }
});
test('rain preempts a pond trip at its current position, not the old flowerbed',()=>{const a=factory({navigation:pondRoutes(p=>p.x>620)});let r;for(let t=0;t<=117000;t+=50)r=a.update(t,{weather:'sun'});const before={x:r.life.cat.x,y:r.life.cat.groundY};assert.equal(r.life.cat.phase,'pondTravel');r=a.update(117050,{weather:'rain'});assert.ok(Math.hypot(r.life.cat.x-before.x,r.life.cat.groundY-before.y)<.01);assert.equal(r.life.cat.phase,'notice');assert.equal(r.pondContact,null);});
test('switching reduced motion on midroute freezes every decorative stride',()=>{const a=factory();let r;for(let t=0;t<=2500;t+=50)r=a.update(t,{weather:'rain'});assert.ok(r.dog.moving||r.life.cat.running);const before=a.positions;r=a.update(2550,{weather:'rain',reduced:true});assert.deepEqual(a.positions,before);assert.equal(r.dog.moving,false);assert.equal(r.dog.stride,0);assert.equal(r.benchCat.moving,false);assert.equal(r.benchCat.stride,0);assert.equal(r.life.cat.running,false);assert.equal(r.life.cat.stride,0);});
test('resting pets reserve separate shelter spots instead of drawing on top of each other',()=>{const a=factory();let r;for(let t=0;t<=30000;t+=50)r=a.update(t,{weather:'rain'});assert.equal(r.dog.mode,'shelter');assert.equal(r.benchCat.mode,'shelter');assert.ok(Math.hypot(r.dog.x-r.benchCat.x,r.dog.y-r.benchCat.y)>=46);assert.ok(navigation.isWalkable(r.benchCat.x,r.benchCat.y));});
test('rain-only small-body routes stay near real trunks and retain human three-by-three exclusions',async()=>{const{petTrunkBlocked,rainPetGesture}=await import('../ambience.js');const{treeRainCanopies,canopyCoversGround}=await import('../rain-geometry.js');const rainNav=createNavigation({tileSize:15,blocked:(x,y)=>blocked(x,y)||petTrunkBlocked(trees,x,y)}),real=treeRainCanopies(trees),a=createRainPets({navigation,rainNavigation:rainNav,canopies:real,trees});let r,gestureSeen=false;for(let t=0;t<=45000;t+=50){r=a.update(t,{weather:'rain'});for(const p of[r.dog,r.benchCat,{x:r.life.cat.x,y:r.life.cat.groundY,mode:r.life.cat.phase}])if(p.mode==='shelter'){assert.ok(rainNav.isWalkable(p.x,p.y));assert.ok(!petTrunkBlocked(trees,p.x,p.y));}gestureSeen ||= r.dog.shake!==0||r.benchCat.groom>0;}assert.ok(gestureSeen);for(const p of[r.dog,r.benchCat,{x:r.life.cat.x,y:r.life.cat.groundY}]){const nearest=trees.map(([x,y,s])=>Math.hypot(p.x-x,p.y-(y+46*s))).sort((a,b)=>a-b)[0];assert.ok(nearest<46);assert.ok(real.some(c=>canopyCoversGround(c,p.y)&&Number.isFinite(c.columns[Math.floor(p.x-c.left)])));}assert.equal(r.dog.rainAlert,true);assert.equal(r.benchCat.rainAlert,true);assert.equal(r.life.cat.lie,0);assert.deepEqual(rainPetGesture(2250,0,true),{shake:0,groom:0});const returned=[false,false,false];for(let t=45050;t<=100000;t+=50){r=a.update(t,{weather:'sun'});returned[0] ||= !r.dogActive;returned[1] ||= !r.benchCatActive;returned[2] ||= !r.catActive;}assert.deepEqual(returned,[true,true,true]);});
test('rain navigation does not alter sunny routines or pond timing',async()=>{const{petTrunkBlocked}=await import('../ambience.js');const rainNav=createNavigation({tileSize:15,blocked:(x,y)=>blocked(x,y)||petTrunkBlocked(trees,x,y)}),a=factory(),b=createRainPets({navigation,rainNavigation:rainNav,canopies,trees});for(let t=0;t<=170000;t+=50)assert.deepEqual(b.update(t,{weather:'sun'}),a.update(t,{weather:'sun'}));});
test('one recognizable dog keeps attached ears, muzzle, collar and connected leg strides in four views',async()=>{const{dogPosePixels}=await import('../ambience.js');for(const facing of['left','right','up','down'])for(const stride of[-2,0,2]){const {pixels}=dogPosePixels(facing,true,stride,false),colors=new Set(pixels.values());for(const c of['C','D','L','B'])assert.ok(colors.has(c));assert.equal(colors.has('N'),facing!=='up');const seen=new Set(),queue=[pixels.keys().next().value];while(queue.length){const id=queue.pop();if(seen.has(id))continue;seen.add(id);const[x,y]=id.split(',').map(Number);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const n=(x+dx)+','+(y+dy);if(pixels.has(n)&&!seen.has(n))queue.push(n);}}assert.equal(seen.size,pixels.size,`${facing} stride ${stride} has no disconnected parts`);}const a=dogPosePixels('down',true,-2),b=dogPosePixels('down',true,2);assert.notDeepEqual([...a.pixels],[...b.pixels]);});
test('varied shelter gestures are not replayed on another rainy episode inside the quiet window',async()=>{
 const {petTrunkBlocked}=await import('../ambience.js'),{treeRainCanopies}=await import('../rain-geometry.js');
 const real=treeRainCanopies(trees),rainNavigation=createNavigation({tileSize:15,blocked:(x,y)=>blocked(x,y)||petTrunkBlocked(trees,x,y)});
 function simulate(gestureSeed,depart=false,extended=false){
  let rolls=0;
  const a=createRainPets({navigation,rainNavigation,canopies:real,trees,gestureSeed,random:()=>{rolls++;return .37;}});
  const samples=[[],[],[]],locations=[];
  function step(t,weather,reduced){
   const r=a.update(t,{weather,reduced});
   const pets=[r.dog,r.life.cat,r.benchCat];
   locations.push(pets.map(p=>[p.x,p.groundY??p.y,p.mode??p.phase]));
   pets.forEach((p,i)=>{
    const phase=p.mode??p.phase;
    const action=Math.abs(p.shake||0)>.1?'shake':p.groom>.1?'groom':phase==='shelter'&&!p.moving&&p.facing!=='down'?'look':'';
    if(!phase||phase!=='shelter'||p.moving||reduced||weather!=='rain'){
     assert.equal(p.groom||0,0);
     assert.equal(p.shake||0,0);
    }
    if(action&&phase==='shelter'&&!p.moving&&weather==='rain'&&!reduced)samples[i].push([t,action]);
   });
  }
  for(let t=0;t<=(extended?350000:60000);t+=50)step(t,'rain',false);
  if(depart){
   for(let t=60050;t<=60500;t+=50)step(t,'rain',true);
   for(let t=60550;t<=95000;t+=50)step(t,'sun',false);
   for(let t=95050;t<=145000;t+=50)step(t,'rain',false);
  }
  return {samples,locations,rolls};
 }
 const a=simulate(654321),b=simulate(654321),c=simulate(55981),again=simulate(654321,true);
 assert.deepEqual(a,b);assert.deepEqual(a.locations,c.locations);assert.equal(a.rolls,c.rolls);
 assert.notDeepEqual(a.samples,c.samples);assert.ok(a.samples.every(x=>x.length));
 assert.ok(new Set(a.samples.map(x=>JSON.stringify(x))).size===3);
 assert.ok(again.samples.every(x=>x.every(([t])=>t<=95050)));
 const long=simulate(654321,false,true);
 assert.ok(long.samples.every(actions=>actions.every(([t])=>t<170000)));
 assert.ok(long.samples.flat().length<750,'long stretches are still quiet');
 for(const x of a.samples)assert.ok(x.length<116,'at most three short gestures, not a continuous loop');
});

test('rolling cooldown prevents same story crossing an arbitrary half-hour boundary',async()=>{
 const {createPetStoryWindow}=await import('../ambience.js'),w=createPetStoryWindow();
 assert.equal(w.take('playDog',1799990),true);
 assert.equal(w.take('playDog',1800001),false);
 assert.equal(w.take('greet',1800001),true);
 let snapshot={};const origin=createPetStoryWindow(1800000,{},x=>{snapshot=x;});
 assert.equal(origin.take('perch',100000),true);
 const reloaded=createPetStoryWindow(1800000,snapshot);
 assert.equal(reloaded.take('perch',102000),false);
 assert.equal(reloaded.take('perch',1900000),true);
 assert.equal(w.take('playDog',3599989),false);
 assert.equal(w.take('playDog',3599990),true);
});
test('long shared world run: no discretionary replay, valid routes, and clear table / dog / greeting scenes',()=>{
 const a=factory({gestureSeed:10}),first=new Map(),visible=new Set(),latest=new Set(),player={x:455,y:270},teacher={x:303,y:290};
 for(let t=0;t<=3700000;t+=50){
  const dry=t<190000||t>=215000;
  const f=a.update(t,{weather:dry?'sun':'rain',player,socialNPC:teacher,tableFree:true});
  const active=new Set([f.stories.social,...f.stories.gestures,f.dog.sniff>.02?'sniff':null,f.dog.listening?'listen':null,f.life.cat.phase==='chase'?'chase':null].filter(Boolean));
  for(const k of active)if(!latest.has(k)){
   const prev=first.get(k);
   // Each pulse is part of one uninterrupted physical story, not another performance.
   if(prev!==undefined&&t-prev>2500)assert.ok(t-prev>=1798000,`${k}: ${t-prev}`);
   if(prev===undefined||t-prev>2500)first.set(k,t);
   visible.add(k);
  }
  if(f.stories.social){
   const cats=[{...f.life.cat,y:f.life.cat.navY},f.benchCat].filter(p=>p.social===f.stories.social);
   assert.equal(cats.length,1,'one owner and no simultaneous reservation');
   const [p]=cats;assert.ok(navigation.isWalkable(p.x,p.y));
   if(f.stories.social==='playDog'){assert.equal(f.dog.playing,true);assert.ok(Math.hypot(f.dog.x-p.x,f.dog.y-p.y)<62);}
  }
  latest.clear();for(const k of active)latest.add(k);
 }
 for(const k of ['perch','playDog','greet','groom','sniff','chase','listen'])assert.ok(visible.has(k),k);
 const reduced=factory({gestureSeed:10});
 for(let t=0;t<65000;t+=50){
  const f=reduced.update(t,{weather:'sun',player,socialNPC:teacher,tableFree:true,reduced:true});
  assert.equal(f.stories.social,null);assert.equal(f.dog.sniff,0);assert.equal(f.life.cat.pounce,false);
 }
});

test('windblown-leaf discovery and later dog visits remain possible across a long session',()=>{
 const booked={}, trace={}, player={x:455,y:270};
 const a=factory({gestureSeed:10,random:()=>.42,saveStories(history){
  for(const [kind,at] of Object.entries(history))if(booked[kind]!==at){booked[kind]=at;(trace[kind]??=[]).push(at);}
 }});
 let previous=a.update(0,{weather:'sun',player});
 let seen=0,interrupted=false;
 for(let t=50;t<=3700000;t+=50){
  const weather=(t>=186000&&t<215000)||(t>=2254000&&t<2280000)?'rain':
    (t>=182000&&t<220000)||(t>=2250000&&t<2300000)?'breeze':'sun';
  const f=a.update(t,{weather,player,socialNPC:{x:303,y:290},tableFree:true});
  assert.ok(Math.hypot(f.dog.x-previous.dog.x,f.dog.y-previous.dog.y)<=3.36);
  if(f.dogLeaf){seen++;assert.equal(f.dog.leafTracking,true);assert.equal(f.dog.listening,false);assert.equal(weather,'breeze');assert.ok(navigation.isWalkable(f.dogLeaf.x,f.dogLeaf.groundY));assert.ok(navigation.lineClear({x:f.dog.x,y:f.dog.y},{x:f.dogLeaf.x,y:f.dogLeaf.groundY}));}
  if(previous.dogLeaf&&weather==='rain'){interrupted=true;assert.equal(f.dog.mode,'notice');assert.equal(f.dogLeaf,null);}
  previous=f;
 }
 assert.ok(seen>20);assert.equal(interrupted,true);
 for(const k of ['trackLeaf','stretch','sniff','listen','pondWatch']){
  assert.ok(trace[k]?.some(t=>t>1800000),JSON.stringify(trace));
  assert.ok(trace[k]?.every((t,i,a)=>!i||t-a[i-1]>=1800000),k);
 }
});

test('visits reserve room for observing and independent turns instead of looping or synchronized taps',()=>{
 for(const v of [0,.33,.75,1]){
  let paw=0,bow=0,lastPaw=0,lastBow=0,first=0,last=0;
  for(let age=0;age<=24;age+=.025){
   const pose=samplePetVisit('playDog',age,v,18);
   assert.ok(!(pose.paw>0&&pose.bow>0),'a paw invitation and the dog’s response alternate');
   assert.ok(Math.abs(pose.paw-lastPaw)<.10&&Math.abs(pose.bow-lastBow)<.10,'gesture fades to and from rest');
   if(!lastPaw&&pose.paw){paw++;first||=age;}
   if(!lastBow&&pose.bow)bow++;
   if(pose.paw||pose.bow)last=age;
   lastPaw=pose.paw;lastBow=pose.bow;
  }
  const pose=samplePetVisit('playDog',0,v,18);
  assert.ok(paw>=1&&paw<=2&&bow>=1&&bow<=2&&first>2&&pose.dwell-last>3);
 }
});
test('a moving person can end a greeting without either cat performing at empty space',()=>{
 const a=factory({gestureSeed:10}),person={x:455,y:270,walking:false};let greeting=false;
 for(let t=0;t<300000;t+=50){
  const f=a.update(t,{weather:'sun',player:person,tableFree:true});
  if(f.stories.social!=='greet')continue;
  greeting=true;const bench=f.benchCat.social==='greet';
  const before=bench?f.benchCat:{...f.life.cat,y:f.life.cat.navY};
  person.walking=true;
  const actual=a.update(t+50,{weather:'sun',player:person,tableFree:true});
  const actor=bench?actual.benchCat:{...actual.life.cat,y:actual.life.cat.navY};
  assert.equal(actual.stories.social,null);assert.equal(bench?actor.mode:actor.phase,bench?'socialReturn':'return');
  assert.ok(Math.hypot(actor.x-before.x,actor.y-before.y)<2.1);
  break;
 }
 assert.ok(greeting);
});
test('the two origins share greeting, table, dog and grooming eligibility, not a coat or slot',()=>{
 const actors=[{actor:'a',origin:{x:442,y:274}},{actor:'b',origin:{x:820,y:535}}];
 const blocked={x:450,y:214},teacher={x:303,y:290},dog={x:240,y:245,mode:'home'};
 assert.ok(!navigation.isWalkable(484,218));
 for(const swapped of [false,true]){
  const batch=actors.map((a,i)=>({...a,origin:actors[swapped?1-i:i].origin}));
  const wrap=(kind,x)=>chooseCasualCatVisit(kind,x,{navigation,people:[blocked,teacher],dog,tableFree:true});
  for(const k of ['greet','perch','playDog','groom']){
   for(const actor of batch)assert.equal(wrap(k,[actor])?.actor,actor.actor,k);
   assert.equal(wrap(k,batch)?.actor,wrap(k,batch.toReversed())?.actor);
  }
  const greeting=wrap('greet',batch);
  assert.equal(greeting.person,teacher);
  assert.equal(greeting.actor,swapped?'b':'a');
 }
});
test('a blocked first stationary person does not suppress the other reachable greeting',()=>{
 const a=factory({gestureSeed:10,random:()=>.42}),player={x:450,y:214},socialNPC={x:303,y:290};let found=false;
 for(let t=0;t<180000;t+=50){
  const f=a.update(t,{weather:'sun',player,socialNPC,tableFree:true});
  if(f.stories.social==='greet'){
   const p=f.benchCat.social==='greet'?f.benchCat:f.life.cat;
   assert.ok(Math.hypot(p.x-337,(p.navY??p.y)-294)<2);assert.ok(p.greetingTail>.8);
   found=true;break;
  }
 }
 assert.equal(found,true);
});

test('both actual cats can greet while the other keeps its ordinary state; actor follows location',()=>{
 for(const [who,player,socialNPC] of [['bench',{x:450,y:214},{x:303,y:290}],['garden',{x:782,y:505},null]]){
  const a=factory({gestureSeed:10,random:()=>.42,storyHistory:{perch:0,playDog:0,groom:0}});
  let first,last;
  for(let t=0;t<100000;t+=50){
   const f=a.update(t,{weather:'sun',player,socialNPC,tableFree:true});
   if(f.stories.social==='greet'){
    const lead=who==='bench'?f.benchCat:f.life.cat,other=who==='bench'?f.life.cat:f.benchCat;
    assert.equal(lead.social,'greet');assert.notEqual(other.social,'greet');
    assert.ok(lead.greetingTail>.8);first??=t;last=t;
   }
  }
  assert.ok(last-first>=7900,who);
 }
});
test('bench cat may visit the pond when the garden route is temporarily inaccessible',()=>{
 const target={x:282,y:481}; const seen=[];
 const nav={...navigation,findPath(from,to){
  if(to.x===target.x&&to.y===target.y){
   seen.push([from.x,from.y]);
   if(from.x>620)return null;
  }
  return navigation.findPath(from,to);
 }};
 assert.ok(navigation.findPath({x:238,y:247},target)?.length,'bench landing has a real walkable route');
 assert.ok(navigation.findPath({x:388,y:270},target)?.length,'bench cat dry rest has a real walkable route');
 const a=factory({navigation:nav,gestureSeed:10,random:()=>.42,storyHistory:{perch:0,playDog:0,greet:0,groom:0}});
 let reach=null;
 for(let t=0;t<=180000;t+=50){
  const f=a.update(t,{weather:'sun'});if(f.benchCat.mode==='pondWatch'&&f.pondContact){reach={a:f.benchCat,ripple:f.pondContact,tip:f.pondReach?.tip};break;}
 }
 assert.ok(reach,'reachable bench cat is never considered: '+JSON.stringify({calls:seen.length,from:seen.slice(0,4)}));
 assert.deepEqual([reach.tip.x,reach.tip.z,reach.tip.height],[244,481,2.4]);
});

test('one reservation and one shared quiet window allow both cats a turn on the unmodified map',()=>{
 const bookings=[],owners=[];
 const a=factory({gestureSeed:10,random:()=>.42,
  storyHistory:{perch:1950000,playDog:1950000,greet:1950000,groom:1950000},saveStories(h){
  if(h.pondWatch!==undefined&&h.pondWatch!==bookings.at(-1))bookings.push(h.pondWatch);
 }});
 let owner=null;
 for(let t=0;t<=1950000;t+=50){
  const f=a.update(t,{weather:'sun'});
  assert.ok(!(f.life.cat.phase.startsWith('pond')&&f.benchCat.mode.startsWith('pond')));
  if(f.pondActor&&f.pondActor!==owner)owners.push(f.pondActor);
  owner=f.pondActor;
 }
 assert.deepEqual(owners,['bench','garden']);
 assert.equal(bookings.length,2);
 assert.ok(bookings[1]-bookings[0]>=1800000);
});

test('an unreachable bank gets bounded retries without spending the shared story',()=>{
 let attempts=0,booked=false;
 const a=factory({navigation:pondRoutes(p=>{attempts++;return false;}),gestureSeed:10,
  saveStories(h){booked||=h.pondWatch!==undefined;}});
 for(let t=0;t<=125000;t+=50)assert.equal(a.update(t).pondActor,null);
 assert.ok(attempts>=2&&attempts<=14,attempts);
 assert.equal(booked,false);
});

test('rain clears either cat’s contact and routes it from the bank; sun returns it home',()=>{
 for(const who of ['bench','garden']){
  const a=factory({navigation:pondRoutes(p=>(p.x>620)===(who==='garden')),gestureSeed:10,random:()=>.42});
  const show=f=>who==='bench'?f.benchCat:{x:f.life.cat.x,y:f.life.cat.navY,mode:f.life.cat.phase};
  let t=0,f;
  for(;t<=175000;t+=50){f=a.update(t);if(f.pondContact)break;}
  assert.equal(f.pondActor,who);assert.ok(f.pondContact);
  const before=show(f);let previous=before,seenShelter=false;
  for(let n=0;n<700;n++){
   f=a.update(t+=50,{weather:'rain'});const p=show(f);
   assert.equal(f.pondActor,null);assert.equal(f.pondReach,null);assert.equal(f.pondContact,null);
   assert.ok(Math.hypot(p.x-previous.x,p.y-previous.y)<2.91);
   seenShelter||=p.mode==='shelter';previous=p;
  }
  assert.ok(seenShelter);
  for(let n=0;n<1300;n++){
   f=a.update(t+=50);assert.equal(f.pondContact,null);
   if(!(who==='bench'?f.benchCatActive:f.catActive))break;
  }
  assert.equal(who==='bench'?f.benchCatActive:f.catActive,false);
 }
});

test('reducing motion at pond contact holds position and never replays that ripple',()=>{
 for(const who of ['bench','garden']){
  const a=factory({navigation:pondRoutes(p=>(p.x>620)===(who==='garden')),gestureSeed:10});
  let t=0,f;
  for(;t<=175000;t+=50){f=a.update(t);if(f.pondContact)break;}
  assert.equal(f.pondActor,who);assert.ok(f.pondContact);
  const before=a.positions[who==='bench'?'benchCat':'cat'];
  for(let n=0;n<100;n++){
   f=a.update(t+=50,{reduced:true});
   assert.deepEqual(a.positions[who==='bench'?'benchCat':'cat'],before);
   assert.equal(f.pondReach,null);assert.equal(f.pondContact,null);
  }
  f=a.update(t+=50);assert.equal(f.pondContact,null);
 }
});
