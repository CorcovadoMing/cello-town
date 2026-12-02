import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {catAlert} from '../target-authored-cat-alert.js';
import {catStretchTiming,createCatStandChoice,createCatStretchIdle} from '../target-cat-stretch-idle.js';
test('first quiet stop stretches, next listens; natural calm gap separates distinct gestures',()=>{
 const choose=createCatStandChoice();
 assert.equal(choose.sample(false,true,true),null);
 assert.equal(choose.sample(true,true,true),'stretch');
 choose.begin();
 assert.equal(choose.sample(true,true,true),'stretch');
 choose.begin();
 choose.finish(1000);
 assert.equal(choose.sample(true,true,true,1649),null);
 assert.equal(choose.sample(true,true,true,1650),'alert');
 assert.equal(choose.sample(false,true,true),null);
 assert.equal(choose.sample(true,true,true),'alert');
 choose.begin();
 assert.equal(choose.sample(false,true,true),null);
 assert.equal(choose.sample(true,true,true),'stretch');
 choose.reset();
 assert.equal(choose.sample(true,false,true),'alert','do not stretch through a blocked route');
});
test('same approved standing pixels and all four paws do not slide during head orientation',()=>{
 const source=Buffer.from(catAlert.source.split(',')[1],'base64');
 const path=new URL('../../art/next/source/actors/',import.meta.url);
 const current=decodePng(source),standing=decodePng(readFileSync(new URL('cat-walk-authored.png',path)));
 assert.ok(source.equals(readFileSync(new URL('cat-alert-authored.png',path))));
 const px=(im,x,y)=>im.pixels.subarray((y*im.width+x)*4,(y*im.width+x+1)*4);
 for(const [i,p] of catAlert.frames.entries()){
  const [l,t]=p.rect;assert.equal(p.foot,28);
  for(let j=(i===0||i===12)?0:47;j<51;j++)for(let k=0;k<45;k++)
   assert.deepEqual(px(current,l+k+6,t+j+4),px(standing,93+k,15+j));
 }
 const time=catStretchTiming(catAlert.frames);
 assert.ok(time.length>=2200&&time.length<=3000);
 const c=createCatStretchIdle(100);assert.equal(c.sample(0,true,time),-1);
 assert.equal(c.sample(100,true,time),0);assert.ok(c.sample(1010,true,time)>2);
 assert.equal(c.sample(1015,false,time),-1);
});


test('an outdoor strong alert relinquishes its head turn in planted native cels; shallow and reduced cancel immediately',async()=>{
 const {createCatAlertReturn}=await import('../target-cat-stretch-idle.js');
 const a=createCatAlertReturn();
 assert.equal(a.sample(0,{from:5,requested:true}),-1);
 assert.equal(a.sample(10,{from:8,requested:true}),10);
 assert.equal(a.sample(60),10);
 assert.equal(a.sample(65),11);
 assert.equal(a.sample(200),12); // one displayed cel on a late animation frame
 assert.equal(a.sample(236),-1);
 assert.equal(a.sample(300,{from:10,requested:true}),10);
 assert.equal(a.sample(316,{snap:true}),-1);
});
