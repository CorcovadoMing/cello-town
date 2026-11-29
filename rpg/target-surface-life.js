import {inPond} from './target-ground.js?v=091';
const Y=713;
const routes=[
 ['north',[11,20],[17,16],[37,14],[53,20],[51,25],[38,29],[17,26]],
 ['edge-north',[0,39],[16,34],[38,36],[40,41],[34,45],[15,48],[0,46]],
 ['middle',[49,54],[57,49],[71,47],[86,51],[91,55],[86,60],[67,63],[51,61]],
 ['middle-west',[70,68],[81,63],[96,62],[104,64],[109,70],[102,75],[87,77],[73,74]],
 ['middle-east',[109,68],[116,63],[130,61],[141,62],[147,67],[146,72],[136,75],[120,76],[111,74]],
 ['bronze-west',[17,85],[24,78],[38,74],[56,73],[64,77],[66,84],[59,91],[37,94],[23,91]],
 ['inner',[62,82],[71,76],[91,75],[102,78],[112,83],[110,89],[102,93],[82,95],[65,90]],
 ['edge-middle',[0,92],[12,88],[30,90],[38,94],[37,103],[24,110],[11,113],[0,110]],
 ['brown-east',[137,87],[146,83],[160,80],[173,82],[179,87],[180,91],[173,94],[158,96],[143,94]],
 ['lotus-back',[34,89],[45,85],[59,83],[69,87],[68,93],[62,101],[51,103],[38,98]],
 ['inner-east',[89,94],[98,90],[112,86],[126,89],[139,94],[140,101],[128,107],[112,110],[98,107]],
 ['lotus-bed',[31,111],[39,104],[57,102],[67,102],[83,102],[97,106],[111,113],[110,117],[95,124],[79,126],[62,125],[43,124],[32,120]],
 ['edge-south',[0,125],[12,119],[25,118],[37,120],[42,125],[40,130],[27,136],[12,138],[0,134]],
 ['southeast',[94,122],[103,116],[119,112],[138,114],[150,119],[155,126],[149,132],[132,136],[109,135],[96,131]],
 ['south',[35,138],[45,132],[61,129],[79,132],[89,136],[92,143],[83,148],[67,151],[51,151],[38,146]],
 ['lotus',[60,114],[65,110],[60,103],[59,95],[64,97],[64,91],[71,95],[72,90],[77,94],[78,89],[82,92],[86,89],[91,91],[90,98],[96,95],[95,100],[100,100],[99,104],[94,108],[100,109],[94,114],[87,115],[82,119],[77,118],[71,116],[63,117]],
];
export const lilyBounds=Object.freeze({x:0,y:724,width:189,height:151});
export const lilyPieces=routes.map(([id,...points])=>({id,points:points.map(([x,y])=>[x,y+Y])}));
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
function inside(p,x,y){
 let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[j],[c,d]=p[i];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
 }return hit;
}
function trace(g,p,x,y){
 g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(a-x,b-y):g.moveTo(a-x,b-y));g.closePath();
}
export function lilyPose(elapsed,bough,i,lotus=false){
 if(!(elapsed>0))return {dx:0,dy:0,angle:0,tilt:1};
 const t=elapsed*.001,k=i*2.39996323,r=ease(0,1400,elapsed),a=lotus?.66:1;
 const first=Math.sin(t*(1.19+(i%5)*.11)+k),second=Math.sin(t*(1.46+i%4*.14)+k*.62);
 const drift=.85*Math.sin(t*.55+k)+.89*bough;
 return {dx:a*r*(drift+.83*first),dy:a*r*(1.15*second+.19*bough),
  angle:r*a*(.048*first+.018*bough),tilt:1+r*.046*a*second};
}
export function createSurfaceLife(source,buffer){
 const sprites=lilyPieces.map((obj,i)=>{
  const p=obj.points,x=Math.max(0,Math.min(...p.map(k=>k[0]))-1),y=Math.min(...p.map(k=>k[1]))-1;
  const w=Math.max(...p.map(k=>k[0]))-x+2,h=Math.max(...p.map(k=>k[1]))-y+2,c=buffer(w,h),g=c.getContext('2d',{willReadFrequently:true});
  g.save();trace(g,p,x,y);g.clip();g.drawImage(source,x,y,w,h,0,0,w,h);g.restore();
  const data=g.getImageData(0,0,w,h);
  for(let row=0;row<h;row++)for(let col=0;col<w;col++){
   const n=(row*w+col)*4,r=data.data[n],v=data.data[n+1],b=data.data[n+2];
   if(!data.data[n+3])continue;
   const above=lilyPieces.slice(i+1).some(o=>inside(o.points,x+col+.5,y+row+.5));
   const leaf=Math.max(ease(-3,15,r-b)*ease(0,21,v-b),.93*ease(5,30,r-b)*ease(1,20,r-v));
   const petal=ease(0,23,r-v)*ease(0,19,b-v)*ease(72,137,r);
   if(above){data.data[n+3]=0;continue;}
   // Remove pond pixels from the actual leaf face masks, including the
   // thin rims between leaves and their baked dark water reflections.
   data.data[n+3]*=obj.id==='lotus'?Math.max(petal,leaf*.40):leaf;
  }
  g.putImageData(data,0,0);
  const shade=buffer(w,h),shadow=shade.getContext('2d');
  shadow.drawImage(c,0,0);shadow.globalCompositeOperation='source-in';shadow.fillStyle='#154447';shadow.fillRect(0,0,w,h);
  return {c,shade,ox:x+w*.5,oy:y+h*.5,w,h,lotus:obj.id==='lotus'};
 });
 let ms=0,wind=0;
 return {
  advance(elapsed,bough){ms=elapsed;wind=bough;},
  clear(){ms=wind=0;},
  paint(target){
   // Static sprites are always drawn too: the new backing contains no
   // original pads and reduced motion is the exact authored resting pose.
   for(const shadowPass of [true,false])for(let i=0;i<sprites.length;i++){
    const s=sprites[i],p=lilyPose(ms,wind,i,s.lotus);
    if(!inPond(s.ox,s.oy))continue;
    target.save();target.translate(s.ox+p.dx,s.oy+p.dy);target.rotate(p.angle);target.scale(1,p.tilt);
    if(shadowPass){
     if(!s.lotus){target.globalAlpha*=.28;target.drawImage(s.shade,-s.w/2+.4,-s.h/2+1.4);}
    }else target.drawImage(s.c,-s.w/2,-s.h/2);
    target.restore();
   }
  },
  visible:()=>ms>0,
  pads:sprites.length,
 };
}
