import assert from 'node:assert/strict';
import test from 'node:test';
import {makeEdgeFeather} from '../target-reference-light.js';

test('the reflection mask feathers the shore but not the frame boundaries',()=>{
 class StubPath { vertices=[]; moveTo(...p){this.vertices.push(p);} lineTo(...p){this.vertices.push(p);} }
 const old=globalThis.Path2D;globalThis.Path2D=StubPath;
 const seen=[];
 const ctx={save(){},translate(){},fill(clip){seen.push(clip);},stroke(p){seen.push(p);},restore(){}};
 try{
  const clip=new StubPath(),points=[[0,555],[120,599],[180,715],[135,941],[0,941]];
  const result=makeEdgeFeather((width,height)=>({width,height,getContext:()=>ctx}),clip,points);
  assert.equal(seen[0],clip);
  assert.deepEqual(seen[1].vertices,points.slice(0,-1));
  assert.equal(seen[1],seen[2]);
  assert.equal(result.width,442);
 }finally{globalThis.Path2D=old;}
});
