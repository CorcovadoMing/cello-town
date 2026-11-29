import {BATCH_SUN,groundShadowTransform,waterReflectionTransform,sunVisibility,traceWaterReflection,rayToSun,projectBatchWorld,BATCH_CAMERA_RAY,traceSunBox} from './target-batch-sun-rays.js?v=110';

// Single directional sun and orthographic vertical art planes. The images
// captured here are the exact posed art used in the layer pass. No shadow
// sprites, background pixels or independently timed reflection are used.
const W=1672,H=941;
const WATER_W=500;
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
 const land=new Path2D();land.rect(0,0,W,H);land.addPath(waterClip);
 const images=casters.map(spec=>{
  const surface=buffer(spec.w,spec.h),g=surface.getContext('2d',{willReadFrequently:true});
  return {...spec,surface,g,shadow:groundShadowTransform(spec.depth),echo:waterReflectionTransform(spec.depth)};
 });
 const shadow=buffer(W/2,Math.round(H/2)),s=shadow.getContext('2d');
 const reflected=buffer(WATER_W,H),r=reflected.getContext('2d');
 let last=-1;
 let readback={samples:0,casters:images.length};
 function sample(ms) {
  if(last===ms)return;
  last=ms;
  for(const c of images){
   const {g}=c;
   g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.w,c.h);
   g.translate(-c.x,-c.y); c.paint(g,ms);
  }
  s.clearRect(0,0,shadow.width,shadow.height);
  s.save();s.scale(.5,.5);
  for(const c of images){
   s.save();s.globalAlpha=c.shadowAlpha??1;s.transform(...c.shadow);s.drawImage(c.surface,c.x,c.y);s.restore();
  }
  s.restore();
  s.globalCompositeOperation='source-in';s.fillStyle='#354022';s.fillRect(0,0,shadow.width,shadow.height);
  s.globalCompositeOperation='source-over';

  r.clearRect(0,0,WATER_W,H);
  for(const c of images){
   if(c.x>=WATER_W+35||c.depth*2<555)continue;
   r.save();r.transform(...c.echo);r.drawImage(c.surface,c.x,c.y);r.restore();
  }
  r.globalCompositeOperation='source-atop';r.fillStyle='rgba(21,53,51,.54)';r.fillRect(0,0,WATER_W,H);
  r.globalCompositeOperation='source-over';
  readback.samples++;
 }
 function opticalVisibility(point,direction){
  let visible=1;
  for(const c of images){
   const distance=(c.depth-point.y)/direction.y;
   if(distance<=0)continue;
   const projected=projectBatchWorld({x:point.x+distance*direction.x,y:c.depth,z:point.z+distance*direction.z});
   const x=Math.floor(projected.x-c.x),y=Math.floor(projected.y-c.y);
   if(x>=0&&y>=0&&x<c.w&&y<c.h)visible*=1-(c.shadowAlpha??1)*c.g.getImageData(x,y,1,1).data[3]/255;
  }
  return visible;
 }
 return {
  source,
  stats(){return {...readback};},
  paintGround(ctx,ms){
   sample(ms);
   ctx.save();
   ctx.clip(land,'evenodd');
   ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.31;
   ctx.filter='blur(4px)';ctx.imageSmoothingEnabled=true;
   ctx.drawImage(shadow,0,0,W,H);ctx.restore();
  },
  paintWater(ctx,ms){
   sample(ms);
   const t=ms/1000;
   ctx.save();ctx.clip(waterClip);ctx.imageSmoothingEnabled=true;
   for(let y=555;y<H;y+=5){
    const h=Math.min(H-y,5);
    // Small, coherent normal deviations in the water plane. Keep clear
    // water and avoid drawing glitter or hard outlines over the fish.
    const normal=ms?{x:.0038*Math.sin(y*.057-t*2.4),y:.0022*Math.sin(y*.109+t*1.6),z:1}:undefined;
    const hit=traceWaterReflection({x:190,y,z:0},mainDepth,undefined,undefined,normal);
    const bend=hit?190-hit.screen.x:0;
    const srcY=Math.max(0,Math.min(H-h,hit?mainDepth*2-hit.screen.y:y));
    ctx.globalAlpha=.17+(Math.sin(y*.026-t*.7)+1)*.045;
    ctx.drawImage(reflected,0,srcY,WATER_W,h,bend,y,WATER_W,h);
   }
   ctx.restore();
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
    const sy=y-z*depthProjection,rr=.65+p.d*.31;
    const glow=ctx.createRadialGradient(x,sy,0,x,sy,rr*2.6);
    glow.addColorStop(0,'rgba(251,228,168,'+Math.min(.46,alpha)+')');
    glow.addColorStop(.46,'rgba(248,219,155,'+alpha*.50+')');
    glow.addColorStop(1,'rgba(244,213,148,0)');
    ctx.fillStyle=glow;ctx.fillRect(x-rr*2.6,sy-rr*2.6,rr*5.2,rr*5.2);
    visible++;
   }
   ctx.restore();readback.particles=visible;
  }
 };
}
