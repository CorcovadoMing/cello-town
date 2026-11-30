import test from 'node:test';
import assert from 'node:assert/strict';
import {gardenPatches,peripheralFlowerPatches,gardenBend,gardenPoseIndex} from '../target-batch-garden.js';

test('garden has four independently placed families and no clump over the hosta crown',()=>{
 const kinds=Object.groupBy(gardenPatches,p=>p.kind==='goldWest'?'gold':(p.kind==='pinkTail'||p.kind==='pinkBank')?'pink':(p.kind==='daisyFront'||p.kind==='daisyMiddle')?'daisy':p.kind);
 assert.equal(Object.keys(kinds).length,4);
 assert.equal(kinds.gold.filter(p=>p.kind==='goldWest').length,1);
 assert.equal(kinds.pink.filter(p=>p.kind==='pinkTail').length,1);
 const front=kinds.daisy.find(p=>p.kind==='daisyFront');
 assert.ok(front&&front.x<1320&&front.h<100);
 const middle=kinds.daisy.find(p=>p.kind==='daisyMiddle'), high=kinds.daisy.find(p=>p.id==='white-center');
 assert.ok(middle&&middle.x<high.x&&middle.y<high.y&&middle.y-middle.h>high.y-high.h);
 assert.ok(middle.shadowAlpha>0&&middle.phase!==high.phase);
 // Test coverage of the visible clusters, not the root x of a single sprite.
 assert.ok(kinds.pink.some(p=>p.x+p.w/2<1000)&&kinds.pink.some(p=>p.x+p.w/2>1500));
 assert.ok(kinds.gold.every(p=>p.h<100&&p.y>770));
 assert.ok(kinds.daisy.filter(p=>p.kind==='daisy').every(p=>p.h>=130)&&Math.max(...kinds.daisy.map(p=>p.h))>170);
 assert.ok(gardenPatches.every(p=>p.x-p.w/2>690&&p.y-p.h>520&&p.y<850));
 assert.ok(!gardenPatches.some(p=>p.x>1320&&p.y<700));
});
test('stems retain their root and their broad tops move independently',()=>{
 const phases=new Set();
 for(const p of gardenPatches){
  assert.equal(gardenPoseIndex(0,p),-1);
  const pose=gardenPoseIndex(1170,p);
  phases.add(pose);
  assert.ok(Math.hypot(...gardenBend(p.kind,pose,.36,0))===0);
  assert.ok(Math.hypot(...gardenBend(p.kind,pose,.36,1))<4.5);
  assert.notDeepEqual(gardenBend(p.kind,pose,.24,1),gardenBend(p.kind,pose,.87,1));
 }
 assert.ok(phases.size>=7);
});

test('far fence flowers have distinct anchors and do not cast foreground shadows',()=>{
 const canopy=peripheralFlowerPatches.filter(p=>p.y<200);
 assert.equal(canopy.length,4);
 assert.ok(canopy.every(p=>p.x>730&&p.x<1000&&p.shadowAlpha===0));
 assert.equal(new Set(peripheralFlowerPatches.map(p=>p.phase)).size,peripheralFlowerPatches.length);
});
