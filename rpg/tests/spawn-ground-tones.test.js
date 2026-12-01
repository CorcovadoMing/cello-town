import {test} from 'node:test';
import assert from 'node:assert/strict';
import {excludeActorGroundTone} from '../target-spawn-ground-tones.js';
const cols=430,rows=140;
const cell=(x,y)=>Math.floor((y-319)/2)*cols+Math.floor((x-65)/2);
const tones=value=>String.fromCharCode(value).repeat(cols*rows);
test('only the source hero and cat footprints are removed from registered tone',()=>{
 for(const original of [30,218]){
  const filtered=excludeActorGroundTone(tones(original));
  for(const [x,y] of [[615,430],[645,552],[675,567],[722,519],[739,555]])assert.equal(filtered[cell(x,y)],128);
  for(const [x,y] of [[500,524],[520,552],[797,552],[780,585],[643,590],[730,470]])assert.equal(filtered[cell(x,y)],original);
  const edge=filtered[cell(685,480)];
  assert.ok(edge>Math.min(128,original)&&edge<Math.max(128,original),'matte boundary stays feathered');
 }
 assert.throws(()=>excludeActorGroundTone('bad'));
});
