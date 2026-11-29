import test from 'node:test';import assert from 'node:assert/strict';
import {airborneMote,airBounds,makeAfternoonAir} from '../target-afternoon-air.js';
test('individual motes move in the existing sunlit pockets and never spill across patch bounds',()=>{
 for(let i=0;i<14;i++){
  const b=airBounds[i%3];
  for(let t=0;t<35;t+=.093){
   const p=airborneMote(t,i,Math.sin(t));
   assert.ok(p.x-p.r*2.5>=b.x&&p.x+p.r*2.5<=b.x+b.width);
   assert.ok(p.y-p.r*2.5>=b.y&&p.y+p.r*2.5<=b.y+b.height);
   assert.ok(p.alpha>=0&&p.alpha<=.65);
  }
 }
 assert.notDeepEqual(airborneMote(1,2,.3),airborneMote(2,2,.3));
 assert.notEqual(airborneMote(2,2,.3).x,airborneMote(2,2,-.3).x);
});
test('a reduction or reset leaves no pollen and every repaint remains scoped',()=>{
 let count=0;
 const cx={save(){},restore(){},beginPath(){},ellipse(){},fill(){count++;}};
 const fx=makeAfternoonAir();
 fx.paint(cx);assert.equal(count,0);
 fx.advance(5000,.2);fx.paint(cx);assert.ok(count>0);
 count=0;fx.clear();fx.paint(cx);assert.equal(count,0);
});
