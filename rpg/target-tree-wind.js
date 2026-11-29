// Wind deforms the original 2D photograph/painting. No scene mesh, asset swap,
// camera movement, or painted-on duplicate shadow.
export const crownPatch={x:0,y:0,width:690,height:274};
export const shadePatch={x:111,y:274,width:447,height:249};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const ellipse=(x,y,cx,cy,rx,ry)=>1-smooth(.37,1,Math.hypot((x-cx)/rx,(y-cy)/ry));
const trunk=(x,y)=>1-.99*ellipse(x,y,275,355,119,153);
export function crownWeight(x,y){
 const mass=Math.max(ellipse(x,y,126,101,185,137),ellipse(x,y,244,82,184,186),ellipse(x,y,434,75,210,165),ellipse(x,y,559,77,130,123));
 // The lower fade locks the fence line and anchored boughs in the source art.
 return mass*(1-smooth(168,192,y))*smooth(0,28,x)*(1-smooth(630,687,x))
        *(1-.78*ellipse(x,y,296,164,69,150));
}
export function shadeWeight(x,y){
 // Preserve the roots and anchored trunk shadow. Only the softer dapple behind
 // the canopy shifts; the ground grain is never shifted with it.
 const lobes=Math.max(ellipse(x,y,199,345,172,69),ellipse(x,y,418,344,184,88),ellipse(x,y,416,432,174,78),ellipse(x,y,259,479,143,57));
 return lobes*trunk(x,y)*smooth(274,296,y)*(1-smooth(505,522,y))*smooth(112,137,x)*(1-smooth(532,557,x));
}
export function treeBreeze(ms){
 if(!(ms>0))return {bough:0,tip:0,shade:0};
 const t=ms*.001, rise=smooth(0,1.65,t);
 // Wind strength changes slowly, so leaf flicker doesn't restart on a timer.
 const air=.66+.25*Math.sin(t*.34+.7)+.09*Math.sin(t*.67);
 const bough=(Math.sin(1.77*t)+.25*Math.sin(3.02*t+.4))*air*rise;
 return {bough,tip:(.66*bough+.24*Math.sin(t*4.4+.5)*rise),shade:bough};
}

export function makeTreeWind(source,createCanvas){
 function read(patch,weight){
  const {x,y,width:w,height:h}=patch,c=createCanvas(w,h),g=c.getContext('2d',{willReadFrequently:true});
  g.drawImage(source,x,y,w,h,0,0,w,h);
  const frame=g.getImageData(0,0,w,h),fresh=g.createImageData(w,h),mask=new Float32Array(w*h),active=[];
  fresh.data.set(frame.data);
  let left=w,top=h,right=-1,bottom=-1;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const n=j*w+i,v=weight(x+i,y+j);
   if(v>.001){
    mask[n]=v;active.push(n);
    left=Math.min(left,i);right=Math.max(right,i);top=Math.min(top,j);bottom=Math.max(bottom,j);
   }
  }
  // drawImage seeded the static pixels. Every painted animation sample can
  // change only where this fixed mask is nonzero; everything else stays put.
  const dirty=active.length?[left,top,right-left+1,bottom-top+1]:null;
  return {patch,c,g,a:frame.data,o:fresh,mask,active:new Uint32Array(active),dirty};
 }
 const leaf=read(crownPatch,crownWeight),shadow=read(shadePatch,shadeWeight);
 // Build a smoothed luma-only lighting signal once. Source RGB stays in their
 // exact pixels; no leaf/grass texture moves in the shadow patch.
 const {width:sw,height:sh}=shadePatch,input=shadow.a,lum=new Float32Array(sw*sh),temp=new Float32Array(sw*sh);
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){
  let b=0;for(let dx=-4;dx<=4;dx++){
   const k=4*(y*sw+clamp(x+dx,0,sw-1));b+=input[k]*.2126+input[k+1]*.7152+input[k+2]*.0722;
  }temp[y*sw+x]=b/9;
 }
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){
  let b=0;for(let dy=-4;dy<=4;dy++)b+=temp[clamp(y+dy,0,sh-1)*sw+x];
  lum[y*sw+x]=b/9;
 }
 function mix(data,w,h,x,y,offset,stride){
  x=clamp(x,0,w-1);y=clamp(y,0,h-1);
  const i=x|0,j=y|0, i1=Math.min(i+1,w-1),j1=Math.min(j+1,h-1);
  const fx=x-i,fy=y-j;
  const p=(j*w+i)*stride+offset,p1=(j*w+i1)*stride+offset,p2=(j1*w+i)*stride+offset,p3=(j1*w+i1)*stride+offset;
  return (data[p]+(data[p1]-data[p])*fx)*(1-fy)+(data[p2]+(data[p3]-data[p2])*fx)*fy;
 }
 const {width:lw,height:lh}=crownPatch;
 const tips=Float64Array.from({length:lh},(_,y)=>1-smooth(68,240,y));
 const crownDistance=Float64Array.from({length:lw},(_,x)=>clamp(Math.abs(x-278)/300,0,1));
 function advance(ms){
  const f=treeBreeze(ms);
  for(const n of leaf.active){
   const x=n%lw,y=(n/lw)|0,m=leaf.mask[n];
   const tip=tips[y],far=crownDistance[x];
   const dx=m*(5.4*f.bough+4.6*f.tip*(.45+.55*tip)*far);
   const dy=m*(1.18*f.bough-(x-278)*.0032*f.tip);
   const sx=clamp(x-dx,0,lw-1),sy=clamp(y-dy,0,lh-1),ix=sx|0,iy=sy|0,u=sx-ix,v=sy-iy;
   const i1=Math.min(ix+1,lw-1),j1=Math.min(iy+1,lh-1);
   const p=4*(iy*lw+ix),p1=4*(iy*lw+i1),p2=4*(j1*lw+ix),p3=4*(j1*lw+i1),k=n*4;
   const a=leaf.a,o=leaf.o.data;
   for(let c=0;c<3;c++)o[k+c]=(a[p+c]+(a[p1+c]-a[p+c])*u)*(1-v)+(a[p2+c]+(a[p3+c]-a[p2+c])*u)*v;
  }
  for(const n of shadow.active){
   const x=n%sw,y=(n/sw)|0,m=shadow.mask[n];
   const dx=10.8*f.shade*m,dy=4.1*f.shade*m;
   const moved=mix(lum,sw,sh,x-dx,y-dy,0,1);
   const adjust=clamp((moved-lum[n])*.70,-18,18)*m,k=n*4;
   const gain=1+adjust/Math.max(57,lum[n]);
   for(let c=0;c<3;c++)shadow.o.data[k+c]=input[k+c]*gain;
  }
  if(leaf.dirty)leaf.g.putImageData(leaf.o,0,0,...leaf.dirty);
  if(shadow.dirty)shadow.g.putImageData(shadow.o,0,0,...shadow.dirty);
  return f;
 }
 function paint(g){
  g.drawImage(leaf.c,crownPatch.x,crownPatch.y);
  g.drawImage(shadow.c,shadePatch.x,shadePatch.y);
 }
 return {advance,paint};
}
