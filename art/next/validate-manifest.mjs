import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {assets,coordinateSpace,scenes}=JSON.parse(readFileSync(new URL('./manifest.json',import.meta.url)));
const size=(v)=>Number.isInteger(v?.width)&&Number.isInteger(v?.height)&&v.width>0&&v.height>0;
const point=(p)=>Number.isInteger(p?.x)&&Number.isInteger(p?.y);
const ids=new Set(),paths=new Set();
for(const a of assets){
 assert.ok(!ids.has(a.id)&&!paths.has(a.path),a.id+' must be unique');ids.add(a.id);paths.add(a.path);
 assert.ok(scenes[a.sceneId],a.id+' scene');
 assert.ok(size(a.targetPng)&&size(a.placement?.boxPx),a.id+' dimensions');
 const {boxPx,pivotInBoxPx,topLeftInScenePx,positionMode,status}=a.placement;
 assert.ok(['fixed','draft'].includes(status),a.id+' placement status');
 assert.ok(point(pivotInBoxPx)&&pivotInBoxPx.x>=0&&pivotInBoxPx.x<=boxPx.width&&pivotInBoxPx.y>=0&&pivotInBoxPx.y<=boxPx.height,a.id+' anchor');
 assert.equal(a.targetPng.width*boxPx.height,a.targetPng.height*boxPx.width,a.id+' aspect ratio');
 assert.ok(['per-image','per-frame'].includes(a.targetPng.basis),a.id+' frame unit');
 if(topLeftInScenePx){
  assert.ok(point(topLeftInScenePx)&&topLeftInScenePx.x>=0&&topLeftInScenePx.y>=0,a.id+' placement origin');
  assert.ok(topLeftInScenePx.x+boxPx.width<=coordinateSpace.width&&topLeftInScenePx.y+boxPx.height<=coordinateSpace.height,a.id+' outside reference');
 }else assert.equal(positionMode,'actor-or-object-anchor',a.id+' no placement rule');
}
console.log('Validated dimensions, aspect ratio and pivot for '+assets.length+' Next assets.');
