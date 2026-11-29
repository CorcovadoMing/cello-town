import test from 'node:test';
import assert from 'node:assert/strict';
import {inPond} from '../target-ground.js';
import {fishPose} from '../target-pond-fish.js';
import {lilyPieces,lilyPose} from '../target-surface-life.js';
import {pondClarityMask,oldLilyGlaze,pondWaterTransmission,shoreGradeReach,shorePigmentWeight} from '../target-pond-clarity.js';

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

test('small low-contrast shoreline accents leave the swimming lane quiet',async()=>{
 const {pondRockWeight}=await import('../target-pond-clarity.js');
 assert.equal(pondRockWeight(167,741),0);
 assert.equal(pondRockWeight(178,787),0);
 assert.ok(pondRockWeight(285,801)>.45);
 let lit=0,area=0;
 for(let x=0;x<400;x+=4)for(let y=566;y<940;y+=4)if(pondClarityMask(x,y)>.7){
  area++;if(pondRockWeight(x,y)>.12)lit++;
 }
 assert.ok(lit/area>.05&&lit/area<.32,String(lit/area));
});

test('cleanup shoulder is broad and deliberately graded, not a uniform pond recolor',()=>{
 const ys=[648,680,697,714,737].map(y=>oldLilyGlaze(88,y));
 for(let i=1;i<ys.length;i++) {
  assert.ok(ys[i]>ys[i-1]);assert.ok(ys[i]-ys[i-1]<.46);
 }
 assert.equal(ys.at(-1),1);
 assert.ok(pondWaterTransmission(88,757)>.6);
 assert.ok(pondWaterTransmission(306,754)<.2);
 assert.equal(pondWaterTransmission(90,608),0);
 assert.equal(pondWaterTransmission(90,940),0);
});

test('wet pigment correction feathers in from the exact edge and varies with visible depth',()=>{
 assert.equal(shorePigmentWeight(0,0),0);
 assert.equal(shorePigmentWeight(18,1),0);
 assert.ok(shorePigmentWeight(18,.3)>.97);
 assert.ok(shorePigmentWeight(5,.05)<shorePigmentWeight(10,.09));
 assert.ok(shoreGradeReach(870)>shoreGradeReach(650)+20);
 assert.ok(shoreGradeReach(900)<64);
});
