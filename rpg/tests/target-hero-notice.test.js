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
 assert.equal(m.recover(655,{requested:true}).frame,7);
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
test('NW has its own look and release timeline, never referencing the southeast angle',()=>{
 const n=createHeroNotice({quiet:0});
 const target=heroNoticeTarget({x:800,y:645,heading:1},{x:739,y:616});
 const seen=[];
 for(let t=0;t<1050;t+=15){
  const f=n.sample(t,{target,origin:1,enabled:true,hasNWDip:true});
  if(f&&!seen.some(q=>q.key===f.key))seen.push(f);
 }
 assert.deepEqual(seen.filter(q=>q.phase==='turn').map(q=>q.heading),[0,7,6,5]);
 assert.ok(seen.filter(q=>q.phase==='look').every(q=>q.heading===5&&q.frame<=10));
 assert.equal(n.recover(1052,{requested:true}).key,'notice:5:release:7');
 assert.equal(n.recover(1127,{requested:true}).key,'notice:5:release:9');
 assert.equal(n.recover(1180,{requested:true}),null);
});
test('NW head dip preserves exact canonical endpoints, boots, case rim and attached strap',async()=>{
 const {heroNoticeNW}=await import('../target-authored-hero-notice-nw.js');
 const root=new URL('../../art/next/source/actors/',import.meta.url);
 const file=name=>readFileSync(new URL(name+'.png',root));
 const out=decodePng(Buffer.from(heroNoticeNW.source.split(',')[1],'base64'));
 const standing=decodePng(file('hero-idle-strap-nw')),strap=decodePng(file('hero-strap-accessory-nw'));
 const px=(im,x,y)=>im.pixels.subarray((y*im.width+x)*4,(y*im.width+x+1)*4);
 let motion=0;
 for(const [i,{rect:[l,t,w,h],foot,heading}] of heroNoticeNW.frames.entries()){
  assert.deepEqual([w,h,foot,heading],[152,169,76,5]);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const a=px(standing,x,y),b=px(out,l+x,t+y);
   if(i===0||i===10||y>=106||x>=85||px(strap,x,y)[3])assert.deepEqual(a,b);
   else if(i===6&&!a.equals(b)&&a[3]>150&&b[3]>150)motion++;
  }
 }
 assert.ok(motion>350);
});

test('a walking cat no longer cuts from the deep NW glance straight back to SE',()=>{
 const target={heading:5,clockwise:false,side:-1};
 const n=createHeroNotice({quiet:0});
 const options={enabled:true,target,origin:1,hasNWDip:true};
 n.sample(0,options);
 assert.equal(n.sample(1050,options)?.key,'notice:5:look:6');
 const seen=[];
 for(let t=1052;t<1700;t+=8){
  const a=n.sample(t,{...options,target:null});
  if(a&&seen.at(-1)!==a.key)seen.push(a.key);
 }
 assert.deepEqual(seen,['notice:5:release:7','notice:5:release:8','notice:5:release:9',
  'notice:5:release:10','notice:6:return:still','notice:7:return:still','notice:0:return:still','notice:1:return:still']);
 assert.equal(n.active(),false);
 n.reset();n.sample(0,options);n.sample(1050,options);
 assert.equal(n.sample(1052,{...options,target:null})?.key,'notice:5:release:7');
 assert.equal(n.recover(1070,{requested:true}),null);
 assert.equal(n.active(),false);
});


test('when a cat leaves early the heroine lifts from the shallow pose, rather than bowing deeper',()=>{
 const target={heading:5,clockwise:false,side:-1},n=createHeroNotice({quiet:0});
 const options={enabled:true,target,origin:1,hasNWDip:true};
 n.sample(0,options);
 assert.equal(n.sample(460,options)?.key,'notice:5:look:1');
 const observed=[];
 for(let t=466;t<900;t+=8){
  const q=n.sample(t,{...options,target:null});
  if(q&&q.key!==observed.at(-1))observed.push(q.key);
 }
 assert.deepEqual(observed,['notice:5:release:1','notice:5:release:0',
  'notice:6:return:still','notice:7:return:still','notice:0:return:still','notice:1:return:still']);
 assert.equal(n.active(),false);
 n.reset();n.sample(0,options);n.sample(460,options);
 assert.equal(n.sample(466,{...options,target:null})?.frame,1);
 assert.equal(n.recover(477,{requested:true}),null);
});

test('touch during a shallow look lifts through the traversed cels before walking, not the deep exit',()=>{
 for(const [heading,side,first] of [[1,1,0],[1,-1,11],[5,1,0]]){
  const target={heading,clockwise:false,side},n=createHeroNotice({quiet:0});
  const options={target,origin:heading,enabled:true,hasDip:true,hasNWDip:true};
  n.sample(0,options);
  assert.equal(n.sample(265,options)?.frame,first+3);
  assert.equal(n.recover(266,{requested:true})?.key,'notice:'+heading+':release:'+(first+2));
  assert.equal(n.recover(287,{requested:true})?.frame,first+1);
  assert.equal(n.recover(308,{requested:true}),null);
  assert.equal(n.active(),false);
 }
});

test('east look uses its own native profile and releases a new route within 124 ms',()=>{
 const target={heading:2,side:1,clockwise:true},n=createHeroNotice({quiet:0});
 const keys=[];
 for(let t=0;t<890;t+=10){
  const p=n.sample(t,{enabled:true,origin:2,target,hasEDip:true});if(p&&!keys.includes(p.frame))keys.push(p.frame);
 }
 assert.deepEqual(keys,[0,1,2,3,4,5,6]);
 const release=n.recover(900,{requested:true});
 assert.deepEqual([release.phase,release.heading,release.frame],['release',2,7]);
 assert.equal(n.recover(1024,{requested:true}),null);
 n.reset();
 assert.equal(n.sample(0,{enabled:true,origin:2,target}).frame,null);
});

test('east pose restores original neutral exactly; fixed case region, skirt and heel rows are unaltered',()=>{
 const from=label=>decodePng(readFileSync(new URL('../../art/next/source/actors/'+label+'.png',import.meta.url)));
 const original=from('hero-idle-strap-e'),atlas=from('hero-notice-e');
 for(let y=0;y<atlas.height;y++){
  const i=y*atlas.width*4,j=y*original.width*4;
  assert.ok(atlas.pixels.subarray(i,i+152*4).equals(original.pixels.subarray(j,j+152*4)));
  for(let f=1;f<7;f++){
   const k=i+f*152*4,w=y>=131?152*4:55*4;
   assert.ok(atlas.pixels.subarray(i,i+w).equals(atlas.pixels.subarray(k,k+w)));
  }
 }
 assert.ok(!atlas.pixels.subarray(80*atlas.width*4,81*atlas.width*4).subarray(0,152*4).equals(
   atlas.pixels.subarray((80*atlas.width+6*152)*4,(80*atlas.width+7*152)*4)));
});

test('passive gaze remains visible for several seconds and emits one completion, never after touch',()=>{
 const t={heading:1,clockwise:true,side:1};
 const context={enabled:true,target:t,origin:1,hasDip:true};
 const a=createHeroNotice({quiet:0,lookHold:2450});
 for(const x of [0,600,1400,2200,3000])assert.equal(a.sample(x,context)?.phase,'look');
 assert.equal(a.takeCompletedLook(),null);
 a.sample(4500,context);assert.equal(a.takeCompletedLook(),t);assert.equal(a.takeCompletedLook(),null);
 const b=createHeroNotice({quiet:0,lookHold:2450});
 b.sample(0,context);b.sample(1700,context);b.recover(1701,{requested:true});b.recover(1900,{requested:true});
 assert.equal(b.takeCompletedLook(),null);assert.equal(b.active(),false);
});
