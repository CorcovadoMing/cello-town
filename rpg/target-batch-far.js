import {sceneGround} from './target-ground-choice.js?v=471-ground-redraw';
// Individually attached background sprites behind the fence. Never transform
// the scene plate; it contains the static cottage, ground, and fence.
const W=1672,H=941;
// Back silhouettes, main crowns and low understory follow the original:
// olive warmth left, deep blue-green behind the center/cottage, occasional
// rusty accents behind the middle fence (never painted onto the foreground).
export const farTreeShapes=Object.freeze(['original-broad','original-slim','warm-rounded','cool-split','russet-understory']);
const layout=[
 [-53,238,283,395,3,.64],[129,238,231,338,1,.70],[287,247,345,424,0,.69],
 [476,241,226,450,3,.77],[592,242,303,248,2,.64],[738,248,267,478,3,.79],
 [908,243,298,430,1,.70],[1058,251,287,460,3,.72],[1219,248,286,381,0,.60],
 [1407,251,368,466,3,.73],[1609,255,326,438,1,.73],[1761,245,277,444,3,.69],
 [-4,259,332,393,0,.92],[168,256,342,238,2,.91],[347,255,295,403,1,.89],
 [466,258,311,384,3,.93],[592,256,380,429,0,.93],[749,260,292,218,2,.91],
 [898,256,367,420,3,.96],[1000,258,324,385,0,.91],[1147,265,291,392,3,.92],
 [1334,258,339,468,1,.90],[1502,264,292,411,3,.90],[1680,262,343,443,0,.96],
 [19,241,214,177,2,.96,.77],[141,250,228,188,0,.97,.71],
 [249,246,221,171,2,.96,.72],[367,246,184,161,1,.95,.64],
 [489,249,232,192,2,.98,.75],[605,247,201,159,0,.98,.68],
 [702,249,154,125,4,.93,.8],[780,255,142,112,4,.87,.79],
 [878,246,215,184,2,.95,.73],[986,255,226,203,0,.98,.7],
 [1092,252,200,156,1,.94,.65],[1262,247,258,166,3,.90,.66],
 [1430,249,235,186,0,.93,.69],[1569,252,265,196,1,.95,.66],
 [1680,261,218,202,2,.97,.74],
 // A fuller irregular lower story, staggered in height behind the rail.
 [307,245,158,136,3,.97,.71],[537,248,189,172,0,.97,.74],
 [688,252,149,158,2,.98,.68],[826,251,167,121,4,.91,.77],
 [923,250,190,210,1,.98,.71],[1053,251,163,166,2,.94,.72],
 [1517,258,169,185,0,.97,.68],
];
export const farTreeCount=layout.length;
export const fenceUnderstoryBoxes=Object.freeze([[43,45,323,177],[270,-3,205,200],[313,94,91,88]].map(Object.freeze));
export const farTreeLayoutSummary=Object.freeze(farTreeShapes.map((name,i)=>Object.freeze({name,count:layout.filter(row=>row[4]===i).length})));
const smooth=(a,b,v)=>{const s=Math.min(1,Math.max(0,(v-a)/(b-a)));return s*s*(3-2*s);};
export function farSkyOpacity(r,g,b){
 // Haze from the clean source is cool/light; brown rail pixels and dark
 // foliage/near grass are excluded. Feather only fractional mattes.
 return smooth(2,7,g-r)*smooth(-19,-7,b-r)*(1-smooth(23,41,g-b))*smooth(90,113,r);
}
// Elliptical falloff patches mark the free ends of recognizable boughs.
// They do not describe rows: both x and y vanish smoothly at every edge.
// The persistent central wood and trunks never inherit a nearby bough pose.
const crowns=[
 [[.40,.065,.14,.061],[.30,.122,.135,.067],[.215,.18,.14,.057],[.128,.246,.123,.062],
  [.54,.137,.12,.069],[.72,.18,.136,.069],[.84,.223,.134,.063],[.73,.276,.151,.070],
  [.16,.359,.148,.077],[.28,.343,.134,.073],[.46,.245,.105,.067],[.84,.390,.135,.076],
  [.78,.493,.176,.064],[.235,.525,.149,.066],[.365,.578,.111,.056],[.639,.594,.128,.064],
  [.427,.678,.091,.050],[.649,.681,.105,.044]],
 [[.49,.070,.144,.062],[.35,.123,.141,.067],[.264,.189,.127,.075],[.58,.157,.127,.075],
  [.67,.248,.136,.066],[.82,.291,.133,.074],[.77,.348,.165,.075],[.165,.331,.154,.076],
  [.257,.365,.141,.069],[.365,.405,.126,.061],[.652,.448,.172,.076],[.802,.463,.140,.089],
  [.264,.519,.147,.072],[.192,.558,.106,.061],[.425,.596,.085,.064],[.651,.656,.170,.064]],

 [[.24,.12,.13,.085],[.40,.07,.145,.095],[.68,.10,.17,.093],[.82,.20,.143,.092],
  [.14,.26,.13,.091],[.27,.32,.17,.095],[.76,.34,.18,.095],[.90,.44,.12,.08],
  [.31,.50,.15,.09],[.63,.52,.15,.09],[.71,.65,.125,.06]],
 [[.34,.07,.15,.064],[.62,.10,.137,.081],[.33,.20,.14,.065],[.68,.24,.14,.073],
  [.21,.35,.14,.071],[.77,.38,.142,.073],[.17,.49,.14,.084],[.79,.48,.164,.078],
  [.23,.60,.144,.066],[.58,.64,.128,.058]],
 [[.23,.13,.15,.113],[.42,.08,.144,.09],[.66,.15,.18,.12],[.87,.22,.10,.1],
  [.18,.34,.148,.084],[.31,.39,.132,.088],[.68,.38,.15,.11],[.81,.46,.126,.09],
  [.40,.52,.139,.09],[.62,.65,.12,.077]],
];
const sourceW=236,sourceH=332;
export function farCanopyWeights(shape,u,v){
 if(!(v>=0&&v<.748&&u>=0&&u<=1))return [];
 // Through the visible scaffold there is no motion, even on brighter wood.
 const trunk=(1-smooth(.032,.078,Math.abs(u-.515)))*smooth(.32,.56,v);
 const original=(1-trunk)*(1-smooth(.645,.748,v));
 const blend=[];
 for(const [i,[x,y,rx,ry]] of (crowns[shape]??crowns[0]).entries()){
  const d=((u-x)/rx)**2+((v-y)/ry)**2;
  if(d<1)blend.push([i,(1-d)**2*original]);
 }
 return blend.sort((a,b)=>b[1]-a[1]).slice(0,2);
}
import {gradeCanopyInk} from './target-canopy-palette.js?v=265-exact-pigment';
// Slim gaps behind the split rails are shaded foliage, not a bright
// green-gray band. Keep this separate from timber grading and the sky
// matte: only light, cool ground between the slats gets a contact tone.
export function fenceGapContact(x,y,r,g,b){
 const first=smooth(210,218,y)*(1-smooth(233,237,y));
 const second=smooth(243,248,y)*(1-smooth(257,269,y));
 const xFade=smooth(95,147,x)*(1-smooth(998,1040,x));
 const pale=smooth(1,10,g-r)*smooth(.54,.71,b/Math.max(1,g))*smooth(104,142,g)*(1-smooth(188,214,g));
 return Math.max(first*.72,second*.82)*xFade*pale;
}
function cropTree(img,buffer,shape,grade=true,box){
 const w=img.naturalWidth,h=img.naturalHeight;
 let l=w,t=h,r=-1,b=-1;
 // Exact alpha bounds are shipped with their own immutable PNG module.
 // Older previews and other art keep the same pixel-scan fallback.
 if(Array.isArray(box)&&box.length===6&&box.every(Number.isInteger)&&box[0]===w&&box[1]===h&&
    box[2]>=0&&box[3]>=0&&box[4]<w&&box[5]<h&&box[2]<=box[4]&&box[3]<=box[5]){
  [, ,l,t,r,b]=box;
 }else{
  const check=buffer(w,h),g=check.getContext('2d',{willReadFrequently:true});
  g.drawImage(img,0,0);const d=g.getImageData(0,0,w,h).data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>=104){
   l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);
  }
  check.width=check.height=1;
 }
 if(r<l)throw Error('Distant tree lacks a silhouette');
 const src=buffer(sourceW,sourceH),p=src.getContext('2d',{willReadFrequently:true});p.imageSmoothingQuality='high';
 const margin=3;
 p.drawImage(img,l,t,r-l+1,b-t+1,margin,margin,src.width-margin*2,src.height-margin*2);
 const original=p.getImageData(0,0,sourceW,sourceH),pixels=original.data;
 const foliage=(x,y)=>{
  const k=(y*sourceW+x)*4,R=pixels[k],G=pixels[k+1],B=pixels[k+2],A=pixels[k+3];
  // Both art variants use warmer brown pigments for the branches and
  // green/blue-green leaves. Wood is sampled exactly, not blurred in motion.
  if(A<28)return 0;
  const green=smooth(-1,10,G-R*.94)*smooth(13,45,G)*smooth(-23,6,G-B);
  const copper=shape===4&&y<sourceH*.60?smooth(4,23,R-G)*smooth(4,18,G-B)*smooth(42,76,G):0;
  return Math.max(green,copper*.8);
 };
 const active=[];
 for(let y=1;y<sourceH-1;y++)for(let x=1;x<sourceW-1;x++){
  const base=(y*sourceW+x)*4,A=pixels[base+3];
  let leaf=foliage(x,y);
  // Allow the motion field to reach one already-transparent pixel around
  // the canopy profile, but never use this rule on opaque woody pixels.
  if(A<28)leaf=Math.max(leaf,foliage(x-1,y),foliage(x+1,y),foliage(x,y-1),foliage(x,y+1))*.78;
  if(leaf<.04)continue;
  const weights=farCanopyWeights(shape,(x-margin)/(sourceW-margin*2),(y-margin)/(sourceH-margin*2));
  if(!weights.length)continue;
  const [one,two=[-1,0]]=weights,a=one[1],b=two[1],scale=leaf/Math.max(1,a+b);
  active.push({x,y,x0:base,a:a*scale,b:b*scale,i:one[0],j:two[0]});
 }
 if(grade){gradeCanopyInk(pixels,.83);p.putImageData(original,0,0);}
 return {source:src,original,active,margin};
}
const phaseCount=16,tau=Math.PI*2,zero=[0,0];
export function farPoseFrame(ms,tree){
 if(!(ms>0))return -1;
 // Phase, cadence and exposure vary per tree, even when they share an art
 // template. Hidden layers and adjacent tree crowns do not march in sync.
 const slow=.156+(tree%5)*.016,phase=(tree*.38196601125)%1;
 return Math.floor(((ms/1000*slow+phase)%1)*phaseCount);
}
export function farBoughPose(phase,shape,branch){
 const t=phase/phaseCount*tau,p=branch*1.491+shape*.772;
 return [.74*Math.sin(t+p)+.28*Math.sin(2*t-p*.73),.32*Math.sin(t+p*.85)+.15*Math.sin(3*t-p*.63)];
}
function makePoseAtlas(sprite,shape,buffer){
 const {source:s,original:{data:rgb},active}=sprite;
 const stamps=new Array(phaseCount);
 let queuedAt=0;
 function get(phase){
  if(phase<0)return s;
  if(stamps[phase])return stamps[phase];
  // During lazy warmup, growing with nearby cached states avoids freezing
  // and snapping in one uninitialized tree. Buffer use is bounded.
  for(let d=1;d<=phaseCount/2;d++){
   const a=(phase+d)%phaseCount,b=(phase+phaseCount-d)%phaseCount;
   if(stamps[a]||stamps[b])return stamps[a]??stamps[b];
  }
  return s;
 }
 function prepare(){
  if(queuedAt>=phaseCount)return;
  // Every second pass bisect intervals until all 16 evenly spaced
  // frames are filled; this is one small ROI update per forest redraw.
  const ticket=queuedAt++;
  const phase=((ticket&1)<<3)|((ticket&2)<<1)|((ticket&4)>>1)|((ticket&8)>>3);
  const motion=buffer(s.width,s.height),g=motion.getContext('2d'),out=g.createImageData(s.width,s.height);
  const dst=out.data,sw=s.width;
  dst.set(rgb);
  const gust=crowns[shape].map((_,i)=>farBoughPose(phase,shape,i));
  for(const {x,y,x0,a,b,i,j} of active){
   const v=gust[i],u=gust[j]??zero;
   const sx=x-(a*v[0]+b*u[0])*.79,sy=y-(a*v[1]+b*u[1])*.79;
   const i0=sx|0,j0=sy|0,fx=sx-i0,fy=sy-j0;
   const q0=(j0*sw+i0)*4,q1=q0+4,q2=q0+sw*4,q3=q2+4;
   const a0=rgb[q0+3]*(1-fx)*(1-fy),a1=rgb[q1+3]*fx*(1-fy),a2=rgb[q2+3]*(1-fx)*fy,a3=rgb[q3+3]*fx*fy;
   const A=a0+a1+a2+a3;
   dst[x0+3]=A;
   if(A>.001)for(let z=0;z<3;z++)dst[x0+z]=(rgb[q0+z]*a0+rgb[q1+z]*a1+rgb[q2+z]*a2+rgb[q3+z]*a3)/A;
   else dst[x0]=dst[x0+1]=dst[x0+2]=0;
  }
  g.putImageData(out,0,0);stamps[phase]=motion;
 }
 return {get,prepare,ready:()=>queuedAt>=phaseCount};
}
// The clean plate is already at world resolution. Recover fine edge
// contrast only on grass and earth, keeping low-contrast gradients and
// foliage/actors outside this cached plate untouched.
function restoreGroundTexture(ctx){
 const x0=70,y0=282,w=750,h=325;
 const img=ctx.getImageData(x0,y0,w,h),d=img.data,src=new Uint8ClampedArray(d);
 const L=i=>.2126*src[i]+.7152*src[i+1]+.0722*src[i+2];
 const kind=i=>src[i+1]>=src[i]*.89&&src[i+1]>src[i+2]*1.13?1:
  src[i]>src[i+1]*1.045&&src[i+1]>src[i+2]*1.10?2:0;
 const kinds=new Uint8Array(w*h);
 for(let pixel=0;pixel<kinds.length;pixel++)kinds[pixel]=kind(pixel*4);
 for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
  const pixel=y*w+x,i=pixel*4,k=kinds[pixel];
  if(!k||(k===2&&y+y0<493)||(k===1&&y+y0>523))continue;
  if(kinds[pixel-2]!==k||kinds[pixel+2]!==k||kinds[pixel-w*2]!==k||kinds[pixel+w*2]!==k)continue;
  const v=L(i), difference=v-(L(i-8)+L(i+8)+L(i-w*8)+L(i+w*8))/4;
  const edge=smooth(2,31,Math.min(x,y,w-x,h-y));
  const delta=Math.max(-8,Math.min(8,difference*(k===1?.32:.41)))*edge;
  for(let c=0;c<3;c++)d[i+c]=src[i+c]+delta;
 }
 ctx.putImageData(img,x0,y0);
}

// Match the native-sized reference's fine stone and grain contrast only on
// the clean path material. No change to grass borders or to moving shadows.
function restorePathGrain(ctx){
 const x0=468,y0=537,w=244,h=404;
 const result=ctx.getImageData(x0,y0,w,h),out=result.data,src=new Uint8ClampedArray(out);
 const stride=w*4,luma=k=>.2126*src[k]+.7152*src[k+1]+.0722*src[k+2];
 const dirt=k=>src[k]-src[k+1]>10&&src[k+1]-src[k+2]>18;
 for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
  const k=(y*w+x)*4;
  if(!dirt(k)||!dirt(k-4)||!dirt(k+4)||!dirt(k-stride)||!dirt(k+stride))continue;
  const edge=smooth(2,19,Math.min(x,w-x,y,h-y))*smooth(11,43,y);
  const l=luma(k),center=l-(luma(k-4)+luma(k+4)+luma(k-stride)+luma(k+stride))*.25;
  // A bounded contrast lift keeps light/fine pebbles, not coarse halos.
  const gain=Math.max(-7,Math.min(7,center*.43))*edge;
  for(let c=0;c<3;c++)out[k+c]=src[k+c]+gain;
 }
 ctx.putImageData(result,x0,y0);
}
export function makeFarBackground({previous,clean,westEaveSeam,northRoofMatte,roofWestEdgeFlecks,eastRoofWear,gableCapWear,barrelHoopWear,shoreDaisyRearAnchor,cottageWhiteRootContact,fenceFootContact,westRearLeaf,fenceWestGap,westWoodlandBacking,westVoidNative,fenceEastFootShadow,fenceEastPaleSlab,fenceEastTerminalPlantingDepth,fanBankGround,treeAtlases,understory=[],nativeFar,buffer,show=true}){
 const scene=buffer(W,H),bg=scene.getContext('2d');
 bg.drawImage(previous,0,0,W,H);
 if(fanBankGround?.length===2){
  const substrate=buffer(118,80),mix=substrate.getContext('2d');
  mix.drawImage(fanBankGround[0],0,0);mix.globalCompositeOperation='lighter';
  mix.drawImage(fanBankGround[1],0,0);bg.drawImage(substrate,257,595);
 }
 // Only take the registered upper background and far right from the clean
 // generated plate, never the garden, pond bank, door or paths below it.
 // The published backing retains only the consumed first 396 native rows.
 const fadeBottom=294,patch=buffer(W,fadeBottom),p=patch.getContext('2d');
 p.drawImage(clean,0,0);p.globalCompositeOperation='destination-in';
 const fade=p.createLinearGradient(0,267,0,fadeBottom);fade.addColorStop(0,'#000');fade.addColorStop(1,'transparent');
 p.fillStyle=fade;p.fillRect(0,0,W,patch.height);
 bg.drawImage(patch,0,0);
 bg.save();bg.beginPath();
 bg.moveTo(1642,190);bg.lineTo(W,190);bg.lineTo(W,395);bg.lineTo(1630,395);bg.lineTo(1641,276);bg.closePath();bg.clip();
 bg.drawImage(clean,0,0);bg.restore();
 patch.width=patch.height=1;
 // The clean backing introduced a pale matte along the southwest tile.
 // Restore the native woodland contact before extracting the far-tree
 // stencil. The existing roof edge, rails and all foreground draws stay put.
 if(show&&westEaveSeam)bg.drawImage(westEaveSeam,1025,143);
 // Restore the shadowed woodland contact inside the three lower openings.
 // This backing precedes the fence, ivy and flowers; it never paints a rail.
 if(show&&fenceFootContact&&sceneGround==='legacy')bg.drawImage(fenceFootContact,712,213);
 const h=339,stencil=buffer(W,h),a=stencil.getContext('2d');
 const data=bg.getImageData(0,0,W,h),alpha=data.data;
 // Restore the weathered wood's darker middle values only. Leave the
 // mapped greenery, sky holes, cottage masonry and silhouette intact.
 // No draw occurs between the two consumers; copy the first readback in memory.
 const rails=new ImageData(new Uint8ClampedArray(alpha),W,h),rg=rails.data;
 for(let j=175;j<271;j++)for(let x=0;x<1041;x++){
  const k=(j*W+x)*4,r=rg[k],g=rg[k+1],b=rg[k+2];
  const wood=smooth(2,12,r-g)*smooth(11,31,g-b)*(1-smooth(53,76,r-b))*smooth(76,132,r);
  const feather=smooth(175,193,j)*(1-smooth(241,267,j))*(1-smooth(1005,1041,x));
  const amount=0.27*wood*feather;
  rg[k]=r*(1-amount);rg[k+1]=g*(1-amount*.94);rg[k+2]=b*(1-amount*.89);
 }
 // No pale sky shows through the low northern rail in the reference.
 // Colour only the cool exposed ground behind the wood; the brown rails
 // themselves do not satisfy this key, and the effect stops at the lawn.
 for(let y=195;y<275;y++)for(let x=328;x<1041;x++){
  const i=(y*W+x)*4,r=rg[i],g=rg[i+1],b=rg[i+2];
  const gap=smooth(-2,4,g-r)*smooth(-39,-18,b-r)*
    smooth(75,111,r)*(1-smooth(34,53,g-b));
  const opening=Math.max(smooth(205,211,y)*(1-smooth(226,233,y)),
    .88*smooth(238,244,y)*(1-smooth(251,262,y)));
  const band=opening*smooth(328,372,x)*(1-smooth(1004,1041,x));
  const a=gap*band*.86;
  rg[i]=r+(36-r)*a;rg[i+1]=g+(63-g)*a;rg[i+2]=b+(37-b)*a;
 }
 // Finish only the residual cool ribbon at the two uneven openings.
 // This native-size grade retains the fine grain through the gaps.
 for(let y=210;y<269;y++)for(let x=95;x<1040;x++){
  const i=(y*W+x)*4,r=rg[i],g=rg[i+1],b=rg[i+2],t=fenceGapContact(x,y,r,g,b);
  rg[i]=r*(1-t*.61);rg[i+1]=g*(1-t*.48);rg[i+2]=b*(1-t*.59);
 }
 for(let y=119;y<159;y++)for(let x=1025;x<1052;x++){
  const i=(y*W+x)*4,r=rg[i],g=rg[i+1],b=rg[i+2];
  const patch=smooth(1025,1031,x)*(1-smooth(1047,1052,x))*smooth(119,124,y)*(1-smooth(151,158,y));
  const neutral=smooth(117,165,b)*(1-smooth(24,38,g-b))*smooth(-10,3,g-r);
  const strength=.85*patch*neutral;
  rg[i]=r*(1-strength*.65);rg[i+1]=g*(1-strength*.49);rg[i+2]=b*(1-strength*.61);
 }
 bg.putImageData(rails,0,0);
 // Reinstate only the visible trough of the original west woodland.
 if(show&&westRearLeaf)bg.drawImage(westRearLeaf,149,184);
 if(show&&westWoodlandBacking)bg.drawImage(westWoodlandBacking,503,151);
 if(show&&westVoidNative)bg.drawImage(westVoidNative,0,215);
 if(show&&fenceEastPaleSlab)bg.drawImage(fenceEastPaleSlab,958,212);
 if(show&&fenceEastFootShadow&&sceneGround==='legacy')bg.drawImage(fenceEastFootShadow,950,246);
 if(show&&fenceEastTerminalPlantingDepth)bg.drawImage(fenceEastTerminalPlantingDepth,1036,244);
 // Shaded substrate at the bottom of one west opening, behind all rail art.
 if(show&&fenceWestGap)bg.drawImage(fenceWestGap,548,228);
 // Static east-slope clay patina, underneath any nearer foliage.
 if(eastRoofWear)bg.drawImage(eastRoofWear,1516,69);
 if(gableCapWear)bg.drawImage(gableCapWear,1240,22);
 restoreGroundTexture(bg);restorePathGrain(bg);
 if(barrelHoopWear)bg.drawImage(barrelHoopWear,1351,423);
 if(shoreDaisyRearAnchor)bg.drawImage(shoreDaisyRearAnchor,452,656);
 if(cottageWhiteRootContact)bg.drawImage(cottageWhiteRootContact,902,415);
 for(let i=0;i<alpha.length;i+=4){
  const cell=i/4,y=Math.floor(cell/W),x=cell%W;
  const below=1-smooth(x>1641?277:246,x>1641?323:273,y);
  const red=alpha[i],green=alpha[i+1],blue=alpha[i+2];
  // A narrow cyan background slot beside the east eave is not cottage.
  // Preserve warm stone/tile, and only reveal deeper forest through haze.
  const eastHaze=x>=1615&&x<=1643&&y>=194&&y<=237&&red>143&&green-red>8&&blue-red>4&&Math.abs(green-blue)<19;
  const westHaze=x>=1028&&x<=1062&&y>=99&&y<=160&&red>134&&green-red>9&&blue-red>2&&Math.abs(green-blue)<22;
  const roofOrWall=x>1041&&x<1642&&y>198&&!eastHaze;
  const safeOpenSky=(x<1031||x>1645)&&y<180;
  alpha[i+3]=roofOrWall?0:safeOpenSky||westHaze?255:Math.round(255*below*farSkyOpacity(alpha[i],alpha[i+1],alpha[i+2]));
  alpha[i]=alpha[i+1]=alpha[i+2]=0;
 }
 a.putImageData(data,0,0);
 const local=show?makeFarRaster({stencil,treeAtlases,understory,buffer}):null;
 // The dense row blocks more direct light on the narrow ground band
 // under the fence. The existing canopy alpha still supplies its pattern.
 const caster=show?{x:0,y:0,w:W,h,depth:251,shadowAlpha:.65,
  raster:local.raster,revision:local.revision,paint(ctx,ms){ctx.drawImage(local.raster(ms),0,0);}}:null;
 return {count:layout.length,visible:show,caster,stats(){return {updates:local?.revision()??0,understory:show?(understory.filter(Boolean).length+(nativeFar?.count??0)):0,shapes:farTreeLayoutSummary};},paint(ctx,ms){
  ctx.drawImage(scene,0,0);
  if(show){
   ctx.drawImage(local.raster(ms),0,0);
   // Rebuilt opaque tiles sit in front of the distant woodland.
   if(northRoofMatte)ctx.drawImage(northRoofMatte,1036,0);
   if(roofWestEdgeFlecks)ctx.drawImage(roofWestEdgeFlecks,1049,61);
   nativeFar?.paint(ctx,ms);
  }
 }};
}

export function makeFarRaster({stencil,treeAtlases,understory=[],buffer}){
 const h=stencil.height,forest=buffer(W,h),f=forest.getContext('2d');
 const trees=treeAtlases.map((tree,shape)=>cropTree(tree.image??tree,buffer,shape,true,tree.bounds));
 const atlases=trees.map((tree,shape)=>makePoseAtlas(tree,shape,buffer));
 const low=understory.map((img,i)=>{
  if(!img)return null;
  const shape=i===0?4:2,art=cropTree(img.image??img,buffer,shape,false,img.bounds);
  return {art,atlas:makePoseAtlas(art,shape,buffer),box:fenceUnderstoryBoxes[i],alpha:i===2?.87:.94};
 });
 const lower=low.some(Boolean)?buffer(475,231):null,c=lower?.getContext('2d');
 let fenceMask,eaveMask;
 if(c){
  fenceMask=c.createLinearGradient(0,181,0,219);
  fenceMask.addColorStop(0,'#000');fenceMask.addColorStop(1,'transparent');
  eaveMask=c.createLinearGradient(414,0,439,0);
  eaveMask.addColorStop(0,'#000');eaveMask.addColorStop(1,'transparent');
 }
 // The original ivory silhouette is behind the new small flower spray,
 // while the separate coral cluster stays in front of both at their overlap.
 const lowBackToFront=[1,2,0].filter(i=>low[i]);
 const warming=[...atlases,...low.filter(Boolean).map(k=>k.atlas)];
 // Atlas warmup can replace a requested pose with a nearby one. Compare
 // the selected canvas, not the requested pose, after the usual warmup.
 const lowerImages=lowBackToFront.map(()=>null);
 let stamp=-1,warmRound=0;
 function update(ms){
  const next=ms?Math.floor(ms/58):0;if(next===stamp)return;
  stamp=next;f.clearRect(0,0,W,h);
  f.save();f.imageSmoothingEnabled=true;
  if(next){
   for(let j=0;j<warming.length;j++){
    const atlas=warming[warmRound++%warming.length];
    if(!atlas.ready()){atlas.prepare();break;}
   }
  }
  for(const [i,[x,y,w,hh,shape,alpha,crop=1]] of layout.entries()){
   if(x+w/2<0||x-w/2>W)continue;
   const {source,margin}=trees[shape],sw=source.width-margin*2,sh=(source.height-margin*2)*crop;
   const img=atlases[shape].get(next?farPoseFrame(next*58,i):-1);
   f.globalAlpha=alpha;
   f.drawImage(img,margin,margin,sw,sh,x-w/2,y-hh,w,hh);
  }
  f.globalAlpha=1;f.globalCompositeOperation='destination-in';f.drawImage(stencil,0,0);f.restore();
  if(c){
   let changed=false;
   for(let k=0;k<lowBackToFront.length;k++){
    const i=lowBackToFront[k],{atlas}=low[i];
    const img=atlas.get(next?farPoseFrame(next*58,39+i):-1);
    if(lowerImages[k]!==img){lowerImages[k]=img;changed=true;}
   }
   if(changed){
    c.clearRect(0,0,lower.width,lower.height);c.imageSmoothingQuality='high';
    for(let k=0;k<lowBackToFront.length;k++){
     const {art:{source,margin},box,alpha}=low[lowBackToFront[k]];
     c.globalAlpha=alpha;c.drawImage(lowerImages[k],margin,margin,source.width-margin*2,source.height-margin*2,...box);
    }
    c.globalAlpha=1;c.globalCompositeOperation='destination-in';c.fillStyle=fenceMask;c.fillRect(0,0,lower.width,lower.height);
    // The flowering bough belongs behind the cottage, never on its eave.
    c.fillStyle=eaveMask;c.fillRect(0,0,lower.width,lower.height);c.globalCompositeOperation='source-over';
   }
   f.drawImage(lower,604,0);
  }
 }
 return {raster(ms){update(ms);return forest;},revision(){return stamp;}};
}
