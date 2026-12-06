import test from 'node:test';
import a from 'node:assert/strict';
import {createPatioCat} from '../rpg/target-patio-cat.js';
import {patioPlayAt,tabletopPlayMs} from '../rpg/target-patio-play.js';

test('a whole-body crouch meets the leaf before its first reaction and never falls through the table',()=>{
 const land=patioPlayAt(1500),paw=patioPlayAt(2900),first=patioPlayAt(3500),second=patioPlayAt(5900),done=patioPlayAt(tabletopPlayMs);
 a.equal(land.leaf.lift,0);a.equal(land.leaf.x,660);
 a.equal(paw.cel,3);a.ok(paw.leaf.x-land.leaf.x<2);
 a.ok(first.leaf.x>land.leaf.x+15);a.ok(second.leaf.x<first.leaf.x-10);
 a.equal(done.leaf.alpha,0);
 for(let t=0;t<=tabletopPlayMs;t+=17){const {cel,leaf}=patioPlayAt(t);a.ok(cel>=0&&cel<21);a.ok(leaf.x>=659&&leaf.x<=700&&leaf.y>=344&&leaf.y<=348);a.ok(leaf.lift>=0&&leaf.lift<=15);}
});
test('tabletop options are only sampled when eligibility changes or a choice is due',()=>{
 const cat=createPatioCat();let calls=0;
 const o={kind:'table-play',pose:'play',heading:1,launch:{x:20,y:20},land:{x:26,y:12},surfaceId:'patio-table',drawDepth:20};
 const input={seat:{id:'west'},cat:{x:20,y:20},options:()=>{calls++;return [o]},walkable:()=>true};
 for(let i=0;i<400;i++)cat.sample(i*16,input);
 a.equal(calls,1);
 const v=cat.sample(7500,input);
 a.equal(v.pose,'play');a.equal(v.maxHold,8400);
 const idle=createPatioCat();let blank=0;
 for(let t=0;t<4200;t+=10)idle.sample(t,{...input,options:()=>{blank++;return []}});
 a.equal(blank,4);
});
