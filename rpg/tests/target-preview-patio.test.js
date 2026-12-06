import assert from 'node:assert/strict';
import test from 'node:test';
import {patioObjects,patioArtBox,previewPatioLayout,generatedPatioParts,bindPatioArtwork,
 patioAt,patioFootAt,nearestPatioSeat,createPatioSeat} from '../target-patio.js';

test('the isolated preview moves furniture hit art and seat pin together without changing classic',()=>{
 const {objects,dx,dy,plate}=previewPatioLayout;
 assert.equal(dx,-155);assert.equal(dy,-100);
 assert.equal(plate.y,patioArtBox.y-100);assert.equal(plate.x,patioArtBox.x+dx);
 assert.equal(patioAt(821,476)?.id,'patio-table');
 assert.equal(patioAt(821,376)?.id,undefined);
 assert.equal(patioAt(666,376,objects)?.id,'patio-table');
 assert.equal(patioFootAt(821,503,objects),undefined);
 assert.equal(patioFootAt(666,403,objects)?.id,'patio-table');
 for(const o of objects){
  const base=patioObjects.find(b=>b.id===o.id);
  const ax=o.artOffset?.x??0,ay=o.artOffset?.y??0;
  assert.equal(o.depth,base.depth+dy+ay);
  assert.deepEqual(o.solid,base.solid.map(([x,y])=>[x+dx+ax,y+dy+ay]));
  if(!base.seat){assert.deepEqual(o.hit,base.hit.map(([x,y])=>[x+dx+ax,y+dy+ay]));continue;}
  assert.ok(o.hit.every(([,y])=>y>=360+ay),'empty lawn above short bench is not clickable');
  const center=base.seat.x+dx+ax;
  assert.equal(patioAt(center,o.seat.y-55,objects),undefined);
  assert.equal(patioAt(center,o.seat.y-15,objects)?.id,o.id);
  assert.deepEqual(o.seat,{...base.seat,x:base.seat.x+dx+ax,y:base.seat.y+dy+ay,depth:base.seat.depth+dy+ay});
  assert.deepEqual(o.approach,{...base.approach,x:base.approach.x+dx+ax,y:base.approach.y+dy+ay});
  assert.equal(nearestPatioSeat(o.approach,76,objects),o);
  const seat=createPatioSeat();
  const route={findPath:(_here,dest)=>[dest]};
  assert.deepEqual(seat.go(o,{x:643,y:569},route),[o.approach]);
  assert.ok(seat.arrive(100,o.approach));
  const figure=seat.figure(600,o.approach);
  assert.equal(figure.y,o.seat.y);
  assert.equal(figure.drawDepth,o.seat.depth);
  assert.equal(figure.groundY,o.approach.y);
 }
});
test('optional preview binding moves real drawImage and foot shadow transforms by the same stage offset',()=>{
 const log=[];
 const ctx=new Proxy({createRadialGradient:()=>({addColorStop(){}})},{get:(target,key)=>key in target?target[key]:(...args)=>log.push([key,...args])});
 const artParts=Object.fromEntries(Object.entries(generatedPatioParts).map(([id,rects])=>[id,{image:{id},...rects}]));
 const preview=bindPatioArtwork(null,{artParts,layout:previewPatioLayout}),classic=bindPatioArtwork(null,{artParts});
 classic.paint(ctx);
 const original=log.splice(0);
 preview.paint(ctx);
 const oldBlits=original.filter(e=>e[0]==='drawImage'),newBlits=log.filter(e=>e[0]==='drawImage');
 const oldFeet=original.filter(e=>e[0]==='translate'),newFeet=log.filter(e=>e[0]==='translate');
 assert.equal(newBlits.length,3);assert.equal(oldFeet.length,5);assert.equal(newFeet.length,7);
 // One soft shadow per prop, plus two individual post contacts on the west stool.
 const d=generatedPatioParts['patio-chair-west'].dest;
 assert.deepEqual(oldFeet.slice(1,3),[[ 'translate',d.x+d.width*.17,d.y+d.height-10 ],
  [ 'translate',d.x+d.width*.78,d.y+d.height-2 ]]);
 for(const [i,p] of newBlits.entries()){
  const off=previewPatioLayout.objects[i].artOffset??{x:0,y:0};
  assert.deepEqual(p,[...oldBlits[i].slice(0,6),oldBlits[i][6]-155+off.x,oldBlits[i][7]-100+off.y,...oldBlits[i].slice(8)]);
 }
 const table=generatedPatioParts['patio-table'].dest;
 assert.deepEqual(newFeet.slice(4,6),[
  ['translate',table.x-155+table.width*.163,table.y-100+table.height-14],
  ['translate',table.x-155+table.width*.756,table.y-100+table.height-3],
 ]);
 const unchangedFeet=newFeet.filter((_,i)=>i!==4&&i!==5);
 for(const [i,p] of unchangedFeet.entries()){
  assert.equal(p[0],'translate');
  const off=previewPatioLayout.objects[i<3?0:i===3?1:2].artOffset??{x:0,y:0};
  assert.ok(Math.abs(p[1]-(oldFeet[i][1]-155+off.x))<1e-9);
  assert.ok(Math.abs(p[2]-(oldFeet[i][2]-100+off.y))<1e-9);
 }
});
