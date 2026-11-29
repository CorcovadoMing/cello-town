import test from 'node:test';
import assert from 'node:assert/strict';
import {pondRippleRadius,rippleEnvelope,underPad} from '../target-pond-waves.js';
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
