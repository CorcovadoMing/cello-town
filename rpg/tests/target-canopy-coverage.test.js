import test from 'node:test';
import assert from 'node:assert/strict';
import {oakLeafPose,oakSprayPose} from '../target-batch-oak.js';
import {steadiedAlpha} from '../target-edge-deformation.js';
import {interiorCanopyMatte} from '../target-canopy-coverage.js';
import {createCanopyGust} from '../target-canopy-gust.js';

test('motion enters smoothly from rest rather than jumping on the first tick',()=>{
 for(let i=0;i<50;i++){
  const s=oakSprayPose(1,i),l=oakLeafPose(1,i,1);
  assert.ok(Math.abs(s.angle)+Math.abs(s.x)+Math.abs(s.y)<1e-5);
  assert.ok(Math.abs(l.rotation)+Math.abs(1-l.scale)<1e-5);
 }
 assert.notDeepEqual(oakSprayPose(1500,2),oakSprayPose(2500,2));
});

test('only enclosed interior pinholes and lost painted leaf coverage get support',()=>{
 const w=14,h=12,p=new Uint8ClampedArray(w*h*4),at=(x,y)=>4*(y*w+x);
 for(let y=2;y<10;y++)for(let x=2;x<12;x++)p.set([104,126,73,255],at(x,y));
 for(let y=4;y<9;y++)for(let x=7;x<12;x++)p[at(x,y)+3]=0;
 p[at(4,4)+3]=0;
 const fill=interiorCanopyMatte(p,w,h);
 assert.deepEqual(Array.from(fill.slice(at(4,4),at(4,4)+4)),[104,126,73,229]);
 assert.equal(fill[at(8,5)+3],0);
 assert.equal(fill[at(10,6)+3],0);
 assert.equal(fill[at(1,4)+3],0);
 assert.ok(Math.abs(steadiedAlpha(true,230,0)-73.6)<1e-10);
 assert.equal(steadiedAlpha(true,230,150),0);
 assert.equal(steadiedAlpha(true,0,0),0);
 assert.equal(steadiedAlpha(false,230,0),0);
});

test('the shared woodland broad gust moves whole crown regions while branch seats stay anchored',async()=>{
 const {canopyWindPose,createCanopyGust}=await import('../target-canopy-gust.js');
 const reach=(side,x,y)=>Math.max(...Array.from({length:45},(_,i)=>Math.hypot(...canopyWindPose(1000+i*80,side,x,y))));
 for(const [side,witnesses,pin] of [['left',[[82,72],[290,25],[455,56],[618,121]],[286,190]],['right',[[1546,360],[1590,250],[1614,464]],[1654,335]]]){
  for(const [x,y] of witnesses)assert.ok(reach(side,x,y)>1.30&&reach(side,x,y)<4.05);
  assert.ok(reach(side,...pin)<.5);
  assert.deepEqual(canopyWindPose(0,side,...witnesses[0]).map(v=>v+0),[0,0]);
 }
 const w=36,h=24,rgba=new Uint8ClampedArray(w*h*4),dist=(x,y)=>4*(y*w+x);
 for(let y=5;y<20;y++)for(let x=7;x<30;x++)if(x<12||x>22)rgba.set([69+x,96+y,37,255],dist(x,y));
 const frame=new Uint8ClampedArray(rgba.length),pose=createCanopyGust({rgba,w,h,x:5,y:5,side:'left'});
 pose(frame,0);assert.deepEqual(frame,rgba);
 pose(frame,1650);assert.notDeepEqual(frame,rgba);
 for(let i=3;i<frame.length;i+=4)if(rgba[i]>=170)assert.ok(frame[i]>=134);
 assert.equal(frame[dist(18,10)+3],0,'real branch gaps stay open');
});

test('sparse canopy tips reach intermediate and diagonal bilinear taps',()=>{
 const w=25,h=15,rgba=new Uint8ClampedArray(w*h*4);
 rgba.set([35,88,49,255],(6*w+11)*4);
 const gust=createCanopyGust({rgba,w,h,x:470,y:131,side:'left'});
 const out=new Uint8ClampedArray(rgba.length);
 assert.deepEqual(gust(out,0),rgba);
 gust(out,1230);
 assert.ok(out[(6*w+12)*4+3]>150,'moving leaf lands between original eligibility probes');
 assert.ok(out[(7*w+12)*4+3]>10,'diagonal subpixel coverage is not clipped');
 assert.equal(out[(6*w+17)*4+3],0,'must not expand outside the sample footprint');
});

test('dedicated wind raster buffer remains byte exact across phases, reset and replacement',()=>{
 const w=37,h=23,rgba=new Uint8ClampedArray(w*h*4);let n=613;
 for(let i=0;i<rgba.length;i++){n=(Math.imul(n,1664525)+1013904223)>>>0;rgba[i]=i%4===3&&i%17<7?0:n>>>24;}
 for(const side of ['left','right']){
  const options={rgba,w,h,x:side==='left'?170:1520,y:244,side};
  const stock=createCanopyGust(options),trial=createCanopyGust({...options,reuseOutput:true});
  const full=new Uint8ClampedArray(rgba.length);
  let reused=new Uint8ClampedArray(rgba.length);
  for(const t of [0,1,50,320,911,1177,5400,0,883,7600,67,12012]){
   if(t===5400||t===883)reused=new Uint8ClampedArray(rgba.length).fill(193);
   assert.deepEqual(trial(reused,t),stock(full,t),`side=${side}, ms=${t}`);
  }
 }
});
