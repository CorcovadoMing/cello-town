import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {catFaceGroom,catFaceGroomDuration,catFaceGroomFrame,catFaceGroomTimeline,catFaceGroomOnsetMs,catFaceGroomActiveMs} from '../target-authored-cat-groom.js';
const source=n=>readFileSync(new URL('../../art/next/source/actors/cat-face-groom-authored.'+n,import.meta.url));
test('authored PNG has thirty-nine anchored individual cels matching the runtime export',()=>{
 const png=source('png');
 assert.ok(png.equals(Buffer.from(catFaceGroom.source.split(',')[1],'base64')));
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[270,357]);
 assert.deepEqual(catFaceGroom.frames,JSON.parse(source('json')));
 assert.equal(new Set(catFaceGroom.frames.map(f=>f.cel)).size,39);
 assert.ok(catFaceGroom.frames.slice(3,15).every(f=>f.seated));
 assert.ok(catFaceGroom.frames.every(f=>f.ground===51&&f.rect[3]===51&&f.foot===22));
});
test('long wash has actual timed rewet-and-wipe phrases and still ends on a seated hold',()=>{
 let t=0,firstWet,lastWipe,wets=0,wipes=0;
 for(const [i,holdMs] of catFaceGroomTimeline){
  if(i===7){firstWet??=t;wets++;}
  assert.equal(catFaceGroomFrame(t),i);
  t+=holdMs; assert.equal(catFaceGroomFrame(t-.01),i);
  if([10,22,29].includes(i)){lastWipe=t;wipes++;}
 }
 assert.equal(t,catFaceGroomDuration);
 assert.equal(firstWet,catFaceGroomOnsetMs);
 assert.equal(lastWipe-firstWet,catFaceGroomActiveMs);
 assert.ok(catFaceGroomActiveMs>=15_000&&catFaceGroomActiveMs<=20_000);
 assert.ok(wets>=8&&wipes>=8,'the cat does real repeated work, not a hold');
 assert.equal(catFaceGroomTimeline.at(-1)[0],14);
 for(const dt of [-1,t,t+1,Infinity,NaN])assert.equal(catFaceGroomFrame(dt),-1);
});

import {decodePng} from '../../art/next/scene-png.mjs';
const sample=(im,x,y)=>im.pixels.subarray((y*im.width+x)*im.bpp,(y*im.width+x+1)*im.bpp);
const asset=(name)=>readFileSync(new URL('../../art/next/source/actors/'+name+'.png',import.meta.url));
test('whole-body seated cels retain one connected outline and the grounded support',()=>{
 const base=decodePng(asset('cat-walk-authored')),groom=decodePng(asset('cat-face-groom-authored'));
 const frames=catFaceGroom.frames;
 for(const [x,y] of [frames[0].rect,frames[20].rect]){
  for(let j=0;j<51;j++)for(let i=0;i<45;i++)
   assert.deepEqual(sample(groom,x+i,y+j),sample(base,93+i,15+j));
 }
 for(const f of frames){
  const [x,y,w,h]=f.rect;
  const [foot,floor]=f.paw?[29,47]:[f.foot,50];
  assert.ok(sample(groom,x+foot,y+floor)[3]>100,f.cel);
  const body=new Set();
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(sample(groom,x+i,y+j)[3]>160)body.add(j*w+i);
  const all=body.size,visited=[floor*w+foot];
  body.delete(visited[0]);
  for(let k=0;k<visited.length;k++)
   for(const n of [visited[k]-1,visited[k]+1,visited[k]-w,visited[k]+w])
    if(body.delete(n))visited.push(n);
  assert.ok(visited.length>=all*.97,f.cel+' has disconnected shape');
 }
});

test('near paw licks and wipes without swapping and the other leg remains planted byte-for-byte',()=>{
 const g=decodePng(asset('cat-face-groom-authored')),frames=catFaceGroom.frames;
 const [px,py]=frames[3].rect;
 for(const f of frames.filter(f=>f.paw)){
  const [x,y]=f.rect;
  for(let j=44;j<50;j++)for(let i=27;i<34;i++)
   assert.deepEqual(sample(g,x+i,y+j),sample(g,px+i,py+j),f.cel);
  assert.equal(sample(g,x+Math.round(f.paw[0]),y+Math.round(f.paw[1]))[3],255,f.cel);
 }
 assert.ok(frames[7].paw[0]>frames[9].paw[0],'lick near nose then sweep toward its own cheek');
 assert.ok(frames[7].paw[1]>frames[9].paw[1],'contact arcs upward from lick to cheek');
});

test('muzzle, cheek and ear accents use their own contact tracks instead of repeating a cloned stroke',()=>{
 const f=catFaceGroom.frames;
 const poseIds=catFaceGroomTimeline.map(([i])=>i);
 assert.ok(poseIds.includes(21)&&poseIds.includes(9)&&poseIds.includes(28));
 for(const point of [f[21].paw,f[9].paw,f[28].paw])assert.equal(point.length,2);
 assert.ok(f[28].paw[1]<f[9].paw[1]-6&&f[29].paw[0]<f[28].paw[0]);
 assert.ok(f[21].paw[0]>f[9].paw[0]+3&&f[21].paw[1]>f[9].paw[1]);
 assert.ok(poseIds.includes(24)&&poseIds.includes(35),'separate low and high recoveries');
});
test('one continuous midwash lift: every visible working-paw outline clears the floor until finish',()=>{
 const g=decodePng(asset('cat-face-groom-authored'));
 const main=catFaceGroomTimeline.slice(4,-4), frames=catFaceGroom.frames;
 assert.ok(main.length>100);
 assert.ok([35,36,37,38].every(i=>main.some(([cel])=>cel===i)));
 for(const [i] of main){
  const {paw,cel,rect:[x,y]}=frames[i];
  assert.ok(paw?.[1]<=44,cel);
  for(let j=48;j<51;j++)for(let k=19;k<26;k++)
    assert.equal(sample(g,x+k,y+j)[3],0,`${cel} touches floor at ${k},${j}`);
 }
 assert.deepEqual(catFaceGroomTimeline.slice(-4).map(([i])=>i),[15,16,17,14]);
});

test('the under-chest silhouette tapers in cheek and ear washes instead of a rectangular erase',()=>{
 const groom=decodePng(asset('cat-face-groom-authored'));
 for(const id of [9,28]){
  const f=catFaceGroom.frames[id],[x,y]=f.rect;
  const a=(u,v)=>sample(groom,x+u,y+v)[3];
  assert.ok(a(22,40)>150&&a(22,40)<250,f.cel);
  assert.ok(a(22,40)>a(25,40)+100,f.cel);
  assert.ok(a(25,39)>0&&a(25,39)<220,f.cel);
  assert.equal(a(23,41),0,f.cel);
 }
});

test('the moving foreleg blends with chest fur instead of carrying an inked internal rim',()=>{
 const g=decodePng(asset('cat-face-groom-authored'));
 for(const [id,u,v] of [[9,24,36],[28,18,37],[37,25,34]]){
  const [x,y]=catFaceGroom.frames[id].rect;
  const [r,green,b,a]=sample(g,x+u,y+v);
  assert.ok(a>=253);
  assert.ok(r>=200&&green>=142&&b>=108,`cel ${id} has a dark internal join`);
 }
});
