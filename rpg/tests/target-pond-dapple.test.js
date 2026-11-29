import test from 'node:test';
import assert from 'node:assert/strict';
import {inPond} from '../target-ground.js';
import {bottomLightMask,underwaterIrradiance} from '../target-pond-dapple.js';

test('light belongs to the lower wet aperture and leaves the active fish lane less detailed',()=>{
 assert.equal(bottomLightMask(82,681),0);
 assert.equal(bottomLightMask(404,820),0);
 assert.equal(bottomLightMask(18,941),0);
 assert.ok(bottomLightMask(196,803)<bottomLightMask(302,803));
 for(let y=698;y<943;y+=2)for(let x=0;x<408;x+=2){
  const m=bottomLightMask(x,y);
  if(!inPond(x,y))assert.equal(m,0);
  assert.ok(m>=0&&m<=1);
 }
});
test('refraction moves gently with time and shared wind, without an initial flash',()=>{
 let distinct=0;
 for(let x=5;x<338;x+=7){
  const a=underwaterIrradiance(x,810,3250,-.46),b=underwaterIrradiance(x,810,3720,-.46);
  const c=underwaterIrradiance(x,810,3250,.46);
  assert.equal(underwaterIrradiance(x,810,0,1),0);
  assert.ok(a>=0&&a<=.137);
  assert.ok(Math.abs(a-b)<.07);
  if(Math.abs(a-c)>.002)distinct++;
 }
 assert.ok(distinct>=13);
});
