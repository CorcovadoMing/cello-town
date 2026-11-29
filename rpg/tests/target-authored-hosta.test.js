import test from 'node:test';
import assert from 'node:assert/strict';
import {hostaBlades,hostaJoint} from '../target-authored-hosta.js';
import {leafShadowLayout} from '../target-leaf-shadow-field.js';

test('authored leaf faces use fixed geometry and do not all rotate together',()=>{
 assert.equal(hostaBlades.length,15);
 for(let i=0;i<hostaBlades.length;i++){
  const {pivot:[x,y],tip:[tx,ty],w,rim,path}=hostaBlades[i],p=hostaJoint(0,i);
  assert.deepEqual([p.x,p.y,p.angle],[x,y,0]);
  assert.ok(w>12&&Math.hypot(tx-x,ty-y)>14&&path.startsWith('M'));
 }
 const step=i=>hostaJoint(1440,i).angle-hostaJoint(970,i).angle;
 assert.ok(hostaBlades.some((_,i)=>step(i)>.01)&&hostaBlades.some((_,i)=>step(i)<-.01));
});
test('ground separates several branches into differently oriented leaf silhouettes',()=>{
 const groups=[[40,60,25,25],[120,140,30,32],[240,90,34,40]],plan=leafShadowLayout(901,108,groups);
 assert.deepEqual(plan,leafShadowLayout(901,108,groups));
 assert.equal(new Set(plan.map(p=>p.group)).size,3);
 assert.ok(new Set(plan.map(p=>p.angle)).size>80);
 assert.ok(plan.every(p=>p.x>0&&p.y>0&&p.w>6&&p.h>2));
});
