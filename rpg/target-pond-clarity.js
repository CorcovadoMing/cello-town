import {targetObjects,inPond} from './target-ground.js?v=091';
export const clarityBounds=Object.freeze({x:0,y:565,width:400,height:376});
const water=targetObjects.find(o=>o.id==='pond').water;
const shoreSegments=water.slice(0,-2).map((a,i)=>[a,water[i+1]]);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
function dist(x,y,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1);
 return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
}
export function pondClarityMask(x,y){
 if(!inPond(x,y)||y<565||x>=400)return 0;
 let edge=Infinity;for(const [a,b] of shoreSegments)edge=Math.min(edge,dist(x,y,a,b));
 return smooth(1.6,20,edge);
}
// The photographed old lotus field, its dimensional shadows and all local
// oval rings are absent from the new water backing. Actual extracted plants
// are composited over it by the surface-life renderer, at rest or moving.
export function oldLilyGlaze(x,y){
 return (1-smooth(175,228,x))*smooth(697,721,y)*(1-smooth(880,922,y));
}
function interiorPixel(data,w,h,x,y,k){
 x=clamp(x,0,w-1);y=clamp(y,0,h-1);return data[(y*w+x)*4+k];
}
// Small, irregular bed windows stay peripheral so the water and swimmers
// remain the focal point; the central lane has no visible stone pattern.
const rockWindows=[[36,641,46,22,.62],[104,685,47,28,.60],[285,801,44,28,.52],
 [77,878,76,24,.60],[293,913,57,27,.64]];
export function pondRockWeight(x,y){
 let a=0;
 for(const [cx,cy,rx,ry,o] of rockWindows){
  const q=((x-cx)/rx)**2+((y-cy)/ry)**2;
  a=Math.max(a,o*(1-smooth(.16,1,q)));
 }
 return a;
}
export function makeClearPondPlate(original,bed,buffer){
 const out=buffer(original.width,original.height),g=out.getContext('2d',{alpha:false});
 g.drawImage(original,0,0);
 const {x,y,width:w,height:h}=clarityBounds;
 const frame=g.getImageData(x,y,w,h),a=frame.data,src=a.slice();
 const tile=buffer(w,h),ink=tile.getContext('2d',{willReadFrequently:true});
 ink.drawImage(bed,0,0,w,h);const rock=ink.getImageData(0,0,w,h).data;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const m=pondClarityMask(i+x,j+y);if(!m)continue;
  const n=(j*w+i)*4,r=src[n],g=src[n+1],b=src[n+2],yWorld=j+y;
  const old=oldLilyGlaze(i,yWorld);
  const top=1-smooth(663,830,yWorld);
  const water=[35,99,106], depth=.73+.20*smooth(638,882,yWorld);
  // The original wind-reflection source remains on its old layer. Preserve
  // its local imprinted foliage in the far reflected band, not sediment.
  // In front, lateral and vertical mineral texture stays legible through
  // a small cyan color absorption; the bottoms are not an opacity wash.
  const reflective=(.15+.63*smooth(11,37,g-r))*top*(1-old);
  const transmitting=depth+(1-depth)*old*.51;
  const accent=pondRockWeight(i+x,yWorld);
  const caustic=Math.sin(i*.021+yWorld*.013)*Math.cos(i*.047-yWorld*.016)*2.7;
  const shallows=(1-m)*10+4*Math.sin(i*.009+yWorld*.018)+caustic;
  for(let c=0;c<3;c++){
   const p=src[n+c],stone=rock[n+c];
   const local=(interiorPixel(src,w,h,i-3,j,c)+interiorPixel(src,w,h,i+3,j,c)+interiorPixel(src,w,h,i,j-2,c)+interiorPixel(src,w,h,i,j+2,c))*.25;
   const relief=(p-local)*(.24+.26*top)*(1-old);
   const refTint=(c===0?.92:c===1?1.03:1.06);
   const quiet=[43,105,109][c]+shallows-(1-top)*5;
   const toned=quiet+(stone*refTint-quiet)*accent;
   const bedTone=toned*transmitting+water[c]*(1-transmitting);
   a[n+c]=p+m*(bedTone+(p-bedTone)*reflective+relief-p);
  }
 }
 g.putImageData(frame,x,y);
 return out;
}
