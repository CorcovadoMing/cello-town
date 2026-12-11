import {test} from 'node:test';
import assert from 'node:assert/strict';
import {patioPlayAt,firstTabletopPawMs,tabletopPlayMs} from '../target-patio-play.js';
test('a landed leaf settles on the board before any paw touch',()=>{
 const at=t=>patioPlayAt(t);
 assert.equal(at(1150).leaf.lift,0);
 assert.equal(at(1150).leaf.angle,at(1570).leaf.angle);
 assert.notEqual(at(1250).leaf.angle,at(1150).leaf.angle);
 for(let t=1150;t<firstTabletopPawMs;t+=5){
  assert.equal(at(t).leaf.x,660);
  assert.equal(at(t).leaf.lift,0);
  assert.equal(at(t).pawContact,false);
 }
});
test('both launches follow their authored contact and the leaf fades fully',()=>{
 for(const t of [firstTabletopPawMs,5310]){
  assert.equal(patioPlayAt(t-1).pawContact,false);
  assert.equal(patioPlayAt(t).pawContact,true);
  assert(Math.abs(patioPlayAt(t).leaf.lift)<1e-9); // sin(pi) has a floating-point remainder.
  assert(patioPlayAt(t+90).leaf.lift>0);
 }
 assert.equal(patioPlayAt(tabletopPlayMs).leaf.alpha,0);
});
