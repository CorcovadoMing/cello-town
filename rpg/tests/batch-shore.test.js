import test from 'node:test';
import assert from 'node:assert/strict';
import {batchShorePatches,batchShoreWind,residualShoreIds} from '../target-batch-shore.js';

test('shore art is restricted to the eight separate bank pockets in the stage',()=>{
 assert.equal(batchShorePatches.length,8);
 assert.deepEqual(batchShorePatches.map(({x,y})=>[x,y]),[[96,547],[171,598],[324,669],[422,719],[473,865],[261,621],[439,781],[422,923]]);
 assert.equal(batchShorePatches.filter(p=>p.kind==='reed').length,4);
 assert.equal(batchShorePatches.filter(p=>p.kind==='flowers').length,4);
 assert.ok(batchShorePatches.every(p=>p.x+p.width/2<=525));
});
test('tip motion varies within and across patches but does not move roots',()=>{
 const phases=new Set();
 for(const p of batchShorePatches){
  const pose=batchShoreWind(1130,p,.25,1);
  phases.add(pose.dx.toFixed(3));
  assert.deepEqual(batchShoreWind(0,p,.25,1),{dx:0,dy:0});
  assert.ok(batchShoreWind(1130,p,.25,0).dx===0&&batchShoreWind(1130,p,.25,0).dy===0);
  assert.ok(Math.abs(pose.dx)<6.1);
  assert.notDeepEqual(pose,batchShoreWind(1130,p,.8,1));
 }
 assert.equal(phases.size,batchShorePatches.length);
});

import {artwork,placements,bankRock,bankRockSource} from '../target-batch-01-shore-registered.js';
test('true shoreline has one independently anchored native crop per recognized plant',()=>{
 assert.equal(placements.length,10);
 assert.equal(new Set(placements.map(p=>p.name)).size,10);
 assert.ok(placements.some(p=>p.name==='shore-yellow-broadleaf-middle'));
 for(const p of placements){
  assert.match(artwork[p.name],/^data:image\/png;base64,/);
  const bytes=Buffer.from(artwork[p.name].split(',')[1],'base64');
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[p.w,p.h]);
  assert.equal(bytes[25],6);
  assert.ok(p.x<=p.anchorX&&p.anchorX<p.x+p.w);
  assert.ok(p.y<=p.anchorY&&p.anchorY<p.y+p.h);
 }
});
test('new upper sedge has its own anchor and paints in front of the white flowers',()=>{
 const flowers=placements.find(p=>p.name==='shore-daisies-upper');
 const sedge=placements.find(p=>p.name==='shore-daisy-front-sedge-native');
 assert.deepEqual([sedge.x,sedge.y,sedge.w,sedge.h,sedge.anchorX,sedge.anchorY],[146,546,50,49,173,594]);
 assert.ok(sedge.paintDepth>(flowers.paintDepth??flowers.anchorY));
});
test('native lower daisies replace the legacy spray that overlapped the shore stone',()=>{
 const legacy='small-white-above-corner-stone';
 assert.ok(batchShorePatches.some(p=>p.id===legacy),'unregistered fallback remains available');
 assert.ok(placements.some(p=>p.name==='shore-daisies-lower'));
 assert.deepEqual([...residualShoreIds],['small-reed-shoulder']);
});

test('the upper bank rock is a fixed native foreground layer over the rooted grasses',()=>{
 const fan=placements.find(p=>p.name==='shore-fan-upper');
 assert.deepEqual([bankRock.x,bankRock.y,bankRock.w,bankRock.h],[0,445,166,141]);
 assert.ok(fan.anchorX>=bankRock.x&&fan.anchorX<bankRock.x+bankRock.w);
 assert.ok(fan.anchorY>=bankRock.y&&fan.anchorY<bankRock.y+bankRock.h);
 assert.match(bankRockSource,/^data:image\/png;base64,/);
 const bytes=Buffer.from(bankRockSource.split(',')[1],'base64');
 assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20),bytes[25]],[166,141,6]);
});
