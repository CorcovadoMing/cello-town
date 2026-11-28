import test from 'node:test';
import assert from 'node:assert/strict';
import {cottageBloomPlan} from '../town-webgl.js';

test('cottage flowers are deterministic, vary in height and keep the door clear',()=>{
 const b={x:400,z:210,w:20,d:10,a:.30,seed:32};
 const plan=cottageBloomPlan(b,500,()=>false);
 assert.equal(plan.length,5);
 assert.deepEqual(plan,cottageBloomPlan(b,500,()=>false));
 assert.equal(new Set(plan.map(p=>p.y)).size,5);
 assert.equal(new Set(plan.map(p=>p.tint)).size,3);
 assert.ok(plan.every(p=>p.z>b.z&&p.y>3.5&&p.y<8));
 assert.equal(cottageBloomPlan({...b,x:490},500,()=>false).length,0);
});
test('a flower touching a route edge is pruned even when its stem is safely off the path',()=>{
 const b={x:400,z:210,w:20,d:10,a:0,seed:21};
 const plan=cottageBloomPlan(b,500,()=>false),edge=plan[0];
 const restricted=cottageBloomPlan(b,500,(x,z)=>Math.abs(x-edge.x)<.01&&z>edge.z+3.8);
 assert.ok(plan.includes(edge));
 assert.ok(!restricted.some(p=>p.x===edge.x));
 assert.ok(restricted.length>0);
});
