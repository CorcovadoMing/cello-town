import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {roomScoreCenter,scoreScreenPoint,scoreFlightTransform,scoreInspectionCel,scoreInspectionMs,scoreReleaseCel} from '../target-room-manuscript.js';
import {manuscriptSvg} from '../target-room-manuscript-art.js';
import {decodePng} from '../../art/next/scene-png.mjs';
test('the paper lift begins exactly at the projected painted sheet size and position',()=>{
 const rect={left:0,top:278,width:390,height:219.4916},p=scoreScreenPoint(rect);
 assert.equal(p.x,390*roomScoreCenter.x/1672);
 assert.ok(Math.abs(p.y-(278+219.4916*386/941))<1e-7);
 assert.ok(Math.abs(p.width-21.926)<.01&&p.height<6.4);
 const fx=scoreFlightTransform(p,{left:72,top:179,width:253,height:316});
 assert.ok(fx.startsWith('translate('+String(p.x-72-253/2)+'px,'));
 assert.ok(fx.includes('scale('+String(p.width/253)+','+String(p.height/316)+')'));
});
test('the old ink artwork is reproduced exactly and the inspection leaves heel rows untouched',()=>{
 const canonical=fs.readFileSync(new URL('../../3D/index.html',import.meta.url),'utf8');
 const a=canonical.indexOf('<svg',canonical.indexOf('<div id="manuscript-paper">')),b=canonical.indexOf('</svg>',a)+6;
 assert.equal(manuscriptSvg,canonical.slice(a,b));
 assert.equal(scoreInspectionMs,328);assert.deepEqual([-1,0,90,166,250].map(scoreInspectionCel),[-1,0,1,2,3]);
 const atlas=decodePng(fs.readFileSync(new URL('../../art/next/source/actors/hero-score-lean-n.png',import.meta.url)));
 for(let i=1;i<4;i++)for(let y=126;y<169;y++){
  const row=y*atlas.width*4,shift=row+i*152*4;
  assert.deepEqual(atlas.pixels.subarray(shift,shift+152*4),atlas.pixels.subarray(row,row+152*4));
 }
});
test('closing holds and reverses complete score poses toward standing',()=>{
 assert.deepEqual([-1,0,44,45,115,116,187,188,230,231,NaN].map(scoreReleaseCel),[-1,3,3,2,2,1,1,0,0,-1,-1]);
});
