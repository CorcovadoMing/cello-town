import {woodyResponse,localFlutter,localBend} from './target-garden-breeze.js?v=096';
// Source coordinate traces for the edge-cropped tree of the exact reference.
// All evergreen movement is an articulated remap of existing foliage pixels.
// The lower brown trunk, wall, shutter, window pot and bench never animate.
export const rightShadePatch=Object.freeze({x:1491,y:505,width:181,height:182});
export const rightCrownPatch={x:1507,y:174,width:165,height:263};
const OX=1396,OY=100,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const outline=[[276,72],[247,77],[229,88],[215,93],[205,111],[203,132],[184,141],[181,157],[171,169],
 [179,187],[171,216],[151,226],[148,241],[132,244],[115,260],[116,279],[127,288],[145,289],
 [149,307],[164,323],[183,329],[199,317],[221,313],[232,293],[236,276],[244,278],[259,263],[276,272],[282,177]];
// Each visible sprig attaches to a different distal fork; local tent masks
// keep leaves from waving as one rigid picture. The lower tree is not in rig.
export const rightSprigs=[
 [270,136,252,95,26], [268,150,231,112,22],[258,170,210,150,25],
 [261,195,192,180,20],[270,178,267,130,21],[273,206,243,175,26],
 [269,218,238,218,25],[263,236,203,210,23],[258,252,211,245,26],
 [248,261,173,232,22],[247,282,199,264,26],[228,282,150,267,23],
 [227,295,180,273,21],[214,307,168,300,21],[212,314,177,318,16],
 [245,280,218,287,19],[277,245,268,219,22],[276,258,257,244,22],
 [277,118,271,81,15],
];
function inside(x,y){
 let hit=false;
 for(let i=0,j=outline.length-1;i<outline.length;j=i++){
  const a=outline[i],b=outline[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;
 }
 return hit;
}
function distanceEdge(x,y){
 let edge=Infinity;
 for(let i=0,j=outline.length-1;i<outline.length;j=i++){
  const a=outline[i],b=outline[j],u=b[0]-a[0],v=b[1]-a[1],t=clamp(((x-a[0])*u+(y-a[1])*v)/(u*u+v*v),0,1);
  edge=Math.min(edge,Math.hypot(x-a[0]-u*t,y-a[1]-v*t));
 }
 return edge;
}
function protectedAt(x,y){
 return y>327|| (x>=231&&y>287) || (x<151&&y>=298) ||
   (x<=181&&y>=122&&y<=221) || (x<212&&y<123);
}
export function rightTreeGust(ms,bough=0,index=0){
 if(!(ms>0))return {x:0,y:0,roll:0};
 const lag=295+index%7*23;
 const body=.33*woodyResponse(ms,lag)+.08*bough+1.14*localBend(ms,732,lag)+.92*localBend(ms,61+index*27,lag);
 const tip=localFlutter(ms,index*37+105,lag);
 const roll=localFlutter(ms,index*41+85,lag+62);
 return {x:6.55*body+1.68*tip,y:.43*body+2.48*localBend(ms,633+index*11,lag+71)+.83*tip,roll:1.35*roll};
}
// Distal branches cast the nearby grass dapple. Only lightness moves:
 // posts, leaves and the rooted contact shadow don't slide with the pattern.
function makeRightDapple(source,buffer){
 const {x,y,width:w,height:h}=rightShadePatch;
 const c=buffer(w,h),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(source,x,y,w,h,0,0,w,h);
 const frame=g.getImageData(0,0,w,h),base=frame.data.slice();
 const l=new Float32Array(w*h),m=new Float32Array(w*h),active=[];
 for(let n=0;n<w*h;n++){const k=n*4;l[n]=.2126*base[k]+.7152*base[k+1]+.0722*base[k+2];}
 for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
  const n=j*w+i,k=n*4,r=base[k],green=base[k+1],b=base[k+2];
  const patch=1-ease(.15,1,((i-107)/98)**2+((j-88)/95)**2);
  const trunk=1-.98*(1-ease(.24,1,((i-176)/35)**2+((j-156)/49)**2));
  const turf=ease(-10,12,green-r)*ease(19,38,green-b);
  const a=m[n]=patch*trunk*turf;
  if(a>.011)active.push(n);
 }
 function advance(poses){
  const o=frame.data,a=poses[3],b=poses[10],c=poses[16];
  for(const n of active){
   const i=n%w,j=n/w|0,weight=m[n],f=ease(25,156,i),r=ease(16,140,j);
   const mix=(a,b,k)=>a+(b-a)*k;
   const dx=mix(mix(a.x,b.x,f),c.x,r*.57)*1.4;
   const dy=mix(mix(a.y,b.y,f),c.y,r*.57)*1.5;
   const xx=clamp(i-dx,1,w-2),yy=clamp(j-dy,1,h-2);
   const ix=xx|0,iy=yy|0,p=iy*w+ix,s=xx-ix,t=yy-iy;
   const next=mix(mix(l[p],l[p+1],s),mix(l[p+w],l[p+w+1],s),t);
   const gain=1+clamp((next-l[n])*.83,-23,19)*weight/Math.max(53,l[n]),k=n*4;
   for(let z=0;z<3;z++)o[k+z]=base[k+z]*gain;
  }
  g.putImageData(frame,0,0);
 }
 return {advance,paint(target){target.drawImage(c,x,y);}};
}
export function makeRightTreeWind(source,buffer){
 const dapple=makeRightDapple(source,buffer);
 const {x,y,width:w,height:h}=rightCrownPatch;
 const c=buffer(w,h),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(source,x,y,w,h,0,0,w,h);
 const rgb=g.getImageData(0,0,w,h).data,out=g.createImageData(w,h);
 g.clearRect(0,0,w,h); // paint is an overlay, never an opaque rectangle
 const count=w*h,part=new Int8Array(count),along=new Float32Array(count),mask=new Float32Array(count),active=[];
 part.fill(-1);
 for(let py=0;py<h;py++)for(let px=0;px<w;px++){
  const u=px+x-OX,v=py+y-OY;
  if(!inside(u,v)||protectedAt(u,v))continue;
  const j=py*w+px,k=j*4,r=rgb[k],gg=rgb[k+1],b=rgb[k+2];
  // Warm leaves can be golden, but not nearly neutral stucco, rusty wood,
  // the terracotta roof, or the branch bark below the anchored vertices.
  const green=ease(13,46,gg-b)*ease(-22,0,gg-r)*ease(65,106,gg);
  if(green<.025)continue;
  let best=0,bestI=-1,bestT=0;
  for(let i=0;i<rightSprigs.length;i++){
   const [ax,ay,bx,by,width]=rightSprigs[i],dx=bx-ax,dy=by-ay;
   const t=clamp(((u-ax)*dx+(v-ay)*dy)/(dx*dx+dy*dy),0,1);
   const d=Math.hypot(u-ax-dx*t,v-ay-dy*t),radius=width*(.53+.47*t);
   const strength=(1-ease(.28,1,d/radius))*ease(0,.23,t);
   if(strength>best){best=strength;bestI=i;bestT=t;}
  }
  const val=best*green*ease(0,4,distanceEdge(u,v));
  if(val<.018)continue;
  part[j]=bestI;along[j]=bestT;mask[j]=val;active.push(j);
 }
 let visible=false;
 function advance(ms,bough=0){
  visible=ms>0;if(!visible)return;
  const poses=rightSprigs.map((_,i)=>rightTreeGust(ms,bough,i)),o=out.data;
  dapple.advance(poses);
  for(let m=0;m<active.length;m++){
   const j=active[m],k=j*4,px=j%w,py=j/w|0,i=part[j],v=along[j],q=mask[j],a=poses[i];
   const [,,,ey,r]=rightSprigs[i],depth=v*v;
   const cross=(py+y-OY-ey)/r;
   const dx=(a.x*depth+a.roll*v*cross)*q,dy=(a.y*depth+a.roll*v*.26)*q;
   const xx=clamp(px-dx,0,w-1.001),yy=clamp(py-dy,0,h-1.001),x0=xx|0,y0=yy|0,a0=xx-x0,b0=yy-y0,j0=y0*w+x0,p=j0*4;
   // Boundary stays leafy: a non-leaf neighbour may be visible between the
   // leaves, but it never pulls a hard house edge into an active branch.
   const m00=mask[j0]>.006?1:0,m10=mask[j0+1]>.006?1:0,m01=mask[j0+w]>.006?1:0,m11=mask[j0+w+1]>.006?1:0;
   const c00=(1-a0)*(1-b0)*m00,c10=a0*(1-b0)*m10,c01=(1-a0)*b0*m01,c11=a0*b0*m11;
   const sum=c00+c10+c01+c11;
   if(sum<.06){o[k+3]=0;continue;}
   for(let z=0;z<3;z++){
    const next=(rgb[p+z]*c00+rgb[p+4+z]*c10+rgb[p+w*4+z]*c01+rgb[p+w*4+4+z]*c11)/sum;
    o[k+z]=rgb[k+z]+(next-rgb[k+z])*q;
   }
   o[k+3]=255;
  }
  g.putImageData(out,0,0);
 }
 function paint(ctx){if(visible){ctx.drawImage(c,x,y);dapple.paint(ctx);}}
 return {advance,paint,activePixels:active.length,parts:part,mask};
}
