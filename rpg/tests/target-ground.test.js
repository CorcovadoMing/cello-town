import test from 'node:test';
import assert from 'node:assert/strict';
import {createTargetNavigation, inPond, objectAt, targetObjects} from '../target-ground.js';
import {previewPatioLayout} from '../target-patio.js';
const nav=createTargetNavigation(), home={x:643,y:569};
test('lawn is open independently of ground texture; props and edge block both actors',()=>{
 for(const p of [[505,390],[804,328],[972,480],[1304,475],[1611,793],[630,820]])assert.ok(nav.isWalkable(...p),String(p));
 for(const [x,y,id] of [[142,742,'pond'],[1230,363,'cottage'],[265,390,'left-tree'],[1480,440,'bench'],[1150,690,'flowerbed'],[681,204,'fence'],[1375,425,'planter']]){
  assert.equal(objectAt(x,y)?.id,id);
  assert.ok(!nav.isWalkable(x,y));
  assert.equal(nav.findPath(home,{x,y}),null);
 }
 assert.equal(nav.isWalkable(2,490),false);
 assert.ok(inPond(155,717));assert.ok(!inPond(375,700));
 assert.equal(new Set(targetObjects.map(o=>o.id)).size,targetObjects.length);
});
test('clicking reachable lawn across a solid flowerbed routes around it without cutting corners',()=>{
 const from={x:693,y:640},to={x:1540,y:835};
 assert.ok(nav.isWalkable(from.x,from.y)&&nav.isWalkable(to.x,to.y));
 assert.equal(nav.lineClear(from,to),false);
 const path=nav.findPath(from,to);
 assert.ok(path.length>1);
 assert.deepEqual(path.at(-1),to);
 for(let i=0;i<path.length;i++)assert.ok(nav.lineClear(path[i-1]??from,path[i]));
});

test('exposed eastern oak root stops feet without blocking nearby grass',()=>{
 const patio=previewPatioLayout.objects,actual=createTargetNavigation(13,new Set(),patio);
 const from={x:390,y:454},to={x:390,y:355},root={x:391,y:402};
 assert.equal(objectAt(root.x,root.y,new Set(),patio)?.id,'left-tree');
 assert.equal(actual.findPath(home,root),null);
 assert.equal(actual.isWalkable(424,397),true);
 assert.equal(actual.lineClear(from,to),false);
 const p=actual.findPath(from,to);assert.ok(p.length>1);assert.deepEqual(p.at(-1),to);
 assert.ok(p.every((q,i)=>actual.lineClear(p[i-1]??from,q)));
 for(const o of patio)assert.ok(actual.isWalkable(o.approach.x,o.approach.y),o.id);
});

test('all outdoor quarter-tile samples keep the exact picking-footprint result',()=>{
 const W=1672,H=941,r=13,q=r*.707;
 const offsets=[[0,0],[r,0],[-r,0],[0,r],[0,-r],[q,q],[-q,q],[q,-q],[-q,-q]];
 const patio=previewPatioLayout.objects;
 for(const excluded of [undefined,new Set(patio.map(p=>p.id))]){
  const n=createTargetNavigation(r,excluded,patio);
  let checked=0;
  for(let y=2;y<H;y+=4)for(let x=2;x<W;x+=4){
   const expected=!offsets.some(([dx,dy])=>x+dx<0||y+dy<0||x+dx>=W||y+dy>=H||objectAt(x+dx,y+dy,excluded,patio));
   if(n.isWalkable(x,y)!==expected)assert.equal(n.isWalkable(x,y),expected,`x=${x}, y=${y}`);
   checked++;
  }
  assert.equal(checked,98230);
 }
});
