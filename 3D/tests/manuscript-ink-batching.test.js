import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import * as T from 'three';

test('manuscript indexed ink joins only identical materials and shadow flags, preserving SVG pieces',()=>{
 const source=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const a=source.indexOf("if(!software){\n const ink=manuscript.children");
 const b=source.indexOf('const manuscriptProjection=',a);
 assert.ok(a>=0&&b>a);
 const code=source.slice(a,b);
 const make=software=>{
  const manuscript=new T.Group(),mat=new T.MeshBasicMaterial(),sheet=new T.Mesh(new T.PlaneGeometry(),mat);
  manuscript.add(sheet);
  const p0=new T.Mesh(new T.BoxGeometry(),mat),p1=new T.Mesh(new T.BoxGeometry(),mat),p2=new T.Mesh(new T.BoxGeometry(),mat);
  p0.position.x=-2;p1.position.x=3;p0.castShadow=p1.castShadow=true;p2.castShadow=false;
  manuscript.add(p0,p1,p2);
  runInNewContext(code,{software,manuscript,oldSheet:sheet,T});
  return {sheet,p0,p1,p2,children:manuscript.children};
 };
 const svg=make(true);assert.deepEqual(svg.children,[svg.sheet,svg.p0,svg.p1,svg.p2]);
 const webgl=make(false);assert.equal(webgl.children.length,3);assert.equal(webgl.children[0],webgl.sheet);
 const merged=webgl.children.find(o=>o!==webgl.sheet&&o.castShadow);
 assert.equal(merged.geometry.index.count,webgl.p0.geometry.index.count+webgl.p1.geometry.index.count);
 assert.equal(merged.geometry.boundingBox.min.x,-2.5);
 assert.equal(merged.geometry.boundingBox.max.x,3.5);
 assert.equal(merged.material,webgl.p0.material);
 assert.equal(webgl.children.filter(o=>o!==webgl.sheet&&!o.castShadow).length,1);
});
