import test from 'node:test';
import assert from 'node:assert/strict';
import {patioStoolGeometry} from '../target-patio-seat-projection.js';
import {previewPatioLayout,patioAt,createPatioSeat} from '../target-patio.js';

test('the two stool models run across the end of the table and keep real contacts',()=>{
 const table=previewPatioLayout.objects.find(x=>x.kind==='patio-table');
 const hull=table.wood[0].hit;
 const long=[hull[4][0]-hull[3][0],hull[4][1]-hull[3][1]];
 for(const side of ['west','east']){
  const g=patioStoolGeometry(side),[a,b]=g.longAxis;
  const dx=b[0]-a[0],dy=b[1]-a[1];
  assert.ok(dx<0&&dy>0,'uses common receding direction, not a mirror or the table long edge');
  assert.ok(Math.abs(dy/dx-long[1]/long[0])>.45);
  assert.equal(g.feet.length,4);
  assert.ok(Math.abs((g.feet.reduce((sum,f)=>sum+f[1],0)/4)-(a[1]+b[1])/2-32)<.002);
  assert.ok(g.feet.every(([x,y])=>x>0&&x<g.width&&y>0&&y<g.height));
  assert.ok(g.faces.every(({outline})=>outline.every(([x,y])=>x>=0&&x<=g.width&&y>=0&&y<=g.height)));
 }
 assert.deepEqual(patioStoolGeometry('west').longAxis,patioStoolGeometry('east').longAxis);
 const [west,east]=previewPatioLayout.objects.filter(o=>o.kind==='patio-chair');
 assert.ok(Math.abs((west.seat.x+east.seat.x)/2-table.approach.x)<=2);
 assert.ok(Math.abs((east.seat.y-west.seat.y)/(east.seat.x-west.seat.x)-.105)<.01);
 for(const stool of [west,east])assert.equal(stool.catPerch.y,stool.seat.y-27);
});

test('tap and seated figure face the center from both sides, without retargeting approach',()=>{
 const objects=previewPatioLayout.objects,table=objects.find(x=>x.kind==='patio-table');
 for(const [id,heading] of [['patio-chair-west',2],['patio-chair-east',6]]){
  const o=objects.find(x=>x.id===id),seat=createPatioSeat(),actor={...o.approach,heading:0};
  assert.equal(patioAt(o.seat.x,o.seat.y-15,objects),o);
  assert.deepEqual(seat.go(o,actor,{findPath:(_,dest)=>[dest]}),[o.approach]);
  assert.ok(seat.arrive(100,actor,true));
  const figure=seat.figure(1000,actor,true);
  assert.equal(figure.heading,heading);
  assert.ok(heading===2?figure.x<table.approach.x:figure.x>table.approach.x);
  assert.equal(figure.groundY,o.approach.y);
 }
});
