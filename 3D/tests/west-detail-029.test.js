import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../vendor/three.module.js';import {installWestRoomDetail,decoratePerformanceRoom} from '../room-polish.js';
test('full permanent west wall, rounded clock and mounted trailing plant persist without overlapping extensions',()=>{
 globalThis.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){}})})};
 const scene=new T.Scene(),wall=new T.Mesh(new T.BoxGeometry(.12,1.55,4.7),new T.MeshStandardMaterial());wall.name='side-wall-grounded';wall.position.set(-3.05,.79,0);scene.add(wall);
 const {group,clock,wall:high}=installWestRoomDetail(T,scene),dispose=decoratePerformanceRoom(T,scene);scene.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(high);assert.ok(Math.abs(bounds.min.y-.015)<1e-6);assert.ok(Math.abs(bounds.max.y-3.115)<1e-6);assert.ok(Math.abs(bounds.max.z-2.35)<1e-6);assert.ok(Math.abs(bounds.min.z+2.35)<1e-6);assert.equal(high.material,wall.material);
 const casing=new T.Box3().setFromObject(scene.getObjectByName('clock-round-wood-case'));assert.ok(Math.abs(casing.min.x-(-2.99))<1e-6);assert.ok(casing.min.y>1.9);assert.ok(casing.min.z>=bounds.min.z&&casing.max.z<=bounds.max.z);const uuid=clock.uuid;
 for(const amount of[0,.3,1,0]){dispose.updatePresentation(amount);scene.updateMatrixWorld(true);assert.ok(group.visible&&clock.visible);assert.equal(clock.uuid,uuid);if(amount>0)scene.getObjectByName('performance-wall-completion').traverse(m=>{if(!m.isMesh)return;const b=new T.Box3().setFromObject(m),overlapZ=Math.min(b.max.z,bounds.max.z)-Math.max(b.min.z,bounds.min.z),overlapY=Math.min(b.max.y,bounds.max.y)-Math.max(b.min.y,bounds.min.y);assert.ok(overlapZ<1e-6||overlapY<1e-6);});}
 const plant=scene.getObjectByName('west-wall-trailing-planter');assert.equal(plant.userData.wallMounted,true);const plantBounds=new T.Box3().setFromObject(plant);assert.ok(plantBounds.min.y>1.8);assert.ok(plantBounds.min.x>=-2.990001);assert.ok(plantBounds.max.x<-2.7);assert.ok(plantBounds.min.z>casing.max.z);assert.ok(Math.abs(wall.geometry.parameters.height-3.1)<1e-6);assert.equal(high,wall);assert.equal(wall.userData.fullPermanentWall,true);dispose();assert.equal(scene.getObjectByName('west-cottage-pendulum-clock').uuid,uuid);delete globalThis.document;
});

test('folded leaves remain eligible for the real mirror in three noninteractive mesh batches',()=>{
 const scene=new T.Scene(),wall=new T.Mesh(new T.BoxGeometry(.12,1.55,4.7),new T.MeshStandardMaterial());wall.name='side-wall-grounded';wall.position.set(-3.05,.79,0);scene.add(wall);
 const {plant}=installWestRoomDetail(T,scene);
 const leaves=plant.children.filter(p=>p.name.startsWith('wall-planter-folded-leaves-'));
 assert.equal(leaves.length,3);
 assert.equal(leaves.reduce((n,m)=>n+m.userData.leafCount,0),30);
 for(const m of leaves){
  const g=m.geometry;
  assert.ok(m.isMesh&&!m.isInstancedMesh&&m.material.vertexColors);
  assert.equal(g.attributes.position.count,g.attributes.color.count);
  assert.equal(g.attributes.position.count,m.userData.leafCount*63);
  assert.ok(g.attributes.normal.array.every(Number.isFinite));
  const values=g.attributes.color.array;
  assert.ok(values.some(x=>x<.8)&&values.some(x=>x>.95));
  const hits=[];new T.Raycaster().intersectObject(m,true,hits);assert.deepEqual(hits,[]);
 }
});
