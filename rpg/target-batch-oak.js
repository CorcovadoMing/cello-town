// Reference stage coordinates (1672 × 941). Strong central forks are fixed;
// overlapping sprays share the gust but move from their own branch joints.
export const oakRoot=Object.freeze({x:273,y:438});
const TAU=Math.PI*2;
// Bounding rather than copying the reference: lower boughs project forward
// at left and open right over the fence. Keep gaps inside the central fork
// and immediately under the right bough; a continuous lid loses its silhouette.
const layout=[
 [207,174,143,-.29,0],[173,131,146,.18,0],[130,118,133,.07,0],[89,118,133,-.12,0],
 [237,149,151,.04,0],[255,110,172,.13,0],[188,69,151,.39,0],[165,58,140,.10,0],
 [119,57,153,.00,0],[62,76,132,-.20,0],[224,30,168,.65,0],
 [292,163,127,-.08,1],[324,137,164,.38,1],[351,124,151,.32,1],
 [391,103,180,.18,1],[452,116,142,-.03,1],[505,111,127,-.28,1],
 [284,94,160,.21,1],[320,64,177,.13,1],[371,60,177,.02,1],
 [413,60,166,-.08,1],[474,52,146,-.16,1],[519,47,118,-.34,1],
 [261,38,157,-.04,1],[307,32,171,-.07,1],[371,22,167,-.07,1],
 [202,186,155,-.43,0],[153,161,143,-.34,0],[96,157,116,-.43,0],
 [293,164,114,.26,1],[324,144,157,.34,1],
 [366,160,156,.26,1],[409,140,160,.20,1],[462,136,147,-.06,1]
];
// Hand-positioned near foliage pads traced by eye against the 1672×941
// reference: each [forkX,forkY,foliageX,foliageY,halfWidth,halfHeight,count].
// The first five cover the drooping left shoulder, five fill the lit
// right bough rising toward screen right; distant canopy stays off the top.
// The center is intentionally thin between the fork's visible fingers.
const nearFoliage=[
 [204,177,74,145,53,32,18],[203,151,133,157,60,34,21],
 [226,199,177,119,57,39,26],[218,132,184,73,76,34,26],
 [154,115,107,68,68,35,20],[262,123,300,87,31,26,9],
 [323,133,368,104,42,34,14],[359,139,418,91,55,39,24],
 [401,114,468,87,64,45,27],[452,100,525,73,63,46,26],
 [473,114,580,89,45,37,19],[484,87,601,43,58,37,18],
 [417,67,507,22,72,35,19],[413,154,479,137,51,23,13],
 [460,140,536,145,45,24,13],[225,113,228,26,77,35,14]
];
// Back canopy, shoulder sprays, then the hanging edge. Each row names
// a branch attachment, orientation, material and light exposure. Both
// halves use the same tonal and leaf-size inventory, not mirrored shapes.
const referenceBranches=[
 // Cool recessed foliage stays continuous behind the middle fork.
 [104,46,127,-.27,0,2,-.42],[201,72,158,.37,0,2,-.37],
 [249,98,176,.28,0,2,-.34],[258,152,116,.26,0,2,-.43],
 [328,54,165,.07,1,2,-.36],[397,64,165,-.17,1,2,-.45],
 [438,114,166,-.26,1,2,-.38],[373,161,158,.15,1,2,-.44],
 [399,172,124,.24,1,2,-.34],[209,159,113,.12,0,2,-.27],
 [235,92,143,.17,1,2,-.39,72],[398,108,151,-.14,0,2,-.42,73],
 [287,151,125,.06,1,2,-.35,74],
 // The middle shoulders carry distinct shaded and sunlit green.
 [151,143,151,-.18,0,1,-.07],[189,173,141,-.23,0,1,.25],
 [224,136,159,.27,0,0,.04],[212,92,146,.44,0,1,.47],
 [119,117,144,.11,0,0,.16],[236,56,147,.20,0,0,-.02],
 [308,35,153,.22,1,0,.28],[348,56,161,-.10,1,1,.11],
 [394,89,163,-.09,1,1,.37],[453,102,149,-.20,1,1,.57],
 [434,152,119,.14,1,0,.06],[361,174,141,.20,1,1,.25],
 [343,121,142,-.17,0,1,-.07,75],[274,125,122,.13,1,1,.04,76],
 [318,73,106,-.17,1,0,.10,77],
 // Shorter clusters overlap at the front, with staggered hanging tips.
 [194,189,118,-.35,0,0,.26],[209,210,106,-.26,0,1,.13],
 [258,198,86,.22,0,0,-.16],[298,191,82,.39,1,0,-.15],
 [322,207,91,.28,1,1,.19],[387,180,115,.14,1,1,.02],
 [432,172,110,-.13,1,0,.20],[479,133,115,-.04,1,0,.15],
 [159,64,133,.13,0,1,.54],[266,36,139,.22,0,1,.40],
 [416,48,149,-.23,1,1,.23],[488,63,116,-.27,1,0,.28],
];
export function oakDirectionalLeafLight(x,y,front=0){
 const left=1-ease(17,310,Math.hypot((x-124)*.85,(y-52)*1.57));
 const right=1-ease(23,301,Math.hypot((x-484)*.86,(y-52)*1.49));
 const fold=ease(84,227,y)*(.42+.20*(1-ease(55,167,Math.abs(x-305))));
 const pulse=.095*Math.sin(x*.037+y*.043)+.075*Math.sin(x*.079-y*.056);
 return Math.max(-1,Math.min(1,.64*left+.68*right-.48*fold+front+pulse));
}
export function gradeOakDirectionalPixel(data,k,light){
 if(!data[k+3])return;
 const r=data[k],g=data[k+1],b=data[k+2];
 // Leaf pigments yield here. The orange-brown branch texture and alpha are
 // untouched, so shadows see real foliage and bark at every actual pose.
 const mask=ease(-8,14,g-r)*ease(9,36,g-b);
 // Keep the painted tips luminous while letting darker leaf bases retain their pigment.
 const tip=ease(103,164,g);
 const sunny=Math.max(0,light)*mask*(.48+.52*tip)*(1-.5*ease(195,244,g));
 const shade=Math.max(0,-light)*mask;
 data[k]=r+26*sunny-18*shade;
 data[k+1]=g+33*sunny-14*shade;
 data[k+2]=b+9*sunny-3*shade;
}
const hash=(a,b)=>{const n=Math.sin(a*12.9898+b*78.233)*43758.5453;return n-Math.floor(n);};
export function oakSprayPose(ms,index){
 const time=Math.max(0,ms)/1700,jitter=hash(index,11),rise=ease(0,850,ms);
 if(!(ms>0))return {angle:0,x:0,y:0};
 // Gusts arrive on the left first, then follow the branches rightward.
 const gust=Math.sin(time*1.72-index*.044)+.42*Math.sin(time*2.91+index*.027+.51);
 const flutter=Math.sin(time*(3.50+jitter*1.55)+index*.81);
 return {angle:rise*(.016*gust+.005*flutter),x:rise*.24*gust,y:rise*.15*flutter};
}
function leafCoefficients(index,twig){
 return [hash(index,twig+9)*TAU,3.0+hash(index,twig+2)*1.8];
}
function leafPoseAt(time,phase,rate,rise=1){
 const flex=Math.sin(time*rate+phase),tremble=Math.sin(time*2.9+phase*.61);
 return {rotation:rise*(.067*flex+.026*tremble),scale:1+rise*.021*Math.sin(time*3.3+phase)};
}
export function oakLeafPose(ms,index,twig){
 if(!(ms>0))return {rotation:0,scale:1};
 return leafPoseAt(ms/1700,...leafCoefficients(index,twig),ease(0,850,ms));
}
function cropRGBA(img,buffer,box){
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
 if(!w||!h)throw TypeError('Missing decoded oak sprite');
 let x0=w,y0=h,x1=-1,y1=-1;
 // The packaging step measures this exact texture at the same alpha threshold.
 if(Array.isArray(box)&&box[0]===w&&box[1]===h){[, ,x0,y0,x1,y1]=box;}else{
  const source=buffer(w,h),ctx=source.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(img,0,0);
  const {data}=ctx.getImageData(0,0,w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>=104){
   x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);
 }
 source.width=source.height=1;
 }
 if(x1<0)throw TypeError('Oak artwork has no opaque silhouette');
 const border=3;
 x0=Math.max(0,x0-border);y0=Math.max(0,y0-border);
 return {img,sx:x0,sy:y0,sw:Math.min(w,x1+1+border)-x0,sh:Math.min(h,y1+1+border)-y0};
}
const ease=(a,b,t)=>{const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v);};
export function oakWoodWidthAt(y){
 // Leave all canopy branch ends intact. Slenderize the lower timber,
 // then allow its real root extensions to flare out as they meet grass.
 return 1-.22*ease(192,330,y)+.075*ease(350,430,y);
}
const redrawnOakWidthAt=y=>1-.12*ease(345,402,y);
const redrawnOakCenterShift=y=>9*ease(204,279,y)*(1-ease(339,402,y));
function shapeWood(sprite,buffer,x,y,width,height,shape=oakWoodWidthAt,shift=()=>0){
 const out=buffer(Math.ceil(width),Math.ceil(height)),p=out.getContext('2d');
 const pin=oakRoot.x-x;
 p.imageSmoothingEnabled=true;p.imageSmoothingQuality='high';
 for(let dy=0;dy<out.height;dy++){
  const w=shape(y+dy+.5),sy=sprite.sy+sprite.sh*dy/out.height,sh=sprite.sh/out.height;
  p.drawImage(sprite.img,sprite.sx,sy,sprite.sw,sh,pin*(1-w)+shift(y+dy+.5),dy,width*w,1);
 }
 return {img:out,sx:0,sy:0,sw:out.width,sh:out.height};
}
const blit=(ctx,s,x,y,w,h)=>ctx.drawImage(s.img,s.sx,s.sy,s.sw,s.sh,x,y,w,h);
import {canopyWindPose,createCanopyGust} from './target-canopy-gust.js?v=442-local-canopy-dapple';
import {interiorCanopyMatte} from './target-canopy-coverage.js?v=180';
import {canopyArtwork} from './target-canopy-palette.js?v=265-exact-pigment';
export function makeBatchOak({trunk,spray,sprayRight,leaf,largerFork,buffer,redrawnTrunk=false,trunkPlacement,nativeFork,nativeWestCrown,nativeEastCrown,nativeUpperBoughs,forkShade,oakTips,oakWestLip,leftDiagonalBranch,leftWholeFoldedLeaf,leftWholeDroopingLeaf,westLowPendantSpray,leftWholePaleLowerLeaf,sprayLeftAnchor,sprayRightAnchor,bounds}){
 if(nativeUpperBoughs&&(nativeUpperBoughs.naturalWidth!==302||nativeUpperBoughs.naturalHeight!==213))throw Error('Invalid native upper boughs registration');
 if(forkShade&&(forkShade.naturalWidth!==168||forkShade.naturalHeight!==163))throw Error('Invalid native fork shade registration');
 if(oakTips&&(oakTips.naturalWidth!==155||oakTips.naturalHeight!==106))throw Error('Invalid native pendant tips registration');
 const nativeWood=trunkPlacement?.native===true;
 const wood=nativeWood?{img:trunk,sx:0,sy:0,sw:trunk.naturalWidth,sh:trunk.naturalHeight}:cropRGBA(trunk,buffer),leaves=cropRGBA(spray,buffer,bounds?.spray),tip=cropRGBA(leaf,buffer,bounds?.leaf);
 function shade(s,weight=1){return {...s,img:canopyArtwork(s.img,buffer,weight)};}
 const larger=largerFork?shade(cropRGBA(largerFork,buffer,bounds?.largerFork)):null;
 const faithful=!!sprayRight,left=shade(leaves),right=faithful?shade(cropRGBA(sprayRight,buffer,bounds?.sprayRight)):left;
 const trunkWidth=trunkPlacement?.width??(faithful?382:344),trunkHeight=trunkPlacement?.height??(redrawnTrunk?426:faithful?406:419);
 const woodX=trunkPlacement?.x??oakRoot.x-(redrawnTrunk?158:faithful?130:165),woodY=trunkPlacement?.y??oakRoot.y-trunkHeight;
 const woodShear=trunkPlacement?.shearY??(redrawnTrunk?.13:faithful?.16:0);
 if(nativeWood&&(wood.sw!==trunkWidth||wood.sh!==trunkHeight||woodShear!==0))throw Error('Invalid native oak trunk registration');
 const shapedWood=faithful&&!nativeWood?shapeWood(wood,buffer,woodX,woodY,trunkWidth,trunkHeight,redrawnTrunk?redrawnOakWidthAt:oakWoodWidthAt,redrawnTrunk?redrawnOakCenterShift:undefined):wood;
 const normalized=(s,raw,pivot)=>raw?[(raw[0]-s.sx)/s.sw,(raw[1]-s.sy)/s.sh]:pivot;
 const leftJoint=normalized(leaves,sprayLeftAnchor,faithful?[.84,.97]:[.98,.97]);
 const rightJoint=normalized(right,sprayRightAnchor,[.165,.87]);
 const edge=205;
 const canopy=buffer(1005,482),c=canopy.getContext('2d');
 let silhouette,shadowContext;
 // Cache small light/shade impressions once, rather than flattening
 // the entire crown to the same bright leaf or filtering each animation stamp.
 // Only the older synthetic foreground-leaf rig needs these tone stamps.
 const leafTones=faithful?[]:['brightness(1.26) saturate(.72)','brightness(.96) saturate(.92)',
  'brightness(.84) hue-rotate(12deg) saturate(.84)','brightness(.68) hue-rotate(19deg) saturate(.68)'].map(filter=>{
   const img=buffer(112,88),p=img.getContext('2d');p.filter=filter;
   blit(p,tip,0,0,112,88);
   return {img,sx:0,sy:0,sw:112,sh:88};
  });
 // Keep established leaf sizes and wind phases when inserting new layered branches.
 let stableBranch=0;
 const paintList=(faithful?referenceBranches:layout).map(([x,y,w,angle,flip,kind=0,light=0,inserted])=>{
  const i=inserted??stableBranch++;
  const wide=larger&&faithful&&kind===1,elseRight=faithful&&(flip||kind===2);
  const sprite=wide?larger:elseRight?right:left;
  const mirror=wide?!!flip:elseRight?!flip:!!flip;
  const pivot=wide?[.94,.74]:elseRight?rightJoint:leftJoint;
  const h=w*Math.max(faithful?.40:.60,Math.min(1.04,sprite.sh/sprite.sw));
  const points=Array.from({length:faithful?3:4},(_,j)=>{
   const side=faithful&&elseRight&&!mirror&&!wide?1:-1;
   const large=faithful&&kind!==2&&(j===0||(j===1&&i%3!==0));
   const spotlight=light+(j===0?.23:j===1?-.14:.08);
   const spread=(large?(j===0?.43:.58):.34+.29*hash(i+1,j+4));
   const heading=side===1?(j===1?1.37:.65):(j===1?1.54:2.08);
   return {x:side*w*spread,y:-h*(large?(j===0?.51:.47):.29+.37*hash(i+4,j+2)),
    angle:heading-.60+1.20*hash(j+23,i+4),
    w:(large?33:faithful?13:17)+hash(j+2,i+3)*(large?16:faithful?12:13),spotlight};
  });
  return {x,y,w,h,angle,mirror,pivot,sprite,points,i,front:light};
 });
 const frontList=(faithful?[]:nearFoliage).map(([jointX,jointY,centerX,centerY,rx,ry,population],i)=>{
  const count=Math.round(population*.61);
  const phase=hash(i+1,72)*TAU;
  const points=Array.from({length:count},(_,k)=>{
   // Golden-angle distribution avoids rows while leaving scalloped gaps.
   const angle=k*2.39996+phase,r=.98*Math.sqrt((k+.24)/count);
   const bias=.88+hash(i+11,k+3)*.24;
   const x=centerX-jointX+Math.cos(angle)*r*rx*bias;
   const y=centerY-jointY+Math.sin(angle)*r*ry*bias;
   const w=26+hash(i+42,k+9)*32;
   const orientation=Math.atan2(y,x)+hash(i+37,k+5)*1.7-.85;
   const sun=Math.max(0,.94-Math.hypot((x+jointX-130)/275,(y+jointY-55)/176));
   const shade=Math.min(3,Math.floor((1-sun)*3.05+hash(i+26,k+7)*1.4));
   return {x,y,w,h:w*(.47+.24*hash(i+7,k+3)),orientation,shade,mirror:hash(i+7,k+4)>.55};
  });
  return {jointX,jointY,points,i:paintList.length+i};
 });
 // Rasterize the fixed wood at its final, integer-aligned stage bounds.
 // A single native blit is then enough for ground, depth and sun passes.
 const trunkX=Math.floor(woodX),leftRise=woodShear*(woodX-oakRoot.x),rightRise=woodShear*(woodX+trunkWidth-oakRoot.x);
 const trunkY=Math.floor(woodY+Math.min(leftRise,rightRise));
 const trunkRight=Math.ceil(woodX+trunkWidth),trunkBottom=Math.ceil(woodY+trunkHeight+Math.max(leftRise,rightRise));
 const trunkCache=buffer(trunkRight-trunkX,trunkBottom-trunkY),trunkCtx=trunkCache.getContext('2d');
 trunkCtx.imageSmoothingEnabled=true;trunkCtx.imageSmoothingQuality='high';
 trunkCtx.translate(-trunkX,-trunkY);
 if(woodShear)trunkCtx.transform(1,woodShear,0,1,0,-oakRoot.x*woodShear);
 blit(trunkCtx,shapedWood,woodX,woodY,trunkWidth,trunkHeight);
 // Prefilter artwork at its actual world size once. Only orientation and
 // the tiny live leaf flex are sampled each frame, not the original atlas.
 const readbackJobs=[];
 function prefilter(sprite,w,h,lightAt){
  const raster=buffer(Math.ceil(w),Math.ceil(h)),g=raster.getContext('2d');
  g.imageSmoothingQuality='high';blit(g,sprite,0,0,w,h);
  if(lightAt)readbackJobs.push({lightAt,raster,g});
  return raster;
 }
 function finishPrefilters(){
  if(!readbackJobs.length)return;
  // An atlas may pack originals, never resample them: putting the scaled
  // draw at a different device origin/backing can change fractional alpha.
  const width=1024,pad=4,maxHeight=1536;
  let x=pad,y=pad,rowH=0,fit=true;
  for(const j of readbackJobs){
   const {width:w,height:h}=j.raster;
   if(w+2*pad>width){fit=false;break;}
   if(x+w+pad>width){x=pad;y+=rowH+2*pad;rowH=0;}
   j.x=x;j.y=y;rowH=Math.max(rowH,h);x+=w+2*pad;
  }
  const height=y+rowH+pad;
  let raw=null,atlas=null;
  if(fit&&height<=maxHeight){
   try{
    atlas=buffer(width,height);
    const g=atlas.getContext('2d');
    if(g){
     g.imageSmoothingQuality='high';
     for(const j of readbackJobs)g.drawImage(j.raster,j.x,j.y);
     raw=g.getImageData(0,0,width,height).data;
    }
   }catch{
    // Dimensions/backing can fail on a constrained browser. Each unchanged
    // input still exists, so fall back to the original individual reads.
   }finally{if(atlas)atlas.width=atlas.height=1;}
  }
  for(const j of readbackJobs){
   const {width:w,height:h}=j.raster,frame=raw?j.g.createImageData(w,h):j.g.getImageData(0,0,w,h),d=frame.data;
   if(raw)for(let y=0;y<h;y++){
    const start=((j.y+y)*width+j.x)*4;
    d.set(raw.subarray(start,start+w*4),y*w*4);
   }
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const k=(y*w+x)*4;if(!d[k+3])continue;
    gradeOakDirectionalPixel(d,k,j.lightAt(x,y));
   }
   j.g.putImageData(frame,0,0);
  }
 }
 for(const b of paintList){
  const cosine=Math.cos(b.angle),sine=Math.sin(b.angle);
  const direction=(dx,dy,front=b.front)=>oakDirectionalLeafLight(
   b.x+(b.mirror?-1:1)*(cosine*dx-sine*dy),b.y+sine*dx+cosine*dy,front);
  b.ready=prefilter(b.sprite,b.w,b.h,faithful?(x,y)=>direction(x-b.w*b.pivot[0],y-b.h*b.pivot[1]):null);
  for(const p of b.points){
   p.h=p.w*Math.max(.38,Math.min(.85,tip.sh/tip.sw));
   const local=direction(p.x,p.y,p.spotlight);
   p.ready=prefilter(tip,p.w,p.h,faithful?()=>local:null);
  }
 }
 finishPrefilters();
 for(const b of frontList)for(const p of b.points)p.ready=prefilter(leafTones[p.shade],p.w,p.h);
 for(const group of [...paintList,...frontList])for(const [j,point] of group.points.entries()){
  [point.phase,point.rate]=leafCoefficients(group.i,j);
 }
 const forkKnockout=nativeFork?new Path2D():null;
 if(forkKnockout){
  nativeFork.knockout.forEach(([x,y],i)=>forkKnockout[i?'lineTo':'moveTo'](x+edge,y+155));
  forkKnockout.closePath();
 }
 const westTrim=nativeWestCrown?new Path2D():null;
 if(westTrim){
  if(nativeWestCrown.naturalWidth!==330||nativeWestCrown.naturalHeight!==198)throw Error('Invalid native oak west crown registration');
  [[-12,-10],[278,-10],[284,19],[292,51],[316,73],[327,96],[329,127],[320,150],[291,164],[261,166],[227,163],[190,158],[163,156],[149,174],[127,206],[98,216],[66,209],[43,191],[31,176],[10,172],[-9,148]].forEach(([x,y],i)=>westTrim[i?'lineTo':'moveTo'](x+edge,y+155));
  westTrim.closePath();
 }
 const eastTrim=nativeEastCrown?new Path2D():null;
 if(eastTrim){
  if(nativeEastCrown.naturalWidth!==355||nativeEastCrown.naturalHeight!==207)throw Error('Invalid native oak east crown registration');
  [[310,-16],[677,-16],[689,45],[663,138],[640,178],[610,212],[574,215],[544,197],[505,181],[476,165],[456,147],[430,152],[398,147],[374,143],[350,132],[329,119],[318,93],[312,67]].forEach(([x,y],i)=>eastTrim[i?'lineTo':'moveTo'](x+edge,y+155));
  eastTrim.closePath();
 }
 const strayTrim=forkShade?new Path2D():null;
 if(strayTrim){
  [[104,179],[127,166],[146,166],[155,175],[175,180],[201,195],[201,231],[168,246],[117,243],[98,222],[100,207]].forEach(([x,y],i)=>strayTrim[i?'lineTo':'moveTo'](x+edge,y+155));
  strayTrim.closePath();
  // Old stock spray extended underneath the east bough into an open gap.
  // Remove only that legacy foliage before the source layers are painted.
  [[377,133],[399,118],[425,116],[460,111],[493,114],[517,129],[526,153],[518,170],[496,176],[468,179],[447,172],[420,167],[397,163],[381,169],[366,160]].forEach(([x,y],i)=>strayTrim[i?'lineTo':'moveTo'](x+edge,y+155));
  strayTrim.closePath();
 }
 let paintedAt=null,shadowAt=null;
 // Build the repaired native crown once, then move the coherent painted
 // volumes. The old synthetic rig is retained only for the legacy variants.
 const anchored=!!(nativeFork||nativeWestCrown||nativeEastCrown);
 const nativePoseAt=ms=>Math.round(ms*30/1000)*1000/30;
 let nativeRest=null,nativeWind=null,nativeFrame=null,windStep=null,maskAtlas=null,maskBuffer=null;
 function finishNativeRest(){
  const w=canopy.width,h=canopy.height;
  const holes=buffer(w,h),ink=holes.getContext('2d'),repair=ink.createImageData(w,h);
  repair.data.set(interiorCanopyMatte(c.getImageData(0,0,w,h).data,w,h));
  ink.putImageData(repair,0,0);
  c.save();c.globalCompositeOperation='destination-over';c.drawImage(holes,0,0);c.restore();
  nativeRest=c.getImageData(0,0,w,h);nativeFrame=c.createImageData(w,h);
  nativeWind=createCanopyGust({rgba:nativeRest.data,w,h,x:-edge,y:-155,side:'left',reuseOutput:true});
 }
 const restLeaf={rotation:0,scale:1};
 function sample(ms){
  if(ms===paintedAt)return;
  if(anchored){
   if(ms>0&&!nativeRest)sample(0);
   if(nativeRest){
    const step=nativePoseAt(ms);
    if(windStep!==step){
     if(step===0)c.putImageData(nativeRest,0,0);
     else {nativeWind(nativeFrame.data,step);c.putImageData(nativeFrame,0,0);}
     windStep=step;
    }
    paintedAt=ms;return;
   }
  }
  paintedAt=ms;const t=ms>0?ms/1700:0,rise=ease(0,850,ms);
  c.clearRect(0,0,canopy.width,canopy.height);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  for(const b of paintList){
   const m=oakSprayPose(ms,b.i),x=b.x+edge+m.x,y=b.y+155+m.y;
   c.save();c.translate(x,y);c.scale(b.mirror?-1:1,1);c.rotate(b.angle+m.angle);
   if(t||faithful||anchored)c.drawImage(b.ready,-b.w*b.pivot[0],-b.h*b.pivot[1]);
   else blit(c,b.sprite,-b.w*b.pivot[0],-b.h*b.pivot[1],b.w,b.h);
   for(const p of b.points){
    const k=t?leafPoseAt(t,p.phase,p.rate,rise):restLeaf;
    c.save();c.translate(p.x,p.y);c.rotate(p.angle+k.rotation);c.scale(1,k.scale);
    c.globalAlpha=.91;if(t||faithful||anchored)c.drawImage(p.ready,-p.w*.08,-p.h*.83);
    else blit(c,tip,-p.w*.08,-p.h*.83,p.w,p.h);c.restore();
   }
   c.restore();
  }
  for(const pad of frontList){
   const m=oakSprayPose(ms,pad.i);
   c.save();c.translate(pad.jointX+edge+m.x,pad.jointY+155+m.y);c.rotate(.68*m.angle);
   for(const p of pad.points){
    const k=t?leafPoseAt(t,p.phase,p.rate,rise):restLeaf;
    c.save();c.translate(p.x,p.y);
    // The source petiole lies near lower-left, so rotation starts from
    // its native direction rather than turning the blade from its center.
    c.rotate(p.orientation+.56+k.rotation);c.scale(1,(p.mirror?-1:1)*k.scale);
    c.globalAlpha=.96;if(t||anchored)c.drawImage(p.ready,-p.w*.075,-p.h*.82);
    else blit(c,leafTones[p.shade],-p.w*.075,-p.h*.82,p.w,p.h);c.restore();
   }
   c.restore();
  }
  if(strayTrim){
   c.save();c.globalCompositeOperation='destination-out';c.filter='blur(2px)';c.fill(strayTrim);c.restore();
  }
  if(eastTrim){
   c.save();c.globalCompositeOperation='destination-out';c.filter='blur(1.1px)';c.fill(eastTrim);c.restore();
   const m=oakSprayPose(ms,47),pivotX=410,pivotY=151;
   c.save();c.translate(edge+pivotX,155+pivotY);c.rotate(m.angle*.29);
   c.drawImage(nativeEastCrown,315-pivotX,-pivotY);c.restore();
  }
  if(westTrim){
   c.save();c.globalCompositeOperation='destination-out';c.filter='blur(1.3px)';c.fill(westTrim);c.restore();
   const m=oakSprayPose(ms,43),pivotX=266,pivotY=151;
   c.save();c.translate(edge+pivotX,155+pivotY);c.rotate(m.angle*.26);
   c.drawImage(nativeWestCrown,-pivotX,-pivotY);c.restore();
  }
  if(oakWestLip){
   // Backlit leaves at the left frame; dark blue woodland gaps stay transparent.
   const m=oakSprayPose(ms,45),ax=53,ay=21;
   c.save();c.translate(edge+ax,155+ay);c.rotate(m.angle*.34);
   c.drawImage(oakWestLip,-ax,15-ay);c.restore();
  }
  if(forkShade){
   const m=oakSprayPose(ms,39),pivotX=313,pivotY=138;
   c.save();c.translate(edge+pivotX,155+pivotY);c.rotate(m.angle*.2);
   c.drawImage(forkShade,243-pivotX,-pivotY);c.restore();
  }
  if(oakTips){
   const m=oakSprayPose(ms,49),ax=578,ay=124;
   c.save();c.translate(edge+ax,155+ay);c.rotate(m.angle*.30);
   c.drawImage(oakTips,515-ax,105-ay);c.restore();
  }
  if(nativeFork){
   // Clear only the old canopy in this traced fork region. The wood, fence
   // and ground use distinct buffers and are never painted into the leaf atlas.
   c.save();c.globalCompositeOperation='destination-out';c.filter='blur(1.8px)';
   c.fill(forkKnockout);c.restore();
   for(const [i,part] of nativeFork.parts.entries()){
    const {sx,x,y,w,h,ax,ay}=part;
    const branch=oakSprayPose(ms,29+Math.floor(i/2));
    const tip=oakLeafPose(ms,30+i,1+i%3);
    c.save();c.translate(ax+edge,ay+155);
    c.rotate(branch.angle*.56+tip.rotation*.16);
    c.drawImage(nativeFork.image,sx,0,w,h,x-ax,y-ay,w,h);c.restore();
   }
  }
  if(anchored){finishNativeRest();windStep=0;}
 }
 function simpleShadowAt(ms){
  sample(ms);
  if(ms===shadowAt)return;
  shadowAt=ms;
  // In solar mode the actual posed oak already feeds the whole-scene light.
  // Only create this distinct fallback silhouette if the fallback asks for it.
  if(!silhouette){silhouette=buffer(canopy.width,canopy.height);shadowContext=silhouette.getContext('2d');}
  const g=shadowContext;
  g.clearRect(0,0,silhouette.width,silhouette.height);g.drawImage(canopy,0,0);
  g.globalCompositeOperation='source-in';g.fillStyle='#29301a';g.fillRect(0,0,silhouette.width,silhouette.height);
  g.globalCompositeOperation='source-over';
 }
 function paintTrunk(ctx,visibleWood=true){
  ctx.drawImage(trunkCache,trunkX,trunkY);
  if(nativeUpperBoughs)ctx.drawImage(nativeUpperBoughs,240,0);
  if(visibleWood&&leftDiagonalBranch)ctx.drawImage(leftDiagonalBranch,347,132);
 }
 function paintCanopy(ctx,ms=0,visibleLeaf=true){
  sample(ms);ctx.save();ctx.imageSmoothingEnabled=true;
  // Open out the outside foliage around its fixed branch junction.
  ctx.translate(263,151);ctx.scale(1.15,1.085);ctx.translate(-263,-151);
  if(visibleLeaf&&westLowPendantSpray){
   const step=nativePoseAt(ms),root=canopyWindPose(step,'left',127,171),tip=canopyWindPose(step,'left',112,198);
   ctx.drawImage(westLowPendantSpray,100+(root[0]+tip[0])*.5,168+(root[1]+tip[1])*.5);
  }
  ctx.drawImage(canopy,-edge,-155);
  if(visibleLeaf&&leftWholePaleLowerLeaf){
   const step=nativePoseAt(ms);
   const root=canopyWindPose(step,'left',472,31),tip=canopyWindPose(step,'left',461,60);
   ctx.drawImage(leftWholePaleLowerLeaf,449+(root[0]+tip[0])*.5,29+(root[1]+tip[1])*.5);
  }
  if(visibleLeaf&&leftWholeDroopingLeaf){
   const step=nativePoseAt(ms);
   const root=canopyWindPose(step,'left',481,3),tip=canopyWindPose(step,'left',480,22);
   ctx.drawImage(leftWholeDroopingLeaf,472+(root[0]+tip[0])*.5,1+(root[1]+tip[1])*.5);
  }
  // The lighter folded leaf remains in front of the adjacent drooping leaf.
  if(visibleLeaf&&leftWholeFoldedLeaf){
   const step=nativePoseAt(ms);
   const root=canopyWindPose(step,'left',479,2),tip=canopyWindPose(step,'left',459,20);
   ctx.drawImage(leftWholeFoldedLeaf,453+(root[0]+tip[0])*.5,(root[1]+tip[1])*.5);
  }
  ctx.restore();
 }
 // The visible camera crops naturally, but a branch that starts above
 // the frame can still cast onto visible ground or into the pond.
 const x=Math.min(-edge,trunkX),y=Math.min(-155,trunkY);
 const casterBounds=Object.freeze({x,y,w:Math.max(canopy.width-edge,trunkRight)-x,
  h:Math.max(canopy.height-155,trunkBottom)-y});
 return {
  paintTrunk,paintCanopy,casterBounds,
  copyLocalAlpha(target,{x,y,w,h,stride},ms){
   if(!anchored)return false;
   if(!nativeRest)sample(0);
   if(!nativeWind)return false;
   if(maskBuffer!==target){
    maskAtlas=nativeWind.alphaLattice(target,{x0:x+edge,y0:y+155,w,h,stride});
    maskBuffer=target;
   }
   maskAtlas(nativePoseAt(ms));
   return true;
  },

  paintCaster(ctx,ms=0){paintTrunk(ctx,false);paintCanopy(ctx,ms,false);},
  casterRevision(ms){return anchored?nativePoseAt(ms):ms;},
  bounds:{x:0,y:0,width:800,height:438},root:oakRoot,sprayCount:paintList.length,leafCount:[...paintList,...frontList].reduce((n,p)=>n+p.points.length,0),
  paintShadow(ctx,ms=0){
   simpleShadowAt(ms);
   // Affine sunlight projection uses this frame's real foliage alpha.
   // No ground texture or source shadow is dragged with it.
   ctx.save();ctx.transform(.76,.045,-.25,-.34,171,527);
   ctx.globalAlpha=.22;ctx.filter='blur(2px)';
   ctx.drawImage(silhouette,-edge,-155);ctx.restore();
   ctx.save();ctx.translate(oakRoot.x-7,oakRoot.y-5);ctx.scale(1,.18);
   const contact=ctx.createRadialGradient(0,0,0,0,0,116);
   contact.addColorStop(0,'rgba(29,34,16,.28)');contact.addColorStop(1,'rgba(29,34,16,0)');
   ctx.fillStyle=contact;ctx.fillRect(-116,-116,232,232);ctx.restore();
  },
  paint(ctx,ms=0){
   paintTrunk(ctx);paintCanopy(ctx,ms);
  }
 };
}
