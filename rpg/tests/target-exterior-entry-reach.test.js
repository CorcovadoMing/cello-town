import test from 'node:test';import assert from 'node:assert/strict';
import {projectDoorEdge} from '../target-door-projection.js';
import {exteriorEntryGrip,exteriorEntryGrips,exteriorEntryGripWorld,exteriorEntryRoot,exteriorEntryPreparedScale,exteriorEntryTarget,exteriorEntryPushKeys,exteriorEntryCel} from '../target-exterior-entry-reach.js';
test('the right palm follows a physical point on the oak, with no camera dependence',()=>{
 assert.deepEqual(exteriorEntryGrip(0),exteriorEntryGripWorld);
 const points=exteriorEntryPushKeys.map(exteriorEntryGrip);
 assert.ok(points.every((p,i)=>!i||(p.x<points[i-1].x&&p.y<points[i-1].y)));
 const a=points.at(-1);assert.ok(a.x<1281&&a.y<352);
 assert.deepEqual(exteriorEntryGrips(0),[{x:1304,y:360},{x:1295,y:378}]);
 const t=exteriorEntryTarget(.36);
 assert.ok(Math.abs(t.x*exteriorEntryPreparedScale+exteriorEntryRoot.x-a.x)<1e-8);
});
test('prep, braced push, release and squeeze use separate native whole pose keys',()=>{
 assert.equal(exteriorEntryCel('approach',.8,0),-1);assert.equal(exteriorEntryCel('prep',0,0),0);
 assert.equal(exteriorEntryCel('prep',1,0),3);
 assert.deepEqual(exteriorEntryPushKeys.map(p=>exteriorEntryCel('push',.4,p)),[3,4,5,6,7,8,9,10,11]);
 assert.equal(exteriorEntryCel('release',.42,.36),14);
 assert.equal(exteriorEntryCel('release',1,.36),14);assert.equal(exteriorEntryCel('squeeze',1,.72),17);
});
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroExteriorEntry} from '../target-exterior-entry-art.js';
test('real pressure keys paint skin on each calibrated plank point without moving the rooted near boot',()=>{
 const read=n=>fs.readFileSync(new URL('../../art/next/source/actors/'+n+'.png',import.meta.url)),sheet=decodePng(read('hero-exterior-entry'));
 assert.equal(heroExteriorEntry.frames.length,26);
 assert.equal(Buffer.from(heroExteriorEntry.source.split(',')[1],'base64').compare(read('hero-exterior-entry')),0);
 exteriorEntryPushKeys.forEach((p,i)=>{
  const f=heroExteriorEntry.frames[3+i],[sx,sy,,h]=f.rect, edge=projectDoorEdge(1,p),
    oak=exteriorEntryGrips(p), target=exteriorEntryTarget(p);
  assert.ok(Math.hypot(target.x-f.palm[0],target.y-f.palm[1])<.001);
  assert.ok(Math.hypot(f.palms[0][0]-f.palms[1][0],f.palms[0][1]-f.palms[1][1])>15);
  for(let k=0;k<2;k++){
   const [px,py]=f.palms[k], hit=oak[k], x=sx+f.foot+Math.round(px),y=sy+h+Math.round(py);
   assert.ok(Math.hypot(px*exteriorEntryPreparedScale+exteriorEntryRoot.x-hit.x,py*exteriorEntryPreparedScale+exteriorEntryRoot.y-hit.y)<.001);
   let skin=0,verticalRows=0;
   for(let j=-4;j<=4;j++){
    let row=0;
    for(let i=-2;i<=2;i++){
     const off=(sheet.width*(y+j)+x+i)*4,[r,g,b,a]=sheet.pixels.subarray(off,off+4);
     if(a>228&&r>170&&r>g+21&&g>b+11)row++;
    }
    skin+=row;if(row>=2)verticalRows++;
   }
   assert.ok(skin>=28&&verticalRows===9,JSON.stringify({p,k,skin,verticalRows}));
   assert.ok(hit.x+4<edge.x&&hit.y>edge.top+10&&hit.y<edge.bottom-4);
  }
  const sole=(sheet.width*(sy+h-3)+sx+f.foot)*4;
  assert.ok(sheet.pixels[sole+3]>244);
 });
 const standing=JSON.parse(fs.readFileSync(new URL('../../art/next/source/actors/hero-walk-remade.json',import.meta.url)))[3],original=decodePng(read('hero-walk-remade'));
 const [ox,oy,w,h]=standing.rect,[sx,sy,,sh]=heroExteriorEntry.frames[0].rect,dx=heroExteriorEntry.frames[0].foot-standing.foot;
 for(let row=0;row<h;row++){
  const a=(original.width*(oy+row)+ox)*4,b=(sheet.width*(sy+sh-h+row)+sx+dx)*4;
  assert.equal(original.pixels.subarray(a,a+w*4).compare(sheet.pixels.subarray(b,b+w*4)),0);
 }
});

import {cottageEntryCrossClear,cottagePass,cottagePassOpen,cottageEntryGap} from '../target-cottage-entry-action.js';
test('each whole painted sideways pose fits; the forward body and case do not',()=>{
 const sheet=decodePng(fs.readFileSync(new URL('../../art/next/source/actors/hero-exterior-entry.png',import.meta.url)));
 for(const f of heroExteriorEntry.frames.slice(21,25)){
  const [x,y,w,h]=f.rect;let lo=Infinity,hi=-Infinity;
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(sheet.pixels[(j*sheet.width+i)*4+3]>45){lo=Math.min(lo,i-x-f.foot);hi=Math.max(hi,i-x-f.foot+1);}
  assert.deepEqual([lo,hi],f.span);
  const z=exteriorEntryPreparedScale;
  assert.ok(cottageEntryCrossClear(cottagePass,cottagePassOpen,{left:lo*z,right:hi*z}));
  assert.ok((hi-lo)*z>54&&(hi-lo)*z<58.5);
  assert.equal(f.heading,5);
 }
 const {left,right}=cottageEntryGap(cottagePassOpen);
 assert.ok(heroExteriorEntry.frames[19].span[1]-heroExteriorEntry.frames[19].span[0]>right-left);
});
