import assert from 'node:assert/strict';
import {test} from 'node:test';
import {edgeGrovePlacement,edgeGroveRoots,edgeGroveWind,makeEdgeGrove,redrawnEdgeTrunkShift,forkedTrunkBox,forkedTrunkShift,forkedRightShaft,rightCrownInfill,rightForkBridges} from '../target-batch-edge-grove.js';

test('the right crown overlaps the upper trunk and stays out of the lawn and flower beds',()=>{
 const {canopy,trunk,left,right}=edgeGrovePlacement;
 assert.ok(canopy.x<trunk.x&&canopy.x+canopy.w>trunk.x);
 assert.ok(canopy.y<trunk.y&&canopy.y+canopy.h>trunk.y);
 assert.ok(trunk.y+trunk.h>=edgeGroveRoots.tree.y&&edgeGroveRoots.tree.x<1672);
 assert.ok(left.x<0&&left.x+left.w<=232&&left.y+left.h>edgeGroveRoots.left.y&&left.y+left.h<490&&left.h>=215);
 assert.ok(right.x>1400&&right.y>=edgeGroveRoots.tree.y-55&&right.h>=200&&right.y+right.h>941);
});
test('wind is stable at rest and at the roots, articulated at the tips, bounded, and follows the shared gust',()=>{
 for(let i=0;i<100;i++){
  assert.deepEqual(edgeGroveWind(0,i,1,1),{x:0,y:0});
  assert.deepEqual(edgeGroveWind(2350,i,0,1),{x:0,y:0});
  const v=edgeGroveWind(2350,i,1,1), calm=edgeGroveWind(2350,i,1,-1);
  assert.ok(v.x>calm.x&&Math.abs(v.x)<6&&Math.abs(v.y)<2);
 }
 assert.notDeepEqual(edgeGroveWind(2100,2,1,.5),edgeGroveWind(2100,5,1,.5));
 assert.ok(Math.abs(edgeGroveWind(5,2,1,.5).x)<.001);
});
test('empty or undecoded cutouts fail clearly, rather than displaying placeholder blocks',()=>{
 const buffer=(w,h)=>({width:w,height:h,getContext:()=>({
  drawImage(){},getImageData:()=>({data:new Uint8ClampedArray(w*h*4)})
 })});
 assert.throws(()=>makeEdgeGrove({buffer}),/decoded art asset/);
 assert.throws(()=>makeEdgeGrove({buffer,rightTrunk:{width:4,height:4}}),/no usable alpha silhouette/);
});

test('leaf deformation preserves parked pixels and uses the shared alpha-aware sample on a partly covered edge',async()=>{
 const {deformEdge}=await import('../target-edge-deformation.js');
 const w=4,h=4,ink=new Uint8ClampedArray(w*h*4),map=()=>new Uint8Array(w*h);
 const zone=map(),neighbor=map(),weight=map(),blend=map();
 for(let i=0;i<w*h;i++)ink.set([40+i*8,150-i*5,30+i*3,i%3?255:128],i*4);
 zone[6]=2;neighbor[6]=5;weight[6]=201;blend[6]=90;
 const spec={ink,w,h,active:[6],zone,neighbor,weight,blend};
 const output=new Uint8ClampedArray(ink.length);
 assert.equal(deformEdge(spec,output,1440,.3),output);
 assert.deepEqual([...output.slice(24,28)],[65,134,39,209]);
 assert.deepEqual(output.slice(0,24),ink.slice(0,24));
 assert.deepEqual(output.slice(28),ink.slice(28));
 assert.deepEqual(deformEdge(spec,output,0,.3),ink);
});

test('redrawn right shaft aligns its painted bend without changing canopy and root anchors',()=>{
 assert.equal(redrawnEdgeTrunkShift(288)+0,0);
 assert.ok(redrawnEdgeTrunkShift(500)<-30);
 assert.ok(redrawnEdgeTrunkShift(700)>-12);
 assert.equal(redrawnEdgeTrunkShift(edgeGroveRoots.tree.y)+0,0);
 assert.deepEqual(edgeGroveRoots.tree,{x:1662,y:736});
});

test('the forked art can reach up and left while its lower shaft and roots stay registered',()=>{
 const {x,y,w,h}=forkedTrunkBox;
 assert.ok(x<1530&&x+w>edgeGroveRoots.tree.x&&y<275&&y+h>=edgeGroveRoots.tree.y);
 assert.equal(forkedTrunkShift(370)+0,0);
 assert.ok(forkedTrunkShift(610)<-16);
 assert.equal(forkedTrunkShift(edgeGroveRoots.tree.y)+0,0);
});

test('right trunk and canopy gain density only in their registered right-edge silhouette',()=>{
 assert.deepEqual(forkedRightShaft(416),{scale:1,x:-0});
 assert.deepEqual(forkedRightShaft(edgeGroveRoots.tree.y),{scale:1,x:-0});
 assert.deepEqual(forkedRightShaft(575),{scale:1.3,x:-12});
 const {canopy}=edgeGrovePlacement;
 assert.equal(rightCrownInfill.length,3);
 for(const sprig of rightCrownInfill) {
  assert.ok(sprig.x>=canopy.x&&sprig.x+sprig.w<=canopy.x+canopy.w);
  assert.ok(sprig.y>=canopy.y&&sprig.y+sprig.h<=canopy.y+canopy.h);
 }
});

test('right fork closes gaps with several shaded branches, not one detached leaf sheet',()=>{
 const {canopy}=edgeGrovePlacement;
 assert.equal(rightForkBridges.length,5);
 assert.ok(rightForkBridges.every(p=>p.x>1630&&p.x<1690&&p.y>413&&p.y<477&&p.y<canopy.y+canopy.h));
 assert.ok(new Set(rightForkBridges.map(p=>p.y)).size>=4);
 assert.ok(rightForkBridges.filter(p=>p.light<.80).length>=3);
 assert.ok(rightForkBridges.some(p=>p.light>=1&&p.w<65));
 assert.deepEqual(edgeGroveRoots.tree,{x:1662,y:736});
});

test('upper east sunlit oak blades retain solid interiors and the adjacent true openings',async()=>{
 const {source}=await import('../target-batch-01-right-oak-native-canopy.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const {nativeRightOakCanopy:{x,y,w,h}}=await import('../target-batch-edge-grove.js');
 const a=decodePng(Buffer.from(source.split(',')[1],'base64'));
 assert.deepEqual([a.width,a.height,a.bpp],[w,h,4]);
 const opacity=(u,v)=>a.pixels[((v-y)*w+u-x)*4+3];
 for(const p of [[1647,178],[1653,181],[1665,187]])assert.ok(opacity(...p)>=222);
 for(const p of [[1642,174],[1651,173],[1640,177],[1660,170]])assert.equal(opacity(...p),0);
});

test('the separate window-side leaf uses the current crown wind without entering its caster',async()=>{
 const {nativeRightOakBox,nativeRightOakCanopy,nativeLeftGroundBox,nativeRightGroundBox}=await import('../target-batch-edge-grove.js');
 const all=[];
 const buffer=(w,h)=>{
  const log=[];
  const context={drawImage:(...v)=>log.push(v),save(){},restore(){},translate(){},clearRect(){},putImageData(){},setTransform(){},
   getImageData:()=>({data:new Uint8ClampedArray(w*h*4).fill(255)}),createImageData:()=>({data:new Uint8ClampedArray(w*h*4)})};
  const canvas={width:w,height:h,log,getContext:()=>context};
  all.push(canvas);return canvas;
 };
 const native=b=>({naturalWidth:b.w,naturalHeight:b.h});
 const hooked={naturalWidth:16,naturalHeight:23},prior={naturalWidth:33,naturalHeight:32};
 const grove=makeEdgeGrove({buffer,nativeTrunk:true,rightTrunk:native(nativeRightOakBox),nativeCanopy:native(nativeRightOakCanopy),
  nativeLeftGround:true,oakUnderstory:native(nativeLeftGroundBox),nativeGround:true,cornerGroundcover:native(nativeRightGroundBox),
  rightWholeHookedLeaf:hooked,rightWholeSunlitLeaf:prior});
 const scene=buffer(1672,941),moving=buffer(1672,941);
 grove.paintCanopy(scene.getContext(),0);grove.paintCanopy(moving.getContext(),4400);
 assert.deepEqual(scene.log.filter(x=>x[0]===hooked||x[0]===prior),[[hooked,1593,317],[prior,1612,249]]);
 assert.notDeepEqual(moving.log.find(x=>x[0]===hooked).slice(1),[1593,317]);
 grove.casters[0].raster(4400);
 assert.equal(all.filter(v=>v!==scene&&v!==moving).flatMap(v=>v.log).some(x=>x[0]===hooked||x[0]===prior),false);
});
