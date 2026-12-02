import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {createDirectionalBlinkBank} from '../target-hero-blink.js';
import {heroSWNeutralBlink} from '../target-sw-neutral-blink-art.js';
import {heroSWMotionBlink} from '../target-sw-motion-blink-art.js';
import {heroAuthored} from '../target-authored-actor-assets.js';
import {heroRunAuthored} from '../target-authored-hero-run.js';
const decode=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
const {boxes}=JSON.parse(readFileSync(new URL('../../art/next/source/actors/sw-gait-blink-authority.json',import.meta.url)));

test('full Southwest motion alternatives preserve every alpha, all boot anchors and every pixel outside each individual eyelid trace',()=>{
 const a=decode(heroAuthored),b=decode(heroRunAuthored),neutral=decode(heroSWNeutralBlink),art=decode(heroSWMotionBlink);
 const original=[[a,heroAuthored],[b,heroRunAuthored]],map=heroSWMotionBlink.frames;
 assert.equal(map.length,36);
 for(const [i,cel] of map.entries()){
  const m=i<4?-1:Number(i>=20),step=m===-1?null:((i-4)>>1)%8;
  const [im,f]=m<0?[neutral,heroSWNeutralBlink.frames[i]]:[original[m][0],original[m][1].frames[(step+1)*8+7]];
  const [sx,sy,w,h]=f.rect,[ox,oy]=cel.rect,box=m<0?null:boxes[m][step];
  assert.deepEqual(cel.rect.slice(2),[w,h]);assert.equal(cel.foot,f.foot);
  const changed=[0,0];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const p=((sy+y)*im.width+sx+x)*4,q=((oy+y)*art.width+ox+x)*4;
   assert.equal(im.pixels[p+3],art.pixels[q+3]);
   if(!im.pixels.subarray(p,p+3).equals(art.pixels.subarray(q,q+3))){
    const side=box?.findIndex(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b);
    assert.ok(side>=0);changed[side]++;
   }
  }
  if(m<0)assert.deepEqual(changed,[0,0]);
  else {
   const [near,far]=changed,closed=i%2===1;
   assert.ok(near>far&&near>=(closed?125:61)&&near<=(closed?151:82),String(changed));
   assert.ok(far>=(closed?96:39)&&far<=(closed?120:61),String(changed));
  }
 }
});
test('Southwest paired logical gait keys map to all 16 accepted frame indices without changing cadence or run/walk order',async()=>{
 let loads=0;const bank=createDirectionalBlinkBank(7,()=>{loads++;return heroSWMotionBlink.frames;});
 await Promise.all([bank.warm(),bank.warm()]);assert.equal(loads,1);
 for(let i=0;i<8;i++)for(const phase of [0,1]){
  const k=(i+1)*8+7;
  assert.equal(bank.pose(k,'walk',true,phase),heroSWMotionBlink.frames[4+i*2+phase]);
  assert.equal(bank.pose(k,'run',true,phase),heroSWMotionBlink.frames[20+i*2+phase]);
 }
 assert.equal(bank.pose(15,'walk',true,-1),null);
});
