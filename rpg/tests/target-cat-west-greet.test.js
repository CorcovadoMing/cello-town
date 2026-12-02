import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {catWestGreet} from '../target-cat-west-greet-art.js';
import {catWestGreetPose} from '../target-cat-west-greet.js';

test('the actual nearby other actor must face the cat and be visible to receive a grounded upward look',()=>{
 const hero={x:600,y:606},cat={x:669,y:619,heading:6},see=()=>true;
 const notice={action:'notice',heading:2,phase:'look'};
 const active=(frame,intent={})=>catWestGreetPose({...notice,frame,...intent},hero,cat,see);
 assert.equal(active(1),null);
 assert.deepEqual([2,3,4,5,6,7,8,9].map(i=>active(i)?.cel),[1,2,3,4,4,3,2,1]);
 assert.equal(active(8,{phase:'release'})?.cel,2);
 assert.equal(active(3,{phase:'return'}),null);
 assert.equal(catWestGreetPose({...notice,frame:4},hero,cat,()=>false),null);
 assert.equal(catWestGreetPose({...notice,frame:4},{x:610,y:700},cat,see),null);
 assert.equal(catWestGreetPose({...notice,frame:4},hero,{...cat,walking:true},see),null);
 assert.equal(catWestGreetPose({...notice,frame:4},hero,{...cat,body:{action:'lick'}},see),null);
});

test('the cat keeps the original neutral, tails and opaque support row in every authored pose',()=>{
 const source=n=>decodePng(fs.readFileSync(new URL('../../art/next/source/actors/'+n+'.png',import.meta.url)));
 const original=source('cat-walk-authored'),atlas=source('cat-west-greet');
 const pixel=(o,x,y)=>o.pixels.subarray((o.width*y+x)*4,(o.width*y+x+1)*4);
 for(let y=0;y<51;y++)for(let x=0;x<60;x++)assert.deepEqual(pixel(atlas,x+3,y),pixel(original,x+470,y+15));
 for(let i=1;i<5;i++){
  const [left]=catWestGreet.frames[i].rect;let changes=0;
  for(let y=0;y<51;y++)for(let x=0;x<66;x++){
   const p=pixel(atlas,left+x,y),base=pixel(atlas,x,y);
   if(!p.equals(base)){assert.ok(y<41&&x<41);changes++;}
  }
  assert.ok(changes>80);
 }
});
