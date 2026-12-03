import test from 'node:test';
import assert from 'node:assert/strict';
import {createCompanion} from '../target-companion.js';
import {companionYieldPoint} from '../target-companion-clearance.js';

const nav={isWalkable:()=>true,lineClear:()=>true,findPath:(_,b)=>[b]};
test('an oncoming leader produces a lateral step using only clear floor',()=>{
 const player={x:0,y:0,walking:true,walkDirection:{x:1,y:0}},cat={x:68,y:-6};
 assert.deepEqual(companionYieldPoint(nav,cat,player),{x:68,y:47});
 assert.deepEqual(companionYieldPoint({...nav,isWalkable:(x,y)=>y>=0},cat,player),{x:68,y:47});
 assert.deepEqual(companionYieldPoint({...nav,isWalkable:(x,y)=>y<0},cat,player),{x:68,y:-47});
 assert.equal(companionYieldPoint({...nav,lineClear:()=>false},cat,player),null);
 assert.equal(companionYieldPoint(nav,cat,{...player,walking:false}),null);
 assert.equal(companionYieldPoint(nav,{x:68,y:40},player),null);
});
test('a fast reversal continues the leader route and avoids passing through the cat',()=>{
 const pet=createCompanion({navigation:nav,initial:{x:96,y:0},gap:59,pace:165,catchUp:365,temperament:true});
 let min=Infinity,steps=0;
 for(let x=0;x<=156;x+=4){
  const player={x,y:0,walking:true,walkDirection:{x:1,y:0}};
  const yielding=pet.yieldTo(player,1/60);
  const cat=yielding??pet.follow(player,1/60);
  if(yielding)steps++;
  min=Math.min(min,Math.hypot(x-cat.x,cat.y));
 }
 assert.ok(steps>0);
 assert.ok(min>=26,min);
 assert.equal(pet.yieldTo({x:156,y:0,walking:false},1/60),null);
});

test('outdoor sidestep keeps the cat in view, or leaves existing following alone if boxed in',()=>{
 const player={x:800,y:645,walking:true,walkDirection:{x:-106,y:-49}};
 const cat={x:740,y:616};
 const spot=companionYieldPoint(nav,cat,player,{visibleOnly:true});
 assert.ok(spot.y>cat.y+30);
 const onlyRear={...nav,isWalkable:(x,y)=>y<cat.y};
 assert.ok(companionYieldPoint(onlyRear,cat,player));
 assert.equal(companionYieldPoint(onlyRear,cat,player,{visibleOnly:true}),null);
});

test('real raised garden edge admits the narrow foreground pocket without changing clearance',async()=>{
 const {createTargetNavigation}=await import('../target-ground.js');
 const {previewPatioLayout}=await import('../target-patio.js');
 const floor=createTargetNavigation(13,new Set(),previewPatioLayout.objects);
 const h={x:856,y:641.6,walkDirection:{x:-.9934,y:-.1149},walking:true};
 const c={x:790,y:622.7};
 const p=companionYieldPoint(floor,c,h,{visibleOnly:true});
 assert.ok(p&&p.y>657&&p.y<665,JSON.stringify(p));
 assert.ok(floor.isWalkable(p.x,p.y)&&floor.lineClear(c,p));
 assert.ok(!floor.isWalkable(784.2,672.5),'normal foreground pocket remains blocked');
});

test('a covered resting face can use the existing safe foreground while the normal separated cat stays put',()=>{
 const base={x:740,y:622},player={x:800,y:645,walking:false};
 const setup={navigation:nav,initial:base,gap:72,temperament:true,idleClearance:true};
 const quiet=createCompanion(setup);
 for(let i=0;i<50;i++)assert.equal(quiet.follow(player,.016).travel,0);
 const hidden=createCompanion(setup);let prior=hidden.view();
 for(let i=0;i<50;i++){
  const cur=hidden.follow(player,.016,{standingFaceHidden:i===0});
  assert.ok(Math.hypot(cur.x-prior.x,cur.y-prior.y)<3);
  assert.ok(Math.hypot(cur.x-player.x,cur.y-player.y)>=24);
  prior=cur;
 }
 assert.deepEqual([prior.x,prior.y,prior.walking],[738,663,false]);
});

test('covered face will try another clear side, but never the old rear lanes when all foreground is blocked',async()=>{
 const {visibleCompanionSide}=await import('../target-companion-clearance.js');
 const player={x:800,y:645},cat={x:740,y:622};
 const alternate={...nav,isWalkable:(x,y)=>y<=645||x>800};
 assert.deepEqual(visibleCompanionSide(alternate,cat,player,{foregroundOnly:true})?.p,{x:862,y:663});
 const noForeground={...nav,isWalkable:(x,y)=>y<=645};
 assert.ok(visibleCompanionSide(noForeground,cat,player));
 assert.equal(visibleCompanionSide(noForeground,cat,player,{foregroundOnly:true}),null);
});
