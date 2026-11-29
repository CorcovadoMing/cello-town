import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';import{FLOWERS}from'../model.js';
const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
test('town specimen drawings keep six distinct finite vector silhouettes without mutating flower data',()=>{
 const source=app.slice(app.indexOf('function gardenBloom('),app.indexOf('const reducedMotion'));
 const snapshots=FLOWERS.map((f,species)=>{
  const out=[],flower={...f,species},before=JSON.stringify(flower);
  const paint=new Proxy({}, {get:(o,k)=>k in o?o[k]:(...v)=>{assert.ok(v.every(Number.isFinite));out.push([k,...v]);}});
  const draw=new Function('g',source+';return gardenBloom;')(paint);draw(0,0,flower);
  assert.ok(out.some(v=>v[0]==='ellipse')&&out.some(v=>v[0]==='quadraticCurveTo'));
  assert.ok(out.every(v=>v[0]!=='fillRect'));assert.equal(JSON.stringify(flower),before);return JSON.stringify(out);
 });
 assert.equal(new Set(snapshots).size,6);
});
test('detailed practice stand remains inside the existing pointer target',()=>{
 const a=app.indexOf('function drawPracticeStand(){'),b=app.indexOf('\n}',a)+2,out=[];
 new Function('rect','stand',app.slice(a,b)+';drawPracticeStand();')((x,y,w,h,c)=>out.push([x,y,w,h,c]),{x:0,y:0});
 assert.ok(out.length>35);for(const[x,y,w,h]of out){assert.ok(x>=-28&&x+w<=28);assert.ok(y>=-48&&y+h<=8);}
});
