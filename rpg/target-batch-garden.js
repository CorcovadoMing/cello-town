import {makeTrialGardenGPU,trialGardenAtlas,drawGardenSurface} from './target-garden-gpu-trial.js?v=453-render-atlas';
import {townRenderTrial} from './target-render-trial.js?v=485-static-gpu';
// Authored to the approved outdoor 1672×941 plate. Coordinates describe
// where roots/stems meet the dirt (not a repeated decorative grid). This
// module owns the mixed flower bed only; the right-side hosta is separate.
const patch=(id,kind,x,y,w,h,phase,mirror=false,shadowAlpha=.72,lean=0,depth=y)=>Object.freeze({id,kind,x,y,w,h,phase,mirror,shadowAlpha,lean,depth});
export const gardenPatches=Object.freeze([
 // Source-sized alpha silhouettes replace the former broad pink carpet.
 patch('back-cosmos-aligned','bedPinkExact',848,783,284,143,.90,false,.53,0,724),
 // Original diagonal: preserving the exact blossom centers, stems and contour.
 patch('white-arc-aligned','bedDaisyExact',1124,728,388,226,1.24,false,.49,0,709),
 patch('broadleaf-heart-aligned','bedLeafExact',848,783,284,143,2.01,false,.59),
 // Source cuts for the two front color bands replace the repeated copies.
 patch('gold-front-aligned','bedGoldExact',1008.5,837,183,122,5.23,false,.4),
 patch('pink-front-aligned','bedFrontPinkExact',1324,843,492,215,2.16,false,.45),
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
// Registered upright sedge behind the right hosta, not a generic floral strip.
export const rightVergeSedgePin=patch('right-verge-sedge-native','rightVergeSedge',1606.5,620,87,110,.11,false,0);
export const fenceCenterFernPin=patch('fence-center-fern-native','fenceCenterFern',707,287,106,32,3.41,false,0);
const pad=6,N=14,TAU=Math.PI*2;
const profiles={
 fenceCenterFern:[106,32,.58],rightVergeSedge:[87,110,.72],bedGoldExact:[183,122,.74],bedFrontPinkExact:[492,215,.79],bedDaisyExact:[388,226,.85],bedPinkExact:[284,143,.86],bedLeafExact:[284,143,.74],woodland:[134,125,.91],hedge:[155,113,.81],pink:[335,152,.89],cosmos:[385,174,.93],cosmosStem:[82,140,.72],ivy:[92,90,.72],pinkBank:[320,146,.89], gold:[152,106,.86], goldWest:[155,94,.86],goldRim:[162,70,.79], pinkTail:[276,109,.89], daisy:[169,150,1],daisyFront:[185,122,1],daisyMiddle:[162,92,1], leaf:[138,105,.72],
};
const motionRates={fenceCenterFern:.163,rightVergeSedge:.185,bedGoldExact:.25,bedFrontPinkExact:.21,bedDaisyExact:.28,bedPinkExact:.22,bedLeafExact:.20,woodland:.225,hedge:.192,daisy:.28,daisyFront:.28,daisyMiddle:.27,pink:.22,pinkBank:.22,cosmos:.21,cosmosStem:.23,ivy:.19,pinkTail:.22,gold:.25,goldWest:.25,goldRim:.27,leaf:.20};
const staging=Object.freeze(['pink','gold','daisy','leaf','goldWest','pinkTail','daisyFront','pinkBank','daisyMiddle','goldRim','cosmos','ivy','cosmosStem','woodland','hedge','bedPinkExact','bedLeafExact','bedDaisyExact','bedGoldExact','bedFrontPinkExact']);
const families=new Set(gardenPatches.map(p=>(p.kind==='bedPinkExact'||p.kind==='bedFrontPinkExact')?'pink':p.kind==='bedLeafExact'?'leaf':(p.kind==='goldWest'||p.kind==='goldRim'||p.kind==='bedGoldExact')?'gold':(p.kind==='pinkTail'||p.kind==='pinkBank'||p.kind==='cosmos'||p.kind==='cosmosStem')?'pink':(p.kind==='daisyFront'||p.kind==='daisyMiddle'||p.kind==='bedDaisyExact')?'daisy':p.kind)).size;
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
// Registered once from the exact authored alpha assets at threshold 94.
export const registeredGardenCrop=Object.freeze({
 daisy:Object.freeze([48,3,531,417]),leaf:Object.freeze([27,40,576,346]),
});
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
// Enter from the planted still pose without teleporting to the authored phase.
export function gardenWindEntry(ms){return Number.isFinite(ms)?smooth(ms/780):0;}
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

 for(let j=1;j<h-1;j++){
  const r=clamp((p.h+pad-j)/p.h,0,1);
  if(r<=.25)continue;
  const flex=smooth((r-.25)/.18)*profiles[p.kind][2]*r*r;
  const row=j*w,above3=Math.max(j-3,0)*w,below3=Math.min(j+3,h-1)*w;
  const above2=Math.max(j-2,0)*w,below2=Math.min(j+2,h-1)*w;
  for(let i=1;i<w-1;i++){
   const k=(j*w+i)*4;
   const l4=Math.max(i-4,0),r4=Math.min(i+4,w-1),l2=Math.max(i-2,0),r2=Math.min(i+2,w-1);
   if(!(rgba[(row+l4)*4+3]>4||rgba[(above3+i)*4+3]>4||rgba[(row+r4)*4+3]>4||
        rgba[(below3+i)*4+3]>4||rgba[(above2+l2)*4+3]>4||rgba[(above2+r2)*4+3]>4||
        rgba[(below2+l2)*4+3]>4||rgba[(below2+r2)*4+3]>4||rgba[k+3]>4))continue;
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
 let last=NaN,revision=0,art=base,gpu=null,gpuSurface=null,modeGeneration=-1;
 const participates=p.id==='pink-front-aligned';
 function raster(ms){
  const moving=Number.isFinite(ms)&&ms>0,time=moving?ms:0;
  // A stationary reference pose uses the original native matte. Do not
  // allocate GPU contexts/textures when no moving frame could draw them.
  if(!moving){
   if(last!==0||art!==base){last=0;revision++;art=base;}
   return art;
  }
  const selected=townRenderTrial.read();
  const expanded=selected.selected==='webgl2all',trial=participates||expanded||modeGeneration>=0?selected:null;
  if(trial&&trial.generation!==modeGeneration){
   modeGeneration=trial.generation;
   const atlas=expanded?trialGardenAtlas(trial.generation):null;
   gpu=expanded?(atlas?makeTrialGardenGPU(w,h,rgba,field,where,atlas):null):
    participates&&trial.selected==='webgl2'?makeTrialGardenGPU(w,h,rgba,field,where):null;
   last=NaN;
  }
  if(last===time&&(!gpu?.lost()||art!==gpuSurface))return art;
  last=time;revision++;
  const t=gardenPoseIndex(ms,p)/N*TAU,entry=gardenWindEntry(ms),s1=entry*Math.sin(t),c1=entry*Math.cos(t),s2=entry*Math.sin(2*t),c2=entry*Math.cos(2*t);
  if(expanded||participates&&trial?.selected==='webgl2'){
   const next=gpu?.(s1,c1,s2,c2);
   if(next){gpuSurface=art=next;townRenderTrial.mark('webgl2',p.id);return art;}
   townRenderTrial.mark(gpu?.lost()?'lost':'unavailable',p.id);
  }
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
  paint(ctx,ms){drawGardenSurface(ctx,raster(ms),x,y);}};
}
const pinkFront=gardenPatches.find(p=>p.id==='pink-front-aligned');
function paintUpperPinkPair(ctx,ms,art){
 const pose=gardenPoseIndex(ms,pinkFront),entry=gardenWindEntry(ms);
 // Separate two blooms: each crown inherits its actual field displacement,
 // and each stalk is pinned independently behind the already-correct lower row.
 for(const [sx,width,x,hx,hy,rootX,rootY] of [[0,37,1317,1332,663,1337,699],[37,36,1354,1374,664,1376,687]]){
  const v=(pinkFront.y-hy)/pinkFront.h,u=(hx-(pinkFront.x-pinkFront.w/2))/pinkFront.w;
  const [dx,dy]=gardenBend(pinkFront.kind,pose,u,v),weight=entry*smooth((v-.25)/.18);
  ctx.save();ctx.translate(rootX,rootY);
  ctx.transform(1,0,-dx*weight/(rootY-hy),1-dy*weight/(rootY-hy),0,0);
  ctx.drawImage(art,sx,0,width,48,x-rootX,653-rootY,width,48);ctx.restore();
 }
}
function paintWholeUpperPink(ctx,ms,art){
 const v=(pinkFront.y-683)/pinkFront.h,u=(1303-(pinkFront.x-pinkFront.w/2))/pinkFront.w;
 const [dx,dy]=gardenBend(pinkFront.kind,gardenPoseIndex(ms,pinkFront),u,v),wind=gardenWindEntry(ms)*smooth((v-.25)/.18);
 ctx.save();ctx.translate(1305,695);ctx.transform(1,0,-dx*wind/12,1-dy*wind/12,0,0);
 ctx.drawImage(art,-18,-22);ctx.restore();
}
function paintEastCosmosCrowns(ctx,ms,art){
 // Only the two crowns are an overlay. The original stems and the original
 // distant caster remain the same. Sample the host plant's continuous bend
 // at each crown center so the petals follow its actual stalk, not a new phase.
 const pose=gardenPoseIndex(ms,pinkFront),entry=gardenWindEntry(ms);
 const v=(pinkFront.y-717)/pinkFront.h,weight=entry*smooth((v-.25)/.18);
 for(const [sx,w,center] of [[0,26,1439],[26,31,1471]]){
  const u=(center-(pinkFront.x-pinkFront.w/2))/pinkFront.w;
  const [dx,dy]=gardenBend(pinkFront.kind,pose,u,v);
  ctx.drawImage(art,sx,0,w,19,1427+sx+dx*weight,708+dy*weight,w,19);
 }
}
function paintPinkPetalContinuity(ctx,ms,art){
 const pose=gardenPoseIndex(ms,pinkFront),entry=gardenWindEntry(ms);
 // Four narrow rows share the existing host wind field. Keep the original
 // plant's raster (including its ground shadow), rather than a second projection.
 for(let sy=0;sy<83;sy+=21){
  const h=Math.min(21,83-sy),v=(pinkFront.y-712-sy-h/2)/pinkFront.h;
  const weight=entry*smooth((v-.25)/.18);
  for(let sx=0;sx<106;sx+=36){
   const w=Math.min(36,106-sx),u=(1106+sx+w/2-1078)/pinkFront.w;
   const [dx,dy]=gardenBend(pinkFront.kind,pose,u,v);
   ctx.drawImage(art,sx,sy,w,h,1106+sx+dx*weight,712+sy+dy*weight,w,h);
  }
 }
}
const whiteArc=gardenPatches.find(p=>p.id==='white-arc-aligned');
function paintWhiteCompleteDaisy(ctx,ms,art){
 const top=(whiteArc.y-570)/whiteArc.h,u=(1280-(whiteArc.x-whiteArc.w/2))/whiteArc.w;
 const [dx,dy]=gardenBend(whiteArc.kind,gardenPoseIndex(ms,whiteArc),u,top);
 const wind=gardenWindEntry(ms)*smooth((top-.25)/.18);
 // The complete flower tracks its host crown; shear about the physical
 // rooted stalk so its base cannot drift or introduce second shadow.
 ctx.save();ctx.translate(1289,619);
 ctx.transform(1,0,-dx*wind/49,1-dy*wind/49,0,0);
 ctx.drawImage(art,-24,-60);ctx.restore();
}
const goldFront=gardenPatches.find(p=>p.id==='gold-front-aligned');
function paintWholeGoldLowerBlade(ctx,ms,art){
 const v=(goldFront.y-790)/goldFront.h,u=(1067-(goldFront.x-goldFront.w/2))/goldFront.w;
 const [dx,dy]=gardenBend(goldFront.kind,gardenPoseIndex(ms,goldFront),u,v);
 const w=gardenWindEntry(ms)*smooth((v-.25)/.18);
 // The physical base joins the lower right leaf. Wind bends the tip,
 // not the whole blade sliding across the rooted leaf beneath it.
 const rootX=1070.5,rootY=795.5;
 ctx.save();ctx.transform(1,0,-dx*w/8,1-dy*w/8,rootX,rootY);
 ctx.drawImage(art,1061-rootX,784-rootY);ctx.restore();
}
function paintWholeGoldCosmos(ctx,ms,art){
 const top=(goldFront.y-754)/goldFront.h,u=(1058-(goldFront.x-goldFront.w/2))/goldFront.w;
 const [dx,dy]=gardenBend(goldFront.kind,gardenPoseIndex(ms,goldFront),u,top);
 const wind=gardenWindEntry(ms)*smooth((top-.25)/.18);
 ctx.save();ctx.translate(1054,786);
 ctx.transform(1,0,-dx*wind/32,1-dy*wind/32,0,0);
 ctx.drawImage(art,-12,-41);ctx.restore();
}
export function meadowLeavesInFront(layer,depth,box){
 return !!layer&&depth<layer.depth&&box.x<layer.x+layer.w&&box.x+box.w>layer.x&&
  box.y<layer.y+layer.h&&box.y+box.h>layer.y;
}
export function makeBatchGarden({goldMoundBase,goldMoundApron,fenceCenterFern,rightVergeSedge,gardenPink,gardenPinkTail,gardenPinkBank,gardenCosmos,fenceIvy,singleCosmos,oakUnderstory,cornerGroundcover,gardenGold,gardenGoldWest,gardenGoldRim,gardenDaisy,gardenDaisyFront,gardenDaisyMiddle,gardenLeaf,bedPinkExact,bedLeafExact,bedDaisyExact,bedWhiteCompleteDaisy,bedGoldExact,bedWholeGoldCosmos,bedWholeGoldLowerBlade,bedWholeUpperPink,bedUpperPinkPair,bedFrontPinkExact,bedEastCosmosCrowns,bedFrontPinkPetals,bedSoilExact,bedStonesExact,buffer,omit=new Set(),registeredCrop={}}){
 const img={fenceCenterFern,rightVergeSedge,bedPinkExact,bedLeafExact,bedDaisyExact,bedGoldExact,bedFrontPinkExact,woodland:oakUnderstory,hedge:cornerGroundcover,pink:gardenPink,pinkTail:gardenPinkTail,pinkBank:gardenPinkBank,cosmos:gardenCosmos,cosmosStem:singleCosmos,ivy:fenceIvy,gold:gardenGold,goldWest:gardenGoldWest,goldRim:gardenGoldRim,daisy:gardenDaisy,daisyFront:gardenDaisyFront,daisyMiddle:gardenDaisyMiddle,leaf:gardenLeaf};
 const peripheral=peripheralFlowerPatches.map(p=>rightVergeSedge&&p.id==='right-verge-white'?rightVergeSedgePin:fenceCenterFern&&p.id==='fence-shade-open-center'?fenceCenterFernPin:p);
 const patchSet=[...gardenPatches,...peripheral].filter(p=>!omit.has(p.id));
 const used=[...new Set(patchSet.map(p=>p.kind))];
 const bases=Object.fromEntries(used.map(k=>{
  const [w,h]=profiles[k],c=buffer(w+pad*2,h+pad*2),b=c.getContext('2d');
  b.imageSmoothingQuality='high';b.drawImage(img[k],...(['fenceCenterFern','rightVergeSedge','bedPinkExact','bedLeafExact','bedDaisyExact','bedGoldExact','bedFrontPinkExact'].includes(k)?[0,0,w,h]:(registeredCrop[k]??alphaBounds(img[k],buffer))),pad,pad,w,h);
  return [k,c];
 }));
 const layers=patchSet.sort((a,b)=>a.depth-b.depth).map(p=>projection({p,source:bases[p.kind],buffer}));
 const broadleaf=layers.find(c=>c.id==='broadleaf-heart-aligned');
 return {
  actorOccluder(depth,box){return meadowLeavesInFront(broadleaf,depth,box)?broadleaf:null;},
  paintSoil(ctx){ctx.drawImage(bedSoilExact,710,575);ctx.drawImage(bedStonesExact,741,767);},
  casters:layers.filter(c=>c.shadowAlpha>0),count:layers.length,
  stats:()=>({patches:gardenPatches.length,peripheral:peripheralFlowerPatches.length,kinds:families,atlases:staging.length,warm:true,continuous:true}),
  paintBehind(ctx,ms,depth){for(const c of layers)if(c.depth<depth)c.paint(ctx,ms);},
  paintFront(ctx,ms,depth){
   for(const c of layers)if(c.depth>=depth){
    c.paint(ctx,ms);
    if(c.id==='gold-front-aligned'&&bedWholeGoldLowerBlade)paintWholeGoldLowerBlade(ctx,ms,bedWholeGoldLowerBlade);
    if(c.id==='gold-front-aligned'&&bedWholeGoldCosmos)paintWholeGoldCosmos(ctx,ms,bedWholeGoldCosmos);
    if(c.id==='white-arc-aligned'&&bedWhiteCompleteDaisy)paintWhiteCompleteDaisy(ctx,ms,bedWhiteCompleteDaisy);
    if(c.id==='pink-front-aligned'&&bedUpperPinkPair)paintUpperPinkPair(ctx,ms,bedUpperPinkPair);
    if(c.id==='pink-front-aligned'&&bedWholeUpperPink)paintWholeUpperPink(ctx,ms,bedWholeUpperPink);
    if(c.id==='pink-front-aligned'&&bedFrontPinkPetals)paintPinkPetalContinuity(ctx,ms,bedFrontPinkPetals);
    if(c.id==='pink-front-aligned'&&bedEastCosmosCrowns)paintEastCosmosCrowns(ctx,ms,bedEastCosmosCrowns);
   }
   if(goldMoundBase)ctx.drawImage(goldMoundBase,922,790);
   if(goldMoundApron){
    ctx.save();ctx.translate(992,833);ctx.transform(1,0,.010*Math.sin(ms/1540),1,0,0);
    ctx.drawImage(goldMoundApron,-70,-43);ctx.restore();
   }
  },
  paint(ctx,ms){for(const c of layers)c.paint(ctx,ms);},
 };
}
