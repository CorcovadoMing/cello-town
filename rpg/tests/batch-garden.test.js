import test from 'node:test';
import assert from 'node:assert/strict';
import {gardenPatches,peripheralFlowerPatches,gardenBend,gardenPoseIndex} from '../target-batch-garden.js';

test('garden has four independently placed families and no clump over the hosta crown',()=>{
 const kinds=Object.groupBy(gardenPatches,p=>p.kind==='bedPinkExact'?'pink':p.kind==='bedLeafExact'?'leaf':(p.kind==='goldWest'||p.kind==='goldRim')?'gold':(p.kind==='pinkTail'||p.kind==='pinkBank'||p.kind==='cosmos'||p.kind==='cosmosStem')?'pink':(p.kind==='daisyFront'||p.kind==='daisyMiddle')?'daisy':p.kind);
 assert.equal(Object.keys(kinds).length,4);
 assert.equal(kinds.gold.filter(p=>p.kind==='goldWest').length,1);
 assert.ok(!kinds.pink.some(p=>p.kind==='pinkTail'));
 const cosmos=kinds.pink.filter(p=>p.kind==='cosmos'),crest=kinds.pink.find(p=>p.id==='pink-back-crest');
 assert.equal(cosmos.length,1);
 assert.deepEqual([cosmos[0].x,cosmos[0].y],[1204,839]);
 assert.ok(cosmos[0].h<crest.h&&cosmos[0].y>crest.y&&cosmos[0].phase!==crest.phase);
 const stem=kinds.pink.find(p=>p.id==='front-cosmos-stem');
 assert.deepEqual([stem.x,stem.y,stem.w,stem.h],[1114,819,38,61]);
 const front=kinds.daisy.find(p=>p.kind==='daisyFront');
 assert.ok(front&&front.x<1320&&front.h<100);
 const middle=kinds.daisy.find(p=>p.id==='white-middle'), high=kinds.daisy.find(p=>p.id==='white-center');
 assert.ok(middle&&middle.x>high.x&&middle.x<high.x+high.w*.5&&middle.y<high.y&&middle.y-middle.h>high.y-high.h);
 assert.ok(middle.shadowAlpha>0&&middle.phase!==high.phase);
 // Test coverage of the visible clusters, not the root x of a single sprite.
 assert.ok(kinds.pink.some(p=>p.x+p.w/2<1000)&&kinds.pink.some(p=>p.x+p.w/2>1500));
 assert.ok(kinds.gold.every(p=>p.h<100&&p.y>770));
 assert.ok(kinds.daisy.filter(p=>p.kind==='daisy').every(p=>p.h>=120)&&Math.max(...kinds.daisy.map(p=>p.h))>160);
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

test('front flowers meet in bands without duplicating foreground daisies on the fence',()=>{
 assert.equal(peripheralFlowerPatches.filter(p=>p.y<200).length,0);
 const a=gardenPatches.find(p=>p.id==='back-white-east-lip'),b=gardenPatches.find(p=>p.id==='pink-east-cosmos-rear'),c=gardenPatches.find(p=>p.id==='mid-low-leaf-link');
 assert.ok(a.x<b.x&&a.y<b.y&&c.y>a.y&&c.x<a.x);
 assert.equal(new Set(gardenPatches.map(p=>p.phase)).size,gardenPatches.length);
});

test('independent fence ivy is registered below the central rail and anchored in wind',()=>{
 const ivy=peripheralFlowerPatches.filter(p=>p.id==='fence-ivy-climb');
 assert.equal(ivy.length,1);assert.deepEqual([ivy[0].x,ivy[0].y],[581,270]);
 assert.ok(ivy[0].h<72&&ivy[0].shadowAlpha>0);
 const pose=gardenPoseIndex(2000,ivy[0]);
 assert.deepEqual(gardenBend('ivy',pose,.3,0).map(x=>Math.abs(x)),[0,0]);
 assert.notDeepEqual(gardenBend('ivy',pose,.24,.85),gardenBend('ivy',pose,.75,.85));
});

test('the pink right edge ends in separately rooted upright flowers, not one trailing patch',()=>{
 const stems=gardenPatches.filter(p=>p.id.startsWith('pink-east-cosmos-'));
 assert.equal(stems.length,3);
 assert.equal(new Set(stems.map(p=>p.y)).size,3);
 assert.ok(stems.every(p=>p.kind==='cosmosStem'&&p.h>p.w&&p.x+p.w/2<=1546));
 assert.ok(stems.every(p=>p.shadowAlpha>0));
});

test('front pink arc drops toward the left without a straight edge or detached stems',()=>{
 const front=gardenPatches.filter(p=>p.id.startsWith('front-cosmos-arc-'));
 assert.equal(front.length,4);
 assert.ok(front.every((p,i)=>!i||p.x>front[i-1].x&&p.y<front[i-1].y));
 assert.ok(front.every(p=>p.kind==='cosmosStem'&&p.h>p.w&&p.shadowAlpha>0));
 assert.ok(front.every(p=>p.x+p.w/2<1460&&p.y<846));
});

test('shade border groups use different species, with roots outside the walking path',()=>{
 const oak=peripheralFlowerPatches.filter(p=>p.id.startsWith('oak-shade-'));
 assert.equal(oak.length,3);
 assert.equal(new Set(oak.map(p=>p.kind)).size,3);
 assert.ok(oak.every(p=>p.y<433&&p.shadowAlpha>0));
 const hedge=peripheralFlowerPatches.find(p=>p.id==='fence-shade-open-center');
 assert.ok(hedge.kind==='hedge'&&hedge.y<303);
 assert.deepEqual(gardenBend(hedge.kind,gardenPoseIndex(2000,hedge),.5,0).map(Math.abs),[0,0]);
});

test('pose is continuous every 1/60s at a former cache threshold and at the wrapped cycle',()=>{
 const p=gardenPatches.find(p=>p.id==='white-center');
 const wrapped=(1-p.phase/(2*Math.PI))/.28*1000;
 for(const base of [2067,wrapped-23]){
  const samples=Array.from({length:6},(_,i)=>gardenBend(p.kind,gardenPoseIndex(base+i*1000/60,p),.57,.98));
  for(let i=1;i<samples.length;i++){
   const d=Math.hypot(samples[i][0]-samples[i-1][0],samples[i][1]-samples[i-1][1]);
   assert.ok(d>0&&d<.19,d);
  }
 }
});

test('filled flower beds retain a stepped white band and overlapping rooted pink arc',()=>{
 const by=id=>gardenPatches.find(p=>p.id===id);
 const white=['white-west','white-center','white-inner-bridge','white-east'].map(by);
 assert.ok(white.every((p,i)=>!i||p.x>white[i-1].x&&p.x-p.w/2<white[i-1].x+white[i-1].w/2));
 assert.ok(white[1].h>white[0].h&&white[1].h>white[2].h);
 const silhouette=p=>p.y-p.h;
 assert.ok(white[0].y>white[3].y&&silhouette(white[0])-silhouette(white[3])>58);
 assert.ok(silhouette(white[1])<silhouette(white[2])&&silhouette(white[2])<silhouette(white[0]));
 const crest=by('white-east-higher-stems');
 assert.ok(crest.x>white[3].x&&Math.abs(crest.x-white[3].x)<white[3].w*.5&&crest.w<white[3].w*.5);

 const arc=['pink-front-west-bedding','pink-front-mid-bedding','pink-front-bend-bedding','pink-east-end-bedding'].map(by);
 assert.ok(arc.every((p,i)=>!i||p.x>arc[i-1].x&&p.y<arc[i-1].y&&p.x-p.w/2<arc[i-1].x+arc[i-1].w/2));
 assert.ok(arc.every(p=>p.h<=90&&p.y<850&&p.shadowAlpha>0));
 assert.equal(new Set(arc.map(p=>p.phase)).size,arc.length);
});


test('the rear flowers and low heart-shaped leaves keep the native reference sheet, with elevation split',()=>{
 const stems=gardenPatches.find(p=>p.kind==='bedPinkExact');
 const leaf=gardenPatches.find(p=>p.kind==='bedLeafExact');
 for(const p of [stems,leaf])assert.deepEqual([p.x-p.w/2,p.y-p.h,p.w,p.h],[706,640,284,143]);
 assert.ok(stems.depth<leaf.depth);
 assert.notEqual(stems.phase,leaf.phase);
 assert.ok(!gardenPatches.some(p=>['back-pink-ribbon','pink-white-transition','leaf-low-back','leaf-low-front','leaf-low-right'].includes(p.id)));
});
