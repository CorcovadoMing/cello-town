import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createLapAffection} from '../target-lap-affection.js';
const lap={phase:'lap',enabled:true,poseStyle:'palms'};
test('explicit lap tap advances the quiet wait once but keeps all starting and contact frames',()=>{
 const a=createLapAffection();
 assert.equal(a.request(0),false);
 assert.equal(a.sample(100,lap),null);
 assert.equal(a.request(180),true);
 assert.equal(a.request(181),false);
 assert.equal(a.sample(192,lap).action,'closing');
 assert.equal(a.request(200),false);
 const hands=[];
 for(let t=199;t<9000;t+=14){const s=a.sample(t,lap);if(s?.stroke&&s.action!=='release'&&hands.at(-1)!==s.stroke+':'+s.action)hands.push(s.stroke+':'+s.action);}
 assert.deepEqual(hands,[1,2,3,4].flatMap(x=>['forehead','shoulders','tail-root'].map(y=>x+':'+y)));
 assert.equal(a.request(9000),false);
 const b=createLapAffection();assert.equal(b.sample(200,lap),null);assert.equal(b.sample(6749,lap),null);
 assert.equal(b.sample(6750,lap).action,'closing');
 b.reset();assert.equal(b.request(9001),false);
});
