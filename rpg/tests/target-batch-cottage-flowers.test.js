import test from 'node:test';
import assert from 'node:assert/strict';
import {cottageFlowerPins,cottageFlowerOffset,cottageFrameInterval,cottageRasterTime,cottageHydrangeaPinkPin,makeCottageFlowers} from '../target-batch-cottage-flowers.js';
const pin=id=>cottageFlowerPins.find(p=>p.id===id);

test('cottage flowers register to exact owner art without crossing moving door',()=>{
 const lupin=pin('lupins-left-of-hydrangeas'),blue=pin('hydrangeas-below-lantern');
 assert.ok(lupin.x<blue.x&&blue.x===1068.5&&blue.y===441);
 assert.deepEqual([blue.width,blue.height],[193,139]);
 assert.deepEqual([blue.x-blue.width/2,blue.y-blue.height],[972,302]);
 assert.ok(blue.x+blue.width/2<1190);
 const white=pin('white-blossoms-aligned');
 for(const p of [lupin,white]){
  assert.deepEqual([p.width,p.height],[194,158]);
  assert.deepEqual([p.x-p.width/2,p.y-p.height],[817,280]);
 }
 assert.notEqual(white.phase,lupin.phase);
 const rear=pin('shaded-shrub-behind-blossoms');
 assert.ok(cottageFlowerPins.indexOf(rear)<cottageFlowerPins.indexOf(blue)&&rear.x+rear.width/2<1060);
 const pot=pin('window-pot-and-blossoms'),barrel=pin('pink-blossoms-in-existing-barrel');
 assert.equal(pot.x,1502.5);assert.equal(pot.y,329);assert.equal(pot.asset,'windowFlower');
 assert.equal(barrel.asset,'barrelFlower');
 assert.deepEqual(cottageFlowerPins.filter(p=>p.x>=1335&&p.x<=1420).map(p=>p.id),['pink-blossoms-in-existing-barrel']);
 assert.deepEqual([barrel.x-barrel.width/2,barrel.y-barrel.height],[1341,331]);
 assert.deepEqual([pot.x-pot.width/2,pot.y-pot.height],[1466,268]);
 assert.ok(barrel.y<400&&barrel.x-barrel.width/2>1328);
 assert.ok(cottageFlowerPins.every(p=>p.x+p.width/2<1197||p.x-p.width/2>1328));
});
test('wind drives different tips but never lifts a potted base or animates reduced motion',()=>{
 for(const p of cottageFlowerPins){
  assert.deepEqual(cottageFlowerOffset(0,p,.2,1),{x:0,y:0});
  assert.deepEqual(cottageFlowerOffset(3500,p,.5,0),{x:0,y:0});
  assert.notDeepEqual(cottageFlowerOffset(2500,p,.13,1),cottageFlowerOffset(2500,p,.85,1));
  assert.ok(Math.abs(cottageFlowerOffset(2500,p,.32,1).x)<5);
 }
 const pot=pin('window-pot-and-blossoms');
 assert.deepEqual(cottageFlowerOffset(2300,pot,.5,.31),{x:0,y:0});
 assert.notDeepEqual(cottageFlowerOffset(2300,pot,.5,.95),{x:0,y:0});
});
test('cottage wind samples every 40 ms with staggered groups and no extra future pose',()=>{
 assert.equal(cottageFrameInterval,40);
 for(let phase=0;phase<4;phase++){
  for(let now=101;now<261;now++){
   const pose=cottageRasterTime(now,phase);
   assert.ok(pose<=now&&now-pose<cottageFrameInterval);
   assert.equal(cottageRasterTime(now+cottageFrameInterval,phase)-pose,cottageFrameInterval);
  }
 }
 assert.equal(new Set([0,1,2,3].map(i=>cottageRasterTime(154,i))).size,4);
});
test('independent alpha-backed draws and coherent caster raster cache',()=>{
 const draw=[],fake={width:13,height:12};
 function buffer(w,h){
  const g={drawImage(){},getImageData(){const data=new Uint8ClampedArray(w*h*4);for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++)data[(y*w+x)*4+3]=160;return {data};},
   createImageData(){return {data:new Uint8ClampedArray(w*h*4)};},putImageData(){},translate(){},scale(){}};
  return {width:w,height:h,getContext(){return g;}};
 }
 const flowers=makeCottageFlowers({blueHydrangea:fake,lupin:fake,windowFlower:fake,barrelFlower:fake,white:fake,pink:fake,rearShrub:fake,buffer});
 const ctx={save(){},restore(){},drawImage(image,x,y){draw.push([image,x,y]);}};
 flowers.paint(ctx,0);assert.equal(draw.length,7);
 assert.equal(flowers.stats().groups,7);assert.equal(flowers.stats().casts,5);
 assert.ok(draw.every(([,x,y])=>x>=800&&y>=260));
 assert.equal(flowers.stats().frames,0);
 flowers.paint(ctx,2222);assert.equal(flowers.stats().frames,1);
 assert.equal(flowers.casters[0].raster(2222),draw[7][0]);
 flowers.paint(ctx,2225);assert.equal(flowers.stats().frames,1);
 flowers.paint(ctx,2302);assert.equal(flowers.stats().frames,2);
 flowers.paint(ctx,0);assert.equal(draw[0][0],draw.at(-7)[0]);
});

test('reference companion pink replaces only its verge pin at native scale',()=>{
 const p=cottageHydrangeaPinkPin;
 assert.deepEqual([p.x-p.width/2,p.y-p.height,p.width,p.height],[1061,398,113,58]);
 assert.deepEqual(cottageFlowerOffset(2300,p,.2,.1),{x:0,y:0});
 assert.notDeepEqual(cottageFlowerOffset(2300,p,.2,.95),{x:0,y:0});
 const native={naturalWidth:113,naturalHeight:58}, fake={width:13,height:12}, art=[];
 function buffer(w,h){
  const g={drawImage(img){art.push(img);},getImageData(){const data=new Uint8ClampedArray(w*h*4);for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++)data[(y*w+x)*4+3]=160;return {data};},
   createImageData(){return {data:new Uint8ClampedArray(w*h*4)};},putImageData(){},translate(){},scale(){}};
  return {width:w,height:h,getContext(){return g;}};
 }
 const opts={blueHydrangea:fake,lupin:fake,windowFlower:fake,barrelFlower:fake,white:fake,pink:fake,rearShrub:fake,buffer};
 const batch=makeCottageFlowers({...opts,nativeVergePink:native});
 assert.equal(batch.stats().groups,7);
 assert.equal(art.filter(x=>x===native).length,1);
 assert.equal(batch.stats().casts,4);
 assert.throws(()=>makeCottageFlowers({...opts,nativeVergePink:fake}),/dimensions disagree/);
});

test('freestanding cottage groups can occlude a rear actor, unlike the window box',async()=>{
 const {cottageActorOccluders,cottageFlowerPins}=await import('../target-batch-cottage-flowers.js');
 const layers=cottageFlowerPins.map(p=>({id:p.id,x:p.x-p.width/2,y:p.y-p.height,w:p.width,h:p.height,depth:p.y}));
 const at=(x,y)=>cottageActorOccluders(layers,y,{x:x-60,y:y-140,w:120,h:154}).map(p=>p.id);
 assert.ok(at(861,370).includes('lupins-left-of-hydrangeas'));
 assert.ok(at(978,321).includes('shaded-shrub-behind-blossoms'));
 assert.deepEqual(at(848,456),[]);
 assert.ok(at(1450,390).includes('pink-blossoms-in-existing-barrel'));
 assert.deepEqual(at(1500,390),[],'window box remains part of the fixed facade');
});
