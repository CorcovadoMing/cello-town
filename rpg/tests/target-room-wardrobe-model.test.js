import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,roomDepthShapes,roomObjects} from '../target-room.js';
import {makeWardrobe,wardrobeAt,wardrobeParts} from '../target-room-wardrobe-model.js';
test('the wardrobe consists of separate angled doors, wicker, floor returns and cornices',()=>{
 assert.equal(roomDepthShapes(roomObjects.find(o=>o.id==='wardrobe')).length,9);
 assert.ok(new Set(wardrobeParts.map(p=>p.depth)).size>=8);
 assert.equal(roomAt(409,430)?.id,'wardrobe');
 assert.equal(roomAt(348,138)?.id,'wardrobe');
 assert.equal(roomAt(327,578)?.id,'door-flowers');
 assert.equal(roomAt(568,425)?.id,'mirror');
 assert.equal(wardrobeAt(510,653),false);
});
test('walking in front of the right corner leaves the right-hand bay and angled plinth behind',()=>{
 const plate={},w=[];
 const model=makeWardrobe(plate,(width,height)=>({width,height,getContext:()=>({
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(src){assert.equal(src,plate);},
 })}));
 const g={drawImage(img){assert.notEqual(img,plate);w.push(img);}};
 model.paintOver(g,{x:452,y:680});assert.equal(w.length,2);
 w.length=0;model.paintOver(g,{x:494,y:635});assert.ok(w.length>2);
 w.length=0;model.paintOver(g,{x:452,y:701});assert.equal(w.length,0);
});
