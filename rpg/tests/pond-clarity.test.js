import test from 'node:test';
import assert from 'node:assert/strict';
import {inPond} from '../target-ground.js';
import {fishPose} from '../target-pond-fish.js';
import {lilyPieces,lilyPose} from '../target-surface-life.js';
import {pondClarityMask,oldLilyGlaze} from '../target-pond-clarity.js';

test('the stone bed never replaces original bank; the bare lotus backing removes old plant pixels',()=>{
 for(const [x,y] of [[8,545],[245,597],[390,730],[417,785]]){
  assert.equal(pondClarityMask(x,y),0,`${x},${y}`);
 }
 for(let y=550;y<941;y+=7)for(let x=0;x<450;x+=7)if(!inPond(x,y))assert.equal(pondClarityMask(x,y),0);
 assert.ok(pondClarityMask(244,820)>.85);
 assert.equal(oldLilyGlaze(90,738),1);
 assert.equal(oldLilyGlaze(126,830),1);
});
test('initial fish can be read as separate silhouettes outside the foreground pads',()=>{
 const a=fishPose(980,0),b=fishPose(980,1);
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>42);
 assert.ok(a.x>161&&b.x>161);
});

test('separate authored leaf sprites are still at rest and buoyant independently without tap coupling',()=>{
 const constPose={dx:0,dy:0,angle:0,tilt:1};
 assert.equal(lilyPieces.length,16);
 assert.deepEqual(lilyPose(0,1,2),constPose);
 assert.notDeepEqual(lilyPose(2600,.31,2),lilyPose(2600,.31,3));
 assert.notDeepEqual(lilyPose(2600,.31,5),lilyPose(2850,.31,5));
 assert.equal(new Set(lilyPieces.map(p=>p.id)).size,16);
});

test('water painter ignores legacy tap input and does not emit anchored rings',async()=>{
 const {createPondWaves}=await import('../target-pond-waves.js');
 const calls=[],canvas=new Proxy({},{get:(_,fn)=>()=>calls.push(fn),set:()=>true});
 const w=createPondWaves(),tap={x:100,y:800,at:1000};
 w.paint(canvas,{elapsed:2000,now:1300,taps:[tap],ambient:false});
 assert.deepEqual(calls,['save','restore']);
 w.paint(canvas,{elapsed:2221,ambient:true});
 assert.ok(calls.includes('lineTo'));
 assert.ok(!calls.includes('closePath')&&!calls.includes('ellipse')&&!calls.includes('arc'));
});
