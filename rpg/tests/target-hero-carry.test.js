import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {decodePng} from '../../art/next/scene-png.mjs';
import {seCarry,paintParkedCase,previewCarryMode} from '../target-hero-carry.js';
import {heroStrapAuthored} from '../target-authored-hero-strap.js';
import {heroStrapBodySE,heroCaseDetachedSE} from '../target-hero-carry-preview-art.js';
const png=async id=>decodePng(await readFile(new URL('../../art/next/source/actors/'+id+'.png',import.meta.url)));
const asset=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
test('SE standing and grip use real independent image ownership and the original foot pivot',async()=>{
 const [body,back,belt]=await Promise.all(['hero-strap-body-se','hero-strap-case-se','hero-strap-accessory-se'].map(png));
 const flat=asset(heroStrapAuthored);
 assert.ok(body.pixels.equals(asset(heroStrapBodySE).pixels));
 assert.deepEqual(heroStrapBodySE.frames,heroStrapAuthored.frames);
 assert.equal(heroStrapBodySE.frames.length,seCarry.frameCount);
 const counts=new Array(seCarry.frameCount).fill(0);
 for(let i=0;i<flat.pixels.length;i+=4){
  const a=i+3,cel=Math.floor((i/4%flat.width)/seCarry.cell.width),tail=i+4;
  const expected=(belt.pixels[a]?belt.pixels:body.pixels[a]?body.pixels:back.pixels).subarray(i,tail);
  assert.ok(flat.pixels.subarray(i,tail).equals(expected));
  if(back.pixels[a]&&!body.pixels[a])counts[cel]++;
 }
 assert.ok(counts.every(n=>n>2600),JSON.stringify(counts));
 assert.equal(heroCaseDetachedSE.frames.length,1);
 assert.ok(asset(heroCaseDetachedSE).pixels.equals((await png('hero-cello-case-detached-se')).pixels));
});
test('parked prop accepts a separate world anchor; preview flags never grant gameplay behavior',()=>{
 const draw=[];
 const ctx={save(){},restore(){},translate(...v){draw.push(v);},scale(...v){draw.push(v);},drawImage(...v){draw.push(v);}};
 const shape={rect:[0,0,152,169],foot:45,sheet:{}};
 paintParkedCase(ctx,shape,{x:222,y:333,scale:.75});
 assert.deepEqual(draw,[[222,333],[.75,.75],[shape.sheet,0,0,152,169,-45,-144,152,169]]);
 assert.equal(previewCarryMode(''),'attached');
 assert.equal(previewCarryMode('?carryPreview=parked'),'parked');
 assert.equal(previewCarryMode('?carryPreview=hidden'),'hidden');
 assert.equal(previewCarryMode('?carryPreview=drop'),'attached');
});

test('carry direction evidence only claims native authored layers',async()=>{
 const source=(id,ext)=>new URL('../../art/next/source/actors/'+id+'.'+ext,import.meta.url);
 const read=async id=>JSON.parse(await readFile(source(id,'json'),'utf8'));
 const {headingOrder}=await import('../../art/next/actor-sprites.mjs');
 const descriptor=await read('hero-carry-directions');
 assert.deepEqual(descriptor.facingOrder,headingOrder);
 assert.deepEqual(Object.keys(descriptor.directions),headingOrder);
 assert.deepEqual(Object.entries(descriptor.directions).filter(([,v])=>v).map(([k])=>k),headingOrder);
 const d=descriptor.directions.se;
 assert.equal(d.standingFrameIndex,seCarry.heading);
 for(const id of [d.actorLayer,d.caseLayer,d.strapLayer]){
  const a=await png(id);
  assert.deepEqual([a.width,a.height],[seCarry.frameCount*seCarry.cell.width,seCarry.cell.height]);
 }
 assert.deepEqual(await read(d.frameMetadata),heroStrapAuthored.frames);
});

test('east carry neutral frames exactly match native east silhouette; six frames never alter head, case, or feet',async()=>{
 const {heroStrapAuthoredE}=await import('../target-authored-hero-strap.js');
 const {heroAuthored}=await import('../target-authored-actor-assets.js');
 const actor=asset(heroAuthored),east=asset(heroStrapAuthoredE);
 const [sx,sy,w,h]=heroAuthored.frames[2].rect,foot=heroAuthored.frames[2].foot;
 const carried=(f,x,y)=>east.pixels.subarray((y*east.width+f*152+x)*4,(y*east.width+f*152+x)*4+4);
 let diff=[0,0,0,0,0,0];
 for(let y=0;y<169;y++)for(let x=0;x<152;x++){
  const xx=x-76+foot,yy=y-169+h,at=((sy+yy)*actor.width+sx+xx)*4;
  const ref=xx>=0&&xx<w&&yy>=0&&yy<h?actor.pixels.subarray(at,at+4):Buffer.alloc(4);
  for(let f=0;f<6;f++){
   if(carried(f,x,y).equals(ref))continue;
   assert.ok(f>0&&f<5&&x>=74&&x<=113&&y>=90&&y<=134,[f,x,y].join(':'));
   diff[f]++;
  }
 }
 assert.ok(diff.slice(1,5).every(n=>n>500),JSON.stringify(diff));
});

test('authored northwest/west neutral and fixed anatomy match native standing; mirror can use either same gesture cel',async()=>{
 const {heroStrapByFacing}=await import('../target-authored-hero-strap.js');
 const {heroCleanBodyByFacing}=await import('../target-hero-carry-preview-art.js');
 const {mirrorProjection}=await import('../target-room-optics.js');
 const {heroAuthored}=await import('../target-authored-actor-assets.js');
 const actor=asset(heroAuthored);
 for(const [heading,box] of [[5,[32,75,86,134]],[6,[36,84,89,134]]]){
  const a=asset(heroStrapByFacing[heading]),c=asset(heroCleanBodyByFacing[heading]),k=await png('hero-strap-case-'+(heading===5?'nw':'w'));
  const [sx,sy,w,h]=heroAuthored.frames[heading].rect,foot=heroAuthored.frames[heading].foot;
  const counts=Array(6).fill(0);
  let subtract=0;
  for(let y=0;y<169;y++)for(let x=0;x<152;x++){
   const xx=x-76+foot,yy=y-169+h,off=((sy+yy)*actor.width+sx+xx)*4;
   const origin=xx>=0&&xx<w&&yy>=0&&yy<h?actor.pixels.subarray(off,off+4):Buffer.alloc(4);
   for(let f=0;f<6;f++){
    const start=(y*a.width+f*152+x)*4,end=start+4;
    if(k.pixels[start+3]&&!c.pixels[start+3])subtract++;
    if(a.pixels.subarray(start,end).equals(origin))continue;
    assert.ok(f>0&&f<5&&x>=box[0]&&x<=box[2]&&y>=box[1]&&y<=box[3],[heading,f,x,y].join(':'));
    counts[f]++;
   }
  }
  assert.ok(subtract>15000,subtract);
  assert.ok(counts.slice(1,5).every(n=>n>420),JSON.stringify(counts));
 }
 for(const [heading,x,y] of [[5,650,750],[6,526,720]]){
  const p=mirrorProjection({x,y,heading:2},90,150,1.1);
  assert.equal(p.heading,heading);
  assert.ok(heroStrapByFacing[p.heading].frames[3]);
  assert.ok(heroCleanBodyByFacing[p.heading].frames[3]);
 }
});

test('south, northeast, north, and southwest have six native cels with exact original neutral pixels',async()=>{
 const {heroStrapByFacing}=await import('../target-authored-hero-strap.js');
 const {heroCleanBodyByFacing}=await import('../target-hero-carry-preview-art.js');
 const {heroAuthored}=await import('../target-authored-actor-assets.js');
 const actor=asset(heroAuthored);
 const entries=[[0,'s',[44,88,75,134]],[3,'ne',[86,82,126,131]],[4,'n',[102,84,121,124]],[7,'sw',[66,85,100,134]]];
 for(const [heading,face,box] of entries){
  const a=asset(heroStrapByFacing[heading]),c=asset(heroCleanBodyByFacing[heading]),k=await png('hero-strap-case-'+face);
  const [sx,sy,w,h]=heroAuthored.frames[heading].rect,foot=heroAuthored.frames[heading].foot,counts=Array(6).fill(0);
  let caseRemoved=0;
  for(let y=0;y<169;y++)for(let x=0;x<152;x++){
   const xx=x-76+foot,yy=y-169+h,off=((sy+yy)*actor.width+sx+xx)*4;
   const origin=xx>=0&&xx<w&&yy>=0&&yy<h?actor.pixels.subarray(off,off+4):Buffer.alloc(4);
   for(let f=0;f<6;f++){
    const start=(y*a.width+f*152+x)*4,end=start+4;
    if(k.pixels[start+3]&&!k.pixels.subarray(start,end).equals(c.pixels.subarray(start,end)))caseRemoved++;
    if(a.pixels.subarray(start,end).equals(origin))continue;
    assert.ok(f>0&&f<5&&x>=box[0]&&x<=box[2]&&y>=box[1]&&y<=box[3],[heading,f,x,y].join(':'));
    counts[f]++;
   }
  }
  assert.ok(caseRemoved>10000,[heading,caseRemoved].join(':'));
  assert.ok(counts.slice(1,5).every(n=>n>(heading===4?95:350)),JSON.stringify({heading,counts}));
 }
});
