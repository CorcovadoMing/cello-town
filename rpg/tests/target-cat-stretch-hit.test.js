import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {paintedStandingAlert,paintedStandingStretch,outdoorAlertOutsideStandingTouch} from '../target-cat-stretch-hit.js';
import {benchLapCatPixel} from '../target-bench.js';

const actor={x:738,y:638,standingStretchCel:5};
const frames=JSON.parse(fs.readFileSync(new URL('../../art/next/source/actors/cat-standing-stretch-authored.json',import.meta.url)));
const image=decodePng(fs.readFileSync(new URL('../../art/next/source/actors/cat-standing-stretch-authored.png',import.meta.url)));

test('stretch touches use the selected rendered atlas frame, root, rise and zoom only',()=>{
 const pose={...frames[5],yRise:2};
 const poses=[...frames];poses[5]=pose;
 assert.deepEqual(paintedStandingStretch(actor,pose,poses,.5,1.05),{pose,zoom:1.05,root:{x:738.5,y:640.1}});
 assert.equal(paintedStandingStretch(actor,frames[4],poses,.5,1.05),null);
 assert.equal(paintedStandingStretch({...actor,standingStretchCel:-1},pose,poses,.5,1.05),null);
 assert.equal(paintedStandingStretch({...actor,placeAboveBench:true},pose,poses,.5,1.05),null);
});

test('authored extension puts visible snout, back and paw on their actual pixels, leaving nearby holes ground',()=>{
 const zoom=1.04485;
 for(const frame of [5,6,7]){
  const cat={...actor,standingStretchCel:frame},pose=frames[frame];
  const hit=paintedStandingStretch(cat,pose,frames,0,zoom);
  const check=(x,y)=>{
   const point={x:cat.x+(x+.5-pose.foot)*zoom,y:cat.y+(y+.5-pose.rect[3])*zoom};
   const t=benchLapCatPixel(point,hit.root,hit.pose,hit.zoom);assert.ok(t);
   assert.equal(t.x,pose.rect[0]+x);assert.equal(t.y,pose.rect[1]+y);
   return image.pixels[(t.y*image.width+t.x)*4+3];
  };
  assert.ok((55+.5-pose.foot)*zoom>25,'tip is beyond the old standing box');
  for(const [x,y] of [[55,31],[29,28],[47,44]])assert.ok(check(x,y)>=112);
  assert.equal(check(46,12),0,'transparent panel is a valid floor tap');
 }
});

test('outdoor alert stamps only the actual native standing pose and claims only beyond the existing box',()=>{
 const alert={rect:[0,0,59,55],foot:28},root={x:705,y:587,alertCel:3};
 const poses=[null,null,null,alert];
 assert.deepEqual(paintedStandingAlert(root,alert,poses,0,1.01),{root:{x:705,y:587},pose:alert,zoom:1.01});
 assert.equal(paintedStandingAlert({...root,walking:true},alert,poses,0,1),null);
 assert.equal(paintedStandingAlert({...root,placeAboveBench:true},alert,poses,0,1),null);
 assert.equal(paintedStandingAlert(root,{...alert},poses,0,1),null);
 assert.equal(outdoorAlertOutsideStandingTouch({x:707.53,y:537.93},root),true);
 assert.equal(outdoorAlertOutsideStandingTouch({x:707.53,y:539},root),false);
 assert.equal(outdoorAlertOutsideStandingTouch({x:730,y:562},root),true);
});
