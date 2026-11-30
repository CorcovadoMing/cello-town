// Authored to the approved outdoor 1672×941 plate. Coordinates describe
// where roots/stems meet the dirt (not a repeated decorative grid). This
// module owns the mixed flower bed only; the right-side hosta is separate.
const patch=(id,kind,x,y,w,h,phase,mirror=false,shadowAlpha=.72,lean=0)=>Object.freeze({id,kind,x,y,w,h,phase,mirror,shadowAlpha,lean});
export const gardenPatches=Object.freeze([
 patch('back-pink-ribbon','pink',846,737,213,80,.21,true,.55),
 patch('pink-white-transition','pink',923,747,136,67,1.78,false,.48),
 patch('white-west','daisy',1008,724,181,153,5.17,true,.64,-9),
 patch('white-center','daisy',1100,704,175,182,1.24,false,.70,14),
 patch('white-east','daisy',1255,690,166,154,3.19,true,.66,13),
 patch('white-middle','daisyMiddle',1091,651,96,107,1.97,true,.38),
 patch('back-white-east-lip','daisyFront',1311,692,147,68,2.74,true,.44),
 patch('white-forward-taper','daisyFront',1272,715,190,88,4.11,false,.55),
 patch('leaf-low-back','leaf',798,785,154,98,2.01,true,.64),
 patch('leaf-low-right','leaf',892,796,128,94,3.41,false,.65),
 patch('mid-low-leaf-link','leaf',1124,761,161,75,1.77,true,.51),
 patch('leaf-low-front','leaf',838,811,152,95,4.93,false,.69),
 patch('gold-rear','gold',1002,789,152,83,1.05,false,.58),
 patch('gold-front','goldWest',953,839,141,87,5.23,false,.67),
 patch('gold-rim-low','goldRim',957,845,163,61,4.15,false,.59),
 patch('gold-east','gold',1067,813,91,70,2.91,true,.60),
 // End the right edge with upright plants rooted in the same curved bed.
 // A wide trailing clump made the pink silhouette look as if it stretched sideways.
 patch('pink-east-cosmos-rear','cosmosStem',1511,731,36,56,6.04,false,.50),
 patch('pink-east-cosmos-rim','cosmosStem',1531,736,30,46,4.28,true,.45,-3),
 patch('pink-east-cosmos-foot','cosmosStem',1488,758,38,56,2.38,true,.49,4),
 patch('pink-high-right','pinkBank',1405,770,256,130,1.31,false,.63),
 patch('pink-back-crest','pink',1303,829,293,137,3.47,false,.66),
 patch('pink-diagonal-main','cosmos',1204,839,174,112,2.16,true,.65),
 patch('pink-low-left-tail','pink',1168,827,124,74,4.81,true,.63),
 patch('front-cosmos-stem','cosmosStem',1114,819,38,61,2.73,false,.48),
 // Individual plants follow the lower arc, with foliage gaps where no root sits.
 patch('front-cosmos-arc-west','cosmosStem',1160,840,31,57,.91,true,.44,6),
 patch('front-cosmos-arc-center','cosmosStem',1251,824,38,65,3.03,false,.50,-4),
 patch('front-cosmos-arc-east','cosmosStem',1351,812,35,66,1.92,true,.45,7),
 patch('front-gold-shoulder','gold',1080,829,62,58,4.66,false,.52,2),
 patch('front-east-leaf-skirt','leaf',1428,791,115,77,3.16,true,.52),
 patch('front-cosmos-arc-bend','cosmosStem',1438,787,34,54,5.59,false,.44,-4),
]);
// Small flowers in the distance should read as broken specks of color between
// the leaf silhouettes, not a pasted full-size flowerbed or an even border.
export const peripheralFlowerPatches=Object.freeze([
 patch('fence-ivy-climb','ivy',581,270,62,67,5.14,false,.38),
 patch('fence-low-white','daisy',742,273,66,45,5.79,false,.36),
 patch('rail-olive-foot-west','woodland',376,282,114,72,4.16,false,.34),
 patch('rail-olive-center-foot','leaf',633,289,138,76,1.51,true,.41),
 patch('rail-coral-bloom-foot','pinkBank',787,280,94,57,3.26,true,.38),
 patch('rail-white-east','daisyMiddle',908,282,80,61,2.57,false,.38),
 patch('low-oak-corner-foliage','leaf',22,441,110,97,1.31,false,.48),
 patch('right-root-broad-leaf-shoulder','leaf',1608,823,108,84,3.54,true,.43),
 patch('left-rock-white','daisy',103,451,54,36,1.21,true,.36),
 patch('oak-root-low-leaves','leaf',154,416,57,32,4.14,true,.23),
 // A broken skirt around the root and fence, not a uniform strip of grass.
 patch('oak-shade-west-daisies','daisyFront',120,401,82,54,3.28,false,.33),
 patch('oak-shade-east-leaf','woodland',365,418,114,98,4.63,false,.48),
 patch('oak-shade-east-white','daisyMiddle',401,400,61,51,5.82,true,.39),
 patch('fence-shade-low-west','ivy',479,274,111,59,3.41,true,.35,-5),
 patch('fence-shade-open-center','hedge',703,293,123,77,2.24,false,.36),
 patch('fence-shade-ivory','daisyFront',828,286,110,57,1.39,true,.31),
 patch('cottage-verge-leaf-shoulder','woodland',961,344,82,68,4.46,true,.43),
 patch('right-verge-white','daisy',1591,616,66,38,.11,false,.29),
]);
const pad=6,N=14,TAU=Math.PI*2;
const profiles={
 woodland:[134,125,.91],hedge:[155,113,.81],pink:[335,152,.89],cosmos:[385,174,.93],cosmosStem:[82,140,.72],ivy:[92,90,.72],pinkBank:[320,146,.89], gold:[152,106,.86], goldWest:[155,94,.86],goldRim:[162,70,.79], pinkTail:[276,109,.89], daisy:[169,150,1],daisyFront:[185,122,1],daisyMiddle:[162,92,1], leaf:[138,105,.72],
};
const staging=Object.freeze(['pink','gold','daisy','leaf','goldWest','pinkTail','daisyFront','pinkBank','daisyMiddle','goldRim','cosmos','ivy','cosmosStem','woodland','hedge']);
const families=new Set(gardenPatches.map(p=>(p.kind==='goldWest'||p.kind==='goldRim')?'gold':(p.kind==='pinkTail'||p.kind==='pinkBank'||p.kind==='cosmos'||p.kind==='cosmosStem')?'pink':(p.kind==='daisyFront'||p.kind==='daisyMiddle')?'daisy':p.kind)).size;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function gardenPoseIndex(ms,p){
 if(!Number.isFinite(ms)||ms<=0)return -1;
 const rate={woodland:.225,hedge:.192,daisy:.28,daisyFront:.28,daisyMiddle:.27,pink:.22,pinkBank:.22,cosmos:.21,cosmosStem:.23,ivy:.19,pinkTail:.22,gold:.25,goldWest:.25,goldRim:.27,leaf:.20}[p.kind];
 return Math.floor(((ms/1000*rate+p.phase/TAU)%1)*N);
}
export function gardenBend(kind,pose,u,v){
 if(pose<0)return [0,0];
 const [,,scale]=profiles[kind],r=clamp(v,0,1),t=pose/N*TAU;
 const left=(1+Math.cos(Math.PI*clamp(u,0,1)))*.5;
 const a=Math.sin(t+u*1.83),b=Math.sin(2*t-u*4.31);
 return [scale*r*r*(2.82*a+1.53*(left-.23)*b),scale*r*r*r*(1.1*Math.sin(t+.93+u*2.3)+.54*b)];
}
function alphaBounds(img,buffer){
 const W=img?.naturalWidth||img?.width,H=img?.naturalHeight||img?.height;
 if(!W||!H)throw Error('Missing decoded garden art');
 const check=buffer(W,H),c=check.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0);
 const {data}=c.getImageData(0,0,W,H);
 let l=W,t=H,r=-1,b=-1,size=0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(data[(y*W+x)*4+3]>=94){
  l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);size++;
 }
 if(l>=r||t>=b||size>W*H*.99)throw Error('Garden art is not in a transparent layer');
 l=Math.max(0,l-2);t=Math.max(0,t-2);
 const box=[l,t,Math.min(W,r+3)-l,Math.min(H,b+3)-t];
 check.width=check.height=1;return box;
}
function atlas(kind,img,buffer){
 const [width,height]=profiles[kind],w=width+pad*2,h=height+pad*2;
 const base=buffer(w,h),g=base.getContext('2d',{willReadFrequently:true});
 g.imageSmoothingQuality='high';g.drawImage(img,...alphaBounds(img,buffer),pad,pad,width,height);
 const {data:rgba}=g.getImageData(0,0,w,h);
 const live=[];
 // Only resample the alpha and a narrow collar that can receive a moving
 // edge. Cached body/petiole pixels remain byte identical.
 for(let y=1;y<h-pad-1;y++)for(let x=1;x<w-1;x++){
  const At=(xx,yy)=>rgba[(yy*w+xx)*4+3];
  const reach=clamp((h-pad-y)/height,0,1);
  if(reach<.04)continue;
  if((At(x,y)|At(Math.max(0,x-3),y)|At(Math.min(w-1,x+3),y)|At(x,Math.max(0,y-2))|At(x,Math.min(h-1,y+2)))<8)continue;
  live.push([x,y,(y*w+x)*4,(x-pad)/width,reach]);
 }
 const poses=Array(N),progressive=[0,7,3,11,5,9,1,13,2,4,6,8,10,12];
 let build=0;
 return {
  base,
  ready:()=>build>=N,
  prepare(){
   if(build>=N)return;
   const phase=progressive[build++],surface=buffer(w,h),p=surface.getContext('2d'),output=p.createImageData(w,h),dst=output.data;
   dst.set(rgba);
   for(const [x,y,k,u,r] of live){
    const [dx,dy]=gardenBend(kind,phase,u,r),sx=x-dx,sy=y-dy;
    if(sx<0||sy<0||sx>=w-1||sy>=h-1)continue;
    const xi=sx|0,yi=sy|0,fx=sx-xi,fy=sy-yi;
    const a=(yi*w+xi)*4,b=a+4,c=a+w*4,e=c+4;
    const A=rgba[a+3]*(1-fx)*(1-fy),B=rgba[b+3]*fx*(1-fy),C=rgba[c+3]*(1-fx)*fy,E=rgba[e+3]*fx*fy;
    const alpha=A+B+C+E;dst[k+3]=alpha;
    if(alpha>.01)for(let i=0;i<3;i++)dst[k+i]=(rgba[a+i]*A+rgba[b+i]*B+rgba[c+i]*C+rgba[e+i]*E)/alpha;
    else dst[k]=dst[k+1]=dst[k+2]=0;
   }
   p.putImageData(output,0,0);poses[phase]=surface;
  },
  get(phase){
   if(phase<0)return base;
   if(poses[phase])return poses[phase];
   for(let d=1;d<=N/2;d++){const a=poses[(phase+d)%N],b=poses[(phase+N-d)%N];if(a||b)return a??b;}
   return base;
  }
 };
}
export function makeBatchGarden({gardenPink,gardenPinkTail,gardenPinkBank,gardenCosmos,fenceIvy,singleCosmos,oakUnderstory,cornerGroundcover,gardenGold,gardenGoldWest,gardenGoldRim,gardenDaisy,gardenDaisyFront,gardenDaisyMiddle,gardenLeaf,buffer}){
 const img={woodland:oakUnderstory,hedge:cornerGroundcover,pink:gardenPink,pinkTail:gardenPinkTail,pinkBank:gardenPinkBank,cosmos:gardenCosmos,cosmosStem:singleCosmos,ivy:fenceIvy,gold:gardenGold,goldWest:gardenGoldWest,goldRim:gardenGoldRim,daisy:gardenDaisy,daisyFront:gardenDaisyFront,daisyMiddle:gardenDaisyMiddle,leaf:gardenLeaf};
 const atlasByKind=Object.fromEntries(staging.map(k=>[k,atlas(k,img[k],buffer)]));
 let timeKey=-1,turn=0;
 function warm(ms){
  const k=Number.isFinite(ms)&&ms>0?Math.floor(ms/48):-1;
  if(k<0||k===timeKey)return;
  timeKey=k;
  // At most one small stamp when a new scene frame is sampled. Unlike
  // per-instance distortion, this is a capped boot cost, then only draws.
  for(let n=0;n<staging.length;n++){
   const prepared=atlasByKind[staging[(turn++)%staging.length]];
   if(!prepared.ready()){prepared.prepare();break;}
  }
 }
 const layers=[...gardenPatches,...peripheralFlowerPatches].sort((a,b)=>a.y-b.y).map(p=>{
  const sprite=atlasByKind[p.kind],[sw,sh]=profiles[p.kind],sx=p.w/sw,sy=p.h/sh;
  const inset=pad+Math.abs(p.lean),x=Math.round(p.x-p.w/2)-inset,y=p.y-p.h-pad,w=p.w+2*inset,h=p.h+2*pad;
  const surface=buffer(w,h),g=surface.getContext('2d');let last,art,revision=0;
  g.imageSmoothingQuality='high';
  function paintPose(pose){
   g.clearRect(0,0,w,h);g.save();
   if(p.lean)g.transform(1,0,-p.lean/p.h,1,p.lean*(p.h+pad)/p.h,0);
   if(p.mirror){g.translate(w,0);g.scale(-1,1);}
   g.drawImage(pose,inset-pad*sx,pad-pad*sy,pose.width*sx,pose.height*sy);
   g.restore();
  }
  const cache=new WeakMap();
  function raster(ms){
   const pose=sprite.get(gardenPoseIndex(ms,p));
   if(last===pose)return art;
   last=pose;revision++;
   let stamp=cache.get(pose);
   if(!stamp){
    paintPose(pose);
    // Cache frames as immutable bitmap snapshots once available:
    // resizing each pin on every stage frame is expensive in Canvas 2D.
    stamp={bitmap:null};cache.set(pose,stamp);
    if(typeof createImageBitmap==='function')createImageBitmap(surface).then(img=>{
     stamp.bitmap=img;if(last===pose){art=img;revision++;}
    }).catch(()=>{});
   }else if(!stamp.bitmap){
    paintPose(pose);
   }
   art=stamp.bitmap??surface;
   return art;
  }
  return {id:p.id,x,y,w,h,depth:p.y,shadowAlpha:p.shadowAlpha,raster,revision:()=>revision,
   paint(ctx,ms){ctx.drawImage(raster(ms),x,y);}};
 });
 return {
  casters:layers.filter(c=>c.shadowAlpha>0),count:layers.length,
  stats:()=>({patches:gardenPatches.length,peripheral:peripheralFlowerPatches.length,kinds:families,atlases:staging.length,warm:staging.every(k=>atlasByKind[k].ready())}),
  paint(ctx,ms){warm(ms);for(const c of layers)c.paint(ctx,ms);},
 };
}
