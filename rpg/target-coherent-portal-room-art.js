import {createPortalPressure} from './target-coherent-portal-pressure.js?v=431-solid-room-egress';
import {coherentRoomPlan} from './target-coherent-portal-room-plan.js';
const image=async url=>{const i=new Image();i.src=url;i.decoding='async';await i.decode();return i;};
let preparation;
async function load(){
 const [pressModule,pullModule,stoneModule]=await Promise.all([
  import('./target-coherent-portal-data-press.js?v=431-portal-published-art'),
  import('./target-coherent-portal-data-pull.js?v=431-portal-published-art'),
  import('./target-coherent-portal-data-stone.js?v=431-portal-published-art'),
 ]);
 async function atlas(record){
  const {sheet,frames}=record;
  if(frames.length!==29)throw Error('Door motion art is incomplete');
  const decoded=await image(sheet);return frames.map(f=>({...f,sheet:decoded}));
 }
 const [close,pull,roomFrame,gardenFrame]=await Promise.all([
  atlas(pressModule.default),atlas(pullModule.default),image(stoneModule.default.room),image(stoneModule.default.garden),
 ]);
 return {close,pull,roomFrame,gardenFrame};
}
export async function prepareCoherentRoomDoor(){
 const motion=createPortalPressure(coherentRoomPlan);
 if(!motion)return null;
 preparation??=load().catch(()=>null);
 const art=await preparation;
 if(!art)return null;
 let direction=null;
 // The sill light is evaluated on the same immutable stone surface.
 // Sample the close-state exposure without reusing the obsolete projected
 // shadow, which would cut across the changed masonry like a stripe.
 const patch=Object.assign(document.createElement('canvas'),{width:166,height:158});
 const mix=Object.assign(document.createElement('canvas'),{width:166,height:158});
 const source=patch.getContext('2d',{willReadFrequently:true}),composite=mix.getContext('2d');
 const patchX=57,patchY=739,sourceY=patchY-207;
 const smooth=(n)=>{const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t);};
 let old=-1,configured=false;
 function sampleShutSill(paintClosedRoom){
  if(configured)return;
  const w=166,h=158;
  const closed=Object.assign(document.createElement('canvas'),{width:w,height:h}).getContext('2d',{willReadFrequently:true});
  closed.translate(-patchX,-patchY);paintClosedRoom(closed);
  const ambient=closed.getImageData(0,0,w,h).data;
  source.drawImage(art.roomFrame,patchX,sourceY,w,h,0,0,w,h);
  const night=source.getImageData(0,0,w,h);
  // Estimate the diffuse room/porch exposure from actual lower tiles,
  // not from the trim or one repeated source row.
  const light=[0,0,0],natural=[0,0,0];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const X=x+patchX,Y=y+sourceY,depth=Y-643+(X-63)*95/143;
   const i=(y*w+x)*4;if(X<84||X>170||depth<14||depth>22||night.data[i+3]<250)continue;
   for(let k=0;k<3;k++){light[k]+=night.data[i+k];natural[k]+=ambient[i+k];}
  }
  const exposure=light.map((c,k)=>Math.max(.48,Math.min(.84,natural[k]/Math.max(c,1))));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const X=x+patchX,Y=y+sourceY,edge=643-(X-63)*95/143,depth=Y-edge;
   if(X<63||X>211||depth< -14||depth>56)continue;
   const shade=smooth((X-61)/5)*smooth((214-X)/7)*smooth((depth+14)/3)*smooth((56-depth)/12);
   const i=(y*w+x)*4;
   // Keep the original material texture/UV and alpha; change only
   // illumination, smoothly local to the ground side of this threshold.
   for(let k=0;k<3;k++)night.data[i+k]=Math.round(night.data[i+k]*(1-shade*(1-exposure[k])));
  }
  source.putImageData(night,0,0);configured=true;
 }
 function paintRoomFrame(ctx,open){
  const opacity=Math.round(32*(1-smooth(open/.25)))/32;
  if(!opacity||!configured){ctx.drawImage(art.roomFrame,0,207);return;}
  if(old!==opacity){
   old=opacity;
   composite.clearRect(0,0,166,158);
   composite.drawImage(art.roomFrame,patchX,sourceY,166,158,0,0,166,158);
   composite.save();composite.globalCompositeOperation='source-atop';
   composite.globalAlpha=opacity;composite.drawImage(patch,0,0);composite.restore();
  }
  // Draw non-overlapping plate regions; the shaded patch retains alpha
  // through source-atop so the masonry silhouette stays exactly fixed.
  ctx.drawImage(art.roomFrame,0,0,320,sourceY,0,207,320,sourceY);
  ctx.drawImage(art.roomFrame,0,sourceY,patchX,158,0,patchY,patchX,158);
  ctx.drawImage(art.roomFrame,223,sourceY,97,158,223,patchY,97,158);
  ctx.drawImage(art.roomFrame,0,690,320,20,0,897,320,20);
  ctx.drawImage(mix,patchX,patchY);
 }
 return {
  paintRoomFrame,sampleShutSill,
  paintGardenFrame:ctx=>ctx.drawImage(art.gardenFrame,1080,147),
  pullStance:coherentRoomPlan.fittedPull[0].root,
  locked:()=>motion.locked(),
  start(mode,t,reduced,solid=false){
   if(!motion.start(mode,t,{reduced,solid}))return false;
   direction=mode;
   return true;
  },
  sample:motion.sample,
  pose(q){
   if(!q||q.finished)return null;
   const {phase,open,f}=q;
   if(direction==='in'){
    const cel=phase==='reach'?Math.min(3,Math.floor(f*4)):phase==='close'?4+Math.round(open*20):phase==='release'?25+Math.min(3,Math.floor(f*4)):-1;
    return art.close[cel]??null;
   }
   const cel=phase==='reach'?Math.min(3,Math.floor(f*4)):phase==='pull'?4+Math.min(20,Math.round(open*.725/.5*20)):phase==='withdraw'?25+Math.min(3,Math.floor(f*4)):-1;
   return art.pull[cel]??null;
  },
 };
}
