import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroNoticeAsset} from '../target-authored-hero-notice.js';
import {createHeroNotice,heroNoticeTarget} from '../target-hero-notice.js';

test('only an unobstructed eligible SE idle with a nearby stable cat can turn a glance',()=>{
 const actor={x:550,y:610,heading:1};
 assert.equal(heroNoticeTarget(actor,{x:490,y:612}),-1);
 assert.equal(heroNoticeTarget(actor,{x:610,y:612}),1);
 assert.equal(heroNoticeTarget(actor,{x:610,y:612,walking:true}),0);
 assert.equal(heroNoticeTarget(actor,{x:610,y:572}),0);
 assert.equal(heroNoticeTarget({...actor,heading:2},{x:610,y:612}),0);
 const motion=createHeroNotice({quiet:1450});
 const seen=new Set();
 for(let t=0;t<4300;t+=20){
  const frame=motion.sample(t,{enabled:true,target:-1});if(frame)seen.add(frame.frame);
 }
 assert.deepEqual([...seen],[11,12,13,14,15,16,17,18,19,20,21]);
 assert.equal(motion.active(),false);
 assert.equal(motion.sample(4800,{enabled:true,target:-1}),null);
});
test('a new touch exits via the original head and never renews the short recovery',()=>{
 const m=createHeroNotice({quiet:0});
 assert.equal(m.sample(0,{enabled:true,target:1}).frame,0);
 assert.equal(m.sample(800,{enabled:true,target:1}).frame,6);
 assert.equal(m.recover(805,{requested:true}).frame,8);
 assert.equal(m.recover(850,{requested:true}).frame,8);
 assert.equal(m.recover(886,{requested:true}).frame,9);
 assert.equal(m.recover(942,{requested:true}).frame,10);
 assert.equal(m.recover(945,{requested:true}),null);
 assert.equal(m.active(),false);
 assert.equal(m.sample(950,{enabled:true,target:1}),null);
});
test('all cels reuse pixel-exact boots, torso hem and stationary strap hardware',()=>{
 const root=new URL('../../art/next/source/actors/',import.meta.url);
 const file=(name)=>readFileSync(new URL(name+'.png',root));
 const bytes=Buffer.from(heroNoticeAsset.source.split(',')[1],'base64');
 assert.ok(bytes.equals(file('hero-notices-cat')));
 const out=decodePng(bytes),standing=decodePng(file('hero-idle-strap')),strap=decodePng(file('hero-strap-accessory-se'));
 const px=(asset,x,y)=>asset.pixels.subarray((y*asset.width+x)*4,(y*asset.width+x+1)*4);
 for(const [i,f] of heroNoticeAsset.frames.entries()){
  const [l,t,w,h]=f.rect;
  assert.deepEqual([w,h,f.foot],[152,169,76]);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   if(y>=111||i%11===0||i%11===10||px(strap,x,y)[3]>0)
    assert.deepEqual(px(standing,x,y),px(out,l+x,t+y));
  }
 }
});
