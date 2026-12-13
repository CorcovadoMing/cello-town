import test from 'node:test';
import assert from 'node:assert/strict';
import {catFaceGroomDuration,catFaceGroomActiveMs} from '../rpg/target-authored-cat-groom.js';
import {createPatioCat} from '../rpg/target-patio-cat.js';
const root=Object.freeze({x:20,y:40});
const seat={id:'west'};
const groups=[
 {kind:'lap',pose:'lap',heading:1,launch:{x:20,y:40},land:{x:28,y:26},surfaceId:'west',drawDepth:43},
 {kind:'bench',pose:'rest',heading:1,launch:{x:21,y:40},land:{x:30,y:23},surfaceId:'east',drawDepth:46},
 {kind:'table',pose:'groom',heading:3,launch:{x:24,y:40},land:{x:31,y:18},surfaceId:'table',drawDepth:50},
];
const options=(state,t,more={})=>state.sample(t,{seat,cat:root,options:groups,walkable:()=>true,...more});
test('dwell, ground approach, eased ascent and prolonged lap settle keep navigation unchanged',()=>{
 const state=createPatioCat();
 assert.equal(options(state,0),null);
 assert.equal(options(state,3199),null);
 assert.deepEqual(options(state,3200),{phase:'approach',kind:'lap',goal:root});
 const up=options(state,3201);
 assert.deepEqual([up.phase,up.x,up.y],['up',20,40]);
 const airborne=options(state,3491);
 assert.ok(airborne.x>20&&airborne.x<28&&airborne.y<26);
 assert.equal(options(state,3781).pose,'lap');
 assert.equal(options(state,14780).phase,'perch');
 assert.equal(options(state,14781).phase,'down');
 assert.equal(options(state,15281),null);
 assert.deepEqual(root,{x:20,y:40});
});
test('cancel an upward lap without discontinuity, hold hero through descent, do not rebase',()=>{
 const state=createPatioCat();
 options(state,0);options(state,3200);options(state,3201);
 const before=options(state,3380);
 const canceled=options(state,3380,{blocked:true});
 assert.deepEqual([canceled.x,canceled.y],[before.x,before.y]);
 assert.equal(canceled.holdHero,true);
 let last=canceled,end=null;
 for(let dt=1;dt<=500;dt++){
  const frame=options(state,3380+dt,{seat:null});
  if(!frame){end=dt;break;}
  assert.equal(frame.holdHero,true);
  assert.ok(frame.y>=last.y&&frame.y<=root.y);
  last=frame;
 }
 assert.ok(end>=270&&end<400);
 assert.ok(Math.hypot(last.x-root.x,last.y-root.y)<.005);
});
test('choices skip unavailable anchors, then select bench and table without repeating lap',()=>{
 const state=createPatioCat();
 options(state,0);
 const choose=options(state,3200,{walkable:p=>p.x!==20});
 assert.equal(choose.kind,'bench');
 const cat={...choose.goal};
 options(state,3201,{cat});
 assert.equal(options(state,3781,{cat}).pose,'rest');
 assert.equal(options(state,20781,{cat}).phase,'down');
 assert.equal(options(state,21281,{cat}),null);
 const next=options(state,24481,{cat,walkable:p=>p.x!==20});
 assert.equal(next.kind,'table');
 assert.equal(options(state,24482,{cat:next.goal}).phase,'up');
 const groom=options(state,25062,{cat:next.goal});
 assert.equal(groom.pose,'groom');
 assert.equal(groom.maxHold,catFaceGroomDuration);
 assert.ok(catFaceGroomActiveMs>=15000);
 assert.equal(options(state,25062+catFaceGroomDuration-1,{cat:next.goal}).phase,'perch');
 assert.equal(options(state,25062+catFaceGroomDuration,{cat:next.goal}).phase,'down');
});
test('route failure/motion preference shortcut leaves control and releases visual ownership',()=>{
 const state=createPatioCat();
 options(state,0);options(state,3200);
 assert.equal(options(state,3210,{approachFailed:true}),null);
 const next=options(state,6410);
 assert.equal(next.phase,'approach');
 assert.equal(next.kind,'bench');
 assert.equal(options(state,6411,{cat:next.goal}).phase,'up');
 assert.equal(options(state,6412,{hardReset:true}),null);
});

test('reduced motion finishes an existing descent but never starts another activity',()=>{
 const s=createPatioCat();
 options(s,0);options(s,3200);options(s,3201);
 const perch=options(s,3781);
 const down=options(s,3800,{reduceMotion:true});
 assert.deepEqual([down.x,down.y],[perch.x,perch.y]);
 assert.equal(down.phase,'down');
 assert.equal(down.holdHero,true);
 assert.equal(options(s,4299,{reduceMotion:true}).phase,'down');
 assert.equal(options(s,4300,{reduceMotion:true}),null);
 assert.equal(options(s,40000,{reduceMotion:true}),null);
 assert.equal(options(s,43199),null);
 assert.equal(options(s,43200).kind,'bench');
});

test('preference change midway up preserves the displayed root; hard reset remains immediate',()=>{
 const s=createPatioCat();
 options(s,0);options(s,3200);options(s,3201);
 const up=options(s,3500);
 const down=options(s,3500,{reduceMotion:true});
 assert.equal(down.phase,'down');
 assert.deepEqual([down.x,down.y],[up.x,up.y]);
 assert.equal(options(s,3600,{hardReset:true,reduceMotion:true}),null);
});

test('tabletop leaf cooldown starts only after the render reports a visible paw contact',()=>{
 const choice={...groups[2],kind:'table-play',pose:'play',launch:root};
 for(const visibleContact of [false,true]){
  const state=createPatioCat(),s=(t,more={})=>options(state,t,{options:[choice],...more});
  assert.equal(s(0),null);assert.equal(s(3200).kind,'table-play');
  assert.equal(s(3201).phase,'up');
  state.markPawVisible(); // an airborne pose is not a played behavior
  assert.equal(s(3781).phase,'perch');
  if(visibleContact){assert.equal(s(6781).phase,'perch');state.markPawVisible();}
  assert.equal(s(6800,{blocked:true}).phase,'down');assert.equal(s(7300),null);
  assert.equal(s(10500)?.kind,visibleContact?undefined:'table-play');
 }
});
