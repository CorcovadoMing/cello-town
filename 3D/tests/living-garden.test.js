import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('earned plants and garden visitors use native curved meshes in world space',async()=>{
 const T=await import('../vendor/three.module.js');
 const {makeGardenLifeMesh}=await import('../../rpg/town-verge.js');
 const {FLOWERS}=await import('../../rpg/model.js');
 const garden=makeGardenLifeMesh(T,new T.Scene(),960,560);
 const plants=FLOWERS.map((f,species)=>({...f,species,x:750+species*18,y:435+species*10}));
 for(const [i,kind] of ['butterfly','bee','bird'].entries()){
  garden.sync(plants,{kind,x:780,y:430,dir:1,wing:.6},1000,'sun',true);
  const drawn=garden.group.children.filter(x=>x.visible);
  assert.equal(drawn.length,7);
  const shape=drawn.at(-1);assert.equal(shape.name,'garden-visitor-'+kind);
  assert.deepEqual(shape.position.toArray(),[300,29.252,175]);
  assert.equal(shape.children.length,3);
  const trees=drawn.filter(o=>o.isMesh);
  assert.equal(trees.length,6);
  assert.ok(trees.every(o=>o.geometry.attributes.position.count>300&&o.material.vertexColors));
 }
 garden.sync([],null,5000,'rain',true);
 assert.equal(garden.group.children.filter(o=>o.visible).length,0);
 const src=readFileSync(new URL('../../rpg/app.js',import.meta.url),'utf8');
 const web=src.slice(src.indexOf('function drawWebGLTown'),src.indexOf('function draw(t)'));
 assert.match(web,/v.gardenLife\(/);
 assert.doesNotMatch(web,/sprite\('(?:visitor|bloom)/);
});
