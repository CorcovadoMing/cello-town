import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {heroNoticeAsset} from '../target-authored-hero-notice.js';
import {createHeroNotice,heroNoticeTarget,heroNoticeTurn} from '../target-hero-notice.js';

test('actual cat bearing selects a native body heading before looking, including behind-left',()=>{
 const hero={x:800,y:645,heading:1};
 const target=heroNoticeTarget(hero,{x:739,y:616});
 assert.deepEqual(target,{heading:5,clockwise:false,side:-1});
 const opposite=heroNoticeTarget(hero,{x:865,y:650});
 assert.equal(opposite.heading,2);
 assert.equal(heroNoticeTarget(hero,{x:865,y:650,walking:true}),null);
 assert.deepEqual(heroNoticeTurn(1,5,false),[0,7,6,5]);
 const notice=createHeroNotice({quiet:120});
 const seen=new Set();
 for(let t=0;t<1700;t+=16){
  const f=notice.sample(t,{enabled:true,target,origin:1,hasDip:true});
  if(f)seen.add(f.heading+':'+f.phase+':'+f.frame);
 }
 assert.deepEqual([...seen],['1:prepare:null','0:turn:null','7:turn:null','6:turn:null','5:turn:null',
  '5:look:null','6:return:null','7:return:null','0:return:null','1:return:null']);
 assert.equal(notice.active(),false);
 assert.equal(notice.sample(4800,{enabled:true,target,origin:1}),null);
});
test('bodily turn yields to the new route; only its one authored SE dip has a short release',()=>{
 const towardEast={heading:2,clockwise:true,side:1};
 const turn=createHeroNotice({quiet:0});
 assert.equal(turn.sample(0,{enabled:true,target:towardEast,origin:1}).heading,1);
 assert.equal(turn.sample(150,{enabled:true,target:towardEast,origin:1}).heading,2);
 assert.equal(turn.recover(160,{requested:true}),null);
 assert.equal(turn.active(),false);
 const m=createHeroNotice({quiet:0});
 const target={heading:1,clockwise:true,side:1};
 assert.equal(m.sample(0,{enabled:true,target,origin:1,hasDip:true}).frame,0);
 assert.equal(m.sample(650,{enabled:true,target,origin:1,hasDip:true}).frame,6);
 assert.equal(m.recover(655,{requested:true}).frame,8);
 assert.equal(m.recover(690,{requested:true}).frame,8);
 assert.equal(m.recover(730,{requested:true}).frame,9);
 assert.equal(m.recover(762,{requested:true}).frame,10);
 assert.equal(m.recover(780,{requested:true}),null);
 assert.equal(m.active(),false);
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
