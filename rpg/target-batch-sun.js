import {BATCH_SUN,groundShadowTransform,waterReflectionTransform,sunVisibility,traceWaterReflection,rayToSun,projectBatchWorld,BATCH_CAMERA_RAY,traceSunBox} from './target-batch-sun-rays.js?v=110';

// Single directional sun and orthographic vertical art planes. The images
// captured here are the exact posed art used in the layer pass. No shadow
// sprites, background pixels or independently timed reflection are used.
const W=1672,H=941;
const WATER_W=430, WATER_TOP=555, WATER_H=H-WATER_TOP;
const depthProjection=.8;
const skyDistance=1e7;
const sunPosition=Object.freeze(Object.fromEntries(Object.entries(BATCH_SUN).map(([axis,unit])=>[axis,unit*skyDistance])));
const mainDepth=438;
const source=Object.freeze({position:sunPosition,direction:BATCH_SUN});
const seed=(i,k)=>{
 const h=Math.sin(i*12.9898+k*78.233)*43758.5453;
 return h-Math.floor(h);
};
const roof={min:{x:1047,y:238,z:0},max:{x:1622,y:410,z:265}};
const dots=Array.from({length:31},(_,i)=>({
 x:145+seed(i,1)*1150,y:307+seed(i,2)*346,z:21+seed(i,3)*74,
 phase:seed(i,4)*Math.PI*2,d:1.7+seed(i,5)*2.3
}));
export function makeBatchSun({buffer,casters,waterClip}){
 const images=casters.map(spec=>{
  const surface=spec.raster?spec.raster(0):buffer(spec.w,spec.h);
  const g=spec.raster?null:surface.getContext('2d');
  const echoSurface=spec.paintEcho?buffer(spec.w,spec.h):null;
  const echoContext=echoSurface?.getContext('2d');
  const cell=spec.w>900?6:4;
  const alpha=buffer(Math.max(1,Math.ceil(spec.w/cell)),Math.max(1,Math.ceil(spec.h/cell)));
  return {...spec,surface,g,echoSurface,echoContext,alpha,cell,alphaContext:alpha.getContext('2d',{willReadFrequently:true}),
   shadow:groundShadowTransform(spec.depth),echo:waterReflectionTransform(spec.depth)};
 });
 const crownCaster=images.find(c=>c.ambientCrown);
 const foliar=crownCaster?buffer(322,143):null, fg=foliar?.getContext('2d');
 const transmitted=foliar?buffer(322,143):null,tx=transmitted?.getContext('2d');
 // Measure local soft occlusion from the leaf shapes, not from sky gaps.
 const occluder=foliar?buffer(322,143):null,ox=occluder?.getContext('2d');
 const penumbra=crownCaster?buffer(322,143):null,pg=penumbra?.getContext('2d');
 const tile=foliar?buffer(160,120):null,tc=tile?.getContext('2d');
 const tileFade=tc?.createRadialGradient(80,60,9,80,60,59);
 if(tileFade){
  tileFade.addColorStop(0,'rgba(0,0,0,1)');tileFade.addColorStop(.66,'rgba(0,0,0,1)');
  tileFade.addColorStop(1,'rgba(0,0,0,0)');
 }
 if(pg){
  pg.save();pg.setTransform(1,0,0,.47,0,71);
  const g=pg.createRadialGradient(156,0,7,156,0,151);
  g.addColorStop(0,'rgba(34,54,25,.84)');g.addColorStop(.56,'rgba(34,54,25,.72)');
  g.addColorStop(.81,'rgba(34,54,25,.25)');g.addColorStop(1,'rgba(34,54,25,0)');
  pg.fillStyle=g;pg.fillRect(0,-148,322,296);pg.restore();
 }
 const shadow=buffer(W/2,Math.round(H/2)),s=shadow.getContext('2d');
 const blur=buffer(shadow.width,shadow.height),b=blur.getContext('2d');
 const lowerTrack=buffer(shadow.width,shadow.height),trackLight=lowerTrack.getContext('2d');
 // Diffuse warm soil fill along the lower edge of the oak shadow.
 // This only softens projected alpha; it cannot create a second shadow.
 trackLight.save();trackLight.translate(267,283);trackLight.scale(1,.14);
 const warmth=trackLight.createRadialGradient(0,0,45,0,0,150);
 warmth.addColorStop(0,'rgba(0,0,0,.97)');warmth.addColorStop(.59,'rgba(0,0,0,.82)');warmth.addColorStop(1,'rgba(0,0,0,0)');
 trackLight.fillStyle=warmth;trackLight.fillRect(-151,-151,302,302);trackLight.restore();
 const reflected=buffer(WATER_W,WATER_H),r=reflected.getContext('2d');
 const softEcho=buffer(WATER_W,WATER_H),se=softEcho.getContext('2d');
 const distorted=buffer(WATER_W,WATER_H),d=distorted.getContext('2d');
 const reflectionFalloff=d.createLinearGradient(0,0,190,0);
 reflectionFalloff.addColorStop(0,'rgba(0,0,0,.23)');
 reflectionFalloff.addColorStop(.45,'rgba(0,0,0,.72)');
 reflectionFalloff.addColorStop(1,'rgba(0,0,0,1)');
 const sprite=buffer(32,32),dotContext=sprite.getContext('2d');
 const glint=dotContext.createRadialGradient(16,16,0,16,16,16);
 glint.addColorStop(0,'rgb(251,228,168)');glint.addColorStop(.46,'rgba(248,219,155,.50)');glint.addColorStop(1,'rgba(244,213,148,0)');
 dotContext.fillStyle=glint;dotContext.fillRect(0,0,32,32);
 let last=-1,foliarStamp=-1;
 let readback={samples:0,casters:images.length};
 function sample(ms) {
  if(last===ms)return;
  last=ms;
  for(const c of images){
   if(c.raster){c.surface=c.raster(ms);continue;}
   const {g}=c;
   g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.w,c.h);
   g.translate(-c.x,-c.y); c.paint(g,ms);
  }
  s.clearRect(0,0,shadow.width,shadow.height);
  s.save();s.scale(.5,.5);
  for(const c of images){
   s.save();s.globalAlpha=c.shadowAlpha??1;s.transform(...c.shadow);s.drawImage(c.surface,c.x,c.y,c.w,c.h);s.restore();
  }
  s.restore();
  s.globalCompositeOperation='source-in';s.fillStyle='#354022';s.fillRect(0,0,shadow.width,shadow.height);
  s.globalCompositeOperation='source-over';

  b.clearRect(0,0,blur.width,blur.height);b.filter='blur(2px)';
  b.drawImage(shadow,0,0);b.filter='none';
  b.save();b.globalCompositeOperation='destination-out';b.globalAlpha=.25;b.drawImage(lowerTrack,0,0);b.restore();
  b.save();b.scale(.5,.5);b.globalCompositeOperation='destination-out';b.fill(waterClip);b.restore();

  r.clearRect(0,0,WATER_W,WATER_H);
  for(const c of images){
   if(c.x>=WATER_W+35||c.depth*2<WATER_TOP)continue;
   if(c.echoContext){
    const ec=c.echoContext;ec.setTransform(1,0,0,1,0,0);ec.clearRect(0,0,c.w,c.h);
    ec.translate(-c.x,-c.y);c.paintEcho(ec,ms);
   }
   r.save();r.translate(0,-WATER_TOP);r.transform(...c.echo);
   r.drawImage(c.echoSurface??c.surface,c.x,c.y,c.w,c.h);r.restore();
  }
  r.globalCompositeOperation='source-atop';r.fillStyle='rgba(21,57,47,.24)';r.fillRect(0,0,WATER_W,WATER_H);
  r.globalCompositeOperation='source-over';
  se.clearRect(0,0,WATER_W,WATER_H);se.filter='blur(1.2px)';se.drawImage(reflected,0,0);
  d.clearRect(0,0,WATER_W,WATER_H);
  const t=ms/1000;
  for(let y=WATER_TOP;y<H;y+=6){
   const h=Math.min(H-y,6);
   // Keep a gentle, non-flat resting water shape. Time advects the
   // surface normals continuously without setting each strip's brightness.
   const normal={x:.0077*Math.sin(y*.049-t*2.0)+.0034*Math.sin(y*.113+t*1.24),
    y:.0031*Math.sin(y*.073+t*1.3),z:1};
   const hit=traceWaterReflection({x:190,y,z:0},mainDepth,undefined,undefined,normal);
   const bend=hit?190-hit.screen.x:0;
   const srcY=Math.max(WATER_TOP,Math.min(H-h,hit?mainDepth*2-hit.screen.y:y));
   d.globalAlpha=.43;
   d.drawImage(softEcho,0,srcY-WATER_TOP,WATER_W,h,bend,y-WATER_TOP,WATER_W,h);
  }
  d.globalAlpha=1;
  d.globalCompositeOperation='destination-in';d.fillStyle=reflectionFalloff;d.fillRect(0,0,WATER_W,WATER_H);
  d.globalCompositeOperation='source-over';
  // Cache just the soft sky term. Solid foliage, direct sun shadows
  // and water remain on the original frame path and resolution.
  const shadeTime=ms>0?Math.floor(ms/(1000/15))+1:0;
  if(fg&&foliarStamp!==shadeTime){
   foliarStamp=shadeTime;
   const crown=crownCaster.surface;
   // Windows are in scene space. Moving the offscreen caster origin does
   // not move the soft ground patterns or change the sampled branches.
   const foliarTile=(x,y,w,h,dx,dy,dw,dh)=>{
    tc.clearRect(0,0,160,120);
    tc.drawImage(crown,x-crownCaster.x,y-crownCaster.y,w,h,0,0,160,120);
    // Fade source crop edges before composing; a translated rectangular
    // sampling window must never become a rectangular shadow on the path.
    tc.globalCompositeOperation='destination-in';tc.fillStyle=tileFade;tc.fillRect(0,0,160,120);
    tc.globalCompositeOperation='source-over';ox.drawImage(tile,dx,dy,dw,dh);
   };
   // Three points across actual boughs create distinct dapple regions.
   // Absence of leaf alpha lets light through; do not darken the sky holes.
   ox.clearRect(0,0,322,143);
   ox.globalAlpha=.83;
   foliarTile(10,50,218,204,-9,1,137,96);
   foliarTile(328,48,196,210,61,17,174,109);
   ox.globalAlpha=.72;
   foliarTile(185,105,193,100,116,46,171,108);
   foliarTile(34,36,218,152,141,67,182,101);
   ox.globalAlpha=1;
   // Dark leaf silhouettes soften slightly at the continuous boundary.
   fg.clearRect(0,0,322,143);fg.drawImage(penumbra,0,0);
   fg.globalCompositeOperation='destination-in';fg.filter='blur(.65px)';fg.drawImage(occluder,0,0);
   fg.filter='none';fg.globalCompositeOperation='source-over';
   // Light pools through the *same* live leaf openings. Blur the coverage
   // envelope before subtracting its leaf silhouettes so bare ground
   // beyond the canopy cannot gain a second arbitrary light pattern.
   tx.clearRect(0,0,322,143);tx.filter='blur(6px)';tx.drawImage(occluder,0,0);tx.filter='none';
   tx.globalCompositeOperation='destination-out';tx.drawImage(occluder,0,0);
   tx.globalCompositeOperation='destination-in';tx.drawImage(penumbra,0,0);
   tx.globalCompositeOperation='source-in';tx.fillStyle='#ffd689';tx.fillRect(0,0,322,143);
   tx.globalCompositeOperation='source-over';
  }
  readback.samples++;
 }
 function opticalVisibility(point,direction){
  let visible=1;
  for(const c of images){
   const distance=(c.depth-point.y)/direction.y;
   if(distance<=0)continue;
   const projected=projectBatchWorld({x:point.x+distance*direction.x,y:c.depth,z:point.z+distance*direction.z});
   const sx=projected.x-c.x,sy=projected.y-c.y;
   if(sx<0||sy<0||sx>=c.w||sy>=c.h)continue;
   const stamp=c.revision?.()??last;
   if(c.alphaStamp!==stamp){
    const a=c.alphaContext,{width:w,height:h}=c.alpha;
    a.clearRect(0,0,w,h);a.drawImage(c.surface,0,0,w,h);
    c.alphaMask=a.getImageData(0,0,w,h).data;c.alphaStamp=stamp;
   }
   const x=Math.min(c.alpha.width-1,Math.floor(sx/c.cell)),y=Math.min(c.alpha.height-1,Math.floor(sy/c.cell));
   visible*=1-(c.shadowAlpha??1)*c.alphaMask[(y*c.alpha.width+x)*4+3]/255;
  }
  return visible;
 }
 return {
  source,
  stats(){return {...readback};},
  paintGround(ctx,ms){
   sample(ms);
   ctx.save();ctx.globalAlpha=.39;ctx.imageSmoothingEnabled=true;
   ctx.drawImage(blur,0,0,W,H);
   // A soft, local sky-visibility term, not a second direct solar shadow.
   if(foliar){
    ctx.globalAlpha=.71;ctx.drawImage(foliar,113,271,608,308);
    ctx.globalCompositeOperation='screen';ctx.globalAlpha=.72;ctx.drawImage(transmitted,113,271,608,308);
   }
   ctx.restore();
  },
  paintWater(ctx,ms){
   sample(ms);
   ctx.save();ctx.clip(waterClip);ctx.imageSmoothingEnabled=true;
   // Direct attenuation on water is not the reflected image; it uses
   // the same complete, posed canopy that shades the ground.
   ctx.globalAlpha=.21;ctx.drawImage(shadow,0,0,W,H);ctx.globalAlpha=1;
   ctx.drawImage(distorted,0,WATER_TOP);ctx.restore();
  },
  paintDust(ctx,ms){
   if(!ms)return;
   let visible=0;
   const t=ms/1000;
   ctx.save();
   for(const [i,p] of dots.entries()){
    const x=p.x+Math.sin(t*.38+p.phase)*(18+p.d*6)+Math.sin(t*.09+i)*7;
    const y=p.y+Math.sin(t*.44+p.phase*2)*17,z=p.z+Math.sin(t*.43+p.phase)*9;
    const point={x,y,z};
    if(!sunVisibility(point,[roof])||traceSunBox(point,BATCH_CAMERA_RAY,roof))continue;
    const {direction}=rayToSun(point);
    const prior=opticalVisibility(point,direction)*opticalVisibility(point,BATCH_CAMERA_RAY);
    if(prior<.08)continue;
    const lane=Math.max(0,1-Math.abs((x-y*1.07)-173)/530);
    const sparkle=(Math.sin(t*.9+p.phase)+1)*.5;
    const alpha=lane*(.04+.31*sparkle)*prior;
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
