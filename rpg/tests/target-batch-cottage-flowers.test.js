import test from 'node:test';
import assert from 'node:assert/strict';
import {cottageFlowerPins,cottageFlowerOffset,cottageFrameInterval,cottageRasterTime,makeCottageFlowers} from '../target-batch-cottage-flowers.js';
const pin=id=>cottageFlowerPins.find(p=>p.id===id);

test('cottage flowers register to exact owner art without crossing moving door',()=>{
 const lupin=pin('lupins-left-of-hydrangeas'),blue=pin('hydrangeas-below-lantern');
 assert.ok(lupin.x<blue.x&&blue.x===1068.5&&blue.y===441);
 assert.deepEqual([blue.width,blue.height],[193,139]);
 assert.deepEqual([blue.x-blue.width/2,blue.y-blue.height],[972,302]);
 assert.ok(blue.x+blue.width/2<1190);
 const white=cottageFlowerPins.filter(p=>p.asset==='white');
 assert.ok(white.every(p=>p.x-p.width/2>=885&&p.x+p.width/2<=1004&&p.y-p.height>=343));
 assert.ok(white.some(p=>p.y-p.height<=352)&&white.some(p=>p.y>=430));
 assert.ok(lupin.y-lupin.height>=285&&lupin.x+lupin.width/2<white.at(-1).x);
 assert.equal(new Set(white.map(p=>p.phase)).size,white.length);
 const ivory=cottageFlowerPins.filter(p=>p.asset==='ivoryDaisy');
 assert.equal(ivory.length,2);
 assert.ok(ivory.every(p=>p.x-p.width/2>885&&p.x+p.width/2<1010&&p.y>=419&&p.y<=431));
 const rear=pin('shaded-shrub-behind-blossoms');
 assert.ok(cottageFlowerPins.indexOf(rear)<cottageFlowerPins.indexOf(blue)&&rear.x+rear.width/2<1060);
 const under=cottageFlowerPins.filter(p=>p.asset==='underleaf');
 assert.equal(under.length,2);
 assert.ok(under.every(p=>cottageFlowerPins.indexOf(p)<cottageFlowerPins.indexOf(white[0])&&p.y>=425&&p.y<=434));
 const pot=pin('window-pot-and-blossoms'),barrel=pin('pink-blossoms-in-existing-barrel');
 assert.equal(pot.x,1503);assert.equal(pot.y,327);assert.equal(pot.asset,'windowFlower');
 assert.equal(barrel.asset,'pink');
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
 const flowers=makeCottageFlowers({blueHydrangea:fake,lupin:fake,windowFlower:fake,white:fake,pink:fake,underleaf:fake,rearShrub:fake,ivoryDaisy:fake,buffer});
 const ctx={save(){},restore(){},drawImage(image,x,y){draw.push([image,x,y]);}};
 flowers.paint(ctx,0);assert.equal(draw.length,17);
 assert.equal(flowers.stats().groups,17);assert.equal(flowers.stats().casts,15);
 assert.ok(draw.every(([,x,y])=>x>=800&&y>=260));
 assert.equal(flowers.stats().frames,0);
 flowers.paint(ctx,2222);assert.equal(flowers.stats().frames,1);
 assert.equal(flowers.casters[0].raster(2222),draw[17][0]);
 flowers.paint(ctx,2225);assert.equal(flowers.stats().frames,1);
 flowers.paint(ctx,2302);assert.equal(flowers.stats().frames,2);
 flowers.paint(ctx,0);assert.equal(draw[0][0],draw.at(-17)[0]);
});
