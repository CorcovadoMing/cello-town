import test from 'node:test';
import assert from 'node:assert/strict';
import {createHeroPetContact,heroPetApproach,petContacts,contactHold} from '../target-hero-pet-contact.js';
const cat={x:737,y:555,heading:1,walking:false};
const nav={isWalkable:()=>true,lineClear:()=>true};
test('perspective-aware adjacent roots put both drawn palm cels on the same cat forehead',()=>{
 const hero=heroPetApproach(cat,nav),marks=petContacts(hero,cat);
 assert.ok(marks[2].error<1.6 && marks[3].error<1.6);
 assert.equal(marks.filter(Boolean).length,2);
 assert.equal(heroPetApproach(cat,{...nav,lineClear:()=>false}),null);
});
test('petting starts only after both live endpoints settle and contact actually fits',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true};
 assert.equal(action.begin(0,{...hero,x:hero.x+8},cat,clear),false);
 assert.equal(action.begin(0,hero,{...cat,walking:true},clear),false);
 assert.equal(action.begin(0,hero,{...cat,heading:7},clear),false);
 assert.equal(action.begin(0,hero,cat,{...clear,reduced:true}),false);
 assert.equal(action.begin(0,hero,cat),false);
 assert.equal(action.begin(0,hero,cat,clear),true);
 let t=0;for(let f=0;f<6;f++){assert.equal(action.sample(t,hero,cat,clear).frame,f);t+=contactHold[f];}
 assert.equal(action.sample(t,hero,cat,clear),null);
 assert.equal(action.active(),false);
});
test('a move or click cancels instead of moving either ground root',()=>{
 const hero=heroPetApproach(cat,nav),action=createHeroPetContact(),clear={clear:true};
 action.begin(0,hero,cat,clear);
 assert.equal(action.sample(402,{...hero,x:hero.x+1},cat,clear),null);
 action.begin(402,hero,cat,clear);action.cancel();
 assert.equal(action.sample(403,hero,cat,clear),null);
});

test('contact route faces southeast on an ordinary final approach, and never routes seated/far/blocked actors',async()=>{
 const {heroPetRoute}=await import('../target-hero-pet-contact.js');
 const walk={...nav,findPath:(from,to)=>[to]};
 const hero={x:643,y:569,heading:1};
 const p=heroPetRoute(hero,cat,walk);
 const [a,b]=p.route;
 assert.deepEqual([b.x-a.x,b.y-a.y],[17,17]);
 assert.deepEqual(heroPetRoute(p.goal,cat,walk).route,[]);
 assert.equal(heroPetRoute({...hero,x:hero.x-200},cat,walk),null);
 assert.equal(heroPetRoute({...hero,seat:0},cat,walk),null);
 assert.equal(heroPetRoute(hero,cat,{...walk,findPath:()=>null}),null);
});

test('the indoor scale fits contact without shifting the cat or borrowing the outdoor planar offset',()=>{
 const camera=y=>Math.max(.9,Math.min(1.63,1.17+(y-650)*.00123));
 const inside={...cat,x:710,y:810},hero=heroPetApproach(inside,nav,camera);
 assert.ok(Math.abs((inside.x-hero.x)-53)>8);
 assert.ok(petContacts(hero,inside,camera).every(m=>!m||m.error<2.2));
 assert.ok(petContacts(hero,inside).some(m=>m&&m.error>3));
 const action=createHeroPetContact({scaleAt:camera});
 assert.equal(action.begin(0,hero,inside,{clear:true}),true);
 assert.equal(action.sample(350,hero,inside,{clear:true}).frame,2);
 assert.equal(action.sample(351,hero,inside,{clear:false}),null);
});
