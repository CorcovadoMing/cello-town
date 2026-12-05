import {makeOakLightWindow,makeProjectedOakGround} from './target-oak-world-light.js?v=469-left-oak';
import {drawGardenSurface} from './target-garden-gpu-trial.js?v=453-render-atlas';
import {BATCH_SUN,groundShadowTransform,sunRayVisible,rayToSun,BATCH_ELEVATION_SCALE,BATCH_CAMERA_RAY,traceSunBox} from './target-batch-sun-rays.js?v=278-reuse-sun-ray';

// Existing light source still handles broad shadows and dust visibility.
// Dapple and water reflections are a separately authored, animated scene layer.
import {makeReferenceLight} from './target-reference-light.js?v=469-left-oak';
const W=1672,H=941;
const depthProjection=.8;
const skyDistance=1e7;
const sunPosition=Object.freeze(Object.fromEntries(Object.entries(BATCH_SUN).map(([axis,unit])=>[axis,unit*skyDistance])));
const source=Object.freeze({position:sunPosition,direction:BATCH_SUN});
const seed=(i,k)=>{
 const h=Math.sin(i*12.9898+k*78.233)*43758.5453;
 return h-Math.floor(h);
};
const roof={min:{x:1047,y:238,z:0},max:{x:1622,y:410,z:265}};
const roofVolumes=[roof];
const dots=Array.from({length:31},(_,i)=>({
 x:145+seed(i,1)*1150,y:307+seed(i,2)*346,z:21+seed(i,3)*74,
 phase:seed(i,4)*Math.PI*2,d:1.7+seed(i,5)*2.3
}));
// Read one compact atlas before drawing the motes, not one synchronous
// pixel read per intersected plant. Cache each plant's alpha by pose revision.
export function makeAlphaMaskReader(buffer,{width=640,maxHeight=1024}={}){
 let atlas=null,ctx=null;
 const copy=(c,stamp,src,stride,x,y,w,h)=>{
  c.alphaMask??=new Uint8Array(w*h);
  for(let row=0;row<h;row++){
   const start=((y+row)*stride+x)*4+3;
   for(let col=0;col<w;col++)c.alphaMask[row*w+col]=src[start+col*4];
  }
  c.alphaStamp=stamp;
 };
 const separately=dirty=>{
  for(const [c,stamp] of dirty){
   const {width:w,height:h}=c.alpha;
   const a=c.alphaContext??=buffer(w,h).getContext('2d',{willReadFrequently:true});
   a.clearRect(0,0,w,h);drawGardenSurface(a,c.surface,0,0,w,h);
   copy(c,stamp,a.getImageData(0,0,w,h).data,w,0,0,w,h);
  }
 };
 return dirty=>{
  if(!dirty.size)return;
  let x=0,y=0,line=0,usedWidth=0;
  const places=[];
  for(const [c,stamp] of dirty){
   const w=c.alpha.width,h=c.alpha.height;
   if(w>width||h>maxHeight)return separately(dirty);
   if(x+w>width){x=0;y+=line;line=0;}
   places.push({c,stamp,x,y,w,h});
   x+=w;line=Math.max(line,h);usedWidth=Math.max(usedWidth,x);
  }
  const height=y+line;
  if(height>maxHeight)return separately(dirty);
  let raw;
  try{
   if(!atlas){atlas=buffer(width,Math.min(maxHeight,Math.ceil(height/64)*64));ctx=atlas.getContext('2d',{willReadFrequently:true});}
   if(atlas.height<height)atlas.height=Math.min(maxHeight,Math.ceil(height/64)*64);
   ctx.clearRect(0,0,usedWidth,height);
   for(const {c,x,y,w,h} of places)drawGardenSurface(ctx,c.surface,x,y,w,h);
   raw=ctx.getImageData(0,0,usedWidth,height).data;
  }catch{return separately(dirty);}
  for(const {c,stamp,x,y,w,h} of places)copy(c,stamp,raw,usedWidth,x,y,w,h);
 };
}
export function makeBatchSun({buffer,casters,waterClip,localOak,shorePoints,exactGround,exactReflection,exactReflectionShadow,exactReflectionSky}){
 const oldOak=new URLSearchParams(globalThis.location?.search).get('oakLight')==='legacy';
 const oakWindow=!oldOak&&localOak?.paintCaster?makeOakLightWindow(buffer):null;
 const oakGround=oakWindow?makeProjectedOakGround(buffer,localOak,oakWindow):null;
 const authored=makeReferenceLight({buffer,waterClip,shorePoints,exactGround,exactReflection,exactReflectionShadow,exactReflectionSky,oakWindow});
 const images=casters.map(spec=>{
  const surface=spec.raster?spec.raster(0):buffer(spec.w,spec.h);
  const g=spec.raster?null:surface.getContext('2d');
  const cell=spec.w>900?6:4;
  // Normal motes read from the shared atlas; individual canvases are
  // only required if the atlas is unavailable or cannot fit a dirty mask.
  const alpha={width:Math.max(1,Math.ceil(spec.w/cell)),height:Math.max(1,Math.ceil(spec.h/cell))};
  return {...spec,surface,g,alpha,cell,
   shadow:groundShadowTransform(spec.depth)};
 });
 const onlyAttenuates=images.every(c=>c.shadowAlpha==null||(c.shadowAlpha>=0&&c.shadowAlpha<=1));
 const options=new URLSearchParams(globalThis.location?.search);
 const sunlight=options.get('sunlight')==='preview';
 const mode=options.get('penumbra')??(sunlight?'gpu':null);
 let penumbra=null;
 if(mode==='gpu'||mode==='cpu')void import('./target-oak-penumbra.js?v=455-smooth-light').then(({makeOakPenumbra})=>{
  penumbra=makeOakPenumbra(buffer,localOak,mode,{sunlight});
 }).catch(()=>{}); // Leave the original scene intact if the optional module fails.
 // A small feathered atmospheric sprite reused along the same solar ray
 // direction. The ground exposure at each ray's landing drives transmission.
 const beam=sunlight?buffer(64,272):null;
 if(beam){
  const g=beam.getContext('2d'),side=g.createLinearGradient(0,0,64,0);
  side.addColorStop(0,'rgba(255,220,151,0)');side.addColorStop(.22,'rgba(255,224,166,.24)');
  side.addColorStop(.50,'rgba(255,234,179,.71)');side.addColorStop(.76,'rgba(255,224,166,.18)');
  side.addColorStop(1,'rgba(255,220,151,0)');
  g.fillStyle=side;g.fillRect(0,0,64,272);
  const along=g.createLinearGradient(0,0,0,272);
  along.addColorStop(0,'transparent');along.addColorStop(.19,'rgba(0,0,0,.56)');
  along.addColorStop(.63,'black');along.addColorStop(.90,'rgba(0,0,0,.72)');along.addColorStop(1,'transparent');
  g.globalCompositeOperation='destination-in';g.fillStyle=along;g.fillRect(0,0,64,272);
 }
 function paintSunBeams(ctx){
  if(!beam||!penumbra)return;
  const tilt=Math.atan2(-BATCH_SUN.x,BATCH_ELEVATION_SCALE*BATCH_SUN.z-BATCH_SUN.y);
  for(const [x,y,height,width] of [[348,525,274,37],[389,521,289,24],[420,528,312,56]]){
   let aperture=0;
   for(const dx of [-8,0,8])for(const dy of [-5,0,5])aperture=Math.max(aperture,penumbra.actorExposure(x+dx,y+dy));
   if(aperture<.012)continue;
   ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=Math.min(.62,aperture*1.4);
   ctx.translate(x,y);ctx.rotate(-tilt);ctx.drawImage(beam,-width/2,-height,width,height);ctx.restore();
  }
 }
 const landClip=new Path2D();landClip.rect(0,0,W,H);landClip.addPath(waterClip);
 const shadow=buffer(W/2,Math.round(H/2)),s=shadow.getContext('2d');
 const blur=buffer(shadow.width,shadow.height),b=blur.getContext('2d');
 // Crop only its exact transparent margins. Translation remains an
 // integer number of shadow pixels so the original gradient is sampled
 // and composited at precisely the same device coordinates.
 const trackX=115,trackY=260,lowerTrack=buffer(304,46),trackLight=lowerTrack.getContext('2d');
 // Diffuse warm soil fill along the lower edge of the oak shadow.
 trackLight.save();trackLight.translate(267-trackX,283-trackY);trackLight.scale(1,.14);
 const warmth=trackLight.createRadialGradient(0,0,45,0,0,150);
 warmth.addColorStop(0,'rgba(0,0,0,.97)');warmth.addColorStop(.59,'rgba(0,0,0,.82)');warmth.addColorStop(1,'rgba(0,0,0,0)');
 trackLight.fillStyle=warmth;trackLight.fillRect(-151,-151,302,302);trackLight.restore();
 // Preserve the warmer open path beyond the central crown, feathering
 // existing broad shade rather than adding another rectangular light layer.
 const pathEdgeLift=buffer(116,40),edge=pathEdgeLift.getContext('2d');
 edge.save();edge.translate(58,20);edge.scale(1,.34);
 const rim=edge.createRadialGradient(0,0,22,0,0,58);
 rim.addColorStop(0,'rgba(0,0,0,.40)');rim.addColorStop(.52,'rgba(0,0,0,.34)');rim.addColorStop(1,'rgba(0,0,0,0)');
 edge.fillStyle=rim;edge.fillRect(-58,-58,116,116);edge.restore();
 const sprite=buffer(32,32),dotContext=sprite.getContext('2d');
 const glint=dotContext.createRadialGradient(16,16,0,16,16,16);
 glint.addColorStop(0,'rgb(251,228,168)');glint.addColorStop(.46,'rgba(248,219,155,.50)');glint.addColorStop(1,'rgba(244,213,148,0)');
 dotContext.fillStyle=glint;dotContext.fillRect(0,0,32,32);
 let last=-1;
 let readback={samples:0,casters:images.length};
 function paintCaster(c,ms){
  const {g}=c;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.w,c.h);
  g.translate(-c.x,-c.y);c.paint(g,ms);
 }
 function sample(ms) {
  if(last===ms)return;
  last=ms;
  for(const c of images){
   if(c.raster){c.surface=c.raster(ms);continue;}
   // An authored shadow caster does not draw in the ground-shadow pass.
   // Build its coarse dust mask only after at least one ray needs it.
   if(!c.authoredGround)paintCaster(c,ms);
  }
  s.clearRect(0,0,shadow.width,shadow.height);
  s.save();s.scale(.5,.5);
  for(const c of images){
   if(c.authoredGround)continue; // Oak ground silhouette is authored as one continuous mask.
   s.save();s.globalAlpha=c.shadowAlpha??1;s.transform(...c.shadow);drawGardenSurface(s,c.surface,c.x,c.y,c.w,c.h);s.restore();
  }
  s.restore();
  s.globalCompositeOperation='source-in';s.fillStyle='#354022';s.fillRect(0,0,shadow.width,shadow.height);
  s.globalCompositeOperation='source-over';

  b.clearRect(0,0,blur.width,blur.height);b.filter='blur(2px)';
  b.drawImage(shadow,0,0);b.filter='none';
  b.save();b.globalCompositeOperation='destination-out';b.globalAlpha=.25;b.drawImage(lowerTrack,trackX,trackY);b.restore();
  b.save();b.globalCompositeOperation='destination-out';b.drawImage(pathEdgeLift,388,252);b.restore();
  b.save();b.scale(.5,.5);b.globalCompositeOperation='destination-out';b.fill(waterClip);b.restore();

  readback.samples++;
 }
 function opticalSamples(point,direction,dirty){
  const samples=[];
  for(const c of images){
   const distance=(c.depth-point.y)/direction.y;
   if(distance<=0)continue;
   // Same orthographic projection, without a world point and screen point
   // object for each dust-ray/caster intersection.
   const sx=point.x+distance*direction.x-c.x;
   const sy=c.depth-BATCH_ELEVATION_SCALE*(point.z+distance*direction.z)-c.y;
   if(sx<0||sy<0||sx>=c.w||sy>=c.h)continue;
   // Match an authored caster's actual pose, not merely the scene clock.
   const stamp=c.revisionAt?.(last)??c.revision?.()??last;
   if(c.alphaStamp!==stamp)dirty.set(c,stamp);
   const x=Math.min(c.alpha.width-1,Math.floor(sx/c.cell)),y=Math.min(c.alpha.height-1,Math.floor(sy/c.cell));
   samples.push([c,y*c.alpha.width+x]);
  }
  return samples;
 }
 const readMasks=makeAlphaMaskReader(buffer);
 // Reuse per-instance scratch; paintDust fully consumes it synchronously.
 const emit=[],dirty=new Map();
 function opticalVisibility(samples){
  let visible=1;
  for(const [c,idx] of samples)visible*=1-(c.shadowAlpha??1)*c.alphaMask[idx]/255;
  return visible;
 }
 return {
  source,
  stats(){return {...readback};},
  actorExposure(x,y){return penumbra?.actorExposure(x,y)??0;},
  paintGround(ctx,ms){
   sample(ms);
   ctx.save();ctx.globalAlpha=.39;ctx.imageSmoothingEnabled=true;
   ctx.drawImage(blur,0,0,W,H);
   ctx.clip(landClip,'evenodd');ctx.globalAlpha=1;
   authored.paintGround(ctx,ms);oakGround?.paint(ctx,ms);if(!oakGround)penumbra?.paint(ctx,ms);paintSunBeams(ctx);
   ctx.restore();
  },
  reflectionIsLeftOf:authored.reflectionIsLeftOf,
  paintWater(ctx,ms){
   sample(ms);ctx.save();ctx.clip(waterClip);ctx.imageSmoothingEnabled=true;
   authored.paintWater(ctx,ms);
   ctx.restore();
  },
  paintDust(ctx,ms){
   if(!ms)return;
   let visible=0;
   const t=ms/1000;
   ctx.save();emit.length=0;dirty.clear();
   for(let i=0;i<dots.length;i++){
    const p=dots[i];
    const x=p.x+Math.sin(t*.38+p.phase)*(18+p.d*6)+Math.sin(t*.09+i)*7;
    const y=p.y+Math.sin(t*.44+p.phase*2)*17,z=p.z+Math.sin(t*.43+p.phase)*9;
    const lane=Math.max(0,1-Math.abs((x-y*1.07)-173)/530);
    const sparkle=(Math.sin(t*.9+p.phase)+1)*.5;
    const alphaBase=lane*(.04+.31*sparkle);
    // Ray transmission only attenuates a mote. If the unoccluded
    // upper bound is already invisible, no mask can make it visible.
    if(onlyAttenuates&&alphaBase<.035)continue;
    const point={x,y,z};
    const ray=rayToSun(point);
    if(!sunRayVisible(point,roofVolumes,ray)||traceSunBox(point,BATCH_CAMERA_RAY,roof))continue;
    const {direction}=ray;
    emit.push([p,x,y,z,alphaBase,opticalSamples(point,direction,dirty),opticalSamples(point,BATCH_CAMERA_RAY,dirty)]);
   }
   for(const [c] of dirty)if(c.authoredGround&&!c.raster)paintCaster(c,last);
   readMasks(dirty);
   for(const [p,x,y,z,alphaBase,sun,eye] of emit){
    const prior=opticalVisibility(sun)*opticalVisibility(eye);
    if(prior<.08)continue;
    const alpha=alphaBase*prior;
    if(alpha<.035)continue;
    const sy=y-z*depthProjection,rr=(.65+p.d*.31)*2.6;
    ctx.globalAlpha=alpha;
    ctx.drawImage(sprite,x-rr,sy-rr,rr*2,rr*2);
    visible++;
   }
   ctx.restore();readback.particles=visible;
  }
 };
}
