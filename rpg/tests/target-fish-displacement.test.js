import test from 'node:test';
import assert from 'node:assert/strict';
import {fishDisplacementCells,fishWaterTile,makeFishDisplacement} from '../target-fish-displacement.js';
import {fishPose} from '../target-pond-fish.js';
import {inPond} from '../target-ground.js';

test('the parked or invalid scene leaves the original water unchanged, and deep segments are almost still',()=>{
 for(const t of [0,-1,NaN,Infinity])assert.deepEqual(fishDisplacementCells(t),[]);
 assert.equal(fishDisplacementCells(2000).length,0);
 assert.ok(fishDisplacementCells(5000).length>=3);
 assert.deepEqual(fishDisplacementCells(5000,()=>false),[]);
});
test('bow water diverges away from the fish sides; delayed aft deformation is smaller',()=>{
 const t=5000,b=fishDisplacementCells(t).filter(p=>p.i===0),pose=fishPose(t+980,0),a=fishPose(t+900,0),z=fishPose(t+1060,0);
 const dir=[z.x-a.x,z.y-a.y],l=Math.hypot(...dir);
 assert.equal(b.length,3);
 const bows=b.filter(p=>p.kind==='bow'),tail=b.find(p=>p.kind==='tail');
 assert.equal(bows.length,2);assert.ok(bows[0].dy<0&&bows[1].dy>0);
 for(const p of bows){
  assert.ok((p.ux*dir[0]+p.uy*dir[1])/l>.999);
  assert.ok((p.x-pose.x)*p.ux+(p.y-pose.y)*p.uy>0);
  assert.ok(p.w/p.h>1.7);
 }
 assert.ok((tail.x-pose.x)*tail.ux+(tail.y-pose.y)*tail.uy<0);
 assert.ok(Math.abs(tail.dx)<bows[0].dx&&Math.abs(tail.dy)<bows[0].dy*-1);
});
test('all active cells have a local water-only safe source footprint throughout the longer swim',()=>{
 let count=0;
 for(let t=115;t<97000;t+=91){
  const flow=fishDisplacementCells(t);count+=flow.length;
  assert.ok(flow.length<=6);
  for(const c of flow){
   assert.ok(inPond(c.x,c.y));
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6,p=Math.cos(a)*c.w*.49-c.dx,q=Math.sin(a)*c.h*.49-c.dy;
    const x=c.x+p*c.ux-q*c.uy,y=c.y+p*c.uy+q*c.ux;
    assert.ok(inPond(x,y));
    assert.ok(x>fishWaterTile.x&&x<fishWaterTile.x+fishWaterTile.w&&y>fishWaterTile.y&&y<fishWaterTile.y+fishWaterTile.h);
   }
  }
 }
 assert.ok(count>1500);
});
test('compositor clips its exclusively sampled small water tile, with no scene readbacks or decorative strokes',()=>{
 const calls=[];
 const fake=(name)=>new Proxy({
  canvas:{name},
  createRadialGradient(){return {addColorStop(){}};},
  getImageData(){throw Error('no readbacks');},
  stroke(){throw Error('no decorative strokes');}
 },{get(t,k){return t[k]??((...args)=>calls.push([name,k,...args]));}});
 let ns=0;
 const ctx=fake('world'),clip={water:true},compositor=makeFishDisplacement((w,h)=>({width:w,height:h,getContext:()=>fake(++ns)}),clip);
 calls.length=0;assert.equal(compositor.paint(ctx,0),false);assert.equal(calls.length,0);
 assert.equal(compositor.paint(ctx,5000),true);
 assert.ok(calls.find(([owner,action,arg])=>owner==='world'&&action==='clip'&&arg===clip));
 const copy=calls.find(([owner,action,src])=>owner===1&&action==='drawImage'&&src===ctx.canvas);
 assert.deepEqual(copy.slice(3,7),[126,718,241,221]);
 assert.equal(calls.filter(([owner,action])=>owner==='world'&&action==='drawImage').length,6);
});
