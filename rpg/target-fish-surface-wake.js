import {inPond} from './target-ground.js?v=112';
import {fishPose,fishSurfaceLift} from './target-pond-fish.js?v=210-refraction';

export const surfaceWakeTile=Object.freeze({x:115,y:714,w:263,h:217});
const clockOffset=980;
const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const safe=(x,y)=>inPond(x,y)&&x>=118&&x<=375&&y>=717&&y<=928;
function heading(t,i){
 const a=fishPose(t>=55?t-55:0,i),b=fishPose(t+55,i),dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
 return {ux:d?dx/d:1,uy:d?dy/d:0,speed:d/.11};
}
// Match the drawn sprite's mild perspective rotation for contact points.
function spriteAxis(p){const sign=p.vx>0?1:-1,angle=sign*p.vy*.29;return [sign*Math.cos(angle),sign*Math.sin(angle)];}
function strength(t,i,speed){
 const near=.5+.5*Math.sin(t*.0013+i*1.5),lift=fishSurfaceLift(t,i);
 return smooth(.3,8.5,speed)*Math.max(smooth(.56,.96,near)*.77,lift);
}
export function surfaceWakeBands(ms,contains=safe){
 if(!Number.isFinite(ms)||ms<=0)return [];
 const t=ms+clockOffset,entrance=smooth(0,670,ms),bands=[];
 for(let i=0;i<2;i++){
  const body=i?49:67,p=fishPose(t,i),d=heading(t,i);
  const add=(x,y,ux,uy,span,curve,amp,type,birth)=>{
   const nx=-uy,ny=ux;
   if(amp<.025||![-1,0,1].every(f=>[-6,6].every(m=>contains(x+f*span*ux+(curve*f*f+m)*nx,y+f*span*uy+(curve*f*f+m)*ny))))return;
   bands.push({i,x,y,ux,uy,span,curve,amp,type,birth});
  };
  const bow=strength(t,i,d.speed)*entrance;
  const nose=body*(.34+.12*p.turn);
  // A narrow pressure front at the nose, not a traveling circular decal.
  const [ax,ay]=spriteAxis(p);
  add(p.x+ax*nose,p.y+ay*nose-2*fishSurfaceLift(t,i),-ay,ax,9+5*bow,7,bow*.83,'bow',t);
  const beat=i?870:1030,period=beat*.5,offset=clockOffset+215+i*170;
  const newest=Math.floor((t-offset)/period);
  for(let n=newest;n>=Math.max(0,newest-3);n--){
   const birth=offset+n*period,age=t-birth;
   if(age<=0||age>=1220)continue;
   const q=fishPose(birth,i),v=heading(birth,i),u=age/1220;
   const amp=strength(birth,i,v.speed)*entrance*smooth(0,.18,u)*(1-smooth(.36,1,u));
   const tail=body*(.35+.13*q.turn);
   const side=n%2?1:-1,outer=side*(3+13*u);
   // Leave each packet at the position the tail swept. Its wavefront
   // moves sideways and disperses even when the fish turns or dives.
   const [tx,ty]=spriteAxis(q);
   const x=q.x-tx*tail-v.ux*2*u-v.uy*outer,y=q.y-ty*tail-v.uy*2*u+v.ux*outer;
   const pitch=side*(.32+.30*u),c=Math.cos(pitch),s=Math.sin(pitch);
   add(x,y,v.ux*c-v.uy*s,v.ux*s+v.uy*c,6+11*u,-side*(1.8+2*u),amp*.79,'tail',birth);
  }
 }
 return bands;
}
function ribbon(ctx,b,shift,width){
 const {x,y,ux,uy,span:l,curve:k}=b,nx=-uy,ny=ux;
 ctx.beginPath();
 const start=(f,o)=>ctx.moveTo(x+f*l*ux+(o+k)*nx,y+f*l*uy+(o+k)*ny);
 const q=(f,o)=>ctx.quadraticCurveTo(x+(o-k)*nx,y+(o-k)*ny,x+f*l*ux+(o+k)*nx,y+f*l*uy+(o+k)*ny);
 start(-1,shift);q(1,shift);
 // Thin at both ends, thicker at the middle, like a wave slope.
 ctx.quadraticCurveTo(x+(shift-k+width*2)*nx,y+(shift-k+width*2)*ny,x-l*ux+(shift+k)*nx,y-l*uy+(shift+k)*ny);
 ctx.closePath();
}
export function makeFishSurfaceWake(buffer,pondClip){
 const {x,y,w,h}=surfaceWakeTile,tile=buffer(w,h),g=tile.getContext('2d',{alpha:false});
 let frames=0,count=0,sum=0,peak=0;
 return {paint(ctx,ms){
  const bands=surfaceWakeBands(ms);count=bands.length;
  if(!count)return false;
  const start=performance.now();g.drawImage(ctx.canvas,x,y,w,h,0,0,w,h);
  ctx.save();ctx.clip(pondClip);ctx.imageSmoothingEnabled=true;
  for(const b of bands){
   const {ux,uy,amp}=b;
   const shine=.65+.35*Math.abs(ux*.30+uy*.95),height=.96+3.7*amp;
   for(const side of [-1,1]){
    ctx.save();ribbon(ctx,b,side<0?-height:0,height);ctx.clip();
    // Opposite slopes bend the existing reflection and submerged fish
    // in opposing directions. A small luminance cue is only the specular
    // edge of the crest, never a bright drawn ring.
    const offset=side*(.55+1.2*amp);
    ctx.globalAlpha=Math.min(.64,amp*1.12);
    ctx.drawImage(tile,x-uy*offset,y+ux*offset);
    ctx.globalAlpha=amp*shine*(side<0?.15:.24);
    ctx.fillStyle=side<0?'#173d51':'#bddbd0';ctx.fillRect(x,y,w,h);
    ctx.restore();
   }
  }
  ctx.restore();const cost=performance.now()-start;frames++;sum+=cost;peak=Math.max(peak,cost);return true;
 },stats:()=>({frames,cells:count,mean:frames?sum/frames:0,peak})};
}
