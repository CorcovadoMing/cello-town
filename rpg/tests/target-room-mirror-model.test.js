import test from 'node:test';
import assert from 'node:assert/strict';
import {createRoomNavigation,roomAt,roomDepthShapes,roomObjects} from '../target-room.js';
import {mirrorGlass} from '../target-room-optics.js?v=221-strap-anchor';
import {roomMirrorFootprint,roomMirrorParts,roomMirrorAt,mirrorPaneDepth,makeRoomMirrorModel} from '../target-room-mirror-model.js';

test('glass and planted supports retain separate parts and their native optical coordinates',()=>{
 const pane=roomMirrorParts.find(p=>p.id==='silvered-pane');
 assert.deepEqual(pane.outline,mirrorGlass.map(([x,y])=>({x,y})));
 assert.ok(roomMirrorParts.some(p=>p.depth<mirrorPaneDepth)&&roomMirrorParts.some(p=>p.depth>mirrorPaneDepth));
 assert.equal(roomDepthShapes(roomObjects.find(o=>o.id==='mirror')).length,10);
 for(const p of [[568,425],[525,400],[550,563],[627,545]])assert.equal(roomAt(...p)?.id,'mirror');
 assert.equal(roomAt(600,300)?.id,'shelf');
 assert.notEqual(roomAt(404,428)?.id,'mirror');
});
test('space next to the carved crown and through the leaning frame is not mirror glass',()=>{
 for(const p of [[569,265],[536,488]])assert.equal(roomMirrorAt(...p),false);
 assert.notEqual(roomAt(569,265)?.id,'mirror');
});
test('model caches only registered texture per member and does not repaint from in front',()=>{
 const plate={},buffers=[];
 const model=makeRoomMirrorModel(plate,(w,h)=>({w,h,getContext:()=>({
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(src){assert.equal(src,plate);buffers.push([w,h]);},
 })}));
 assert.equal(buffers.length,10);
 const visible=[];const g={drawImage(img){assert.notEqual(img,plate);visible.push(img);}};
 model.paintOver(g,{x:575,y:558});assert.ok(visible.length>0&&visible.length<10);
 visible.length=0;model.paintOver(g,{x:575,y:580});assert.equal(visible.length,0);
});


test('solid mirror skid ends and rail do not claim exposed floor in front of the diagonal base',()=>{
 const n=createRoomNavigation();
 assert.deepEqual(roomObjects.find(o=>o.id==='mirror').foot,roomMirrorFootprint);
 for(const [x,y] of [[551,569],[625,546],[584,536],[564,546]]){
  assert.equal(n.isWalkable(x,y),false);
  assert.equal(roomAt(x,y)?.id,'mirror');
 }
 assert.equal(n.isWalkable(588,550),false,'keep a real standing volume in front of the rail');
 for(const [x,y] of [[575,581],[590,573],[590,584],[600,565]]){
  assert.equal(n.isWalkable(x,y),true);
  assert.equal(roomAt(x,y),undefined);
  for(const origin of [{x:470,y:738},{x:706,y:632}])assert.deepEqual(n.findPath(origin,{x,y}).at(-1),{x,y});
 }
});
