import assert from 'node:assert/strict';
import test from 'node:test';
import {createCatPetResponse} from '../target-cat-pet-response.js';
import {idleDisplacement} from '../target-actor-idle.js';
test('the cat leans in once during true contact, and normal/reduced/absent contact is unchanged',()=>{
 const action=createCatPetResponse(),yes={enabled:true,touching:true};
 assert.equal(action.sample(0,{enabled:true,withdrawing:true}),null);
 assert.equal(action.sample(10,yes),null);
 assert.ok(action.sample(320,yes).petTilt<-.28);
 assert.ok(action.sample(475,yes).tail>4);
 assert.equal(action.sample(1500,yes),null);
 assert.equal(action.sample(2800,yes),null,'continuous contact does not restart the lean');
 assert.equal(action.sample(3100,{}),null);
 assert.equal(action.sample(3500,yes),null);
 assert.equal(action.sample(3800,{touching:true}),null);
});
test('the authored cat keeps the exact hand-contact socket, feet, and other headings',()=>{
 const action=createCatPetResponse();action.sample(0,{enabled:true,touching:true});
 const body=action.sample(500,{enabled:true,touching:true});
 const sample=(x,y,heading=1)=>idleDisplacement('cat',heading,x,y,45,51,body,true);
 assert.ok(Math.hypot(...sample(41,15))>3.5,'visible cheek lift at native scale');
 assert.ok(Math.hypot(...sample(12,4))>=4.5,'visible tail tip follow-through');
 assert.ok(Math.hypot(...sample(28,9))<1e-8,'exact forehead pivot');
 for(let y=39;y<51;y++)for(let x=0;x<45;x++)assert.deepEqual(sample(x,y),[0,0]);
});
test('interrupting mid-lean relaxes within the already existing withdrawal',()=>{
 const action=createCatPetResponse(),yes={enabled:true,touching:true};
 action.sample(0,yes);
 const active=action.sample(435,yes);
 const down=t=>action.sample(t,{enabled:true,withdrawing:true});
 assert.deepEqual(down(440),active);
 assert.ok(Math.abs(down(520).petTilt)<Math.abs(active.petTilt));
 assert.equal(down(608),null);
 assert.equal(action.sample(610,{}),null);
});
