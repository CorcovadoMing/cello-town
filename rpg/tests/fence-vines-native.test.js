import test from 'node:test';
import assert from 'node:assert/strict';
import {artwork,placements} from '../target-batch-01-fence-registered.js';
import {batchShoreWind} from '../target-batch-shore.js';

const vines=placements.filter(p=>/-ivy-|ivy-/.test(p.name));
test('the four original fence vines are positioned by native pixels and retain independent rooted wind',()=>{
 assert.deepEqual(vines.map(p=>[p.name,p.x,p.y,p.anchorX,p.anchorY]),[
  ['fence-gate-ivy-climbers',913,182,1005,259],
  ['fence-ivy-west',8,185,112,273],
  ['fence-ivy-middle-ribbon',416,185,546,273],
  ['fence-ivy-central-arch',558,157,573,263],
 ]);
 const poses=new Set();
 for(const [i,p] of vines.entries()){
  const bytes=Buffer.from(artwork[p.name].split(',')[1],'base64');
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20),bytes[25]],[p.w,p.h,6]);
  assert.ok(p.anchorX>=p.x&&p.anchorX<p.x+p.w&&p.anchorY>=p.y&&p.anchorY<p.y+p.h);
  const wind={kind:'flowers',phase:i*1.57};
  const root=batchShoreWind(1130,wind,.3,0);
  assert.ok(root.dx===0&&root.dy===0);
  poses.add(batchShoreWind(1130,wind,.3,1).dx.toFixed(3));
 }
 assert.equal(poses.size,vines.length);
});

test('the distal shrubs and separate pale sprig preserve distinct source coordinates, sizes and transparency',()=>{
 const distal=placements.filter(p=>p.name.includes('-distal-'));
 assert.deepEqual(distal.map(p=>[p.name,p.x,p.y,p.anchorX,p.anchorY,p.w,p.h]),[
  ['fence-distal-coral-flowers',729,112,804,194,128,98],
  ['fence-distal-white-shrub',887,96,949,192,160,105],
  ['fence-distal-pale-sprig',960,75,985,131,65,57],
 ]);
 for(const p of distal){
  const bytes=Buffer.from(artwork[p.name].split(',')[1],'base64');
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20),bytes[25]],[p.w,p.h,6]);
 }
});

test('the two small near white sprays occupy separate anchored world regions',()=>{
 const tufts=placements.filter(p=>p.name.includes('-near-white-'));
 assert.deepEqual(tufts.map(p=>[p.x,p.y,p.anchorX,p.anchorY]),[[763,255,789,287],[800,255,825,286]]);
 for(const p of tufts){
  const bytes=Buffer.from(artwork[p.name].split(',')[1],'base64');
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20),bytes[25]],[p.w,p.h,6]);
 }
});

test('the two golden verge clusters remain separate source-sized foreground assets',()=>{
 const verge=placements.filter(p=>p.name.includes('-verge-golden-'));
 assert.deepEqual(verge.map(p=>[p.x,p.y,p.w,p.h,p.anchorX,p.anchorY]),[[910,255,58,82,952,335],[960,268,51,69,984,334]]);
 for(const p of verge){
  const bytes=Buffer.from(artwork[p.name].split(',')[1],'base64');
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20),bytes[25]],[p.w,p.h,6]);
 }
});

test('shadow leaves and white branch retain their rooted locations and independent back-to-front ordering',()=>{
 const shade=placements.find(p=>p.name==='fence-verge-shadow-leaves');
 const bloom=placements.find(p=>p.name==='fence-verge-white-branch');
 assert.deepEqual([shade.x,shade.y,shade.anchorX,shade.anchorY],[982,258,1025,337]);
 assert.deepEqual([bloom.x,bloom.y,bloom.anchorX,bloom.anchorY],[992,236,1036,308]);
 assert.ok(shade.anchorY>bloom.anchorY&&shade.paintDepth<bloom.paintDepth);
 assert.ok(bloom.paintDepth<placements.find(p=>p.name==='fence-verge-golden-east').anchorY);
});
