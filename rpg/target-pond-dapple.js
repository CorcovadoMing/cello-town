// Bottom light from slowly changing refraction, not foam, added objects,
// reflection replacement, or a second painted pond. Linear light field
// uses two slightly warped wave families and a larger moving light lobe.
import {inPond,targetObjects} from './target-ground.js?v=091';

export const submergedLightBounds={x:0,y:700,width:400,height:241};
const water=targetObjects.find(o=>o.id==='pond').water;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
function ease(a,b,v){const u=clamp((v-a)/(b-a),0,1);return u*u*(3-2*u);}
function distanceToShore(x,y){
 let min=Infinity;
 for(let i=0;i<water.length-3;i++){
  const [a,b]=water[i],[c,d]=water[i+1],dx=c-a,dy=d-b;
  const u=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy),0,1);
  min=Math.min(min,Math.hypot(x-a-u*dx,y-b-u*dy));
 }
 return min;
}
export function bottomLightMask(x,y){
 if(!inPond(x,y)||y<700||x>=400||y>=941)return 0;
 const deep=ease(713,758,y),edge=ease(3,24,distanceToShore(x,y));
 // Leave enough tonal contrast for the two swimming silhouettes. Toward
 // the bank and very bottom the same diffuse pattern can be clearer.
 const lane=ease(147,183,x)*(1-ease(260,294,x))*ease(739,764,y)*(1-ease(876,907,y));
 const belowPads=ease(747,786,y)*(1-ease(865,903,y))*(1-ease(115,163,x));
 const composition=.81+.19*ease(848,926,y);
 return edge*deep*(1-.32*lane)*(1-.15*belowPads)*composition;
}
export function underwaterIrradiance(x,y,elapsed,wind=0){
 if(!(elapsed>0))return 0;
 const t=elapsed*.001,depth=y-700, w=clamp(wind,-1.6,1.6);
 const xx=x-w*4.3,yy=depth+w*1.65;
 const u=.061*xx+.082*yy+.54*Math.sin(.030*xx-.068*yy-.22*t)+.24*Math.sin(.10*yy+.25*t);
 const v=-.062*xx+.063*yy+.57*Math.sin(.036*xx+.059*yy+.17*t)+.27*Math.sin(.081*xx-.23*t);
 const p=Math.cos(u-.74*t),q=Math.cos(v+.48*t);
 // Wide, soft, discontinuous ribbons. Crossings illuminate local water
 // more than a perfect tile grid, but never form bright outlines or rings.
 const upstream=ease(.49,.98,p)*( .42+.58*ease(-.64,.73,q) );
 const transverse=ease(.54,.99,q)*( .30+.70*ease(-.50,.85,p) );
 const sheets=.47+.36*Math.sin(xx*.021+yy*.018-.43*t)+.17*Math.cos(xx*.012-yy*.038+.29*t);
 const window=.56+.44*ease(-.46,.61,Math.cos(xx*.033-yy*.026+.26*t));
 return clamp(.005+window*(.024*sheets+.090*upstream+.047*transverse),0,.137)*ease(0,1550,elapsed);
}
export function makePondDapple(buffer){
 const {x,y,width:w,height:h}=submergedLightBounds;
 // Paint an interpolated light map, not a full-size bitmap per frame. The
 // final native-coordinate boundary clip guarantees no shoreline edits.
 const dw=100,dh=61,c=buffer(dw,dh),g=c.getContext('2d'),data=g.createImageData(dw,dh),out=data.data,domain=[];
 const mask=new Float32Array(dw*dh);
 for(let j=0;j<dh;j++)for(let i=0;i<dw;i++){
  const a=(i+.5)*w/dw+x,b=(j+.5)*h/dh+y,m=bottomLightMask(a,b);
  if(m>.006){const n=j*dw+i;domain.push({n,a,b});mask[n]=m;}
 }
 const clip=new Path2D();water.forEach(([a,b],i)=>i?clip.lineTo(a,b):clip.moveTo(a,b));clip.closePath();
 let visible=false,frames=0,cost=0;
 return {
  advance(elapsed,wind=0){
   visible=elapsed>0;if(!visible)return;
   const start=performance.now();
   for(const {n,a,b} of domain){
    const k=n*4,light=underwaterIrradiance(a,b,elapsed,wind),warm=ease(727,921,b);
    out[k]=mix(155,182,warm);out[k+1]=mix(211,229,warm);out[k+2]=mix(201,202,warm);
    out[k+3]=Math.round(255*light*mask[n]);
   }
   g.putImageData(data,0,0);cost=performance.now()-start;frames++;
  },
  paint(ctx){
   if(!visible)return;
   ctx.save();ctx.clip(clip);ctx.imageSmoothingEnabled=true;
   ctx.drawImage(c,x,y,w,h);ctx.restore();
  },
  clear(){visible=false;},
  stats:()=>({frames,cost,active:domain.length}),
 };
}
