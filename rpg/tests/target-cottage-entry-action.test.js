import test from 'node:test';
import assert from 'node:assert/strict';
import {cottageEntryStance,cottageEntryHeadingFor,cottageDoorWatchHeading,cottageEntryDuration,cottageEntryGap,cottagePass,cottagePassOpen,cottageEntryCrossClear,cottageEntryCamera,sampleCottageEntry,projectCottagePushPoint,unprojectCottageEntry} from '../target-cottage-entry-action.js';

test('a real oak contact precedes panel motion and foot crosses only the partially open aperture',()=>{
 assert.deepEqual(projectCottagePushPoint(0),{x:1304,y:360});
 const trace=Array.from({length:cottageEntryDuration+1},(_,t)=>sampleCottageEntry(t));
 const contact=trace.findIndex(q=>q.phase==='contact'),firstOpen=trace.findIndex(q=>q.door>0);
 assert.ok(firstOpen-contact>=145);
 assert.ok(trace.every(q=>q.door<=cottagePassOpen));
 for(const q of trace.filter(q=>q.phase==='cross'||q.phase==='arrived')){
  assert.ok(cottageEntryCrossClear(q,q.door));
  assert.equal(q.x,cottagePass.x);
 }
 assert.ok(trace.at(-1).y<cottagePass.sillY);
 const aperture=cottageEntryGap(cottagePassOpen);
 assert.ok(aperture.right-aperture.left>58.98&&aperture.right-aperture.left<59.02);
 const twist=trace.filter(q=>q.phase==='twist'),first=trace.find(q=>q.phase==='cross');
 assert.ok(trace.filter(q=>['prepare','contact','push'].includes(q.phase)).every(q=>q.x===1236&&q.y===438));
 assert.ok(twist.length>=300&&twist.every(q=>q.x===cottagePass.x&&q.y===cottagePass.stepY));
 assert.equal(first.door,.568);
 assert.equal(sampleCottageEntry(2600,false,true).door,.72);
});

test('camera push is foot-anchored, matches indoor projected scale, and reverses coordinates',()=>{
 for(let i=0;i<=100;i++){
  const c=cottageEntryCamera(i/100);
  assert.ok(Math.abs(438*c.zoom+c.ty-438)<1e-10);
  const point=cottageEntryStance,screen={x:point.x*c.zoom+c.tx,y:point.y*c.zoom+c.ty};
  const again=unprojectCottageEntry(screen,c);
  assert.ok(Math.abs(again.x-point.x)<1e-9&&Math.abs(again.y-point.y)<1e-9);
  assert.ok(c.tx<=0&&c.ty<=0&&1672*c.zoom+c.tx>=1672&&941*c.zoom+c.ty>=941);
 }
 const c=cottageEntryCamera(1);assert.equal(c.zoom*c.heroScale,1.334);
 assert.equal(sampleCottageEntry(900,true).camera.zoom,1);
 assert.equal(sampleCottageEntry(1200,true).phase,'arrived');
});

test('watches the oak northwest rather than following northward travel from both twist and squeeze into the room',()=>{
 assert.equal(cottageEntryHeadingFor('push'),3);
 for(const phase of ['twist','cross','arrived'])assert.equal(cottageEntryHeadingFor(phase),cottageDoorWatchHeading);
 assert.equal(cottageDoorWatchHeading,5);
 assert.equal(cottageEntryHeadingFor('cross',true),4);
});

import {projectDoorEdge,projectExteriorLeafEnd} from '../target-door-projection.js';
test('the moved wooden leaf exposes its actual thickness and is invisible as an added side while closed',()=>{
 const shut=projectExteriorLeafEnd(0);assert.deepEqual(shut.front,shut.back);
 const moving=projectExteriorLeafEnd(cottagePassOpen);
 assert.equal(moving.front.x,projectDoorEdge(1,cottagePassOpen).x);
 assert.ok(Math.abs(moving.back.x-moving.front.x-7)<1e-6);
 assert.equal(moving.back.x,cottageEntryGap(cottagePassOpen).left);
 assert.ok(moving.back.top>moving.front.top&&moving.back.bottom>moving.front.bottom);
 assert.ok(moving.front.bottom>374&&moving.back.bottom<377);
});
