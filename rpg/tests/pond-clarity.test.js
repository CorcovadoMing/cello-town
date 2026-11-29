import test from 'node:test';
import assert from 'node:assert/strict';
import {inPond} from '../target-ground.js';
import {fishPose} from '../target-pond-fish.js';
import {pondClarityMask} from '../target-pond-clarity.js';

test('clear water leaves bank and existing surface plants unmodified',()=>{
 for(const [x,y] of [[8,545],[245,597],[390,730],[417,785],[90,738],[126,830]]){
  assert.equal(pondClarityMask(x,y),0,`${x},${y}`);
 }
 for(let y=550;y<941;y+=7)for(let x=0;x<450;x+=7)if(!inPond(x,y))assert.equal(pondClarityMask(x,y),0);
 assert.ok(pondClarityMask(244,820)>.85);
});
test('initial fish can be read as separate silhouettes outside the foreground pads',()=>{
 const a=fishPose(980,0),b=fishPose(980,1);
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>42);
 assert.ok(a.x>161&&b.x>161);
});
