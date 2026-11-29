// The lily-pad layer traces only foliage visible in the approved surface.
// It preserves the illustrated color and veins, and every pad has its own
// surface slope, inertia and phase instead of translating the whole cluster.
const S=1672/1050;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=(a,b,v)=>{let x=clamp((v-a)/(b-a));return x*x*(3-2*x);};
export const lilyBounds=Object.freeze({x:0,y:718,width:166,height:155});
const pads=[
 [12,461,13,5],[2,475,14,6],[33,475,16,6],[20,488,15,6],[37,494,18,8],
 [8,505,13,6],[23,512,16,8],[37,522,17,8],[16,530,18,8],[25,539,18,6],
 [48,527,19,8],[52,516,20,10],[73,532,19,8],[77,510,18,8],[62,492,17,6],
 [94,500,11,7],[46,506,15,13,true],[5,540,11,5],
].map(([x,y,rx,ry,flower])=>[x*S,y*S,rx*S,ry*S,flower]);
function response(t,bough,index,flower,ripples,x,y){
 const phase=index*2.39996323, f=flower?.57:.75;
 let buoy=.66*Math.sin(t*(1.11+(index%4)*.095)+phase)+.27*Math.sin(t*2.41+phase*.37);
 let fromTap=0;
 for(const q of ripples){
  const age=(t-q.clock)*1000,d=Math.hypot(x-q.x,(y-q.y)*1.85);
  const wave=d-age*.028;
  if(age<0||age>1570||Math.abs(wave)>18)continue;
  fromTap+=(1-Math.abs(wave)/18)*(1-age/1600)*Math.sin(wave*.21);
 }
 return [f*(buoy*.82+1.15*bough)+fromTap*.72,buoy*.64+.55*fromTap,buoy*.07+.23*fromTap];
}
export function createSurfaceLife(source,buffer){
 const rect=lilyBounds,{x:X,y:Y,width:W,height:H}=rect;
 const canvas=buffer(W,H),ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(source,X,Y,W,H,0,0,W,H);
 const pixels=ctx.getImageData(0,0,W,H).data,out=ctx.createImageData(W,H);
 const active=[];
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){
  const j=(y*W+x)*4,r=pixels[j],g=pixels[j+1],b=pixels[j+2];
  let best=.009,owner=-1;
  const green=ease(1,22,r-b)*ease(7,37,g-b)*ease(47,115,g);
  const pink=ease(2,40,r-g)*ease(1,31,b-g)*ease(126,197,r);
  for(let i=0;i<pads.length;i++){
   const [px,py,rx,ry,flower]=pads[i],u=(X+x-px)/rx,v=(Y+y-py)/ry;
   if(Math.abs(u)>1||Math.abs(v)>1)continue;
   const strength=(flower?Math.max(green*.49,pink):green)*(1-ease(.36,1,u*u+v*v));
   if(strength>best){owner=i;best=strength;}
  }
  if(owner>=0)active.push([x,y,j,owner,best]);
 }
 let visible=false;
 return {
  advance(elapsed,bough,ripples=[]){
   const t=Math.max(0,elapsed)*.001;
   visible=elapsed>0;
   if(!visible)return;
   const ramp=ease(0,1.8,t);
   const poses=pads.map(([x,y,,,flower],i)=>response(t,bough,i,flower,ripples,x,y));
   let o=out.data;
   for(const [x,y,j,index,q] of active){
    const [dx,dy,tilt]=poses[index],px=pads[index][0],w=q*ramp,
     xx=Math.max(0,Math.min(W-1.001,x-dx*w)),yy=Math.max(0,Math.min(H-1.001,y-(dy+tilt*(X+x-px))*w));
    const x0=xx|0,y0=yy|0,u=xx-x0,v=yy-y0,l=(y0*W+x0)*4;
    for(let k=0;k<3;k++){
     const top=pixels[l+k]+(pixels[l+k+4]-pixels[l+k])*u;
     const bot=pixels[l+k+W*4]+(pixels[l+k+W*4+4]-pixels[l+k+W*4])*u;
     o[j+k]=top+(bot-top)*v;
    }
    o[j+3]=255;
   }
   ctx.putImageData(out,0,0);
  },
  clear(){visible=false;},
  paint(target){if(visible)target.drawImage(canvas,X,Y);},
  visible:()=>visible,
  pads:pads.length
 };
}
