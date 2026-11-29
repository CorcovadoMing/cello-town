// Individually attached background sprites behind the fence. Never transform
// the scene plate; it contains the static cottage, ground, and fence.
const W=1672,H=941;
const layout=[
 [-44,239,284,392,0,.64],[123,237,260,374,1,.65],[305,244,313,462,0,.67],
 [488,242,241,405,1,.72],[655,248,322,422,0,.65],[814,244,280,474,1,.70],
 [1002,252,330,455,0,.72],[1167,247,323,405,1,.61],[1414,250,372,472,0,.74],
 [1615,255,315,445,1,.72],[1760,246,274,449,0,.69],
 [21,260,319,388,1,.90],[168,257,332,443,0,.92],[331,255,335,393,1,.91],
 [494,258,360,432,0,.98],[654,259,306,383,1,.90],[813,256,342,427,0,.92],
 [981,257,338,395,1,.96],[1154,263,305,388,0,.92],[1316,265,341,480,1,.87],
 [1499,264,322,397,0,.93],[1680,262,339,440,1,.95],
 // Short, staggered woodland understory closes the gap below taller
 // crowns. Only the upper leafy region of the independent tree is visible.
 [4,240,237,193,0,.98,.75],[100,243,191,163,1,.98,.66],
 [218,250,252,201,0,.97,.71],[363,239,189,160,1,.94,.68],
 [453,247,258,198,0,.98,.69],[579,253,216,177,1,.96,.65],
 [671,243,221,198,0,.92,.69],[798,247,238,184,1,.95,.63],
 [917,253,254,164,0,.98,.68],[1040,249,223,195,1,.97,.66],
 [1160,250,249,182,0,.96,.69],[1270,247,228,169,1,.98,.62],
 [1410,249,239,178,0,.96,.67],[1540,249,254,210,1,.92,.65],
 [1665,256,218,200,0,.96,.69],[1730,249,221,178,1,.96,.64],
];
export const farTreeCount=layout.length;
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
];
const sourceW=236,sourceH=332;
export function farCanopyWeights(shape,u,v){
 if(!(v>=0&&v<.748&&u>=0&&u<=1))return [];
 // Through the visible scaffold there is no motion, even on brighter wood.
 const trunk=(1-smooth(.032,.078,Math.abs(u-.515)))*smooth(.32,.56,v);
 const original=(1-trunk)*(1-smooth(.645,.748,v));
 const blend=[];
 for(const [i,[x,y,rx,ry]] of crowns[shape%2].entries()){
  const d=((u-x)/rx)**2+((v-y)/ry)**2;
  if(d<1)blend.push([i,(1-d)**2*original]);
 }
 return blend.sort((a,b)=>b[1]-a[1]).slice(0,2);
}
function cropTree(img,buffer,shape){
 const w=img.naturalWidth,h=img.naturalHeight;
 const check=buffer(w,h),g=check.getContext('2d',{willReadFrequently:true});
 g.drawImage(img,0,0);
 const d=g.getImageData(0,0,w,h).data;
 let l=w,t=h,r=-1,b=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>=104){
  l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);
 }
 if(r<l)throw Error('Distant tree lacks a silhouette');
 const src=buffer(sourceW,sourceH),p=src.getContext('2d',{willReadFrequently:true});p.imageSmoothingQuality='high';
 const margin=3;
 p.drawImage(img,l,t,r-l+1,b-t+1,margin,margin,src.width-margin*2,src.height-margin*2);
 check.width=check.height=1;
 const original=p.getImageData(0,0,sourceW,sourceH),pixels=original.data;
 const foliage=(x,y)=>{
  const k=(y*sourceW+x)*4,R=pixels[k],G=pixels[k+1],B=pixels[k+2],A=pixels[k+3];
  // Both art variants use warmer brown pigments for the branches and
  // green/blue-green leaves. Wood is sampled exactly, not blurred in motion.
  if(A<28)return 0;
  return smooth(-1,10,G-R*.94)*smooth(13,45,G)*smooth(-23,6,G-B);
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
export function makeFarBackground({previous,clean,treeA,treeB,buffer,show=true}){
 const scene=buffer(W,H),bg=scene.getContext('2d');
 bg.drawImage(previous,0,0,W,H);
 // Only take the registered upper background and far right from the clean
 // generated plate, never the garden, pond bank, door or paths below it.
 const patch=buffer(W,H),p=patch.getContext('2d');
 p.drawImage(clean,0,0,W,H);p.globalCompositeOperation='destination-in';
 const fade=p.createLinearGradient(0,267,0,294);fade.addColorStop(0,'#000');fade.addColorStop(1,'transparent');
 p.fillStyle=fade;p.fillRect(0,0,W,H);
 bg.drawImage(patch,0,0);
 bg.save();bg.beginPath();
 bg.moveTo(1642,190);bg.lineTo(W,190);bg.lineTo(W,395);bg.lineTo(1630,395);bg.lineTo(1641,276);bg.closePath();bg.clip();
 bg.drawImage(clean,0,0,W,H);bg.restore();
 patch.width=patch.height=1;
 const h=339,stencil=buffer(W,h),a=stencil.getContext('2d');
 const data=bg.getImageData(0,0,W,h),alpha=data.data;
 for(let i=0;i<alpha.length;i+=4){
  const cell=i/4,y=Math.floor(cell/W),x=cell%W;
  const below=1-smooth(x>1641?277:246,x>1641?323:273,y);
  const roofOrWall=x>1041&&x<1642&&y>198;
  const safeOpenSky=(x<1031||x>1645)&&y<180;
  alpha[i+3]=roofOrWall?0:safeOpenSky?255:Math.round(255*below*farSkyOpacity(alpha[i],alpha[i+1],alpha[i+2]));
  alpha[i]=alpha[i+1]=alpha[i+2]=0;
 }
 a.putImageData(data,0,0);
 const local=show?makeFarRaster({stencil,treeA,treeB,buffer}):null;
 const caster=show?{x:0,y:0,w:W,h,depth:251,shadowAlpha:.24,
  raster:local.raster,revision:local.revision,paint(ctx,ms){ctx.drawImage(local.raster(ms),0,0);}}:null;
 return {count:layout.length,visible:show,caster,stats(){return {updates:local?.revision()??0};},paint(ctx,ms){
  ctx.drawImage(scene,0,0);
  if(show)ctx.drawImage(local.raster(ms),0,0);
 }};
}

export function makeFarRaster({stencil,treeA,treeB,buffer}){
 const h=stencil.height,forest=buffer(W,h),f=forest.getContext('2d');
 const trees=[cropTree(treeA,buffer,0),cropTree(treeB,buffer,1)];
 const atlases=trees.map((tree,shape)=>makePoseAtlas(tree,shape,buffer));
 let stamp=-1;
 function update(ms){
  const next=ms?Math.floor(ms/58):0;if(next===stamp)return;
  stamp=next;f.clearRect(0,0,W,h);
  f.save();f.imageSmoothingEnabled=true;
  if(next){
   const i=next%2;
   (atlases[i].ready()?atlases[1-i]:atlases[i]).prepare();
  }
  for(const [i,[x,y,w,hh,shape,alpha,crop=1]] of layout.entries()){
   if(x+w/2<0||x-w/2>W)continue;
   const {source,margin}=trees[shape],sw=source.width-margin*2,sh=(source.height-margin*2)*crop;
   const img=atlases[shape].get(next?farPoseFrame(next*58,i):-1);
   f.globalAlpha=alpha;
   f.drawImage(img,margin,margin,sw,sh,x-w/2,y-hh,w,hh);
  }
  f.globalAlpha=1;f.globalCompositeOperation='destination-in';f.drawImage(stencil,0,0);f.restore();
 }
 return {raster(ms){update(ms);return forest;},revision(){return stamp;}};
}
