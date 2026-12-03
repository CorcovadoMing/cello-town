import test from 'node:test';import assert from 'node:assert/strict';
import {projectDoorEdge} from '../target-door-projection.js';
import {exteriorEntryGrip,exteriorEntryGrips,exteriorEntryGripWorld,exteriorEntryRoot,exteriorEntryPreparedScale,exteriorEntryTarget,exteriorEntryPushKeys,exteriorEntryCel} from '../target-exterior-entry-reach.js';
test('both northwest palms follow a physical point on the oak, with no camera dependence',()=>{
 assert.deepEqual(exteriorEntryGrip(0),exteriorEntryGripWorld);
 const points=exteriorEntryPushKeys.map(exteriorEntryGrip);
 assert.ok(points.every((p,i)=>!i||(p.x<points[i-1].x&&p.y<points[i-1].y)));
 const a=points.at(-1);assert.ok(a.x<1281&&a.y<352);
 assert.deepEqual(exteriorEntryGrips(0),[{x:1286,y:354},{x:1296,y:372}]);
 const t=exteriorEntryTarget(.36);
 assert.ok(Math.abs(t.x*exteriorEntryPreparedScale+exteriorEntryRoot.x-a.x)<1e-8);
});
test('prep, braced push, release and squeeze use separate native whole pose keys',()=>{
 assert.equal(exteriorEntryCel('approach',.8,0),-1);assert.equal(exteriorEntryCel('prep',0,0),0);
 assert.equal(exteriorEntryCel('prep',1,0),3);
 assert.deepEqual(exteriorEntryPushKeys.map(p=>exteriorEntryCel('push',.4,p)),[3,4,5,6,7,8,9,10,11]);
 assert.equal(exteriorEntryCel('release',.28,.36),13);
 assert.equal(exteriorEntryCel('release',1,.36),-1);assert.equal(exteriorEntryCel('squeeze',1,.72),17);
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
  assert.ok(Math.hypot(f.palms[0][0]-f.palms[1][0],f.palms[0][1]-f.palms[1][1])>14.8);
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
  // The registered root is between two boots, not a pixel in either sole.
  // Track opaque floor contact near the same planted toe and heel.
  const boot=(from,to,row)=>Array.from({length:to-from+1},(_,j)=>sheet.pixels[(sheet.width*(sy+h+row)+sx+f.foot+from+j)*4+3]).filter(a=>a>244).length;
  assert.equal(boot(-24,-10,-4),15);
  assert.ok(boot(-24,-10,-3)>=13);
  assert.equal(boot(11,20,-5),10);
  assert.equal(boot(-4,0,-5),0);
 });
 const standing=JSON.parse(fs.readFileSync(new URL('../../art/next/source/actors/hero-walk-remade.json',import.meta.url)))[5],original=decodePng(read('hero-walk-remade'));
 const [ox,oy,w,h]=standing.rect,[sx,sy,,sh]=heroExteriorEntry.frames[0].rect,dx=heroExteriorEntry.frames[0].foot-standing.foot;
 for(let row=0;row<h;row++){
  const a=(original.width*(oy+row)+ox)*4,b=(sheet.width*(sy+sh-h+row)+sx+dx)*4;
  assert.equal(original.pixels.subarray(a,a+w*4).compare(sheet.pixels.subarray(b,b+w*4)),0);
 }
});

import {cottageEntryCrossClear,cottagePass,cottagePassOpen,cottageEntryGap} from '../target-cottage-entry-action.js';
test('each whole painted natural case crosses without touching; the former slot is physically too narrow',()=>{
 const sheet=decodePng(fs.readFileSync(new URL('../../art/next/source/actors/hero-exterior-entry.png',import.meta.url)));
 for(const f of heroExteriorEntry.frames.slice(21,25)){
  const [x,y,w,h]=f.rect;let lo=Infinity,hi=-Infinity;
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(sheet.pixels[(j*sheet.width+i)*4+3]>48){lo=Math.min(lo,i-x-f.foot);hi=Math.max(hi,i-x-f.foot);}
  assert.deepEqual([lo,hi],f.span);
  const z=exteriorEntryPreparedScale;
  assert.ok(cottageEntryCrossClear(cottagePass,cottagePassOpen,{left:lo*z,right:hi*z}));
  assert.ok((hi-lo)*z>65&&(hi-lo)*z<69);
  const g=cottageEntryGap(cottagePassOpen);
  assert.ok(cottagePass.x+lo*z-g.left>2);
  assert.ok(g.right-cottagePass.x-hi*z>1.4);
  assert.equal(f.heading,5);
 }
 for(const f of heroExteriorEntry.frames.slice(21,25))
  assert.ok(!cottageEntryCrossClear(cottagePass,.568,{left:f.span[0]*exteriorEntryPreparedScale,right:f.span[1]*exteriorEntryPreparedScale}));
});

test('the planted turn moves through four whole shapes instead of snapping to the crossing pose',()=>{
 const trace=[.12,.35,.60,.88].map(q=>exteriorEntryCel('twist',q,cottagePassOpen));
 assert.deepEqual(trace,[19,18,20,21]);
 assert.equal(exteriorEntryCel('sidestep',0,cottagePassOpen),trace.at(-1));
 const widths=trace.map(i=>heroExteriorEntry.frames[i].span).map(([l,r])=>r-l);
 assert.ok(widths[0]>85&&widths[1]>85&&widths[2]>70&&widths[3]>60);
 assert.ok(Math.max(...widths.slice(1).map((w,i)=>Math.abs(w-widths[i])))<=17);
});

test('the softer push uses distinct whole-body brace, mid-load and pressure cels without moving the plant root',()=>{
 const poses=heroExteriorEntry.frames,sheet=decodePng(Buffer.from(heroExteriorEntry.source.split(',')[1],'base64'));
 function opaqueRun(i,y){
  const [sx,sy,w,h]=poses[i].rect,foot=poses[i].foot;
  return Array.from({length:w},(_,x)=>x-foot).filter(x=>x<0&&sheet.pixels[((sy+h+y)*sheet.width+sx+x+foot)*4+3]>244);
 }
 const fronts=[3,7,9].map(i=>opaqueRun(i,-4));
 assert.ok(fronts.every(xs=>xs.includes(-24)&&xs.includes(-10)));
 const midpoint=xs=>(xs[0]+xs.at(-1))/2;
 for(let i=1;i<fronts.length;i++)
  assert.ok(Math.abs(midpoint(fronts[i])-midpoint(fronts[i-1]))<5);
 const region=i=>{
  const [x,y,w,h]=poses[i].rect;
  return Buffer.concat(Array.from({length:42},(_,k)=>sheet.pixels.subarray(((y+78+k)*sheet.width+x)*4,((y+78+k)*sheet.width+x+105)*4)));
 };
 assert.ok(!region(1).equals(region(2))&&!region(2).equals(region(3)));
 assert.ok(!region(3).equals(region(7))&&!region(7).equals(region(9)));
});
