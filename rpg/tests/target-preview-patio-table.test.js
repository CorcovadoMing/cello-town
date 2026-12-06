import test from 'node:test';
import assert from 'node:assert/strict';
import {patioAt,patioFootAt,patioObjects,previewPatioLayout,previewPatioTableWood} from '../target-patio.js';
import {createTargetNavigation} from '../target-ground.js';

test('patio wood is traced separately from the two real side paths',()=>{
 const {objects}=previewPatioLayout;
 assert.equal(previewPatioTableWood.length,6);
 assert.equal(new Set(previewPatioTableWood.map(p=>p.depth)).size,5);
 assert.equal(patioAt(664,344,objects)?.id,'patio-table');
 assert.equal(patioAt(593,393,objects)?.id,'patio-table');
 assert.equal(patioAt(716,413,objects)?.id,'patio-table');
 for(const [x,y] of [[578,365],[763,373],[659,398]])assert.equal(patioAt(x,y,objects),undefined);
 assert.equal(patioAt(795,407,objects)?.id,'patio-chair-east');
 assert.equal(patioObjects.some(o=>o.wood),false);
 const nav=createTargetNavigation(13,new Set(),objects);
 for(const [x,y] of [[578,365],[763,373]])assert.equal(nav.isWalkable(x,y),true);
 assert.equal(patioFootAt(659,398,objects)?.id,'patio-table');
 assert.equal(nav.isWalkable(659,398),false);
});
