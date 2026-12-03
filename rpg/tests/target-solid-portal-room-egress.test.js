import assert from 'node:assert/strict';
import test from 'node:test';
import {createPortalPressure,portalExitCore} from '../target-coherent-portal-pressure.js';
import {coherentRoomPlan} from '../target-coherent-portal-room-plan.js';
import {invertSolidRoomGround} from '../target-solid-portal-runtime.js';
import {createRoomNavigation} from '../target-room.js';

// Loaded solid oak mesh (proposed-whole-portal/model.mjs), not the old
// coherent practice leaf. These room-space values map through registration.
const yaw=74*Math.PI/180,halfDepth=.17,width=1.654;
function leafCoordinates(root){
 const {x,z}=invertSolidRoomGround(root.x,root.y);
 return {u:x*Math.cos(yaw)-z*Math.sin(yaw),d:x*Math.sin(yaw)+z*Math.cos(yaw)};
}
function clearance({u,d}){
 return Math.hypot(Math.max(-u,0,u-width),Math.max(Math.abs(d)-halfDepth,0));
}
const sample=(solid,reduced)=>{
 const controller=createPortalPressure(coherentRoomPlan);
 assert.equal(controller.start('out',0,{solid,reduced}),true);
 const end=portalExitCore.reduce((n,p)=>n+(reduced?(p.short??p.ms):p.ms),0);
 const frames=Array.from({length:end+1},(_,ms)=>controller.sample(ms));
 assert.equal(controller.locked(),false);
 return frames;
};
for(const reduced of [false,true])test(`solid oak exit rounds the wider free edge (reduced=${reduced})`,()=>{
 const legacy=sample(false,reduced),current=sample(true,reduced);
 const arc=current.filter(f=>f.phase==='cross'),old=legacy.filter(f=>f.phase==='cross');
 const nav=createRoomNavigation(10,{ignoreOldDoorLeaf:true});
 assert.ok(old.some(frame=>clearance(leafCoordinates(frame.root))===0),'legacy crosses the closed mesh volume in its fully open pose');
 assert.equal(arc.length,old.length);
 assert.deepEqual(current.filter(f=>f.phase!=='cross'),legacy.filter(f=>f.phase!=='cross'),'all established pressure, release, timing and endpoint unchanged');
 assert.ok(arc.every(f=>f.open===1&&f.locked));
 for(let i=0;i<arc.length;i++){
  const f=arc[i],p=leafCoordinates(f.root);
  assert.ok(clearance(p)>.027,'support stays outside solid slab');
  if(Math.abs(p.d)<.03)assert.ok(p.u>width+.39,'around the free edge with room for the case, not through the slab');
  if(i)assert.equal(nav.lineClear(arc[i-1].root,f.root),true,'route remains on the original floor');
 }
});
