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
// There was a visible contour where the old 20 px band of original blue
// water ended. Spread the meeting point along the actual painted contour
// instead, especially near the wide foreground shoulder.
export function shoreGradeReach(y){
 return 31+30*smooth(626,885,y);
}
function nearShore(x,y){
 let e=Infinity;for(const [a,b] of shoreSegments)e=Math.min(e,dist(x,y,a,b));
 return e;
}
export function pondClarityMask(x,y){
 if(!inPond(x,y)||y<565||x>=400)return 0;
 return smooth(1.6,shoreGradeReach(y),nearShore(x,y));
}
export function shorePigmentWeight(edge,body){
 // The authored shallow shelf remains identifiable. Only the blue pigment
 // just inside the water (not dry rocks) is matched to its adjacent water.
 return smooth(2.2,13,edge)*(1-smooth(.32,1,body));
}
// The photographed old lotus field, its dimensional shadows and all local
// oval rings are absent from the new water backing. Actual extracted plants
// are composited over it by the surface-life renderer, at rest or moving.
export function oldLilyGlaze(x,y){
 // Keep full removal over the actual mask, but make its upper and east
 // shoulders much broader and slightly sloped like the water projection.
 // This is a cleanup mask, not a painted blue band behind the lilies.
 const leading=626+x*.16+5*Math.sin(x*.024);
 const clearAt=726+x*.023;
 return (1-smooth(174,280,x))*smooth(leading,clearAt,y)*(1-smooth(882,940,y));
}
// Diffuse transmission only on the naturally darker near/left water, not
// a flat RGB lift. Broad oval lobes join the reflected shallows to the lane.
export function pondWaterTransmission(x,y){
 const l=Math.exp(-(((x-95)/116)**2+((y-752)/106)**2));
 const r=Math.exp(-(((x-235)/113)**2+((y-860)/117)**2));
 const near=smooth(626,745,y)*(1-smooth(903,940,y));
 return near*(.71*l+.29*r);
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
  const wx=i+x,yWorld=j+y;
  if(!inPond(wx,yWorld))continue;
  const edge=nearShore(wx,yWorld),m=smooth(1.6,shoreGradeReach(yWorld),edge);
  if(!m)continue;
  const n=(j*w+i)*4,r=src[n],g=src[n+1],b=src[n+2];
  const old=oldLilyGlaze(i,yWorld);
  const top=1-smooth(663,830,yWorld);
  const water=[56,100,89], depth=.73+.20*smooth(638,882,yWorld);
  const transmitted=pondWaterTransmission(i+x,yWorld);
  // The original wind-reflection source remains on its old layer. Preserve
  // its local imprinted foliage in the far reflected band, not sediment.
  // In front, lateral and vertical mineral texture stays legible through
  // a small cyan color absorption; the bottoms are not an opacity wash.
  const reflective=(.15+.63*smooth(11,37,g-r))*top*(1-old);
  const transmitting=depth+(1-depth)*old*.51;
  const accent=pondRockWeight(i+x,yWorld);
  const caustic=Math.sin(i*.021+yWorld*.013)*Math.cos(i*.047-yWorld*.016)*2.7;
  const shallows=(1-m)*4.3+4*Math.sin(i*.009+yWorld*.018)+caustic;
  const sourceLuma=r*.23+g*.67+b*.10;
  const cold=Math.max(0,b-g*.89);
  const originalChroma=.18+.07*top;
  const wetBlue=Math.max(0,b-r-12);
  const wetMatch=shorePigmentWeight(edge,m);
  for(let c=0;c<3;c++){
   const p=src[n+c],stone=rock[n+c];
   const local=(interiorPixel(src,w,h,i-3,j,c)+interiorPixel(src,w,h,i+3,j,c)+interiorPixel(src,w,h,i,j-2,c)+interiorPixel(src,w,h,i,j+2,c))*.25;
   const relief=(p-local)*(.24+.26*top)*(1-old);
   const refTint=(c===0?1.01:c===1?1.00:.92);
   // Lift the cyan transition toward ambient light rather than lightening
   // the shadows against the bank or whitening all deep water.
   const quiet=[61,105,94][c]+shallows-(1-top)*5+transmitted*[8,11,8][c];
   const toned=quiet+(stone*refTint-quiet)*accent;
   const bedTone=toned*transmitting+water[c]*(1-transmitting);
   // Reflect the same original sky and canopy structure, but soften the
   // blue cast before it meets the clear area. Do not color the scenery.
   const reflected=p+originalChroma*(sourceLuma-p)+[4,1,-2][c]-(c===2?cold*.29:0);
   const edgeInk=p+wetBlue*wetMatch*[.24,.025,-.24][c];
   a[n+c]=edgeInk+m*(bedTone+(reflected-bedTone)*reflective+relief*.83-edgeInk);
  }
 }
 g.putImageData(frame,x,y);
 return out;
}
