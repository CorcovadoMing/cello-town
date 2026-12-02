import test from 'node:test';
import assert from 'node:assert/strict';
import {musicChairAt,musicChairFrontAt,musicChairParts,makeMusicChair} from '../target-room-chair.js';
import {roomAt,createRoomNavigation} from '../target-room.js';

test('chair has individually modeled upholstery, slats and legs with positive depth and single native projection',()=>{
 const ids=new Set(musicChairParts.map(p=>p.id));
 assert.equal(ids.size,musicChairParts.length);
 assert.ok(ids.has('seat-upholstery-and-apron')&&ids.has('carved-splat')&&ids.has('cross-stretcher'));
 assert.ok(musicChairParts.every(p=>p.outline.length>=5&&p.depth>=674&&p.depth<=725));
 assert.equal(roomAt(1184,590)?.id,'music-chair');
 assert.equal(roomAt(1102,502)?.id,'music-chair');
 assert.equal(roomAt(1307,487)?.id,'stand');
});
test('background openings never become foreground members or false chair hits',()=>{
 for(const p of [[1151,521],[1207,635],[1230,698]]){
  assert.equal(musicChairAt(...p),false);
  assert.equal(musicChairFrontAt(...p,630),false);
  assert.notEqual(roomAt(...p)?.id,'music-chair');
 }
 assert.equal(musicChairFrontAt(1159,718,708),true);
 assert.equal(musicChairFrontAt(1159,718,728),false);
 assert.equal(musicChairFrontAt(1118,647,690),true);
 assert.equal(musicChairFrontAt(1118,647,703),false);
});
test('path clearance remains independent of the projected slat gaps',()=>{
 const nav=createRoomNavigation();
 assert.ok(nav.findPath({x:1040,y:682},{x:1294,y:757}).length>0);
 assert.ok(nav.findPath({x:1294,y:757},{x:1040,y:682}).length>0);
});
test('each textured chair member has a separate alpha canvas; paint emits no plate or empty rectangles',()=>{
 const plate={},clips=[],paint=[];
 const model=makeMusicChair(plate,(w,h)=>({w,h,getContext(){return {
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){clips.push([w,h]);},drawImage(source){assert.equal(source,plate);},
 };}}));
 assert.equal(clips.length,musicChairParts.length);
 const g={drawImage(a,x,y){assert.notEqual(a,plate);paint.push([a,x,y]);}};
 model.paintOver(g,{x:1159,y:704});
 assert.ok(paint.length>0&&paint.length<musicChairParts.length);
 paint.length=0;model.paintOver(g,{x:1159,y:726});assert.equal(paint.length,0);
});
