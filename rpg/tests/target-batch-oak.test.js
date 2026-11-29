import test from 'node:test';
import assert from 'node:assert/strict';
import {makeBatchOak,oakLeafPose,oakRoot,oakSprayPose} from '../target-batch-oak.js';

const recorder=id=>{
 const log=[];
 const gradient={addColorStop(){}};
 const methods={getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4).fill(255)}},createRadialGradient(){return gradient}};
 const context=new Proxy(methods,{get:(target,k)=>target[k]??((...args)=>log.push([k,...args])),set:(target,k,v)=>{log.push([k,v]);return true}});
 return {id,log,context};
};
function setup(){
 const channels=[];
 function buffer(width,height){
  const src=recorder(channels.length);channels.push(src);
  return {width,height,id:src.id,getContext:()=>src.context};
 }
 const sprite=id=>({id,width:16,height:12}),trunk=sprite('trunk');
 const oak=makeBatchOak({trunk,spray:sprite('spray'),leaf:sprite('leaf'),buffer});
 return {oak,channels};
}
test('woody base stays anchored while branch and leaf samples vary independently',()=>{
 const {oak,channels}=setup();
 const scene=recorder('scene');
 oak.paint(scene.context,0);oak.paint(scene.context,500);
 const wood=scene.log.filter(x=>x[0]==='drawImage'&&x[1].id==='trunk');
 assert.equal(wood.length,2);
 assert.deepEqual(wood[0].slice(2),wood[1].slice(2));
 assert.equal(wood[0][7]+wood[0][9],oakRoot.y);
 assert.equal(channels[3].log.filter(x=>x[0]==='drawImage'&&x[1].id==='spray').length,oak.sprayCount*2);
 assert.equal(channels[3].log.filter(x=>x[0]==='drawImage'&&(x[1].id==='leaf'||x[1].id>=5)).length,oak.leafCount*2);
 assert.notDeepEqual(oakSprayPose(500,0),oakSprayPose(500,1));
 assert.notDeepEqual(oakLeafPose(500,0,0),oakLeafPose(500,0,1));
 assert.deepEqual(oakSprayPose(0,1),{angle:0,x:0,y:0});
 assert.deepEqual(oakLeafPose(0,1,2),{rotation:0,scale:1});
});
test('shadow and visible canopy use one shared pose sample per time',()=>{
 const {oak,channels}=setup(),scene=recorder('scene');
 oak.paintShadow(scene.context,1200);oak.paint(scene.context,1200);
 const sprites=()=>channels[3].log.filter(x=>x[0]==='drawImage').length;
 assert.equal(sprites(),oak.sprayCount+oak.leafCount);
 const dark=channels[4].log.find(x=>x[0]==='drawImage');
 assert.equal(dark[1].id,3);
 assert.ok(scene.log.some(x=>x[0]==='drawImage'&&x[1].id===4));
 oak.paintShadow(scene.context,1201);
 assert.equal(sprites(),2*(oak.sprayCount+oak.leafCount));
});
test('matched branch render keeps left and right source sprites, not a mirror of one',()=>{
 const channels=[];
 const buffer=(width,height)=>{
  const src=recorder(channels.length);channels.push(src);
  return {width,height,id:src.id,getContext:()=>src.context};
 };
 const sprite=id=>({id,width:32,height:24});
 const oak=makeBatchOak({
  trunk:sprite('trunk'),spray:sprite('left'),sprayRight:sprite('right'),leaf:sprite('leaf'),buffer,
  sprayLeftAnchor:[25,22],sprayRightAnchor:[6,20]
 });
 const scene=recorder('scene');
 oak.paintShadow(scene.context,0);oak.paint(scene.context,0);
 const paint=channels[4].log;
 const branches=paint.filter(x=>x[0]==='drawImage'&&['left','right'].includes(x[1].id));
 assert.equal(branches.length,oak.sprayCount);
 const l=branches.find(x=>x[1].id==='left'),r=branches.find(x=>x[1].id==='right');
 assert.ok(l&&r);
 assert.ok(l[6]<-l[8]*.7&&r[6]>-r[8]*.3);
 assert.equal(oak.root.y,438);
});
