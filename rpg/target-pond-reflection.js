// Animate the original artist-painted reflected canopy, not a second mirrored
// tree. The fixed shoreline, lilies, rocks and sediment never move with it.
export const pondReflectionPatch=Object.freeze({x:0,y:573,width:278,height:224});
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const smooth=(lo,hi,x)=>{const a=clamp((x-lo)/(hi-lo),0,1);return a*a*(3-2*a);};
const shore=[[0,580],[45,588],[92,600],[132,612],[184,633],[218,652],[245,673],[278,716]];
function shoreline(x){
 const i=shore.findIndex(([a])=>a>x),[x0,y0]=shore[Math.max(0,i-1)],[x1,y1]=shore[i]??shore.at(-1);
 return x1===x0?y1:y0+(y1-y0)*(x-x0)/(x1-x0);
}
export function pondReflectionMask(x,y){
 if(x<0||x>=278||y<573||y>=797||x<=135&&y>=713)return 0;
 const safety=1-(1-smooth(136,161,x))*smooth(688,713,y);
 return smooth(2,20,y-shoreline(x))*(1-smooth(752,797,y))*(1-smooth(249,277,x))*safety*
  (.7+.3*smooth(8,50,x));
}
export function reflectedCanopyShift(x,y,ms,{bough=0,tip=0,shade=0}={}){
 if(!(ms>0))return {x:0,y:0};
 const local=smooth(25,253,x),far=smooth(579,798,y);
 const phase=ms*.0042-y*.145+x*.018;
 const ripple=Math.sin(phase)*(.27+.18*Math.cos(y*.075+x*.031));
 const canopy=bough*(1.3+local*.5)+tip*(.46+.72*local);
 return {
  x:(canopy*(.75+.31*far)+ripple*(.10+Math.min(1,Math.abs(canopy))*.9))*smooth(0,1350,ms),
  y:(-.23*shade+Math.cos(phase*.9)*.18)*smooth(0,1350,ms),
 };
}
export function makePondTreeReflection(source,buffer,maskSource=source){
 const p=pondReflectionPatch,w=p.width,h=p.height,c=buffer(w,h),ctx=c.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(source,p.x,p.y,w,h,0,0,w,h);
 const base=ctx.getImageData(0,0,w,h).data, frame=ctx.createImageData(w,h),out=frame.data;
 // Keep the semantic reflectance weights tied to the approved reflected
 // foliage, not to the cooler/warmer palette of the current water grade.
 let weightColors=base;
 if(maskSource!==source){
  const scratch=buffer(w,h),l=scratch.getContext('2d',{willReadFrequently:true});
  l.drawImage(maskSource,p.x,p.y,w,h,0,0,w,h);
  weightColors=l.getImageData(0,0,w,h).data;
 }
 const active=[],weights=new Float32Array(w*h);
 for(let y=1;y<h-1;y++)for(let x=0;x<w-1;x++){
  const n=y*w+x,k=n*4,r=weightColors[k],g=weightColors[k+1],b=weightColors[k+2];
  const wet=(1-smooth(13,47,r-g))*smooth(18,49,g-r);
  const verdigris=smooth(-9,19,g-b)*(1-smooth(145,204,r));
  const m=pondReflectionMask(x+p.x,y+p.y)*Math.max(wet,verdigris*.54);
  if(m<.008)continue;
  active.push(n);weights[n]=m;
 }
 let visible=false,cost=0,maxCost=0,frames=0;
 function advance(ms,f){
  if(!(ms>0)){visible=false;return;}
  const t=performance.now();
  // Wind coherence is continuous across the pond. Wave curvature breaks up
  // individual reflected dashes, while preserving every shoreline detail.
  const row=new Float32Array(h*4);
  for(let y=1;y<h-1;y++)for(let i=0;i<2;i++){
   const o=reflectedCanopyShift(i*(w-2),p.y+y,ms,f);
   row[y*4+i*2]=o.x;row[y*4+i*2+1]=o.y;
  }
  for(const n of active){
   const x=n%w,y=n/w|0,m=weights[n],r=y*4,u=x/(w-2);
   const dx=(row[r]+(row[r+2]-row[r])*u)*m,dy=(row[r+1]+(row[r+3]-row[r+1])*u)*m;
   const sx=clamp(x-dx,0,w-1.001),sy=clamp(y-dy,0,h-1.001),xx=sx|0,yy=sy|0;
   const a=sx-xx,b=sy-yy,k=n*4,q=(yy*w+xx)*4,r0=q+w*4;
   for(let col=0;col<3;col++){
    const j=q+col,l=r0+col,v=base[j]+(base[j+4]-base[j])*a,z=base[l]+(base[l+4]-base[l])*a;
    out[k+col]=v+(z-v)*b;
   }
   const shallow=smooth(204,271,x+p.x)*smooth(716,779,y+p.y);
   out[k+3]=Math.round(255*m*.86*(1-.43*shallow));
  }
  ctx.putImageData(frame,0,0);
  visible=true;cost=performance.now()-t;maxCost=Math.max(maxCost,cost);frames++;
 }
 function paint(target){if(visible)target.drawImage(c,p.x,p.y);}
 return {advance,paint,patch:p,stats:()=>({active:active.length,frames,cost,maxCost})};
}
