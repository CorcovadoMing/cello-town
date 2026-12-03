import test from 'node:test';
import assert from 'node:assert/strict';
import {benchLapSupport} from '../target-bench.js';
import {fullLapCel,canRiseWhileLapSettles} from '../target-cat-lap-whole.js';
test('lap paths use distinct whole cels, then meet the same released dismount',()=>{
 for(const [row,style] of [[0,'palms'],[6,'folded']]){
  assert.equal(fullLapCel('anticipate',330,style),row);
  assert.deepEqual([10,290].map(t=>fullLapCel('hop-up',t,style)),[12,13]);
  assert.deepEqual([0,260,600].map(t=>fullLapCel('settle',t,style)),[row+1,row+2,row+3]);
  assert.equal(fullLapCel('lap',12000,style),row+3);
  assert.deepEqual([10,60,100,150,209].map(t=>fullLapCel('prep-down',t,style)),[row+4,row+5,14,14,15]);
  assert.deepEqual([120,444].map(t=>fullLapCel('hop-down',t,style)),[16,15]);
  assert.equal(fullLapCel('land',100,style),15);
  assert.equal(fullLapCel('land',150,style),-1);
 }
 assert.equal(fullLapCel('lap',0,null),-1);
 assert.equal(fullLapCel('lap',Infinity,'folded'),-1);
});

test('the approved art is supported on the thighs without moving its lateral pivot or fallback',()=>{
 assert.deepEqual(benchLapSupport(1476,true),{x:1479,y:441});
 assert.deepEqual(benchLapSupport(1476,false),{x:1479,y:432});
});


import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
test('whole west landing sequences air reach, distinct grounded load and rise for both lap styles',()=>{
 for(const style of ['palms','folded']){
  assert.deepEqual([300,380].map(t=>fullLapCel('hop-down',t,style,true)),[16,17]);
  assert.deepEqual([0,81,82,176,177].map(t=>fullLapCel('land',t,style,true)),[18,18,19,19,-1]);
  assert.equal(fullLapCel('land',90,style,false),15);
 }
});
test('distinct complete west landing art reduces the largest registered silhouette jump',()=>{
 const region=(name,i)=>{
  const n=new URL('../../art/next/source/actors/'+name,import.meta.url).href;
  const {rect:[x,y,w,h],foot}=JSON.parse(fs.readFileSync(new URL(n+'.json')))[i];
  const a=decodePng(fs.readFileSync(new URL(n+'.png'))),shape=new Set;
  for(let j=0;j<h;j++)for(let k=0;k<w;k++)
   if(a.pixels[((y+j)*a.width+x+k)*4+3]>135)shape.add((j-h)*200+k-foot);
  return shape;
 };
 const seq=[...Array.from({length:4},(_,i)=>region('cat-lap-whole',i===0?16:i+16)),region('cat-walk-authored',22),region('cat-walk-authored',6)];
 const old=region('cat-lap-whole',15);
 const dist=(a,b)=>[...a].filter(v=>!b.has(v)).length+[...b].filter(v=>!a.has(v)).length;
 const peak=Math.max(...seq.slice(1).map((a,i)=>dist(a,seq[i])));
 assert.ok(peak<900 && peak<.8*dist(old,seq[4]));
 for(const cel of seq.slice(1,4))assert.ok(cel.size>1200 && cel.size<2100);
});

test('bench may rise only after the complete native grounded weight-transfer cel',()=>{
 const pose=(phase,wholeLapCel,airborne=false)=>({phase,wholeLapCel,airborne});
 const complete=pose('land',-1);
 assert.equal(canRiseWhileLapSettles(pose('land',19),complete),true);
 for(const prior of [pose('hop-down',17,true),pose('land',18),pose('land',15),pose('land',-1),null])
  assert.equal(canRiseWhileLapSettles(prior,complete),false,'fallback and skipped final cel preserve old release gate');
 for(const current of [pose('land',19),pose('land',-1,true),pose('lap',-1),null])
  assert.equal(canRiseWhileLapSettles(pose('land',19),current),false);
});
