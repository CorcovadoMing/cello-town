import {MUSIC_ROOM_APPROACH} from '../music-room-art.js';
import test from 'node:test';import assert from 'node:assert/strict';import {createTownArt,drawBackFence,BACK_FENCE_LAYOUT} from '../art-slice.js';
const gradients=(ops,k,args)=>{
 const colorStops=[];ops.push([k,...args,colorStops]);
 return {addColorStop:(at,ink)=>colorStops.push([at,ink])};
};
test('whole foliage palettes and clustered layers vary by tree but bake deterministically',()=>{
 const trees=[[45,99,1.5],[115,105,1.3],[325,87,1.4]];
 const build=()=>{const calls=[];const art=createTownArt(()=>{const ops=[];calls.push(ops);const context=new Proxy({fillStyle:''},{get:(o,k)=>k in o?o[k]:(...args)=>k.startsWith('create')?gradients(ops,k,args):ops.push([k,o.fillStyle,...args])});return{width:0,height:0,getContext:()=>context}},trees);return{calls,art}};
 const a=build(),b=build();assert.equal(JSON.stringify(a.calls),JSON.stringify(b.calls));
 const accents=a.calls.slice(1).map(ops=>ops.filter(op=>op[0]==='fillRect'||op[0]==='fill'));
 assert.equal(new Set(accents.map(JSON.stringify)).size,3);
 for(const ops of a.calls.slice(1)){
  assert.equal(ops.filter(op=>op[0]==='clip').length,4,'four separately shaded and clipped leaf clusters');
  assert.equal(ops.filter(op=>op[0]==='createRadialGradient').length,4);
  assert.ok(ops.filter(op=>op[0]==='quadraticCurveTo').length>=520);
  assert.ok(!ops.some(op=>op[0]==='fillRect'),'tree is painted without pixel tiles');
 }
 const before=JSON.stringify(a.calls);for(let i=0;i<20;i++)a.art.drawTree({drawImage(){}},45,99,1.5,i*100,1);assert.equal(JSON.stringify(a.calls),before);
});
test('main trail remains joined, with no old lane marks and the branch following the door',()=>{
 const contexts=[];createTownArt(()=>{const ops=[];contexts.push(ops);const c=new Proxy({fillStyle:''},{get:(o,k)=>k in o?o[k]:(...args)=>k.startsWith('create')?gradients(ops,k,args):ops.push([k,o.fillStyle,...args])});return{width:0,height:0,getContext:()=>c}},[]);
 const ops=contexts[0],road=ops.findIndex(a=>a[0]==='fillRect'&&a[1]==='#d0c298');assert.ok(road>=0);
 assert.deepEqual(ops.slice(road,road+3),[['fillRect','#d0c298',170,298,620,72],['fillRect','#d0c298',428,300,72,260],['fillRect','#d0c298',MUSIC_ROOM_APPROACH.soil.x,MUSIC_ROOM_APPROACH.soil.y,MUSIC_ROOM_APPROACH.soil.w,MUSIC_ROOM_APPROACH.soil.h]]);
 assert.ok(!ops.slice(road).some(a=>a[0]==='fillRect'&&a[1]==='#beae83'));
 const {centerX,landing}=MUSIC_ROOM_APPROACH;
 const wood=ops.filter(a=>['#b88958','#bc9060'].includes(a[1]));
 assert.deepEqual(wood.map(([, ,x,y,w,h])=>[x+w/2,y-landing.y,w,h]),[[centerX,0,48,4],[centerX,7,42,4],[centerX,15,38,4]]);
 assert.ok(!ops.some(a=>a[1]==='#bfbaaa'),'no old slate');
});
test('private art caches once and exposes drawing only, with finite bounded surfaces',()=>{let allocations=0;const context=new Proxy({},{get:(o,k)=>k in o?o[k]:(...args)=>{for(const x of args)if(typeof x==='number')assert.ok(Number.isFinite(x));if(k.startsWith('create'))return {addColorStop(){}};}});const trees=[[325,87,1.4],[139,279,1.2],[585,495,1.3]],before=JSON.stringify(trees);const art=createTownArt(()=>{allocations++;return{width:0,height:0,getContext:()=>context}},trees);assert.equal(allocations,4);assert.ok(art.stats.rgbaBytes<4_000_000);for(let i=0;i<600;i++){art.drawGround(context);art.drawTree(context,325,87,1.4,i,1);art.drawBench(context);art.drawBed(context)}assert.equal(allocations,4);assert.equal(JSON.stringify(trees),before);assert.equal(art.stats.animatedArtLayers,0);assert.deepEqual(Object.keys(art).sort(),['drawBed','drawBench','drawGround','drawTree','stats']);});

test('connected road mouths have continuous soil, with perimeter and texture preserved',()=>{
 const ops=[];const context=new Proxy({fillStyle:''},{get:(o,k)=>k in o?o[k]:(...args)=>k.startsWith('create')?gradients(ops,k,args):ops.push([k,o.fillStyle,...args])});
 createTownArt(()=>({width:0,height:0,getContext:()=>context}),[]);
 const road=ops.findIndex(a=>a[0]==='fillRect'&&a[1]==='#d0c298');
 const paint=ops.slice(road),pixel=(x,y)=>{let color=null;for(const [kind,c,px,py,w,h]of paint)if(kind==='fillRect'&&x>=px&&x<px+w&&y>=py&&y<py+h)color=c;return color;};
 // Both former three-pixel end caps disappear at each mouth, not at grass edges.
 for(const [x,y,w]of [[428,367,72],[638,295,76]])for(let dy=0;dy<6;dy++)for(let dx=0;dx<w;dx++)assert.equal(pixel(x+dx,y+dy),'#d0c298');
 // Core width agrees with playable soil; irregular margins blend outside it.
 for(const [x,y] of [[170,298],[619,300],[695,298],[789,300],[427,369],[500,367],[428,557],[638,263],[638,238]])assert.equal(pixel(x,y),'#d0c298');
 // First stroke follows the outer verge with curves and changing depth,
 // tapering down at each end. The remaining five strokes grade to soil.
 const edge=paint.findIndex(a=>a[0]==='moveTo'&&a[2]===170&&a[3]===298);
 const fade=paint.findIndex(a=>a[0]==='fill'&&a[1]==='#ceb78e20');
 assert.ok(edge>=0&&fade>edge);
 const curve=paint.slice(edge,fade).filter(a=>a[0]==='quadraticCurveTo');
 assert.ok(curve.length>45,'the whole north verge is continuously painted');
 assert.ok(new Set(curve.map(a=>Math.round(a[5]))).size>=5,'transition width changes');
 assert.ok(curve.every(([, ,x,y,x2,y2])=>x>=170&&x<=638&&x2>=170&&x2<=638&&y<298&&y>287&&y2<298&&y2>287));
 const bands=['#ceb78e20','#c8b88c3b','#cdbb9253','#d0c29885','#d0c298b2','#d0c298d3'];
 for(const ink of bands)assert.equal(paint.filter(a=>a[0]==='fill'&&a[1]===ink).length,11);
 assert.equal(pixel(310,283),null);
 assert.ok(!paint.some(a=>a[1]==='#beae83'));
 const {x,y,w,h}=MUSIC_ROOM_APPROACH.soil,trail=[[170,298,620,72],[428,370,72,190],[x,y,w,Math.min(h,298-y)]];
 assert.deepEqual(paint.filter(a=>a[0]==='rect').map(a=>a.slice(2)),trail);
 assert.equal(paint.filter(a=>a[0]==='clip').length,1);
 const stones=paint.filter(a=>a[0]==='ellipse');
 assert.ok(stones.length>170);
 assert.ok(stones.every(([, ,x0,y0])=>trail.some(([px,py,pw,ph])=>x0>=px&&x0<=px+pw&&y0>=py&&y0<=py+ph)));
 assert.ok(new Set(stones.slice(0,80).map(a=>Math.round(a[3]))).size>35,'stones do not land on the same repetitive lane');
 assert.equal(paint.filter(a=>a[0]==='createRadialGradient').length,9);
});


test('rear fence has symmetric terminated ends and fixed post spacing',()=>{
 const capture=()=>{const ops=[];drawBackFence({fillStyle:'',fillRect(x,y,w,h){ops.push([this.fillStyle,x,y,w,h]);}});return ops;};
 const ops=capture();assert.deepEqual(ops,capture());const f=BACK_FENCE_LAYOUT;assert.equal(f.startX,960-(f.startX+(f.postCount-1)*f.spacing+f.postWidth));assert.equal(f.postCount,34);assert.equal(f.spacing,28);
 const painted=new Set();for(const [color,x,y,w,h]of ops){assert.match(color,/^#[0-9a-f]{6}$/);for(const n of[x,y,w,h])assert.ok(Number.isInteger(n));assert.ok(w>0&&h>0);assert.ok(x>=15&&x+w<=945);for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++)painted.add(`${x+dx},${y+dy}`);}
 for(const id of painted){const[x,y]=id.split(',').map(Number);assert.ok(painted.has(`${959-x},${y}`),'fence silhouette mirrors around map center');}
 for(const x of[15,939])for(let y=32;y<61;y++)for(let dx=0;dx<6;dx++)assert.ok(painted.has(`${x+dx},${y}`));
});
