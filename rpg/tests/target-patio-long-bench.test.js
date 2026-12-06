import test from 'node:test';
import a from 'node:assert/strict';
import {createTargetNavigation} from '../target-ground.js';
import {previewPatioLayout} from '../target-patio.js';
import {benchTapHit,townBench} from '../target-bench.js';
import {createPatioCat} from '../target-patio-cat.js';

test('long bench is a separate reachable whole-object perch, not the spare stool',()=>{
 const nav=createTargetNavigation(13,new Set(),previewPatioLayout.objects);
 const launch={x:1390,y:460},land={x:1444,y:422};
 a.equal(nav.isWalkable(launch.x,launch.y),true);
 a.equal(benchTapHit(land,0),true);
 a.ok(nav.findPath({x:587,y:365},launch)?.length>1);
 const cat=createPatioCat(),seat={id:'patio-chair-west'};
 const options=[{kind:'long-bench',pose:'rest',heading:1,launch,land,surfaceId:townBench.id,
  drawDepth:townBench.depth+.1,approachMs:16000}];
 const input={seat,cat:{x:587,y:365},options,walkable:p=>nav.isWalkable(p.x,p.y)};
 cat.sample(0,input);
 a.equal(cat.sample(3200,input).phase,'approach');
 a.equal(cat.sample(11000,input).phase,'approach');
 a.equal(cat.sample(16000,{...input,cat:launch}).phase,'up');
 const rest=cat.sample(16580,{...input,cat:launch});
 a.equal(rest.phase,'perch');
 a.equal(rest.maxHold,24500);
 a.deepEqual([rest.x,rest.y,rest.surfaceId],[land.x,land.y,'bench']);
 a.equal(cat.sample(16700,{...input,seat:undefined}).phase,'down');
 a.equal(cat.sample(17200,{...input,seat:undefined}),null);
});
