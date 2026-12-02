import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {createDirectionalBlinkBank} from '../target-hero-blink.js';
import {heroWestNeutralBlink} from '../target-west-neutral-blink-art.js';
import {heroWestMotionBlink} from '../target-west-motion-blink-art.js';
import {heroAuthored} from '../target-authored-actor-assets.js';
import {heroRunAuthored} from '../target-authored-hero-run.js';
const decode=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
const {boxes}=JSON.parse(readFileSync(new URL('../../art/next/source/actors/west-gait-blink-authority.json',import.meta.url)));

test('full West motion alternatives preserve every alpha, all boot anchors and every pixel outside each individual eyelid trace',()=>{
 const a=decode(heroAuthored),b=decode(heroRunAuthored),neutral=decode(heroWestNeutralBlink),art=decode(heroWestMotionBlink);
 const original=[[a,heroAuthored],[b,heroRunAuthored]],map=heroWestMotionBlink.frames;
 assert.equal(map.length,36);
 for(const [i,cel] of map.entries()){
  const m=i<4?-1:Number(i>=20),step=m===-1?null:((i-4)>>1)%8;
  const [im,f]=m<0?[neutral,heroWestNeutralBlink.frames[i]]:[original[m][0],original[m][1].frames[(step+1)*8+6]];
  const [sx,sy,w,h]=f.rect,[ox,oy]=cel.rect,box=m<0?null:boxes[m][step];
  assert.deepEqual(cel.rect.slice(2),[w,h]);assert.equal(cel.foot,f.foot);
  let diff=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const p=((sy+y)*im.width+sx+x)*4,q=((oy+y)*art.width+ox+x)*4;
   assert.equal(im.pixels[p+3],art.pixels[q+3]);
   if(!im.pixels.subarray(p,p+3).equals(art.pixels.subarray(q,q+3))){
    assert.ok(box&&x>=box[0]&&x<=box[2]&&y>=box[1]&&y<=box[3]);diff++;
   }
  }
  if(m<0)assert.equal(diff,0);else assert.ok(diff>=26&&diff<=150);
 }
});
test('West paired logical gait keys map to all 16 accepted frame indices without changing cadence or run/walk order',async()=>{
 let loads=0;const bank=createDirectionalBlinkBank(6,()=>{loads++;return heroWestMotionBlink.frames;});
 await Promise.all([bank.warm(),bank.warm()]);assert.equal(loads,1);
 for(let i=0;i<8;i++)for(const phase of [0,1]){
  const k=(i+1)*8+6;
  assert.equal(bank.pose(k,'walk',true,phase),heroWestMotionBlink.frames[4+i*2+phase]);
  assert.equal(bank.pose(k,'run',true,phase),heroWestMotionBlink.frames[20+i*2+phase]);
 }
 assert.equal(bank.pose(14,'walk',true,-1),null);
});
