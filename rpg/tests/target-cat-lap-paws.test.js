import test from 'node:test';
import assert from 'node:assert/strict';
import {lapPawPose,lapPawStyle} from '../target-cat-lap-paws.js';
import {catLapPaws} from '../target-cat-lap-paws-art.js';
import {decodePng} from '../../art/next/scene-png.mjs';
test('successive lap rests alternate but never change style inside a visit or during a hop',()=>{
 assert.deepEqual([0,1,2].map(lapPawStyle),['palms','folded','palms']);
 for(const [i,style] of ['palms','folded'].entries()){
  const off=i*3;
  assert.equal(lapPawPose(style,'settle',240),null);
  assert.deepEqual(lapPawPose(style,'settle',470),{style,cel:off});
  assert.deepEqual(lapPawPose(style,'settle',750),{style,cel:off+1});
  for(let t=0;t<6800;t+=31)assert.equal(lapPawPose(style,'lap',t).style,style);
  assert.deepEqual(lapPawPose(style,'prep-down',10),{style,cel:off+1});
  for(const phase of ['hop-up','hop-down','land','approach'])assert.equal(lapPawPose(style,phase,130),null);
  assert.equal(lapPawPose(style,'prep-down',49),null);
 }
 assert.equal(lapPawPose(undefined,'lap',300),null);
});
test('actual palm contact extends beyond the folded shape at the same held ground anchor',()=>{
 const tex=decodePng(Buffer.from(catLapPaws.source.split(',')[1],'base64'));
 const p=(i,x,y)=>tex.pixels[((catLapPaws.frames[i].rect[1]+y)*tex.width+catLapPaws.frames[i].rect[0]+x)*4+3];
 for(const i of [0,1,2,3,4,5])assert.equal(catLapPaws.frames[i].foot,26);
 const front=i=>Array.from({length:8},(_,y)=>Array.from({length:7},(_,x)=>Number(p(i,x+40,y+42)>170)).reduce((a,b)=>a+b,0)).reduce((a,b)=>a+b,0);
 assert.ok(front(1)>front(4)+12&&front(2)>front(5)+12, 'different geometry at the forepaw, not recolor');
 assert.ok(p(1,23,49)>130&&p(4,23,49)>130);
});
