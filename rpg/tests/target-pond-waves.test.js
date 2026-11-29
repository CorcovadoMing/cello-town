import test from 'node:test';
import assert from 'node:assert/strict';
import {pondRippleRadius,rippleEnvelope,underPad,surfaceSheen} from '../target-pond-waves.js';
import {reflectedCanopyShift} from '../target-pond-reflection.js';
test('rings move out instead of dimming at a fixed radius, then fade to zero',()=>{
  assert.ok(pondRippleRadius(860)>pondRippleRadius(290)+14);
  assert.equal(rippleEnvelope(-1,1600),0);
  assert.ok(rippleEnvelope(275,1600)>rippleEnvelope(1450,1600)*9);
  assert.equal(rippleEnvelope(1600,1600),0);
  assert.ok(underPad(79,819));assert.ok(!underPad(215,780));
});
test('tree image reflection carries signed source wind separately from surface waves',()=>{
 const pos=reflectedCanopyShift(135,690,1850,{bough:2.2,tip:1,shade:2.2});
 const neg=reflectedCanopyShift(135,690,1850,{bough:-2.2,tip:-1,shade:-2.2});
 assert.ok(pos.x>3&&neg.x<-3);
});

test('visible open surface seams advect several pixels per second on a phone',()=>{
 assert.deepEqual(surfaceSheen(0,1),[]);
 const a=surfaceSheen(2200,.25),b=surfaceSheen(3700,.25);
 const stable=a.map((v,i)=>({a:v,b:b[i]})).filter(s=>s.b.x>s.a.x&&s.a.gain>.22&&s.b.gain>.22);
 assert.ok(stable.length>=4);
 for(const {a,b} of stable){
  assert.ok((b.x-a.x)*390/1672>3);
  assert.ok(b.y>a.y);
  assert.ok(a.gain<=1&&b.gain<=1);
 }
});
