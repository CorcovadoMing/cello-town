import test from 'node:test';
import assert from 'node:assert/strict';
import {batchLilyBounds,batchLilyPads,batchLilyPose,makeBatchLilies} from '../target-batch-lilies.js';

test('water pad composition follows the reference pool corner without a grid or unbounded travel',()=>{
 assert.equal(batchLilyPads.length,15);
 assert.equal(batchLilyPads.find(p=>p.id==='flower-pad').y,827);
 assert.ok(new Set(batchLilyPads.map(p=>p.tone)).size>=4);
 assert.ok(new Set(batchLilyPads.map(p=>p.w/p.h)).size>=10);
 assert.ok(batchLilyPads.filter(p=>p.x-p.w/2<0).length>=2);
 for(const p of batchLilyPads){
  assert.ok(p.y>batchLilyBounds.y&&p.y+p.h/2<batchLilyBounds.y+batchLilyBounds.height);
  assert.ok(p.x+p.w/2<batchLilyBounds.width);
 }
 assert.deepEqual(batchLilyPose(0,1),{x:0,y:0,angle:0,scaleY:1});
 assert.notDeepEqual(batchLilyPose(1200,1),batchLilyPose(1200,6));
 for(let t=0;t<10000;t+=80)for(let i=0;i<15;i++){
  const {x,y,angle,scaleY}=batchLilyPose(t,i);
  assert.ok(Math.abs(x)<1.6&&Math.abs(y)<1.7&&Math.abs(angle)<.05&&scaleY>=.966&&scaleY<=1.034);
 }
});
test('flower and carrier pad have the same transform at rest and in motion',()=>{
 const create=()=>new Proxy({getImageData:()=>({data:new Uint8ClampedArray(400).fill(230)})},{
  get:(target,k)=>k in target?target[k]:(()=>{}),
 });
 let id=0;
 const buffer=(width,height)=>({width,height,id:id++,getContext:create});
 const water=makeBatchLilies({bloom:{width:10,height:10},pad:{width:10,height:10},buffer});
 assert.deepEqual(water.stats(),{pads:15,blossoms:1});
 const save=[];
 let stack=[],out=[];
 const scene={globalAlpha:1,drawImage(src,...pos){out.push([src.id,stack,pos]);},
  save(){save.push(stack);stack=stack.slice();},restore(){stack=save.pop();},
  translate(...p){stack.push(['t',...p]);},rotate(...p){stack.push(['r',...p]);},scale(...p){stack.push(['s',...p]);}};
 for(const time of [0,600,1800,0]){
  out=[];water.paint(scene,time);
  assert.equal(out.length,31);
  const i=out.findIndex(v=>v[0]===6);assert.ok(i>0);
  assert.deepEqual(out[i][1],out[i-1][1]);
  const o=batchLilyPose(time,11);
  assert.deepEqual(out[i][1][0],['t',69+o.x,827+o.y]);
 }
});
