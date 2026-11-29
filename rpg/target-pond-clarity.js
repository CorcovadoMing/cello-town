import {underPad} from './target-pond-waves.js?v=092';
import {targetObjects,inPond} from './target-ground.js?v=080';

// Retain the original painted banks and foreground. Color/depth are local
// to the actual water plane. The isolated bed asset comes from the lake
// reference, with no shoreline, pads, animals, or surface ripples transplanted.
export const clarityBounds=Object.freeze({x:0,y:565,width:400,height:376});
const water=targetObjects.find(o=>o.id==='pond').water;
const shoreSegments=water.slice(0,-2).map((a,i)=>[a,water[i+1]]);

function smooth(a,b,x){const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);}
function dist(x,y,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));
 return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
}
export function pondClarityMask(x,y){
 if(!inPond(x,y)||y<565||x>=400)return 0;
 // The lotus, individual pads and the shadows immediately under them remain
 // in the original painting. A quiet falloff lets them meet the new bed.
 const lilies=(1-smooth(128,170,x))*smooth(694,716,y)*(1-smooth(860,892,y));
 let edge=Infinity;for(const [a,b] of shoreSegments)edge=Math.min(edge,dist(x,y,a,b));
 return smooth(2,35,edge)*(1-lilies);
}
export function makeClearPondPlate(original,bed,buffer){
 const out=buffer(original.width,original.height),paint=out.getContext('2d',{alpha:false});
 paint.drawImage(original,0,0);
 const {x,y,width:w,height:h}=clarityBounds;
 const frame=paint.getImageData(x,y,w,h),data=frame.data,originalPixels=data.slice();
 const tile=buffer(103,184),t=tile.getContext('2d',{willReadFrequently:true});
 t.drawImage(bed,0,0,103,184);
 const rock=t.getImageData(0,0,103,184).data;
 // Sample one continuous stone plate through a slightly widened perspective;
 // wet edge texture remains sharper in shallow water and dissolves into depth.
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const wx=x+i,wy=y+j;if(!inPond(wx,wy))continue;
  const n=(j*w+i)*4,a=data[n],b=data[n+1],c=data[n+2];
  const baseMask=pondClarityMask(wx,wy);
  // Lift color around the inlets between pads too, while preserving the
  // pad rims, petals and darker meniscus where each pad touches the water.
  const between=wy>=699&&wy<=883&&wx<172&&!underPad(wx,wy,2)?smooth(1,29,c-a)*smooth(694,721,wy)*(1-smooth(851,884,wy))*(1-smooth(146,172,wx)):0;
  const m=Math.max(baseMask,between*.66);if(!m)continue;
  if(wy>=714&&wy<=871&&wx<183&&underPad(wx,wy,0)&&c<=b+4)continue;
  const clear=smooth(561,758,wy);
  const shelf=smooth(132,304,wx)*smooth(663,866,wy)*(1-.24*smooth(914,944,wy));
  const shallow=smooth(204,279,wx)*smooth(716,816,wy)*(1-.36*smooth(881,935,wy));
  const surfaceGlint=smooth(4,31,b-c)*smooth(117,176,b)*shallow;
  const u=Math.min(102,Math.max(0,Math.floor((wx-104)*.36+4*Math.sin(wy*.02))));
  const v=Math.min(183,Math.max(0,Math.floor((wy-632)*.58+5*Math.sin(wx*.056))));
  const bedIndex=(v*103+u)*4;
  const rgb=[a,b,c],tint=[.12,.08,.027];
  const blueCast=Math.max(0,c-b),cyanCast=Math.max(0,Math.min(b,c)-a);
  const deep=(1-smooth(154,267,wx))*(1-smooth(647,809,wy));
  const filter=(.76-.21*deep),colorGrade=[.43*cyanCast+.12*blueCast,-.10*cyanCast,-.47*blueCast-.15*cyanCast];
  const bedTint=[1.08,1.06,1.06];
  for(let k=0;k<3;k++){
   // Add light as transmittance, not a flat white scrim. Warmer rocks read
   // over the deep blue/green base while original glints still survive.
   const waterTone=rgb[k]+(255-rgb[k])*tint[k]*(.25+.75*clear)*(1-.3*shallow);
   const stone=rock[bedIndex+k]*bedTint[k];
   const left=(j*w+Math.max(0,i-2))*4+k,right=(j*w+Math.min(w-1,i+2))*4+k;
   const top=(Math.max(0,j-2)*w+i)*4+k,bottom=(Math.min(h-1,j+2)*w+i)*4+k;
   const local=(originalPixels[left]+originalPixels[right]+originalPixels[top]+originalPixels[bottom])*.25;
   const definition=(rgb[k]-local)*(.24+.46*shelf+.25*shallow);
   data[n+k]=rgb[k]+m*(waterTone+(stone-waterTone)*(shelf*.69+shallow*.10)+definition-rgb[k]-surfaceGlint*[10,21,5][k]+filter*colorGrade[k]);
  }
 }
 paint.putImageData(frame,x,y);
 return out;
}
