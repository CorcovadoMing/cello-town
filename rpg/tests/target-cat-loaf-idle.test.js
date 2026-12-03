import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decodePng} from '../../art/next/scene-png.mjs';
import {catLoafAsset} from '../target-authored-cat-loaf.js';
import {createCatGroomIdle} from '../target-cat-groom-idle.js';
import {createCatLoafIdle} from '../target-cat-loaf-idle.js';
test('wash must finish; rest supports actual breathing and immediately begins bounded upright recovery',()=>{
 const cat=createCatLoafIdle({wait:1800,cooldown:65000});
 assert.equal(cat.sample(0),-1);
 assert.equal(cat.sample(15000),-1);
 assert.equal(cat.sample(16000,{seated:true}),-1);
 assert.equal(cat.sample(17800,{seated:true}),0);
 for(let t=17820;t<19000;t+=20)cat.sample(t);
 assert.equal(cat.phase(),'rest');
 const frames=new Set();for(let t=19000;t<24000;t+=40)frames.add(cat.sample(t));
 assert.deepEqual([...frames].sort((a,b)=>a-b),[5,6,7,8,9]);
 assert.equal(cat.sample(24005,{departing:true}),10);
 assert.equal(cat.sample(24130,{departing:true}),12);
 assert.equal(cat.sample(24425),16);
 assert.equal(cat.sample(24456),-1);
 assert.equal(cat.active(),false);
 assert.equal(cat.sample(29000,{seated:true}),-1);
 assert.equal(cat.sample(35000,{seated:true}),-1);
});
test('early wake reverses only the attained tuck and reduced motion releases immediately',()=>{
 const cat=createCatLoafIdle({wait:0});
 assert.equal(cat.sample(0,{seated:true}),0);
 assert.equal(cat.sample(275),2);
 assert.equal(cat.sample(280,{departing:true}),1);
 assert.equal(cat.sample(350),14);
 assert.equal(cat.sample(380,{hardReset:true}),-1);
 assert.equal(cat.active(),false);
});
test('handoff has no authority to terminate an active groom',()=>{
 const g=createCatGroomIdle(),started=()=>14,eligible={eligible:true,heading:1};
 g.sample(0,eligible,started);g.sample(3100,eligible,started);
 assert.equal(g.handOffSeated(3101),false);
 assert.equal(g.sample(4000,eligible,()=>-1),14);
 assert.equal(g.seated(),true);
 assert.equal(g.handOffSeated(4200),true);
 assert.equal(g.active(),false);
 assert.equal(g.sample(6000,eligible,started),-1);
});
test('24 native cels retain byte-exact approved seated/standing endpoints and a continuous planted resting outline',()=>{
 const root=new URL('../../art/next/source/actors/',import.meta.url);
 const source=Buffer.from(catLoafAsset.source.split(',')[1],'base64');
 assert.ok(source.equals(readFileSync(new URL('cat-loaf-authored.png',root))));
 const rest=decodePng(source), seat=decodePng(readFileSync(new URL('cat-face-groom-authored.png',root)));
 const stand=decodePng(readFileSync(new URL('cat-walk-authored.png',root)));
 assert.equal(catLoafAsset.frames.length,24);
 const pixel=(im,x,y)=>im.pixels.subarray((y*im.width+x)*4,(y*im.width+x+1)*4);
 for(const [i,original,ox,oy] of [[0,seat,90,102],[14,seat,90,102],[16,stand,93,15]]){
  const [x,y]=catLoafAsset.frames[i].rect;
  for(let y0=0;y0<51;y0++)for(let x0=0;x0<45;x0++)assert.deepEqual(pixel(rest,x+x0+4,y+y0),pixel(original,ox+x0,oy+y0));
 }
 for(const i of [4,5,6,7,8,9,10]){
  const [x,y]=catLoafAsset.frames[i].rect;
  assert.ok(pixel(rest,x+23,y+49)[3]>=150,'loaf belly touches floor');
  const n=53,used=new Set();
  for(let j=0;j<51;j++)for(let k=0;k<n;k++)if(pixel(rest,x+k,y+j)[3]>140)used.add(j*n+k);
  const count=used.size,queue=[...used].slice(0,1);used.delete(queue[0]);
  for(let j=0;j<queue.length;j++)for(const at of [queue[j]-1,queue[j]+1,queue[j]-n,queue[j]+n])
   if(used.delete(at))queue.push(at);
  assert.ok(queue.length>=count*.97,'single connected body silhouette');
 }
});
test('a settled cat wakes and releases the stationary hold without input; cooldown prevents instant replay',()=>{
 const rest=createCatLoafIdle({wait:0,rest:11200,seed:99});
 assert.equal(rest.sample(100,{seated:true}),0);
 let riseAt,finish;
 for(let t=110;t<=15000;t+=10){
  const f=rest.sample(t);
  if(f===10&&!riseAt)riseAt=t;
  if(f<0){finish=t;break;}
 }
 assert.ok(riseAt>=12300&&riseAt<=14200,riseAt);
 assert.ok(finish>riseAt&&finish-riseAt>=540&&finish-riseAt<630);
 assert.equal(rest.active(),false);
 assert.equal(rest.sample(17500,{seated:true}),-1);
 assert.equal(rest.sample(19500,{seated:true}),-1);
});
test('new rise frames divide the former one-cel outline jump while keeping the forepaw planted',()=>{
 const atlas=decodePng(Buffer.from(catLoafAsset.source.split(',')[1],'base64'));
 const pixel=(i,x,y)=>{
  const [l,t]=catLoafAsset.frames[i].rect;
  return atlas.pixels.subarray(((t+y)*atlas.width+l+x)*4,((t+y)*atlas.width+l+x)*4+4);
 };
 const overlap=(a,b)=>{
  let d=0;
  for(let y=0;y<51;y++)for(let x=0;x<53;x++)d+=(pixel(a,x,y)[3]>150)!==(pixel(b,x,y)[3]>150);
  return d;
 };
 const oldJump=overlap(14,15);
 const poses=[14,17,18,19,20,15,16];
 assert.ok(oldJump>200);
 for(let j=1;j<poses.length;j++)assert.ok(overlap(poses[j-1],poses[j])<oldJump*.5);
 for(const cel of poses)
  assert.ok(pixel(cel,26,50)[3]>100,'same source load-bearing toe stays on its ground pixel');
});
test('rise face retains crisp pupil, fur and ear transitions instead of dissolving between textures',()=>{
 const atlas=decodePng(Buffer.from(catLoafAsset.source.split(',')[1],'base64'));
 function strongEdges(i){
  const [l,t]=catLoafAsset.frames[i].rect;
  const p=(x,y)=>atlas.pixels.subarray(((t+y)*atlas.width+l+x)*4,((t+y)*atlas.width+l+x)*4+4);
  let count=0;
  for(let y=8;y<31;y++)for(let x=20;x<43;x++){
   const a=p(x,y);
   for(const b of [p(x+1,y),p(x,y+1)]){
    const change=.25*(a[0]-b[0])+.60*(a[1]-b[1])+.15*(a[2]-b[2]);
    if(Math.min(a[3],b[3])>=180&&Math.abs(change)>=34)count++;
   }
  }
  return count;
 }
 for(const pose of [17,18,19,20])assert.ok(strongEdges(pose)>=strongEdges(14)*.94);
});

test('the foreground forepaw passes an exact native midpoint before planting, without delaying input',()=>{
 const cat=createCatLoafIdle({wait:0}),atlas=decodePng(Buffer.from(catLoafAsset.source.split(',')[1],'base64'));
 cat.sample(0,{seated:true});assert.equal(cat.sample(580),4);
 const observed=[];
 for(let t=581;t<1060;t+=8){
  const f=cat.sample(t,{departing:true});if(observed.at(-1)!==f)observed.push(f);
 }
 assert.deepEqual(observed.slice(0,5),[10,11,3,12,13]);
 assert.equal(observed.at(-1),-1);
 const mask=(i,x,y)=>{
  const [sx,sy]=catLoafAsset.frames[i].rect;return atlas.pixels[((sy+y)*atlas.width+sx+x)*4+3]>150;
 };
 const diff=(a,b)=>Array.from({length:51},(_,y)=>Array.from({length:53},(_,x)=>Number(mask(a,x,y)!==mask(b,x,y))).reduce((m,n)=>m+n,0)).reduce((m,n)=>m+n,0);
 assert.equal(diff(11,12),299);
 assert.ok(Math.max(diff(11,3),diff(3,12))<=220);
});

test('optional tucked head-rest plays just once; wake retraces only the drawn head cels before lifting legs',()=>{
 const start=()=>{const m=createCatLoafIdle({wait:0});m.sample(0,{seated:true});return m;};
 const m=start(),found=[];
 for(let t=25;t<=6800;t+=25){const i=m.sample(t,{hasDoze:true});assert.ok(i<21);}
 for(let t=6825;t<=7750;t+=25){const i=m.sample(t,{hasDoze:true});if(i>=21&&i!==found.at(-1))found.push(i);}
 assert.deepEqual(found,[21,22,23]);assert.equal(m.phase(),'doze');
 const wake=[];
 for(let t=7775;t<8050;t+=10){const i=m.sample(t,{hasDoze:true,departing:true});if(i!==wake.at(-1))wake.push(i);}
 assert.deepEqual(wake.slice(0,5),[23,22,21,5,10]);
 assert.equal(m.sample(8060,{hasDoze:true,hardReset:true}),-1);
 const fallback=start();for(let t=30;t<=10400;t+=30)assert.ok(fallback.sample(t)<21);
 const natural=start(),dozeStarts=[];
 for(let t=30;t<=14300;t+=30){
  const prior=natural.phase();natural.sample(t,{hasDoze:true});
  if(prior!=='doze'&&natural.phase()==='doze')dozeStarts.push(t);
 }
 assert.equal(dozeStarts.length,1);assert.equal(natural.active(),false);
});

test('resting-head keys change the neck and muzzle while leaving the lower paw contact exactly intact',()=>{
 const atlas=decodePng(Buffer.from(catLoafAsset.source.split(',')[1],'base64'));
 const area=(cel,row,start,end)=>{const [x,y]=catLoafAsset.frames[cel].rect;
  const a=((y+row)*atlas.width+x+start)*4;return atlas.pixels.subarray(a,a+(end-start)*4);};
 for(const n of [21,22,23]){
  for(let y=47;y<51;y++)assert.ok(area(n,y,0,53).equals(area(5,y,0,53)));
  for(let y=0;y<51;y++)assert.ok(area(n,y,0,17).equals(area(5,y,0,17)));
  assert.ok(!area(n,34,25,51).equals(area(5,34,25,51)));
 }
});

test('the optional full-cat doze occupies the same natural rest window and leaves the final rise intact',()=>{
 const sample=hasDoze=>{
  const m=createCatLoafIdle({wait:0}),start=100;
  const keys=[];let firstRise,done;
  m.sample(start,{seated:true,hasDoze});
  for(let ms=start+8;ms<17000;ms+=8){
   const i=m.sample(ms,{hasDoze});
   if(i!==keys.at(-1))keys.push(i);
   if(m.phase()==='rise')firstRise??=ms;
   if(i<0){done=ms;break;}
  }
  return {keys,firstRise,done};
 };
 const awake=sample(false),doze=sample(true);
 assert.deepEqual(doze.keys.filter(i=>i>=21),[21,22,23,22,21]);
 assert.equal(doze.firstRise,awake.firstRise);
 assert.equal(doze.done,awake.done);
 assert.deepEqual(doze.keys.slice(-13),awake.keys.slice(-13));
});
