import {inPond} from './target-ground.js?v=112';
import {fishPose,fishSurfaceLift,fishForward} from './target-pond-fish.js?v=238-forward-wake';

export const surfaceWakeTile=Object.freeze({x:115,y:714,w:263,h:217});
const clockOffset=980;
const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const safe=(x,y)=>inPond(x,y)&&x>=118&&x<=375&&y>=717&&y<=928;
function strength(t,i,speed,tail=false){
 const near=.5+.5*Math.sin(t*.0013+i*1.5),lift=fishSurfaceLift(t,i);
 return smooth(.3,8.5,speed)*Math.max(smooth(tail?.42:.56,.96,near)*(tail?.94:.77),lift);
}
function tailSample(birth,i){
 const q=fishPose(birth,i),v=fishForward(birth,i);
 return {q,v,amp:strength(birth,i,v.speed,true)};
}
export function surfaceWakeBands(ms,contains=safe,tailAt=tailSample){
 if(!Number.isFinite(ms)||ms<=0)return [];
 const t=ms+clockOffset,entrance=smooth(0,670,ms),bands=[];
 for(let i=0;i<2;i++){
  const p=fishPose(t,i),d=fishForward(t,i);
  const add=(x,y,ux,uy,span,curve,amp,type,birth)=>{
   const nx=-uy,ny=ux;
   if(amp<.025)return;
   const edge=type==='bow'?10:15;
   for(let f=-1;f<=1;f++){
    const cx=x+f*span*ux,cy=y+f*span*uy,bend=curve*f*f;
    if(!contains(cx+(bend-edge)*nx,cy+(bend-edge)*ny)||
       !contains(cx+(bend+edge)*nx,cy+(bend+edge)*ny))return;
   }
   bands.push({i,x,y,ux,uy,span,curve,amp,type,birth});
  };
  const bow=strength(t,i,d.speed)*entrance;
  const nose=d.width*.49+2.5;
  // A narrow pressure front at the nose, not a traveling circular decal.
  const {ux:ax,uy:ay}=d;
  add(p.x+ax*nose,p.y+ay*nose-2*fishSurfaceLift(t,i),-ay,ax,10+6*bow,8,bow*.91,'bow',t);
  const beat=i?870:1030,period=beat*.5,offset=clockOffset+215+i*170;
  const newest=Math.floor((t-offset)/period);
  const linger=1680;
  for(let n=newest;n>=Math.max(0,newest-3);n--){
   const birth=offset+n*period,age=t-birth;
   if(age<=0||age>=linger)continue;
   const {q,v,amp:formed}=tailAt(birth,i,n),u=age/linger;
   const amp=formed*entrance*smooth(0,.15,u)*(1-smooth(.43,1,u));
   const tail=v.width*.47;
   const side=n%2?1:-1,outer=side*(3+27*u);
   // Leave each packet at the position the tail swept. Its wavefront
   // moves sideways and disperses even when the fish turns or dives.
   const {ux:tx,uy:ty}=v;
   const x=q.x-tx*tail-v.ux*5*u-v.uy*outer,y=q.y-ty*tail-v.uy*5*u+v.ux*outer;
   const pitch=side*(.32+.30*u),c=Math.cos(pitch),s=Math.sin(pitch);
   add(x,y,v.ux*c-v.uy*s,v.ux*s+v.uy*c,7+19*u,-side*(2.4+4.5*u),amp*.91,'tail',birth);
  }
 }
 return bands;
}
function ribbon(ctx,b,shift,width){
 const {x,y,ux,uy,span:l,curve:k}=b,nx=-uy,ny=ux;
 ctx.beginPath();
 const edge=shift+k, middle=shift-k;
 ctx.moveTo(x-l*ux+edge*nx,y-l*uy+edge*ny);
 ctx.quadraticCurveTo(x+middle*nx,y+middle*ny,x+l*ux+edge*nx,y+l*uy+edge*ny);
 // Thin at both ends, thicker at the middle, like a wave slope.
 ctx.quadraticCurveTo(x+(shift-k+width*2)*nx,y+(shift-k+width*2)*ny,x-l*ux+(shift+k)*nx,y-l*uy+(shift+k)*ny);
 ctx.closePath();
}
export function makeFishSurfaceWake(buffer,pondClip){
 const {x,y,w,h}=surfaceWakeTile,tile=buffer(w,h),g=tile.getContext('2d',{alpha:false});
 // Only births are cached. Every frame still recomputes spreading,
 // displacement and fade against the freshly drawn water.
 const tailSlots=[[],[]];
 function tailAt(birth,i,n){
  const slot=n%4,prev=tailSlots[i][slot];
  if(prev?.birth===birth)return prev.sample;
  const sample=tailSample(birth,i);
  tailSlots[i][slot]={birth,sample};
  return sample;
 }
 let frames=0,count=0,sum=0,peak=0,lastBandTime=NaN,bands=[];
 return {paint(ctx,ms){
  // Reuse only geometry for the same scene time. Water sampling and
  // all ribbon blending still run against this frame’s pond.
  if(lastBandTime!==ms){bands=surfaceWakeBands(ms,safe,tailAt);lastBandTime=ms;}
  count=bands.length;
  if(!count)return false;
  const start=performance.now();
  // Read only the current wake footprint and its offset sampling halo.
  let left=x+w,right=x,top=y+h,bottom=y;
  for(const b of bands){
   const dx=b.span*Math.abs(b.ux)+36,dy=b.span*Math.abs(b.uy)+36;
   left=Math.min(left,Math.floor(b.x-dx));right=Math.max(right,Math.ceil(b.x+dx));
   top=Math.min(top,Math.floor(b.y-dy));bottom=Math.max(bottom,Math.ceil(b.y+dy));
  }
  left=Math.max(x,left);right=Math.min(x+w,right);
  top=Math.max(y,top);bottom=Math.min(y+h,bottom);
  const cw=right-left,ch=bottom-top;
  g.drawImage(ctx.canvas,left,top,cw,ch,left-x,top-y,cw,ch);
  ctx.save();ctx.clip(pondClip);ctx.imageSmoothingEnabled=true;
  for(const b of bands){
   const {ux,uy,amp}=b;
   const gx=Math.floor(Math.max(x,b.x-b.span*Math.abs(ux)-22)),gy=Math.floor(Math.max(y,b.y-b.span*Math.abs(uy)-22));
   const gr=Math.ceil(Math.min(x+w,b.x+b.span*Math.abs(ux)+22)),gb=Math.ceil(Math.min(y+h,b.y+b.span*Math.abs(uy)+22));
   const bow=b.type==='bow',shine=.48+.52*Math.abs(ux*.30+uy*.95);
   const height=bow?1.65+4.2*amp:1.8+6.6*amp;
   // Three paired slopes create a transparent convex lens. Offset is
   // greatest at the inner ridge and falls off toward the undisturbed water.
   const slopes=bow?3:2;
   for(let side=-1;side<=1;side+=2)for(let n=0;n<slopes;n++){
    const r=(n+.5)/slopes,outer=(n+1)/slopes,width=height/slopes+.22;
    ctx.save();ribbon(ctx,b,side<0?-height*outer:height*n/slopes,width);ctx.clip();
    const offset=side*(.50+(bow?3.3:6.0)*amp)*(1-r*.83);
    ctx.globalAlpha=Math.min(.80,amp*(bow?1.42:1.30)*(1-r*.67));
    ctx.drawImage(tile,x-uy*offset,y+ux*offset);
    ctx.globalAlpha=amp*shine*(side<0?(bow?.22:.34):(bow?.34:.46))*(bow?1-r:1-r*.84);
    ctx.fillStyle=side<0?'#24495c':'#ccdfd4';ctx.fillRect(gx,gy,gr-gx,gb-gy);
    ctx.restore();
   }
  }
  ctx.restore();const cost=performance.now()-start;frames++;sum+=cost;peak=Math.max(peak,cost);return true;
 },stats:()=>({frames,cells:count,mean:frames?sum/frames:0,peak})};
}
