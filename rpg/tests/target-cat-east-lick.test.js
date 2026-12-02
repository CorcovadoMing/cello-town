import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {catEastLick} from '../target-cat-east-chest-lick-art.js';
import {catEastLickCel,createCatEastLickRelease} from '../target-cat-east-lick.js';

test('only the existing east body lick picks the native contact art',()=>{
 const lick=groom=>({action:'lick',groom});
 assert.deepEqual([0,.15,.35,.58,.80,1].map(x=>catEastLickCel(lick(x),2)),[0,1,2,3,4,5]);
 assert.equal(catEastLickCel(lick(1),6),-1);
 assert.equal(catEastLickCel({action:'wash',groom:1},2),-1);
 const r=createCatEastLickRelease();
 assert.equal(r.sample(1000,{requested:true,from:2}),null);
 assert.deepEqual([1100,1128,1156,1184,1212,1240].map(t=>catEastLickCel(r.sample(t,{requested:true,from:t===1100?5:-1}),2)),[5,4,3,2,1,0]);
 assert.equal(r.sample(1268),null);
 assert.ok(r.sample(1300,{requested:true,from:4}));
 assert.equal(r.sample(1325,{requested:true,snap:true}),null);
});

test('ears, muzzle and chest articulate above a byte-exact support and the tongue only appears on the final in-fur pose',()=>{
 const file=n=>fs.readFileSync(new URL('../../art/next/source/actors/'+n+'.png',import.meta.url));
 const source=decodePng(file('cat-walk-authored')),sheet=decodePng(file('cat-east-chest-lick'));
 assert.ok(Buffer.from(catEastLick.source.split(',')[1],'base64').equals(file('cat-east-chest-lick')));
 const pixel=(o,x,y)=>o.pixels.subarray((o.width*y+x)*4,(o.width*y+x+1)*4);
 for(let y=0;y<51;y++)for(let x=0;x<62;x++)assert.deepEqual(pixel(sheet,x+3,y),pixel(source,x+161,y+15));
 for(const [i,fr] of catEastLick.frames.entries()){
  assert.equal(fr.foot,33);
  const [b]=fr.rect;let tongue=0;
  for(let y=0;y<51;y++)for(let x=0;x<68;x++){
   const p=pixel(sheet,b+x,y);
   if(y>=43||x<30)assert.deepEqual(p,pixel(sheet,x,y));
   if([161,180,157].includes(p[0])&&[99,112,94].includes(p[1])&&[93,109,94].includes(p[2])&&p[3]>=155&&y>=39&&y<=41&&x>=47&&x<=49)tongue++;
  }
  assert.equal(tongue>0,i===5);
 }
});
