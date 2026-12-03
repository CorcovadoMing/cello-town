import test from 'node:test';
import assert from 'node:assert/strict';
import {makeBatchOak,oakLeafPose,oakRoot,oakSprayPose,oakWoodWidthAt,oakDirectionalLeafLight,gradeOakDirectionalPixel} from '../target-batch-oak.js';

const recorder=id=>{
 const log=[];
 const gradient={addColorStop(){}};
 const methods={getImageData(x,y,w,h){log.push(['read',w,h]);return {data:new Uint8ClampedArray(w*h*4).fill(255)}},createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},createRadialGradient(){return gradient}};
 const context=new Proxy(methods,{get:(target,k)=>target[k]??((...args)=>log.push([k,...args])),set:(target,k,v)=>{log.push([k,v]);return true}});
 return {id,log,context};
};
function setup(leftDiagonalBranch,leftWholeFoldedLeaf,leftWholeDroopingLeaf,leftWholePaleLowerLeaf){
 const channels=[];
 function buffer(width,height){
  const src=recorder(channels.length);channels.push({...src,width,height});
  return {width,height,id:src.id,getContext:()=>src.context};
 }
 const sprite=id=>({id,width:16,height:12}),trunk=sprite('trunk');
 const oak=makeBatchOak({trunk,spray:sprite('spray'),leaf:sprite('leaf'),leftDiagonalBranch,leftWholeFoldedLeaf,leftWholeDroopingLeaf,leftWholePaleLowerLeaf,buffer});
 return {oak,channels};
}
test('woody base stays anchored while branch and leaf samples vary independently',()=>{
 const {oak,channels}=setup();
 const scene=recorder('scene');
 oak.paint(scene.context,0);oak.paint(scene.context,500);
 const trunks=scene.log.filter(x=>x[0]==='drawImage');
 const wood=trunks.filter(x=>x[1]===trunks[0][1]);
 assert.equal(wood.length,2);
 assert.deepEqual(wood[0].slice(2),wood[1].slice(2));
 assert.equal(wood[0][3]+wood[0][1].height,oakRoot.y);
 const draws=channels[4].log.filter(x=>x[0]==='drawImage');
 const total=oak.sprayCount+oak.leafCount;
 assert.equal(draws.length,total*2);
 assert.equal(draws.slice(0,total).filter(x=>x[1].id===3).length,oak.sprayCount);
 const animated=draws.slice(total);
 assert.ok(animated.every(x=>x.length===4&&typeof x[1].id==='number'));
 assert.equal(animated.filter(x=>channels[x[1].id].log.some(y=>y[0]==='drawImage'&&y[1].id===3)).length,oak.sprayCount);
 assert.notDeepEqual(oakSprayPose(500,0),oakSprayPose(500,1));
 assert.notDeepEqual(oakLeafPose(500,0,0),oakLeafPose(500,0,1));
 assert.deepEqual(oakSprayPose(0,1),{angle:0,x:0,y:0});
 assert.deepEqual(oakLeafPose(0,1,2),{rotation:0,scale:1});
});
test('continuous diagonal wood renders behind foliage but never changes the shadow caster',()=>{
 const branch={id:'diagonal-wood',width:85,height:81};
 const {oak}=setup(branch);
 const scene=recorder('scene'),shadow=recorder('shadow');
 oak.paint(scene.context,500);oak.paintCaster(shadow.context,500);
 const drawn=scene.log.filter(e=>e[0]==='drawImage'),cast=shadow.log.filter(e=>e[0]==='drawImage');
 const at=drawn.findIndex(e=>e[1]===branch);
 assert.ok(at>0&&at<drawn.length-1);
 assert.deepEqual(drawn[at].slice(2),[347,132]);
 assert.deepEqual(drawn.filter(e=>e[1]!==branch),cast);
});
test('complete folded leaf follows native wind without entering the old caster',()=>{
 const leaf={id:'folded-amber-leaf',width:31,height:25};
 const {oak}=setup(undefined,leaf);
 const still=recorder('still'),wind=recorder('wind'),shadow=recorder('shadow');
 oak.paintCanopy(still.context,0);oak.paintCanopy(wind.context,4400);oak.paintCaster(shadow.context,4400);
 const photo=s=>s.log.find(x=>x[0]==='drawImage'&&x[1]===leaf);
 assert.deepEqual(photo(still).slice(2),[453,0]);
 assert.notDeepEqual(photo(wind).slice(2),[453,0]);
 assert.equal(photo(shadow),undefined);
});
test('separate drooping leaf keeps its native wind and stays below the folded leaf without casting',()=>{
 const folded={id:'folded-amber-leaf',width:31,height:25},drooping={id:'drooping-olive-leaf',width:24,height:24};
 const {oak}=setup(undefined,folded,drooping);
 const still=recorder('still'),wind=recorder('wind'),shadow=recorder('shadow');
 oak.paintCanopy(still.context,0);oak.paintCanopy(wind.context,4400);oak.paintCaster(shadow.context,4400);
 const positions=s=>s.log.filter(x=>x[0]==='drawImage'&&(x[1]===drooping||x[1]===folded));
 assert.deepEqual(positions(still),[['drawImage',drooping,472,1],['drawImage',folded,453,0]]);
 assert.deepEqual(positions(wind).map(x=>x[1]),[drooping,folded]);
 assert.notDeepEqual(positions(wind)[0].slice(2),[472,1]);
 assert.equal(positions(shadow).length,0);
});
test('complete lower pale leaf preserves upper draw order and the preexisting caster',()=>{
 const folded={id:'folded',width:31,height:25},drooping={id:'drooping',width:24,height:24},lower={id:'lower',width:29,height:34};
 const {oak}=setup(undefined,folded,drooping,lower);
 const still=recorder('still'),animated=recorder('animated'),shadow=recorder('shadow');
 oak.paintCanopy(still.context,0);oak.paintCanopy(animated.context,4400);oak.paintCaster(shadow.context,4400);
 const subset=s=>s.log.filter(x=>x[0]==='drawImage'&&[lower,drooping,folded].includes(x[1]));
 assert.deepEqual(subset(still),[['drawImage',lower,449,29],['drawImage',drooping,472,1],['drawImage',folded,453,0]]);
 assert.deepEqual(subset(animated).map(x=>x[1]),[lower,drooping,folded]);
 assert.notDeepEqual(subset(animated)[0].slice(2),[449,29]);
 assert.equal(subset(shadow).length,0);
});
test('shadow and visible canopy use one shared pose sample per time',()=>{
 const {oak,channels}=setup(),scene=recorder('scene');
 oak.paintShadow(scene.context,1200);oak.paint(scene.context,1200);
 const sprites=()=>channels[4].log.filter(x=>x[0]==='drawImage').length;
 assert.equal(sprites(),oak.sprayCount+oak.leafCount);
 const fallback=channels.filter(c=>c.width===1005&&c.height===482)[1];
 const dark=fallback.log.find(x=>x[0]==='drawImage');
 assert.equal(dark[1].id,4);
 assert.ok(scene.log.some(x=>x[0]==='drawImage'&&x[1].id===fallback.id));
 oak.paintShadow(scene.context,1201);
 assert.equal(sprites(),2*(oak.sprayCount+oak.leafCount));
});
test('matched branch render keeps left and right source sprites, not a mirror of one',()=>{
 const channels=[];
 const buffer=(width,height)=>{
  const src=recorder(channels.length);channels.push(src);
  return {width,height,id:src.id,getContext:()=>src.context};
 };
 const sprite=id=>({id,width:32,height:24});
 const oak=makeBatchOak({
  trunk:sprite('trunk'),spray:sprite('left'),sprayRight:sprite('right'),leaf:sprite('leaf'),buffer,
  sprayLeftAnchor:[25,22],sprayRightAnchor:[6,20]
 });
 const scene=recorder('scene');
 oak.paintShadow(scene.context,0);oak.paint(scene.context,0);
 const paint=channels[7].log;
 const sourceId=x=>channels[x[1].id].log.find(y=>y[0]==='drawImage')?.[1]?.id;
 const branches=paint.filter(x=>x[0]==='drawImage'&&[3,5].includes(sourceId(x)));
 assert.equal(branches.length,oak.sprayCount);
 const l=branches.find(x=>sourceId(x)===3),r=branches.find(x=>sourceId(x)===5);
 assert.ok(l&&r);
 assert.equal(channels[3].log.find(x=>x[0]==='drawImage')[1].id,'left');
 assert.equal(channels[5].log.find(x=>x[0]==='drawImage')[1].id,'right');
 assert.ok(l[2]<-l[1].width*.7&&r[2]>-r[1].width*.3);
 const blades=paint.filter(x=>x[0]==='drawImage'&&sourceId(x)==='leaf');
 assert.equal(blades.length,oak.leafCount);
 assert.ok(blades.some(x=>x[1].width>=35)&&blades.some(x=>x[1].width<20));
 assert.equal(oak.root.y,438);
});

test('depth can repaint the wind canopy without drawing wood, and taper leaves upper anchors unchanged',()=>{
 const {oak}=setup(),scene=recorder('scene');
 oak.paintCanopy(scene.context,450);
 const calls=scene.log.filter(x=>x[0]==='drawImage');
 assert.equal(calls.length,1);
 assert.equal(calls[0][1].id,4);
 assert.equal(oakWoodWidthAt(170),1);
 assert.ok(oakWoodWidthAt(320)<.81);
 assert.ok(oakWoodWidthAt(432)>oakWoodWidthAt(320));
});

test('repeated depth and light trunk passes use one native blit with no draw-time scaling',()=>{
 const {oak,channels}=setup(),scene=recorder('scene');
 oak.paintTrunk(scene.context);oak.paintTrunk(scene.context);oak.paintTrunk(scene.context);
 assert.equal(scene.log.length,3);
 assert.deepEqual(scene.log[0],scene.log[1]);
 assert.equal(scene.log[0][0],'drawImage');
 assert.equal(scene.log[0].length,4);
 assert.equal(channels[10].log.filter(x=>x[0]==='drawImage').length,1);
});

test('solar foliage draws do not build the separate fallback shadow and the fallback stays pose exact',()=>{
 const {oak,channels}=setup(),scene=recorder('scene');
 const paintCalls=()=>channels[4].log.filter(x=>x[0]==='drawImage').length;
 const shadows=()=>channels.filter(c=>c.width===1005&&c.height===482);
 const fallbackCalls=()=>shadows()[1]?.log.filter(x=>x[0]==='drawImage').length??0;
 oak.paint(scene.context,300);
 oak.paint(scene.context,400);
 assert.equal(shadows().length,1);assert.equal(fallbackCalls(),0);
 const before=paintCalls();
 oak.paintShadow(scene.context,400);
 oak.paintShadow(scene.context,400);
 assert.equal(paintCalls(),before);
 assert.equal(shadows().length,2);assert.equal(fallbackCalls(),1);
 oak.paintShadow(scene.context,500);
 assert.equal(fallbackCalls(),2);
 assert.equal(paintCalls()-before,oak.sprayCount+oak.leafCount);
});

test('the real oak caster contains its full off-camera canopy rather than clipping at the viewport',()=>{
 const {oak}=setup(),s=recorder('lighting');
 oak.paint(s.context,0);const c=s.log.filter(r=>r[0]==='drawImage').at(-1);
 const {x,y,w,h}=oak.casterBounds;
 assert.ok(x<0&&y<0&&x<=c[2]&&y<=c[3]);
 assert.ok(x+w>=c[2]+c[1].width&&y+h>=c[3]+c[1].height);
 assert.ok(y+h>=oakRoot.y);
});
test('small leaves turn more gently than the previous rapid flutter',()=>{
 for(let i=0;i<20;i++)for(let j=0;j<4;j++)for(let t=137;t<1500;t+=37){
  const a=oakLeafPose(t,i,j),b=oakLeafPose(t+16,i,j);
  assert.ok(Math.abs(a.rotation-b.rotation)<.012);
  assert.ok(Math.abs(a.scale-b.scale)<.003);
 }
});

test('redrawn shaft stays cached, widens below the upper forks, and leaves crown/wind untouched',()=>{
 function version(redrawnTrunk){
  const channels=[];
  const buffer=(width,height)=>{
   const src=recorder(channels.length);channels.push(src);
   return {width,height,id:src.id,getContext:()=>src.context};
  };
  const art=id=>({id,width:32,height:28});
  const oak=makeBatchOak({trunk:art('trunk'),spray:art('left'),sprayRight:art('right'),leaf:art('leaf'),redrawnTrunk,buffer});
  const scene=recorder('scene');
  oak.paint(scene.context,1000);
  const trunkRows=channels[6].log.filter(x=>x[0]==='drawImage');
  return {scene:scene.log,oak,trunkRows};
 }
 const old=version(false),next=version(true);
 assert.deepEqual(old.oak.root,next.oak.root);
 assert.equal(next.oak.leafCount,old.oak.leafCount);
 assert.equal(next.oak.sprayCount,old.oak.sprayCount);
 assert.equal(next.trunkRows[80][8],old.trunkRows[80][8]);
 assert.ok(next.trunkRows[309][8]>old.trunkRows[289][8]*1.18);
 assert.equal(next.scene.filter(x=>x[0]==='drawImage').length,2);
});

test('both crown shoulders have exposed tips and recessed greens without grading bark or alpha',()=>{
 const lit=oakDirectionalLeafLight(125,52),rightTip=oakDirectionalLeafLight(484,52);
 const leftRecess=oakDirectionalLeafLight(200,196,-.27),recess=oakDirectionalLeafLight(406,193,-.34);
 assert.ok(lit>.68&&rightTip>.65&&Math.abs(rightTip-lit)<.12);
 assert.ok(recess<-.35&&leftRecess<-.35&&Math.abs(recess-leftRecess)<.12);
 assert.ok(oakDirectionalLeafLight(406,193,.25)>recess+.5);
 const base=[84,128,44,197],front=Uint8ClampedArray.from(base),behind=Uint8ClampedArray.from(base);
 gradeOakDirectionalPixel(front,0,lit);gradeOakDirectionalPixel(behind,0,recess);
 assert.ok(front[1]>base[1]&&behind[1]<base[1]);assert.equal(front[3],base[3]);assert.equal(behind[3],base[3]);
 const bark=[153,106,59,206],wood=Uint8ClampedArray.from(bark);
 gradeOakDirectionalPixel(wood,0,lit);gradeOakDirectionalPixel(wood,0,recess);
 assert.deepEqual([...wood],bark);
});

test('sunlit blade bases keep more pigment than naturally brighter tips',()=>{
 const base=Uint8ClampedArray.from([65,110,39,190]);
 const tip=Uint8ClampedArray.from([115,164,64,190]);
 gradeOakDirectionalPixel(base,0,.93);gradeOakDirectionalPixel(tip,0,.93);
 assert.ok(tip[1]-164>=base[1]-110+10);
 assert.equal(base[3],tip[3]);
});

test('oak preparation packs completed local sprites into one bounded atlas and can read locally after a failure',()=>{
 const build=(fail)=>{
  let atlasReads=0;const local=[];
  const buffer=(width,height)=>{
   const {id,log,context}=recorder(local.length),canvas={id,width,height,getContext:()=>context};
   if(width===1024)canvas.getContext=()=>new Proxy(context,{get(target,key){
    if(key==='getImageData')return (...args)=>{atlasReads++;if(fail)throw Error('atlas unavailable');return target.getImageData(...args);};
    return target[key];
   }});
   local.push(log);return canvas;
  };
  const art=id=>({id,width:32,height:28});
  const oak=makeBatchOak({trunk:art('trunk'),spray:art('left'),sprayRight:art('right'),leaf:art('tip'),buffer});
  return {atlasReads,localReads:local.flat().filter(row=>row[0]==='read'&&row[1]!==1024).length,groups:oak.sprayCount+oak.leafCount};
 };
 const packed=build(false),fallback=build(true);
 assert.equal(packed.atlasReads,1);assert.equal(fallback.atlasReads,1);
 assert.equal(packed.groups,fallback.groups);
 assert.equal(fallback.localReads-packed.localReads,packed.groups);
});
