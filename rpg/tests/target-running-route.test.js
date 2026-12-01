import test from 'node:test';
import assert from 'node:assert/strict';
import {createTargetNavigation} from '../target-ground.js';
import {createCompanion} from '../target-companion.js';
import {consumeWalkRoute} from '../target-human-walk.js';
import {benchApproach} from '../target-bench.js';
import {cottageStep} from '../target-cottage-door.js';
const nav=createTargetNavigation(),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const farEast={x:1566,y:435},southOfBench={x:1566,y:515};
function travel(start,goals,pace=296,elapsed=1/60,pet){
 let p={...start,walking:false,locomotionMode:pace===296?'run':'walk'},peak=0,ticks=0;
 const locations=[];
 for(const {to,maxFrames=600} of goals){
  const path=nav.findPath(p,to);assert.ok(path?.length,'valid route expected');
  let frames=0;
  while(path.length&&frames++<maxFrames){
   ticks++;
   const prev={...p};
   consumeWalkRoute(path,elapsed*pace,(q,budget)=>{
    const distance=dist(p,q),spent=Math.min(budget,distance);
    if(distance<1e-5)return {arrived:true,spent:0};
    const ratio=spent/distance,next={x:p.x+(q.x-p.x)*ratio,y:p.y+(q.y-p.y)*ratio};
    assert.ok(nav.isWalkable(next.x,next.y)&&nav.lineClear(p,next),'swept motion cannot cut through a footprint');
    Object.assign(p,next,{walking:true});
    return {arrived:spent>=distance-1e-5,spent};
   });
   assert.ok(dist(prev,p)<=elapsed*pace+1e-5,'no movement exceeds the travel budget');
   if(pet){
    const prevCat=pet.view(),nowCat=pet.follow(p,elapsed);
    assert.ok(nav.lineClear(prevCat,nowCat)&&nav.isWalkable(nowCat.x,nowCat.y));
    assert.ok(dist(prevCat,nowCat)<=elapsed*315+1e-5);
    peak=Math.max(peak,dist(p,nowCat));
   }
   locations.push({...p});
  }
  if(maxFrames===600)assert.ok(dist(p,to)<1e-4);
 }
 return {p,peak,ticks,locations};
}
test('running clears the real bench corner and cottage approach without skipping collision at 60 FPS or under load',()=>{
 assert.equal(nav.lineClear(farEast,southOfBench),false);
 assert.ok(nav.findPath(farEast,benchApproach).length>1);
 for(const dt of [1/60,.034,.05]){
  const {p}=travel(farEast,[{to:southOfBench},{to:benchApproach},{to:cottageStep}],296,dt);
  assert.ok(dist(p,cottageStep)<1e-5);
 }
});
test('replacing a run at a corner discards the old route and normal walking remains slower',()=>{
 const dead={x:1476,y:490},live={x:1626,y:482};
 const {p,locations}=travel(farEast,[{to:dead,maxFrames:3},{to:live}]);
 assert.ok(dist(p,live)<1e-5);
 assert.ok(locations.every(q=>dist(q,dead)>75),'stale corner destination was never visited');
 const from={x:467,y:500},to={x:1200,y:505};
 assert.ok(travel(from,[{to}],296).ticks<travel(from,[{to}],185).ticks*.64);
});
test('at 296 the cat needs a running budget but returns to the normal budget while walking',()=>{
 const start={x:467,y:500},initial={x:410,y:497},goals=[{to:{x:1566,y:495}},{to:farEast}];
 const base={navigation:nav,initial,gap:62,pace:230,catchUp:315};
 const old=createCompanion(base),fast=createCompanion({...base,runPace:315});
 const oldPeak=travel(start,goals,296,1/60,old).peak;
 const fastResult=travel(start,goals,296,1/60,fast);

 assert.ok(oldPeak>145&&fastResult.peak<82,`ordinary gap peaks at ${oldPeak}; running gap at ${fastResult.peak}`);
 const standing={...fastResult.p,walking:false,locomotionMode:'walk'};
 for(let i=0;i<120;i++){const before=fast.view(),after=fast.follow(standing,1/60);assert.ok(dist(before,after)<=315/60+1e-5);}
 assert.ok(dist(fast.view(),standing)<70);
});
