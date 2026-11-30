import assert from 'node:assert/strict';
import test from 'node:test';
import {canopyWaterGlint} from '../target-batch-sun.js';

test('reflected leaf facets need a visible leaf and remain local and time-dependent',()=>{
 let count=0,changed=0;
 for(let y=640;y<795;y+=4)for(let x=45;x<295;x+=4){
  const a=canopyWaterGlint(162,187,63,101,x,y,0);
  assert.ok(a>=0&&a<=.68);
  assert.equal(canopyWaterGlint(162,187,63,0,x,y,0),0);
  assert.equal(canopyWaterGlint(78,144,186,101,x,y,0),0);
  if(a>.03)count++;
  if(Math.abs(a-canopyWaterGlint(162,187,63,101,x,y,.7))>.035)changed++;
 }
 assert.ok(count>70&&count<700);
 assert.ok(changed>100);
 for(const [x,y] of [[12,690],[330,690],[80,615],[80,853]])
  assert.equal(canopyWaterGlint(162,187,63,101,x,y,0),0);
});
