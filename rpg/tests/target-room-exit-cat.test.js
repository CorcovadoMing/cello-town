import test from 'node:test';
import assert from 'node:assert/strict';
import {catSpawn,createRoomNavigation} from '../target-room.js';
import {advanceRoomExitCat,planRoomExitCat,planRoomExitCatDetour,roomExitCatOwnsRoute} from '../target-room-exit-cat.js';
import {exitReachRoot,exitCrossAt,exitDetour,exitDoorClearance} from '../target-room-exit-action.js';

test('both the real opening cat and a distant follower can take ordinary floor routes to wait right of the swinging oak',()=>{
 const nav=createRoomNavigation();
 for(const origin of [catSpawn,{x:765,y:685}]){
  const plan=planRoomExitCat(nav,origin);
  assert.deepEqual(plan.goal,{x:312,y:861});
  assert.ok(nav.isWalkable(plan.goal.x,plan.goal.y));
  let current=origin,travel=0,steps=0,paths=plan.route.slice();
  while(paths.length&&steps<500){
   const opening=exitCrossAt*Math.min(1,steps/30);
   const motion=advanceRoomExitCat({current,goal:paths[0],hero:exitReachRoot,opening,navigation:nav,dt:1/60,run:true});
   assert.ok(motion&&motion.step<=335/60+1e-8);
   assert.ok(exitDoorClearance(motion.to,opening)>=30);
   assert.ok(Math.hypot(motion.to.x-exitReachRoot.x,motion.to.y-exitReachRoot.y)>=57);
   assert.ok(nav.lineClear(current,motion.to));
   current=motion.to;
   travel+=motion.step;steps++;
   if(motion.arrived)paths.shift();
  }
  assert.ok(steps>5&&steps<500);
  assert.ok(travel>75);
  assert.ok(Math.hypot(current.x-plan.goal.x,current.y-plan.goal.y)<1e-6);
  assert.ok(exitDetour.every(p=>Math.hypot(current.x-p.x,current.y-p.y)>115));
 }
});
test('the exit wait cannot step into the heroine, oak, or a solid, and does not teleport to its goal',()=>{
 const nav={lineClear:()=>true},base={current:{x:285,y:823},goal:{x:320,y:823},hero:{x:340,y:823},opening:exitCrossAt,navigation:nav,dt:.04};
 assert.equal(advanceRoomExitCat(base),null);
 assert.equal(advanceRoomExitCat({...base,hero:exitReachRoot,navigation:{lineClear:()=>false}}),null);
 assert.equal(advanceRoomExitCat({...base,current:{x:230,y:757},goal:{x:170,y:757},hero:{x:118,y:900}}),null);
 const escaping=advanceRoomExitCat({...base,goal:{x:285,y:900}});
 assert.ok(escaping&&escaping.to.y<831);
 assert.equal(planRoomExitCat({isWalkable:()=>false},catSpawn),null);
});

test('the companion keeps its safe room-side route across pressure and final trailing handoff',()=>{
 assert.equal(roomExitCatOwnsRoute(),false);
 assert.equal(roomExitCatOwnsRoute({approach:{phase:'approach'}}),true);
 for(const phase of ['reach','pull','withdraw','cross'])
  assert.equal(roomExitCatOwnsRoute({pressureDirection:'out',pressure:{phase,finished:false}}),true);
 assert.equal(roomExitCatOwnsRoute({pressureDirection:'out',pressure:{finished:true},trailing:{at:1120}}),true);
 assert.equal(roomExitCatOwnsRoute({pressureDirection:'out',pressure:{finished:true}}),false);
 assert.equal(roomExitCatOwnsRoute({pressureDirection:'in',pressure:{phase:'cross',finished:false}}),false);
 // A canceled approach clears the reservation immediately. No motion or
 // heroine-route mutation belongs to this selector.
 assert.equal(roomExitCatOwnsRoute({approach:null,pressure:null,trailing:null}),false);
});

test('blocked near the native door, a tangent sidestep works at both small and large steps',()=>{
 const origin={x:287,y:872},hero={x:305.3063006484553,y:863.9452277146796},opening=.63,navigation=createRoomNavigation();
 const old=planRoomExitCat(navigation,origin);
 const plan=planRoomExitCatDetour(navigation,origin,hero,opening,old.goal);
 assert.ok(plan?.route.length>=2);
 assert.notDeepEqual(plan.goal,old.goal);
 const howFar=p=>Math.hypot(p.x-hero.x,p.y-hero.y);
 for(const dt of [.006,.008,.012,.016,.024,.04]){
  assert.equal(advanceRoomExitCat({current:origin,goal:old.route[0],hero,opening,navigation,dt}),null);
  const pending=plan.route.slice();let current=origin,steps=0;
  while(pending.length&&steps++<180){
   const s=advanceRoomExitCat({current,goal:pending[0],hero,opening,navigation,dt});
   assert.ok(s&&navigation.lineClear(current,s.to));
   assert.ok(howFar(s.to)>=howFar(current)&&s.step<=195*dt+1e-7);
   current=s.to;if(s.arrived)pending.shift();
  }
  assert.equal(pending.length,0);
  assert.deepEqual(current,plan.goal);
 }
 assert.equal(planRoomExitCatDetour({isWalkable:()=>false,lineClear:()=>false},origin,hero,opening,old.goal),null);
});
