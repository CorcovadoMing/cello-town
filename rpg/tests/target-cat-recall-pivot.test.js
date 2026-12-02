import test from 'node:test';
import assert from 'node:assert/strict';
import {createCatRecallPivot} from '../target-cat-recall-pivot.js';
import {createCompanion} from '../target-companion.js';

test('recall plants intermediate compass poses toward its accepted first segment and yields to reset',()=>{
 const pivot=createCatRecallPivot(),cat={x:737,y:555},corner={x:705,y:587};
 pivot.request(true);
 assert.equal(pivot.sample(10,1,cat,corner),1);
 assert.equal(pivot.sample(54,1,cat,corner),0);
 assert.equal(pivot.sample(98,0,cat,corner),7);
 assert.equal(pivot.sample(142,7,cat,corner),null);
 pivot.request(true);
 assert.equal(pivot.sample(10,1,cat,{x:800,y:555}),null,'adjacent right turn moves ordinarily');
 pivot.request(true);pivot.sample(10,1,cat,corner);pivot.reset();
 assert.equal(pivot.sample(65,1,cat,corner),null);
});

test('a planted recall pauses the actual collision-checked step, then follows the same route',()=>{
 const initial={x:737,y:555},player={x:643,y:569};
 const navigation={isWalkable:()=>true,lineClear:()=>true,findPath:(_a,b)=>[b]};
 const options={navigation,initial,gap:62,pace:230,temperament:true,idleClearance:true};
 const idle=createCompanion(options),control=createCompanion(options);
 idle.call();control.call();
 const pause=idle.follow(player,.02,{beforeStep:(root,aim)=>{
  assert.deepEqual([root.x,root.y],[737,555]); assert.ok(aim.x<root.x);return false;
 }});
 assert.equal(pause.walking,false);assert.equal(pause.travel,0);
 assert.deepEqual(idle.follow(player,.02),control.follow(player,.02));
});
