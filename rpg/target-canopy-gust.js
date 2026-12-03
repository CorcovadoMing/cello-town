// Shared woodland wind: broad coherent pulses travel across each crown,
// without giving each leaf an independent fast oscillation.
const ease=(a,b,x)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q);};
const PINS={left:[[203,133],[286,190],[367,162],[470,126]],right:[[1630,300],[1654,335],[1640,418]]};
export function canopyWindField(side,x,y){
 const left=side==='left',pins=PINS[side];
 let distance=Infinity;
 for(const [a,b] of pins)distance=Math.min(distance,(x-a)**2+(y-b)**2);
 const t=left?(x-310)/310:(x-1625)/125,g=left?(y-105)/140:(y-312)/170;
 const hinge=.12+.88*ease(9,left?53:45,Math.sqrt(distance));
 const reach=hinge*(left?1:.85);
 const phase=t*.90+g*.31;
 return {reach,cos:Math.cos(phase),sin:Math.sin(phase),cos2:Math.cos(t*.65-g*.52),sin2:Math.sin(t*.65-g*.52)};
}
function wind(ms,side){
 const t=ms/1000,p=t*1.50+(side==='right'?-.47:0),q=t*.86+.45;
 return [ease(0,780,ms),Math.sin(p),Math.cos(p),Math.sin(q),Math.cos(q)];
}
function shove([fade,s,c,u,v],reach,cs,sn,cs2,sn2){
 const a=s*cs-c*sn,b=u*cs2-v*sn2,d=c*cs+s*sn;
 return [fade*reach*(2.78*a+1.02*b),fade*reach*(.73*d+.25*b)];
}
export function canopyWindPose(ms,side,x,y){
 const f=canopyWindField(side,x,y);
 return shove(wind(ms,side),f.reach,f.cos,f.sin,f.cos2,f.sin2);
}

export function createCanopyGust({rgba,w,h,x,y,side,reuseOutput=false}){
 const active=[],fields=[];
 // A gust samples up to 3.8 px horizontally and .98 px vertically.
 // Mark the complete bilinear footprint, including the interior and
 // diagonal taps. Sparse leaves otherwise lose their moving tip between
 // the old five eligibility probes even though the source alpha is intact.
 const horizontalSupport=new Uint8Array(w*h);
 for(let j=0;j<h;j++){
  const row=j*w;let count=0;
  for(let i=0;i<Math.min(5,w);i++)count+=Number(rgba[(row+i)*4+3]>0);
  for(let i=0;i<w;i++){
   horizontalSupport[row+i]=Number(count>0);
   if(i>=4)count-=Number(rgba[(row+i-4)*4+3]>0);
   if(i+5<w)count+=Number(rgba[(row+i+5)*4+3]>0);
  }
 }
 for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
  const k=j*w+i;
  if(!(horizontalSupport[k]||horizontalSupport[k-w]||horizontalSupport[k+w]))continue;
  const f=canopyWindField(side,x+i,y+j);
  // The native canvas is below the 16-bit limit on either axis. Pack
  // integer coordinates once so each pose avoids row division and modulo.
  active.push((j<<16)|i);fields.push(f.reach,f.cos,f.sin,f.cos2,f.sin2);
 }
 const field=Float32Array.from(fields),pixels=Uint32Array.from(active);
 // The native raster owns its persistent frame exclusively. Every
 // active lane is overwritten, so unchanged bytes only need one copy.
 let seeded=null;
 const render=(out,ms)=>{
  if(!reuseOutput||seeded!==out||!(ms>0)){out.set(rgba);seeded=out;}
  if(!(ms>0))return out;
  const [fade,s,c,u,v]=wind(ms,side);
  for(let i=0;i<pixels.length;i++){
   const xy=pixels[i],row=xy>>>16,col=xy&65535,z=i*5;
   const gain=fade*field[z],cs=field[z+1],sn=field[z+2],b=u*field[z+3]-v*field[z+4];
   const dx=gain*(2.78*(s*cs-c*sn)+1.02*b),dy=gain*(.73*(c*cs+s*sn)+.25*b);
   const xx=Math.max(0,Math.min(w-1.001,col-dx)),yy=Math.max(0,Math.min(h-1.001,row-dy));
   const x0=xx|0,y0=yy|0,m=xx-x0,n=yy-y0;
   const j=(y0*w+x0)*4,j1=j+4,j2=j+w*4,j3=j2+4,k4=(row*w+col)*4;
   const a0=(1-m)*(1-n)*rgba[j+3],a1=m*(1-n)*rgba[j1+3],a2=(1-m)*n*rgba[j2+3],a3=m*n*rgba[j3+3],alpha=a0+a1+a2+a3;
   const patch=rgba[k4+3]>=170?Math.max(0,rgba[k4+3]*.79-alpha):0;
   const total=alpha+patch;
   out[k4+3]=total;
   // Share the transparent branch; retain the channel sum/divide order.
   if(total<.5){
    out[k4]=out[k4+1]=out[k4+2]=0;
   }else{
    out[k4]=(a0*rgba[j]+a1*rgba[j1]+a2*rgba[j2]+a3*rgba[j3]+patch*rgba[k4])/total;
    out[k4+1]=(a0*rgba[j+1]+a1*rgba[j1+1]+a2*rgba[j2+1]+a3*rgba[j3+1]+patch*rgba[k4+1])/total;
    out[k4+2]=(a0*rgba[j+2]+a1*rgba[j1+2]+a2*rgba[j2+2]+a3*rgba[j3+2]+patch*rgba[k4+2])/total;
   }
  }
  return out;
 };
 render.alphaLattice=(target,{x0,y0,w:ww,h:hh,stride})=>{
  const plan=[];
  let j=0;
  for(let r=0;r<hh;r++)for(let q=0;q<ww;q++){
   const row=y0+r*2,col=x0+q*2,k=r*stride+q*2,packed=(row<<16)|col;
   if(row<0||col<0||row>=h||col>=w)continue;
   const orig=(row*w+col)*4+3;
   target[k]=target[k+1]=rgba[orig];
   while(j<pixels.length&&pixels[j]<packed)j++;
   if(pixels[j]===packed)plan.push(k,j*5,row,col,orig);
  }
  const q=Uint32Array.from(plan),alpha8=new Uint8ClampedArray(1);
  return ms=>{
   const [fade,s,c,u,v]=wind(ms,side);
   for(let i=0;i<q.length;i+=5){
    const k=q[i],z=q[i+1],row=q[i+2],col=q[i+3],orig=q[i+4];
    const gain=fade*field[z],cs=field[z+1],sn=field[z+2],b=u*field[z+3]-v*field[z+4];
    const dx=gain*(2.78*(s*cs-c*sn)+1.02*b),dy=gain*(.73*(c*cs+s*sn)+.25*b);
    const xx=Math.max(0,Math.min(w-1.001,col-dx)),yy=Math.max(0,Math.min(h-1.001,row-dy));
    const x0=xx|0,y0=yy|0,m=xx-x0,n=yy-y0;
    const j=(y0*w+x0)*4,j1=j+4,j2=j+w*4,j3=j2+4;
    const a0=(1-m)*(1-n)*rgba[j+3],a1=m*(1-n)*rgba[j1+3],a2=(1-m)*n*rgba[j2+3],a3=m*n*rgba[j3+3],alpha=a0+a1+a2+a3;
    const patch=rgba[orig]>=170?Math.max(0,rgba[orig]*.79-alpha):0;
    // Uint8Clamped conversion matches the native diameter and rounding.
    alpha8[0]=alpha+patch;target[k]=alpha8[0];
   }
  };
 };
 return render;
}
