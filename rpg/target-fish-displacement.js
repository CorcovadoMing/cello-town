import {fishPose,fishSurfaceLift} from './target-pond-fish.js?v=116a';
import {inPond} from './target-ground.js?v=112';

// Only copy this small region of the already-composited pond. Capture it
// before the shore, lily, fish, and other foreground art are drawn.
export const fishWaterTile=Object.freeze({x:126,y:718,w:241,h:221});
const fishStart=980;
const inside=(x,y)=>inPond(x,y)&&x>fishWaterTile.x+2&&x<fishWaterTile.x+fishWaterTile.w-3&&y>fishWaterTile.y+2&&y<fishWaterTile.y+fishWaterTile.h-3;
const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
function velocity(t,i,pose){
 const lo=fishPose(Math.max(0,t-36),i),hi=fishPose(t+36,i);
 const dx=hi.x-lo.x,dy=hi.y-lo.y,m=Math.hypot(dx,dy);
 return m<.00001?{x:0,y:0,speed:0}:{x:dx/m,y:dy/m,speed:m/.072};
}
function safeFootprint(cell,contains){
 // The mask is already zero at .90 radius. Test the whole active sample
 // ellipse including the advection vector, so dry sand is never pulled in.
 for(let n=0;n<12;n++){
  const a=n*Math.PI/6,p=Math.cos(a)*cell.w*.49-cell.dx,q=Math.sin(a)*cell.h*.49-cell.dy;
  if(!contains(cell.x+p*cell.ux-q*cell.uy,cell.y+p*cell.uy+q*cell.ux))return false;
 }
 return contains(cell.x,cell.y);
}
export function fishDisplacementCells(ms,contains=inside){
 if(!Number.isFinite(ms)||ms<=0)return [];
 const t=fishStart+ms,cells=[];
 // Ease in from the unwarped parked frame; current reflects depth (not a
 // ring timer), and velocity follows the exact path in scene coordinates.
 const entrance=smooth(0,550,ms);
 for(let i=0;i<2;i++){
  const p=fishPose(t,i),v=velocity(t,i,p),lift=fishSurfaceLift(t,i);
  const depth=.5+.5*Math.sin(t*.0013+i*1.5);
  const strength=entrance*smooth(.6,8.5,v.speed)*(.04+.77*smooth(.23,.92,depth)+lift*.19);
  if(strength<.07||!contains(p.x,p.y))continue;
  const body=(i?49:67)*(.64+.36*p.turn);
  const append=(px,py,ux,uy,x,y,w,h,dx,dy,alpha,kind)=>{
   const cell={i,kind,x:px+x*ux-y*uy,y:py+x*uy+y*ux,ux,uy,w,h,dx,dy,alpha};
   if(safeFootprint(cell,contains))cells.push(cell);
  };
  // The nose splits water around the two shoulders, rather than stamping
  // radial outlines. Both soft cells stretch in the direction of travel.
  for(const side of [-1,1]){
   append(p.x,p.y,v.x,v.y,body*.26,side*8,43,23,
    strength*.85,side*strength*1.72,.73,'bow');
  }
  // A trailing sample lingers where the tail actually was, not where the
  // head currently sits. Oscillation is tied to the drawn body wave.
  const lag=290,tail=fishPose(t-lag,i),trail=velocity(t-lag,i,tail);
  append(tail.x,tail.y,trail.x,trail.y,-body*.43,0,61,20,
    -strength*.48,strength*.90*Math.sin(p.swim-2.55),.66,'tail');
 }
 return cells;
}

export function makeFishDisplacement(buffer,clip){
 const W=68,H=40,{x,y,w,h}=fishWaterTile;
 const tile=buffer(w,h),t=tile.getContext('2d');
 const lens=buffer(W,H),g=lens.getContext('2d');
 const matte=buffer(W,H),m=matte.getContext('2d');
 m.save();m.scale(W/2,H/2);
 const feather=m.createRadialGradient(1,1,0,1,1,.90);
 feather.addColorStop(0,'rgba(0,0,0,.96)');
 feather.addColorStop(.43,'rgba(0,0,0,.64)');
 feather.addColorStop(1,'transparent');m.fillStyle=feather;m.fillRect(0,0,2,2);m.restore();
 let frames=0,cells=0,lastMs=0,peak=0,sum=0;
 return {paint(ctx,ms){
  const flow=fishDisplacementCells(ms);cells=flow.length;
  if(!cells)return false;
  const start=performance.now();
  t.clearRect(0,0,w,h);t.drawImage(ctx.canvas,x,y,w,h,0,0,w,h);
  ctx.save();ctx.clip(clip);ctx.imageSmoothingEnabled=true;
  for(const {x:px,y:py,ux,uy,w:width,h:height,dx,dy,alpha} of flow){
   // Rotating in a small temporary lens samples original scene pixels.
   // Every lens reads the same water tile, never another fish's output.
   g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';
   g.clearRect(0,0,W,H);
   g.save();g.scale(W/width,H/height);g.translate(width*.5+dx,height*.5+dy);
   g.transform(ux,-uy,uy,ux,0,0);g.translate(-px,-py);g.drawImage(tile,x,y);g.restore();
   g.globalCompositeOperation='destination-in';g.drawImage(matte,0,0);
   ctx.save();ctx.transform(ux,uy,-uy,ux,px,py);ctx.globalAlpha=alpha;
   ctx.drawImage(lens,-width/2,-height/2,width,height);ctx.restore();
  }
  ctx.restore();frames++;lastMs=performance.now()-start;sum+=lastMs;peak=Math.max(peak,lastMs);return true;
 },stats:()=>({frames,cells,cost:lastMs,mean:frames?sum/frames:0,peak})};
}
