// Authored to the approved outdoor 1672×941 plate. Coordinates describe
// where roots/stems meet the dirt (not a repeated decorative grid). This
// module owns the mixed flower bed only; the right-side hosta is separate.
const patch=(id,kind,x,y,w,h,phase,mirror=false,shadowAlpha=.72,lean=0,depth=y)=>Object.freeze({id,kind,x,y,w,h,phase,mirror,shadowAlpha,lean,depth});
export const gardenPatches=Object.freeze([
 // Source-sized alpha silhouettes replace the former broad pink carpet.
 patch('back-cosmos-aligned','bedPinkExact',848,783,284,143,.90,false,.53,0,724),
 patch( 'white-west','daisy',994,724,158,122,5.17,true,.64,-5),
 patch('white-center','daisy',1096,712,167,164,1.24,false,.70,12),
 patch('white-east','daisy',1278,675,126,153,3.19,true,.66,8),
 // A single curved white band, stepped in height rather than separated mounds.
 patch('white-inner-bridge','daisyMiddle',1184,698,141,134,2.44,true,.57,-4),
 patch('white-middle','daisyMiddle',1131,663,98,110,1.97,true,.39),
 patch('white-east-higher-stems','daisyFront',1301,646,55,88,2.12,true,.38,-3),
 patch('back-white-east-lip','daisyFront',1272,683,106,70,2.74,true,.44),
 patch('white-forward-taper','daisyFront',1243,710,155,83,4.11,false,.55),
 patch('broadleaf-heart-aligned','bedLeafExact',848,783,284,143,2.01,false,.59),
 patch('mid-low-leaf-link','leaf',1124,756,148,72,1.77,true,.51),
 patch('white-pink-underleaf','leaf',1192,758,119,64,.43,true,.45),
 patch('gold-rear','gold',1001,790,132,78,1.05,false,.58),
 patch('gold-front','goldWest',968,837,134,84,5.23,false,.67),
 patch('gold-rim-low','goldRim',967,843,130,61,4.15,false,.59),
 patch('gold-east','gold',1058,814,89,69,2.91,true,.60),
 // End the right edge with upright plants rooted in the same curved bed.
 // A wide trailing clump made the pink silhouette look as if it stretched sideways.
 patch('pink-east-cosmos-rear','cosmosStem',1511,731,36,56,6.04,false,.50),
 patch('pink-east-cosmos-rim','cosmosStem',1531,736,30,46,4.28,true,.45,-3),
 patch('pink-east-cosmos-foot','cosmosStem',1488,758,38,56,2.38,true,.49,4),
 patch('pink-high-right','pinkBank',1398,772,247,130,1.31,false,.63),
 patch('pink-back-crest','pink',1304,821,293,132,3.47,false,.66),
 patch('pink-diagonal-main','cosmos',1204,839,156,100,2.16,true,.65),
 // Lower pinks follow the planting arc and fill the open strip at its toe.
 patch('pink-front-mid-bedding','pinkBank',1280,834,172,83,4.37,false,.55,-3),
 patch('pink-front-bend-bedding','pinkBank',1379,815,180,85,2.63,true,.52,3),
 patch('pink-east-end-bedding','pink',1498,784,151,80,.63,false,.48,2),
 patch('pink-front-west-bedding','pinkBank',1162,846,136,67,5.46,true,.50,4),
 patch('pink-east-stem-filler','cosmosStem',1547,757,31,58,3.71,false,.36,-4),
 patch('pink-low-left-tail','pink',1159,827,124,73,4.81,true,.63),
 patch('front-cosmos-stem','cosmosStem',1114,819,38,61,2.73,false,.48),
 // Individual plants follow the lower arc, with foliage gaps where no root sits.
 patch('front-cosmos-arc-west','cosmosStem',1160,840,31,57,.91,true,.44,6),
 patch('front-cosmos-arc-center','cosmosStem',1251,824,38,65,3.03,false,.50,-4),
 patch('front-cosmos-arc-east','cosmosStem',1351,812,35,66,1.92,true,.45,7),
 patch('front-gold-shoulder','gold',1080,829,62,58,4.66,false,.52,2),
 patch('front-east-leaf-skirt','leaf',1452,779,103,67,3.16,true,.52),
 patch('front-cosmos-arc-bend','cosmosStem',1438,787,34,54,5.59,false,.44,-4),
]);
// Small flowers in the distance should read as broken specks of color between
// the leaf silhouettes, not a pasted full-size flowerbed or an even border.
export const peripheralFlowerPatches=Object.freeze([
 patch('fence-ivy-climb','ivy',581,270,62,67,5.14,false,.38),
 patch('fence-low-white','daisy',742,273,66,45,5.79,false,.36),
 patch('rail-olive-foot-west','woodland',376,282,114,72,4.16,false,.34),
 patch('rail-olive-center-foot','woodland',623,273,98,51,1.51,true,.36),
 patch('rail-coral-bloom-foot','pinkBank',783,264,61,33,3.26,true,.29),
 patch('rail-white-east','daisyMiddle',905,275,74,47,2.57,false,.34),
 patch('low-oak-corner-foliage','leaf',22,441,110,97,1.31,false,.48),
 patch('right-root-broad-leaf-shoulder','leaf',1608,823,108,84,3.54,true,.43),
 patch('left-rock-white','daisy',103,451,54,36,1.21,true,.36),
 patch('oak-root-low-leaves','leaf',154,416,57,32,4.14,true,.23),
 // A broken skirt around the root and fence, not a uniform strip of grass.
 patch('oak-shade-west-daisies','daisyFront',120,401,82,54,3.28,false,.33),
 patch('oak-shade-east-leaf','woodland',365,418,114,98,4.63,false,.48),
 patch('oak-shade-east-white','daisyMiddle',401,400,61,51,5.82,true,.39),
 patch('fence-shade-low-west','ivy',479,274,111,59,3.41,true,.35,-5),
 patch('fence-shade-open-center','hedge',690,277,98,45,2.24,false,.34),
 patch('fence-shade-ivory','daisyFront',832,279,84,39,1.39,true,.29),
 patch('cottage-verge-leaf-shoulder','woodland',961,344,82,68,4.46,true,.43),
 patch('right-verge-white','daisy',1591,616,66,38,.11,false,.29),
]);
const pad=6,N=14,TAU=Math.PI*2;
const profiles={
 bedPinkExact:[284,143,.86],bedLeafExact:[284,143,.74],woodland:[134,125,.91],hedge:[155,113,.81],pink:[335,152,.89],cosmos:[385,174,.93],cosmosStem:[82,140,.72],ivy:[92,90,.72],pinkBank:[320,146,.89], gold:[152,106,.86], goldWest:[155,94,.86],goldRim:[162,70,.79], pinkTail:[276,109,.89], daisy:[169,150,1],daisyFront:[185,122,1],daisyMiddle:[162,92,1], leaf:[138,105,.72],
};
const motionRates={bedPinkExact:.22,bedLeafExact:.20,woodland:.225,hedge:.192,daisy:.28,daisyFront:.28,daisyMiddle:.27,pink:.22,pinkBank:.22,cosmos:.21,cosmosStem:.23,ivy:.19,pinkTail:.22,gold:.25,goldWest:.25,goldRim:.27,leaf:.20};
const staging=Object.freeze(['pink','gold','daisy','leaf','goldWest','pinkTail','daisyFront','pinkBank','daisyMiddle','goldRim','cosmos','ivy','cosmosStem','woodland','hedge','bedPinkExact','bedLeafExact']);
const families=new Set(gardenPatches.map(p=>p.kind==='bedPinkExact'?'pink':p.kind==='bedLeafExact'?'leaf':(p.kind==='goldWest'||p.kind==='goldRim')?'gold':(p.kind==='pinkTail'||p.kind==='pinkBank'||p.kind==='cosmos'||p.kind==='cosmosStem')?'pink':(p.kind==='daisyFront'||p.kind==='daisyMiddle')?'daisy':p.kind)).size;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Fractional cycle deliberately never snaps to a cached pose. The period,
// offsets and deformation magnitudes are the same authored values.
export function gardenPoseIndex(ms,p){
 if(!Number.isFinite(ms)||ms<=0)return -1;
 return ((ms/1000*motionRates[p.kind]+p.phase/TAU)%1)*N;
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
// Crop the artwork once at its exact rest size, then render a single
// inverse-deformed RGBA sample for each moving output pixel. In particular
// we never blend two opaque pose silhouettes: alpha and shadow see the
// same continuous transform even between former 14-pose boundaries.
const smooth=(v)=>{const t=clamp(v,0,1);return t*t*(3-2*t);};
function projection({p,source,buffer}){
 const [sw,sh]=profiles[p.kind],sx=p.w/sw,sy=p.h/sh;
 const inset=pad+Math.abs(p.lean),x=Math.round(p.x-p.w/2)-inset,y=p.y-p.h-pad,w=p.w+2*inset,h=p.h+2*pad;
 const base=buffer(w,h),b=base.getContext('2d',{willReadFrequently:true});b.imageSmoothingQuality='high';
 b.save();
 if(p.lean)b.transform(1,0,-p.lean/p.h,1,p.lean*(p.h+pad)/p.h,0);
 if(p.mirror){b.translate(w,0);b.scale(-1,1);}
 b.drawImage(source,inset-pad*sx,pad-pad*sy,source.width*sx,source.height*sy);b.restore();
 // Some of the larger plants have many transparent pixels. Precompute
 // merged support from a small dilation so displaced silhouettes remain
 // smooth, and exclude roots which never need to be repainted.
 const rgba=b.getImageData(0,0,w,h).data,indices=[],ux=[],uy=[],xx=[],yy=[],left=[],phaseX=[],phaseY=[],phase2=[];
 const taps=[[-4,0],[0,-3],[4,0],[0,3],[-2,-2],[2,-2],[-2,2],[2,2],[0,0]];
 for(let j=1;j<h-1;j++){
  const r=clamp((p.h+pad-j)/p.h,0,1);
  if(r<=.25)continue;
  const flex=smooth((r-.25)/.18)*profiles[p.kind][2]*r*r;
  for(let i=1;i<w-1;i++){
   const k=(j*w+i)*4;
   if(!taps.some(([a,c])=>rgba[(clamp(j+c,0,h-1)*w+clamp(i+a,0,w-1))*4+3]>4))continue;
   const raw=(i-inset-p.lean*r)/p.w,u=p.mirror?1-raw:raw;
   indices.push(k);ux.push(i);uy.push(j);xx.push(flex*sx*(p.mirror?-1:1));yy.push(flex*sy*r);
   left.push(1.53*((1+Math.cos(Math.PI*clamp(u,0,1)))*.5-.23));
   phaseX.push(u*1.83);phaseY.push(.93+u*2.3);phase2.push(-u*4.31);
  }
 }
 const count=indices.length,field=new Float32Array(count*8),where=new Uint32Array(count*2);
 for(let i=0;i<count;i++){
  // Precompute sin/cos coefficients. Runtime needs four trig calls per
  // plant, not three per pixel, and exactly one inverse sample.
  const q=i*8;
  field[q]=xx[i]*2.82*Math.cos(phaseX[i]);field[q+1]=xx[i]*2.82*Math.sin(phaseX[i]);
  field[q+2]=xx[i]*left[i]*Math.cos(phase2[i]);field[q+3]=xx[i]*left[i]*Math.sin(phase2[i]);
  field[q+4]=yy[i]*1.1*Math.cos(phaseY[i]);field[q+5]=yy[i]*1.1*Math.sin(phaseY[i]);
  field[q+6]=yy[i]*.54*Math.cos(phase2[i]);field[q+7]=yy[i]*.54*Math.sin(phase2[i]);
  where[i*2]=indices[i];where[i*2+1]=(ux[i]<<16)|uy[i];
 }
 const surface=buffer(w,h),g=surface.getContext('2d'),output=g.createImageData(w,h),dst=output.data,stride=w*4;
 dst.set(rgba);g.putImageData(output,0,0);
 const dirtyH=Math.min(h,Math.ceil(p.h*.76+pad));
 let last=NaN,revision=0,art=base;
 function raster(ms){
  const moving=Number.isFinite(ms)&&ms>0,time=moving?ms:0;
  if(last===time)return art;
  last=time;revision++;
  if(!moving){art=base;return art;}
  const t=gardenPoseIndex(ms,p)/N*TAU,s1=Math.sin(t),c1=Math.cos(t),s2=Math.sin(2*t),c2=Math.cos(2*t);
  for(let q=0,k=0;q<field.length;q+=8,k+=2){
   const i=where[k],packed=where[k+1],x=packed>>>16,y=packed&65535;
   const dx=s1*field[q]+c1*field[q+1]+s2*field[q+2]+c2*field[q+3];
   const dy=s1*field[q+4]+c1*field[q+5]+s2*field[q+6]+c2*field[q+7];
   const sx=clamp(x-dx,0,w-1.001),sy=clamp(y-dy,0,h-1.001);
   const ix=sx|0,iy=sy|0,fx=sx-ix,fy=sy-iy,a=(iy*w+ix)*4,b=a+4,c=a+stride,d=c+4;
   const wa=rgba[a+3]*(1-fx)*(1-fy),wb=rgba[b+3]*fx*(1-fy),wc=rgba[c+3]*(1-fx)*fy,wd=rgba[d+3]*fx*fy;
   const alpha=wa+wb+wc+wd;dst[i+3]=alpha;
   if(alpha>.01){
    const inv=1/alpha;
    dst[i]=(rgba[a]*wa+rgba[b]*wb+rgba[c]*wc+rgba[d]*wd)*inv;
    dst[i+1]=(rgba[a+1]*wa+rgba[b+1]*wb+rgba[c+1]*wc+rgba[d+1]*wd)*inv;
    dst[i+2]=(rgba[a+2]*wa+rgba[b+2]*wb+rgba[c+2]*wc+rgba[d+2]*wd)*inv;
   }else dst[i]=dst[i+1]=dst[i+2]=0;
  }
  g.putImageData(output,0,0,0,0,w,dirtyH);art=surface;
  return art;
 }
 return {id:p.id,x,y,w,h,depth:p.depth,shadowAlpha:p.shadowAlpha,raster,revision:()=>revision,
  paint(ctx,ms){ctx.drawImage(raster(ms),x,y);}};
}
export function makeBatchGarden({gardenPink,gardenPinkTail,gardenPinkBank,gardenCosmos,fenceIvy,singleCosmos,oakUnderstory,cornerGroundcover,gardenGold,gardenGoldWest,gardenGoldRim,gardenDaisy,gardenDaisyFront,gardenDaisyMiddle,gardenLeaf,bedPinkExact,bedLeafExact,buffer}){
 const img={bedPinkExact,bedLeafExact,woodland:oakUnderstory,hedge:cornerGroundcover,pink:gardenPink,pinkTail:gardenPinkTail,pinkBank:gardenPinkBank,cosmos:gardenCosmos,cosmosStem:singleCosmos,ivy:fenceIvy,gold:gardenGold,goldWest:gardenGoldWest,goldRim:gardenGoldRim,daisy:gardenDaisy,daisyFront:gardenDaisyFront,daisyMiddle:gardenDaisyMiddle,leaf:gardenLeaf};
 const used=[...new Set([...gardenPatches,...peripheralFlowerPatches].map(p=>p.kind))];
 const bases=Object.fromEntries(used.map(k=>{
  const [w,h]=profiles[k],c=buffer(w+pad*2,h+pad*2),b=c.getContext('2d');
  b.imageSmoothingQuality='high';b.drawImage(img[k],...(['bedPinkExact','bedLeafExact'].includes(k)?[0,0,w,h]:alphaBounds(img[k],buffer)),pad,pad,w,h);
  return [k,c];
 }));
 const layers=[...gardenPatches,...peripheralFlowerPatches].sort((a,b)=>a.depth-b.depth).map(p=>projection({p,source:bases[p.kind],buffer}));
 return {
  casters:layers.filter(c=>c.shadowAlpha>0),count:layers.length,
  stats:()=>({patches:gardenPatches.length,peripheral:peripheralFlowerPatches.length,kinds:families,atlases:staging.length,warm:true,continuous:true}),
  paint(ctx,ms){for(const c of layers)c.paint(ctx,ms);},
 };
}
