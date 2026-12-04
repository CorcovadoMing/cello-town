import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createCatLoafIdle} from '../rpg/target-cat-loaf-idle.js';
const sequence=(extra,full,touch=Infinity)=>{const idle=createCatLoafIdle({wait:0,fullBodyExtraHold:extra});const first={};const frames=[];for(let time=0;time<25000;time+=10){const frame=idle.sample(time,{seated:true,departing:time>=touch,fullBodySequence:full});const phase=idle.phase();first[phase]??=time;if(!frames.length||frame!==frames.at(-1)[0])frames.push([frame,time]);if(time>20&&phase==='idle')break;}return {first,frames};};
test('full-body outdoor rest gets extra breathing cycles without slowing any interaction',()=>{
 assert.equal(sequence(4800,true).first.rise-sequence(0,true).first.rise,4800);
 assert.deepEqual(sequence(4800,false),sequence(0,false));
 const old=sequence(0,true,7000),next=sequence(4800,true,7000);
 assert.deepEqual(next,old);assert.equal(next.first.rise,7000);assert.deepEqual(next.frames.filter(([_,t])=>t>=7000).map(([f])=>f),[10,11,12,16,-1]);
});
