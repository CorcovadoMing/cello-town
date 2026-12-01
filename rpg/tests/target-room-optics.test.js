import test from 'node:test';
import assert from 'node:assert/strict';
import {mirrorProjection,pointInMirror,roomDust} from '../target-room-optics.js';
const projection=(x,y,heading=5,w=91,h=151)=>mirrorProjection({x,y,heading},w,h,1.1);
test('the plane admits the mirror sightline, not spawning position or remote instrument space',()=>{
 assert.ok(projection(604,601));assert.ok(projection(667,668));
 assert.equal(projection(384,783),null);assert.equal(projection(950,610),null);
 assert.equal(projection(585,510),null);
 assert.ok(projection(643,663,2,44,50)); // calico
});
test('projection traverses the glass continuously and models changing facing and scale',()=>{
 const a=projection(604,601),b=projection(624,601);
 assert.ok(b.x-a.x>0&&b.x-a.x<30);assert.ok(pointInMirror(a.x,a.y-13));
 assert.ok(a.h>projection(667,668).h);
 assert.notEqual(a.heading,projection(604,601,1).heading);
 assert.equal(pointInMirror(611,505),false);
 assert.equal(pointInMirror(514,399),false);
});
test('the warm shafts carry deterministic sparse dust whose centers stay indoors',()=>{
 const a=roomDust(0),b=roomDust(2000);
 assert.equal(a.length,38);assert.deepEqual(a,roomDust(0));assert.notDeepEqual(a,b);
 for(const q of [...a,...b])assert.ok(q.x>800&&q.x<1668&&q.y>250&&q.y<746&&q.alpha>=0&&q.alpha<.65);
});

test('room registered pose shares the same two-band crown and sole geometry for tint',async()=>{
 const {paintRoomPose}=await import('../target-room-optics.js');
 const calls=[],ctx={drawImage(...args){calls.push(args);}};
 const base={sheet:'atlas',rect:[20,30,110,180],foot:54},correction={x:2,y:-3,lower:4};
 paintRoomPose(ctx,base,correction);
 paintRoomPose(ctx,base,correction,'tinted',[0,0,110,180]);
 assert.deepEqual(calls,[
  ['atlas',20,30,110,110,-52,-183,110,110],
  ['atlas',20,140,110,70,-52,-73,110,74],
  ['tinted',0,0,110,110,-52,-183,110,110],
  ['tinted',0,110,110,70,-52,-73,110,74],
 ]);
});
