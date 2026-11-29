import {makeLeafShadowField} from './target-leaf-shadow-field.js?v=100';
// Revise only the baked tree-shadow band on the approved dirt path. Base
// grain stays anchored; illumination follows the oak's actual branch poses.
const S=1672/820;
const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
export const roadDappleBounds=Object.freeze({x:170,y:475,width:535,height:204});
const trace=[[87,249,7],[143,258,10],[196,269,13],[237,278,17],[278,292,22],[286,320,19]];
function footprint(x,y){
 let best=0;
 for(let i=1;i<trace.length;i++){
  const [a,b,w]=trace[i-1],[c,d,z]=trace[i],dx=c-a,dy=d-b;
  const t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy),0,1),spread=w+(z-w)*t;
  const gap=Math.hypot(x-a-dx*t,y-b-dy*t);
  best=Math.max(best,1-smooth(spread*.46,spread,gap));
 }
 return best;
}
export function roadDappleWeight(x,y,r,g,b){
 const X=x/S,Y=y/S,terrain=smooth(9,29,r-g)*smooth(12,27,g-b);
 const yFade=smooth(237,246,Y)*(1-smooth(313,333,Y));
 return footprint(X,Y)*terrain*yFade;
}
export function oldRoadShade(r,g,b){
 const l=.2126*r+.7152*g+.0722*b;
 return 1-smooth(102,172,l);
}
export function makeRoadDapple(plate,buffer,shadowFactory=makeLeafShadowField){
 const {x,y,width:w,height:h}=roadDappleBounds;
 const c=buffer(w,h),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(plate,x,y,w,h,0,0,w,h);
 const src=g.getImageData(0,0,w,h).data,out=g.createImageData(w,h);
 const active=[],edge=new Float32Array(w*h),shade=new Float32Array(w*h);
 for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
  const n=j*w+i,k=n*4,r=src[k],green=src[k+1],b=src[k+2];
  const a=roadDappleWeight(x+i,y+j,r,green,b);
  if(a<.009)continue;
  edge[n]=a;shade[n]=oldRoadShade(r,green,b);active.push(n);
 }
 // Thin individual silhouettes, not a displaced copy of old dark pixels.
 const shadows=shadowFactory(w,h,buffer,[[105,49,91,30],[241,77,102,47],[405,119,112,54]],901,118);
 let motion=null,clock=null;
 function render(ms,bends){
  if(ms===clock&&motion===bends)return;
  clock=ms;motion=bends;const array=out.data;
  if(bends)shadows.draw(ms,[bends.left,bends.middle,bends.right]);
  for(const n of active){
   const i=n%w,j=n/w|0,k=n*4,a=edge[n];
   const lifted=.51*shade[n],moving=bends?.24*shadows.alpha(i,j):0;
   const gain=1+lifted-moving;
   array[k]=src[k]*gain;array[k+1]=src[k+1]*(1+(gain-1)*.97);array[k+2]=src[k+2]*(1+(gain-1)*.86);
   array[k+3]=Math.min(255,a*272);
  }
  g.putImageData(out,0,0);
 }
 return {render,paint(ctx){ctx.drawImage(c,x,y);},active:active.length};
}
