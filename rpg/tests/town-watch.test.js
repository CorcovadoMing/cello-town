import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {breezeAt,GRASS_PATCHES,POND_SHOT,WATCH_VIEWS} from '../town-breeze.js';
test('fixed map and pond options preserve the original controls, with no motion required',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 assert.deepEqual([...html.matchAll(/data-watch-view="(\w+)"/g)].map(m=>m[1]),WATCH_VIEWS);
 assert.match(html,/id="town-watch" hidden/);
 assert.match(app,/if\(dlg.open\|\|enteringRoom\|\|watchView!=='play'\)return/);
 assert.match(app,/if\(e.key==='Escape'\)\{e.preventDefault\(\);selectWatchView\('play'\)/);
 assert.ok(POND_SHOT.eye[1]>40&&POND_SHOT.eye[1]<80);
});
test('world-space gusts vary with position and time without jitter at rest',()=>{
 assert.equal(breezeAt(3000,150,200,'rain',false),0);
 const a=breezeAt(0,10,100,'breeze');
 assert.notEqual(a,breezeAt(0,110,100,'breeze'));
 assert.notEqual(a,breezeAt(1000,10,100,'breeze'));
 assert.ok(a>breezeAt(0,10,100,'sun'));
 for(const [x,z,rx,rz,n] of GRASS_PATCHES)assert.ok(x>rx&&x+rx<960&&z>rz&&z+rz<560&&n>1);
});

test('each weather sky has its own silhouette with a solar disk only on sunny days',async()=>{
 const {makePondHorizon}=await import('../town-breeze.js');
 const prior=globalThis.document;
 try{
  const read=weather=>{
   const calls=[],gradient={addColorStop(...a){calls.push(['stop',...a]);}};
   const c=new Proxy({}, {get(o,k){if(k in o)return o[k];
     return (...v)=>{
      if(k==='createImageData')return {data:new Uint8ClampedArray(v[0]*v[1]*4)};
      if(k==='putImageData'){calls.push([k,v[0].data.some((x,i)=>i%4===3&&x>40)]);return;}
      calls.push([k,...v]);return String(k).includes('Gradient')?gradient:undefined;
    };}});
   globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>c})};
   const T={CanvasTexture:class{constructor(source){this.image=source;}},SRGBColorSpace:'srgb'};
   const texture=makePondHorizon(T,weather);
   assert.equal(texture.image.width,960);assert.equal(texture.colorSpace,'srgb');
   return calls;
  };
  const sun=read('sun'),breeze=read('breeze'),rain=read('rain');
  const n=(list,op)=>list.filter(c=>c[0]===op).length;
  assert.deepEqual([n(sun,'arc'),n(breeze,'arc'),n(rain,'arc')],[1,0,0]);
  assert.deepEqual([n(sun,'rotate'),n(breeze,'rotate'),n(rain,'rotate')],[0,1,0]);
  assert.ok(n(rain,'drawImage')>n(breeze,'drawImage'));
  for(const branch of [sun,breeze,rain])assert.ok(branch.filter(c=>c[0]==='putImageData').every(c=>c[1]));
 }finally{
  if(prior===undefined)delete globalThis.document;
  else globalThis.document=prior;
 }
});

test('only the town map has movement focus; watch buttons may leave observation but do not move the player',async()=>{
 const {runInNewContext}=await import('node:vm');
 const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 const snippet=app.slice(app.indexOf('const dirs={ArrowUp:'),app.indexOf('canvas.onpointerdown='));
 const canvas={},body={},documentElement={},journal={},watch=[{focus(){}},{}],listeners={},docListeners={},keys=new Set();
 const sandbox={canvas,watchButtons:watch,dlg:{open:false},enteringRoom:false,firstMapPainted:true,keys,
  document:{body,documentElement,addEventListener:(k,f)=>docListeners[k]=f},window:{addEventListener:(k,f)=>listeners[k]=f},
  teacherApproach:{cancel(){}},selectWatchView(view){sandbox.watchView=view;},target:null,watchView:'play',
  interact(){sandbox.interactions++;},interactions:0};
 runInNewContext(snippet,sandbox);
 const deduce=(target,key,mod={})=>{
  const e={key,target,preventDefault(){this.defaultPrevented=true;},...mod};
  listeners.keydown(e);return !!e.defaultPrevented;
 };
 assert.equal(deduce(journal,'ArrowRight'),false);
 assert.equal(deduce(journal,'e'),false);assert.equal(sandbox.interactions,0);
 assert.equal(deduce(body,'d',{metaKey:true}),false);
 assert.equal(deduce(canvas,'ArrowRight'),true);assert.ok(keys.has('right'));
 docListeners.focusin({target:journal});assert.equal(keys.size,0);
 assert.equal(deduce(canvas,'Enter'),true);assert.equal(sandbox.interactions,1);
 assert.equal(deduce(body,'ArrowLeft'),true);
 listeners.keyup({key:'ArrowLeft'});assert.equal(keys.size,0);
 sandbox.watchView='pond';
 assert.equal(deduce(journal,'Escape'),false);assert.equal(sandbox.watchView,'pond');
 assert.equal(deduce(watch[1],'ArrowRight'),false);
 assert.equal(deduce(watch[1],'Escape'),true);assert.equal(sandbox.watchView,'play');
});
