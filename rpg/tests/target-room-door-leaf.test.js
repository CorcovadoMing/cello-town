import test from 'node:test';
import assert from 'node:assert/strict';
import {roomAt,createRoomNavigation} from '../target-room.js';
import {roomDoorLeafParts,doorLeafDepthAt,makeRoomDoorLeaf} from '../target-room-door-leaf.js';
test('the oak leaf projects continuously from the nearer free toe to the recessed hinge',()=>{
 assert.equal(roomDoorLeafParts.length,5);
 assert.equal(doorLeafDepthAt(119),869);
 assert.ok(doorLeafDepthAt(205)<825);
 assert.ok(doorLeafDepthAt(156)>849);
 const nav=createRoomNavigation();
 assert.equal(roomAt(97,741)?.id,'exit');
 assert.equal(roomAt(205,825),undefined);
 assert.ok(nav.isWalkable(205,825));
 assert.ok(!nav.isWalkable(148,845));
});
test('cached wood depth shrinks continuously in front of the recessed ironwork',()=>{
 const draws=[],plate={};
 const door=makeRoomDoorLeaf(plate,(w,h)=>({w,h,getContext:()=>({
  beginPath(){},moveTo(){},lineTo(){},closePath(){},clip(){},drawImage(img){assert.equal(img,plate);},
 })}));
 const g={drawImage(src,fromX,fromY,w,h,x,y){assert.notEqual(src,plate);draws.push({x,w});}};
 door.paintOver(g,{x:205,y:825});assert.equal(draws.length,3);const first=draws[0];
 draws.length=0;door.paintOver(g,{x:201,y:849});
 assert.ok(first.w>draws[0].w+10);
 draws.length=0;door.paintOver(g,{x:172,y:876});assert.equal(draws.length,0);
});

test('fixed masonry foreground follows physical hinge depth, not the moving face',async()=>{
 const {roomDoorJambForegroundX,projectRoomOakPoint}=await import('../target-room-door-leaf.js');
 const samples=Array.from({length:726},(_,i)=>i/1000);
 const x=samples.map(roomDoorJambForegroundX);
 assert.ok(x[0]<65 && x.at(-1)>203 && x.at(-1)<206);
 assert.ok(Math.max(...x.slice(1).map((v,i)=>Math.abs(v-x[i])))<5);
 for(const p of samples)assert.deepEqual(projectRoomOakPoint(206,430,p),{x:206,foot:755,scale:1,base:-513,y:430});
});
test('sill daylight releases continuously without flattening open door thickness',async()=>{
 const {roomDoorSillShade}=await import('../target-room-door-leaf.js');
 const shade=Array.from({length:726},(_,i)=>roomDoorSillShade(i/1000));
 assert.equal(shade[0],1);
 assert.equal(shade[1],1);
 assert.equal(shade.at(-1),0);
 assert.ok(shade.slice(1).every((v,i)=>v<=shade[i]));
 assert.ok(Math.max(...shade.slice(1).map((v,i)=>Math.abs(v-shade[i])))<.01);
});

test('moving crown is the same continuous cut as the oak face',async()=>{
 const {roomOakCrownHeight:x}=await import('../target-room-door-leaf.js');
 for(const [u,v] of [[62,368],[111,250],[195,314]])assert.ok(Math.abs(x(u)-v)<.006);
 assert.ok(x(63)<354&&x(63)>320);
 for(const u of [111,195])assert.ok(Math.abs(x(u-.001)-x(u+.001))<.025);
 assert.ok(x(130)<x(160));assert.ok(x(203)>x(201));
});
