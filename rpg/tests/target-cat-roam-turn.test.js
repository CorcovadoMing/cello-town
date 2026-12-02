import assert from 'node:assert/strict';
import test from 'node:test';
import {createCatRoamReturnTurn,catRoamTurnHold as hold} from '../target-cat-roam-turn.js';
import {createCompanion} from '../target-companion.js';
import {createNavigation} from '../navigation.js';
test('opposite return uses the camera-facing arc, planted for each native heading',()=>{
 const c=createCatRoamReturnTurn(),root={x:40,y:40},goal={x:12,y:40};
 assert.deepEqual([0,1,2,3,4].map(i=>c.sample(100+i*hold,2,root,goal)),[1,0,7,6,null]);
 c.reset();
 assert.equal(c.sample(400,2,root,{x:61,y:42}),null,'adjacent and direct begins without delay');
});
test('only the first autonomous return step waits; accepting does not alter the endpoint',()=>{
 const nav=createNavigation({width:600,height:520,tileSize:10}), origin={x:160,y:260},p={x:179,y:269};
 const c=createCompanion({navigation:nav,initial:origin,gap:56,temperament:{idleDelay:.3,radius:92}});
 let attempts=0,sawReturn=false,last=c.view();
 for(let i=0;i<400;i++){
  const sample=c.follow(p,1/60,{beforeOutingReturn(root,aim){
   assert.equal(c.behavior().mode,'return');assert.deepEqual(aim,origin);
   assert.deepEqual({x:root.x,y:root.y,travel:root.travel},{x:last.x,y:last.y,travel:last.travel});
   return ++attempts===4;
  }});
  if(c.behavior().mode==='return'){
   sawReturn=true;
   if(attempts<=3){assert.deepEqual([sample.x,sample.y,sample.travel],[last.x,last.y,last.travel]);assert.equal(sample.walking,false);}
  }else if(sawReturn){
   assert.equal(attempts,4);assert.ok(Math.hypot(sample.x-origin.x,sample.y-origin.y)<1.5);return;
  }
  last=sample;
 }
 assert.fail('bounded outing did not return');
});
test('new player intent immediately cancels held outing rather than releasing a stale route',()=>{
 const n=createNavigation({width:460,height:440,tileSize:10}),p={x:185,y:250};
 const c=createCompanion({navigation:n,initial:{x:165,y:259},gap:58,temperament:{idleDelay:.25,radius:94}});
 let gate=0;
 for(let i=0;i<220&&gate===0;i++)c.follow(p,1/60,{beforeOutingReturn(){gate++;return false;}});
 assert.equal(gate,1);
 const old=c.view();
 const pos=c.follow({x:245,y:282,walking:true},1/60,{roamAllowed:false,beforeOutingReturn(){assert.fail('old outing took over');}});
 assert.equal(c.behavior().mode,'follow');
 assert.ok(Math.hypot(pos.x-old.x,pos.y-old.y)<4);
});
