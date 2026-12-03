import test from 'node:test';
import assert from 'node:assert/strict';
import {sampleRoomTrailing,sampleExteriorExitClose,trailingCut,roomTrailingDuration,exteriorExitDuration} from '../rpg/target-exterior-exit-close.js';
import {createTargetNavigation} from '../rpg/target-ground.js';

test('Door stays wide while feet/case leave, and the followup does not move before measured grip',()=>{
 for(const t of [0,50,239,240,459])assert.equal(sampleRoomTrailing(t).opening,.725);
 assert.deepEqual([sampleRoomTrailing(0).x,sampleRoomTrailing(239).y],[110,748]);
 assert.equal(sampleRoomTrailing(460).cel,3);
});
test('Room to outdoor retains the same normalized leaf angle and physically registered stage across the cut',()=>{
 const left=sampleRoomTrailing(roomTrailingDuration),right=sampleExteriorExitClose(0);
 assert.equal(left.stage,'cut');assert.equal(right.stage,'pull');
 assert.equal(left.close,right.close);assert.equal(left.close,trailingCut);
 assert.ok(Math.abs(left.opening/.725-right.opening/.695)<1e-12);
 assert.ok(createTargetNavigation(13).isWalkable(right.x,right.y));
});
test('Exterior keeps planted grip until release and walks the clear SW path only after latching',()=>{
 const nav=createTargetNavigation(13);
 let last=1,prior={x:1262,y:438};
 for(let i=0;i<=exteriorExitDuration;i++){
  const p=sampleExteriorExitClose(i);assert.ok(p.opening<=last);assert.ok(p.opening>=0);
  last=p.opening;assert.ok(p.close>=trailingCut);
  if(i<730)assert.deepEqual([p.x,p.y],[1262,438]);
  else assert.ok(nav.isWalkable(p.x,p.y)&&nav.lineClear(prior,p)&&p.opening===0);
  prior=p;
 }
 assert.equal(sampleExteriorExitClose(420).stage,'release');
 const normal=sampleExteriorExitClose(exteriorExitDuration),reduced=sampleExteriorExitClose(0,{reduced:true});
 assert.deepEqual([normal.x,normal.y,normal.opening],[1240,451,0]);
 assert.deepEqual([reduced.x,reduced.y,reduced.opening],[1262,438,0]);assert.equal(reduced.stage,'done');
});
test('Case-cleared interior transfer has conservative floor separation from all rotated door faces',()=>{
 const floor=[[206.01,768.4],[119.56,825.84],[175.33,710.2]];
 const [[ox,oy],[ux,uy],[zx,zy]]=floor;
 const a=ux-ox,b=uy-oy,c=zx-ox,d=zy-oy,det=a*d-b*c;
 const conservative=.38,H=.19;
 for(let ms=0;ms<roomTrailingDuration;ms++){
  const p=sampleRoomTrailing(ms),rx=p.x-ox,ry=p.y-oy;
  const exteriorDepth=H+(a*ry-b*rx)/det;
  const angle=(1-p.close)*74*Math.PI/180;
  const oakDepth=Math.max(...[-.014,1.668].flatMap(u=>[-.181,.181].map(v=>H-u*Math.sin(angle)+v*Math.cos(angle))));
  assert.ok(exteriorDepth-conservative>oakDepth);
 }
});
