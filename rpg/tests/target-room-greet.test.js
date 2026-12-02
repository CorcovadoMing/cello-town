import test from 'node:test';
import assert from 'node:assert/strict';
import {roomGreetTarget} from '../target-room-greet.js';
import {createHeroNotice} from '../target-hero-notice.js';
import {catWestGreetPose} from '../target-cat-west-greet.js';

test('room glance begins only in native mutual East and West sight, not when moving or blocked',()=>{
 const hero={x:463,y:863,heading:6},cat={x:528,y:861,heading:6};
 assert.equal(roomGreetTarget(hero,cat)?.heading,2);
 assert.equal(roomGreetTarget(hero,{...cat,walking:true}),null);
 assert.equal(roomGreetTarget(hero,{...cat,heading:7}),null);
 assert.equal(roomGreetTarget(hero,{...cat,x:499}),null);
 assert.equal(roomGreetTarget(hero,cat,{clear:()=>false}),null);
 assert.equal(roomGreetTarget(hero,cat,{visible:()=>false}),null);
});
test('native room pair uses the same planted lift under departure and still snaps to the existing scripted lock',()=>{
 const hero={x:463,y:863,heading:6},cat={x:528,y:861,heading:6};
 const ctx={enabled:true,target:roomGreetTarget(hero,cat),origin:6,hasEDip:true},h=createHeroNotice({quiet:0});
 let full=null;
 for(let t=0;t<2300;t+=8){const p=h.sample(t,ctx);if(p?.phase==='look'&&p.frame===6){full={p,t};break;}}
 assert.ok(full);
 assert.equal(catWestGreetPose(full.p,hero,cat,()=>true)?.cel,4);
 const first=h.recover(full.t+10,{requested:true});
 assert.equal(first.phase,'release');assert.equal(catWestGreetPose(first,hero,cat,()=>true)?.cel,3);
 assert.equal(h.recover(full.t+25,{requested:true,snap:true}),null);
});
