import test from 'node:test';
import assert from 'node:assert/strict';
import {oakLeafPose,oakSprayPose} from '../target-batch-oak.js';
import {steadiedAlpha} from '../target-edge-deformation.js';
import {interiorCanopyMatte} from '../target-canopy-coverage.js';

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
