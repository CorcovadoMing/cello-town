// Move only the approved painted cloth. Rod, tieback, sill, figures, and
// everything beyond the traced fabric are immutable.
const curtains=[
 {x:1339,y:158,w:51,h:264,tie:348,side:-1,edge:[[0,5],[45,9],[40,68],[31,133],[16,186],[14,203],[15,258],[0,258]]},
 {x:1580,y:119,w:92,h:398,tie:355,side:1,edge:[[0,0],[33,1],[74,59],[91,117],[91,397],[39,386],[34,370],[65,243],[59,224],[40,177],[23,114]]}
];
const ramp=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
function inside(points,x,y){
 let r=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [a,b]=points[i],[c,d]=points[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r;
 }
 return r;
}
export function curtainBreeze(ms,side){
 if(!(ms>0))return 0;
 const t=ms*.001,phase=side>0?.66:.12;
 const door=1.6*ramp(.10,1.05,t)*(1-ramp(1.8,5.3,t))*Math.sin(t*.91+phase);
 const ambient=(.37*Math.sin(t*.62+phase)+.19*Math.sin(t*.87-phase))*ramp(.15,1.2,t);
 return door+ambient;
}
export function curtainWeight(part,x,y){
 const p=curtains[part];if(!p)return 0;
 const localX=x-p.x,localY=y-p.y;
 if(!inside(p.edge,localX,localY))return 0;
 // Feather against rods, knots, and the frame without letting material
 // selection escape into the window. Coiled fabric at the tie is fixed.
 let distance=20;
 for(let i=0,j=p.edge.length-1;i<p.edge.length;j=i++){
  const [a,b]=p.edge[j],[c,d]=p.edge[i],u=c-a,v=d-b;
  const f=Math.max(0,Math.min(1,((localX-a)*u+(localY-b)*v)/(u*u+v*v)));
  distance=Math.min(distance,Math.hypot(localX-a-u*f,localY-b-v*f));
 }
 return ramp(0,8,distance)*ramp(11,60,localY)*ramp(11,41,Math.abs(y-p.tie));
}
export function makeRoomCurtains(source,buffer){
 const parts=curtains.map((p,j)=>{
  const c=buffer(p.w,p.h),g=c.getContext('2d',{willReadFrequently:true});
  g.drawImage(source,p.x,p.y,p.w,p.h,0,0,p.w,p.h);
  const src=g.getImageData(0,0,p.w,p.h).data,frame=g.createImageData(p.w,p.h),active=[];
  for(let y=1;y<p.h-1;y++)for(let x=1;x<p.w-1;x++){
   const w=curtainWeight(j,x+p.x,y+p.y);if(w>.012)active.push(y*p.w+x,x,w);
  }
  return {...p,c,g,src,frame,active};
 });
 let last=NaN;
 return {
  paint(target,ms,reduced){
   if(reduced||!(ms>0))return;
   const phase=Math.floor(ms/76),t=phase*76;
   if(last!==phase){
    last=phase;
    for(const p of parts){
     const bend=curtainBreeze(t,p.side),out=p.frame.data;
     // A flat list keeps the exact precomputed coordinates and weights.
     for(let j=0;j<p.active.length;j+=3){
      const n=p.active[j],x=p.active[j+1],w=p.active[j+2];
      const u=Math.max(0,Math.min(p.w-1.01,x-bend*w)),off=(n-x+(u|0))*4,frac=u-(u|0),i=n*4;
      for(let k=0;k<3;k++)out[i+k]=p.src[off+k]+frac*(p.src[off+k+4]-p.src[off+k]);
      out[i+3]=255;
     }
     p.g.putImageData(p.frame,0,0);
    }
   }
   for(const p of parts)target.drawImage(p.c,p.x,p.y);
  }
 };
}
