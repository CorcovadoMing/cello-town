import {BATCH_SUN,groundShadowTransform,waterReflectionTransform,sunVisibility,traceWaterReflection,rayToSun,projectBatchWorld,BATCH_CAMERA_RAY,traceSunBox} from './target-batch-sun-rays.js?v=110';

// Single directional sun and orthographic vertical art planes. The images
// captured here are the exact posed art used in the layer pass. No shadow
// sprites, background pixels or independently timed reflection are used.
const W=1672,H=941;
const WATER_W=430, WATER_TOP=555, WATER_H=H-WATER_TOP;
const depthProjection=.8;
const gleamX=22,gleamY=623,gleamW=306,gleamH=222;
const clamp=(x,min=0,max=1)=>Math.min(max,Math.max(min,x));
const soft=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
export function canopyWaterGlint(red,green,blue,alpha,x,y,t){
 if(alpha<8)return 0;
 const leaf=soft(54,138,green)*soft(19,75,(red+green)*.5-blue);
 if(leaf<=0)return 0;
 // Interference from two short waves creates broken facets, not drawn lines.
 const p=.096*x+.56*y-2.37*t+.57*Math.sin(x*.035-y*.094+t*.93);
 const q=.234*x-.312*y+1.78*t;
 const facet=.64*Math.cos(p)+.36*Math.cos(q);
 const edge=soft(22,78,x)*(1-soft(252,328,x))*soft(623,668,y)*(1-soft(782,845,y));
 return soft(.46,.93,facet)*leaf*edge*soft(8,93,alpha)*.68;
}
// Keep the soft shadow and the warm light separate; visible contrast comes
// from the gaps with direct illumination, not a darker lawn or hard mask.
export function oakSunfleckOpacity(gap,field){
 const t=Math.max(0,Math.min(1,(gap-.035)/.32));
 return Math.min(1,(t*t*(3-2*t)+.28*gap)*field);
}
const skyDistance=1e7;
const sunPosition=Object.freeze(Object.fromEntries(Object.entries(BATCH_SUN).map(([axis,unit])=>[axis,unit*skyDistance])));
// Irregular clusters of light reaching the lawn and the dirt lane. The
// signal and drift for each small aperture are sampled from live foliage.
export const oakFleckGroups=Object.freeze([
 [66,31,62,25,7],[133,45,68,32,11],[219,42,62,30,11],
 [89,72,43,22,8],[139,79,50,24,8],[194,71,56,27,9],
 [70,112,37,13,8],[111,117,54,13,11],[158,120,57,16,10],
 [209,113,53,15,9],[245,110,34,12,5]
]);
// Lawn-only, broader directional pools under the left oak, behind the
// roots where the reference shows a broken bright band. Road stays as is.
const grassSunPools=Object.freeze([
 [31,21,24,4],[65,13,33,5],[98,25,15,4],[150,31,24,6],
 [40,43,31,5],[78,37,34,7],[127,48,30,7],[164,56,20,5],
 [25,62,24,5],[69,59,31,6],[115,67,42,9],[154,71,30,8],
 [211,46,30,6],[239,58,30,6],[192,78,25,6],[236,82,21,4],
]);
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
 const turf=foliar?buffer(322,143):null,tg=turf?.getContext('2d');
 const fleckShape=foliar?Array.from({length:5},(_,kind)=>{
  const c=buffer(26,22),g=c.getContext('2d');
  g.fillStyle='#fff1a8';g.filter='blur(.55px)';g.beginPath();
  for(let i=0;i<10;i++){
   const a=i*Math.PI*.2,r=.32+seed(kind+2,i+7)*.67;
   const x=13+10*Math.cos(a)*r,y=11+8*Math.sin(a)*r;
   if(!i)g.moveTo(x,y);else g.lineTo(x,y);
  }
  g.closePath();g.fill();
  return c;
 }):null;
 const flecks=foliar?oakFleckGroups.flatMap(([x,y,w,h,count],group)=>Array.from({length:count},(_,i)=>{
  const j=17*group+i,angle=i*2.399963+group*.87,r=Math.sqrt((i+.42)/count)*(.46+.64*seed(j,22));
  const yy=y+Math.sin(angle)*r*h;
  return {x:x+Math.cos(angle)*r*w,y:yy,kind:j%5,phase:seed(j,4)*Math.PI*2,
   width:6+seed(j,15)*19,height:4+seed(j,6)*7,angle:(seed(j,11)-.5)*.67,
   gain:.48+seed(j,8)*.49,source:[18+seed(j,17)*461,34+seed(j,19)*149]};
 })):null;
 const grassPoolShape=foliar?Array.from({length:4},(_,kind)=>{
  const c=buffer(44,24),g=c.getContext('2d');
  g.fillStyle='#ffe98a';g.filter='blur(.82px)';
  // Broken strokes of different lengths make a soft-edged beam rather
  // than a sequence of uniformly round yellow spots.
  for(let j=0;j<10;j++){
   const x=3+seed(j+18,kind+5)*34,y=3+seed(j+1,kind+7)*17;
   const w=5+seed(j+7,kind+4)*13,h=3+seed(j+3,kind+12)*8;
   g.globalAlpha=.43+.55*seed(j+13,kind+2);
   g.beginPath();g.ellipse(x,y,w*.5,h*.5,-.36+seed(j+9,kind+7)*.5,0,Math.PI*2);g.fill();
  }
  return c;
 }):null;
 const crownRead=crownCaster?buffer(252,112):null,cr=crownRead?.getContext('2d',{willReadFrequently:true});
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
 const landClip=new Path2D();landClip.rect(0,0,W,H);landClip.addPath(waterClip);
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
 const facets=buffer(153,111),fctx=facets.getContext('2d',{willReadFrequently:true});
 const facetsMask=fctx.createImageData(facets.width,facets.height);
 let facetStamp=-1;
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
  const waterStamp=ms>0?Math.floor(ms/(1000/30))+1:0;
  if(facetStamp!==waterStamp){
   facetStamp=waterStamp;
   fctx.clearRect(0,0,facets.width,facets.height);
   fctx.drawImage(distorted,gleamX,gleamY-WATER_TOP,gleamW,gleamH,0,0,facets.width,facets.height);
   const reflectedColor=fctx.getImageData(0,0,facets.width,facets.height).data;
   const out=facetsMask.data;
   for(let j=0;j<facets.height;j++)for(let i=0;i<facets.width;i++){
    const k=(j*facets.width+i)*4;
    const [r,g,b,a]=[reflectedColor[k],reflectedColor[k+1],reflectedColor[k+2],reflectedColor[k+3]];
    const weight=canopyWaterGlint(r,g,b,a,gleamX+i*2,gleamY+j*2,t);
    out[k]=clamp(128+r*.50,0,255);out[k+1]=clamp(130+g*.49,0,255);out[k+2]=clamp(51+b*.56,0,255);
    out[k+3]=weight*255;
   }
   fctx.putImageData(facetsMask,0,0);
  }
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
   // This diagonal path is farther below the tree than the grass patches.
   // Sparse, narrower windows place real leaf gaps across the trail.
   ox.globalAlpha=.84;
   foliarTile(96,16,169,135,6,104,68,45);
   foliarTile(263,90,159,124,46,104,70,43);
   foliarTile(412,45,112,107,92,111,61,38);
   foliarTile(34,58,146,126,124,101,90,48);
   foliarTile(340,122,110,114,181,106,69,43);
   foliarTile(133,67,183,105,233,98,71,50);
   ox.globalAlpha=1;
   // Dark leaf silhouettes soften slightly at the continuous boundary.
   fg.clearRect(0,0,322,143);fg.drawImage(penumbra,0,0);
   fg.globalCompositeOperation='destination-in';fg.filter='blur(.65px)';fg.drawImage(occluder,0,0);
   fg.filter='none';fg.globalCompositeOperation='source-over';
   // Sample the posed canopy. Small apertures drift or dim independently;
   // the foreground can never acquire a bright outline of a full oval tile.
   cr.clearRect(0,0,252,112);cr.drawImage(crown,-crownCaster.x,18-crownCaster.y,504,224,0,0,252,112);
   const ink=cr.getImageData(0,0,252,112).data;
   function cover(x,y){
    const u=Math.round(Math.min(249,Math.max(2,x/2))),v=Math.round(Math.min(109,Math.max(2,(y-18)/2)));
    const k=(v*252+u)*4+3;
    return (ink[k]*2+ink[k-8]+ink[k+8]+ink[k-2016]+ink[k+2016])/(6*255);
   }
   tx.clearRect(0,0,322,143);
   const time=ms/1000;
   tg.clearRect(0,0,322,143);
   for(const [i,[x,y,w,h]] of grassSunPools.entries()){
    const sx=27+seed(i+14,8)*458,sy=32+seed(i+23,15)*149;
    const gap=1-cover(sx,sy),m=ms?Math.sin(time*.82+i*.67):0;
    tg.save();tg.globalAlpha=.56+gap*.39;
    tg.translate(x+m*.85,y+m*.27);tg.rotate((seed(i,3)-.48)*.42);
    tg.drawImage(grassPoolShape[i%4],-w*.62,-h*.72,w*1.24,h*1.44);tg.restore();
   }
   for(const z of flecks){
    const [x,y]=z.source,m=ms?Math.sin(time*.97+z.phase):0;
    const aperture=(1-cover(x,y))*.58+(1-cover(x+3,y-2))*.42;
    const alpha=oakSunfleckOpacity(Math.min(.56,.18+aperture*.40),z.gain);
    if(alpha<.02)continue;
    tx.save();tx.globalAlpha=alpha*.90;tx.translate(z.x+.64*m,z.y+.32*m);tx.rotate(z.angle+m*.024);
    tx.drawImage(fleckShape[z.kind],-z.width/2,-z.height/2,z.width,z.height);tx.restore();
   }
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
    ctx.clip(landClip,'evenodd');
    ctx.globalAlpha=.52;ctx.drawImage(foliar,113,271,608,324);
    // Illuminated surfaces preserve their own soil/grass texture
    // rather than replacing it with a uniform cream decal.
    ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.72;ctx.drawImage(transmitted,113,271,608,324);
    ctx.globalCompositeOperation='screen';ctx.globalAlpha=.19;ctx.drawImage(transmitted,113,271,608,324);
    ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=.94;ctx.drawImage(turf,113,271,608,324);
    ctx.globalCompositeOperation='screen';ctx.globalAlpha=.43;ctx.drawImage(turf,113,271,608,324);
   }
   ctx.restore();
  },
  paintWater(ctx,ms){
   sample(ms);
   ctx.save();ctx.clip(waterClip);ctx.imageSmoothingEnabled=true;
   // Direct attenuation on water is not the reflected image; it uses
   // the same complete, posed canopy that shades the ground.
   ctx.globalAlpha=.21;ctx.drawImage(shadow,0,0,W,H);ctx.globalAlpha=1;
   ctx.drawImage(distorted,0,WATER_TOP);
   ctx.globalCompositeOperation='screen';ctx.globalAlpha=.83;ctx.drawImage(facets,gleamX,gleamY,gleamW,gleamH);ctx.restore();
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
