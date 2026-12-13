import {roomMusicStandParts} from './target-room-music-stand.js?v=282-projected-members';
// Calibration against the original 1672×941 painting. The plane has one
// fixed normal and a fixed point on the glass. Reflected position and
// viewing direction are calculated from physical screen-ground mapping;
// no portrait, canned sprite or proximity popup is pasted into the pane.
const N=[.3601,-.03501,-.93226];
const unit=v=>{const l=Math.hypot(...v);return v.map(a=>a/l);};
const n=unit(N), f=900,cx=836,cy=275,height=268;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const sub=(a,b)=>a.map((q,i)=>q-b[i]);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
export const mirrorGlass=[[519,299],[532,291],[547,287],[561,290],[573,297],[608,512],[547,524],[522,398]];
const compass=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]];
const screenGround=(x,y)=>{
 const z=f*height/Math.max(24,y-cy);
 return [(x-cx)*z/f,0,z];
};
const mirrorAnchor=screenGround(586,560);
const viewCamera=[0,height,0];
const planeSide=p=>dot(sub(p,mirrorAnchor),n);
const reflect=p=>{const k=2*planeSide(p);return p.map((v,i)=>v-k*n[i]);};
const project=p=>({x:cx+f*p[0]/p[2],y:cy+f*(height-p[1])/p[2]});
const reflectedCamera=reflect(viewCamera);
const bounds={l:519,r:608,t:287,b:524};
function paneWidth(y){
 let lo=Infinity,hi=-Infinity;
 for(let i=0,j=mirrorGlass.length-1;i<mirrorGlass.length;j=i++){
  const a=mirrorGlass[j],b=mirrorGlass[i];
  if((a[1]>y)!==(b[1]>y)){
   const x=a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]);lo=Math.min(lo,x);hi=Math.max(hi,x);
  }
 }
 return [lo,hi];
}
export function pointInMirror(x,y){
 const [l,r]=paneWidth(y);return x>=l&&x<=r;
}
function compassIndex(a,b){
 // Product of the two camera-space vectors and quantization to the artwork
 // camera compass. In mirror coordinates right and left are exchanged later.
 const angle=Math.atan2(b,a);
 return [2,1,0,7,6,5,4,3][(Math.round(angle/(Math.PI/4))+8)%8];
}
export function mirrorProjection(actor,spriteW,spriteH,groundScale=1){
 if(!actor||!Number.isFinite(actor.x)||!Number.isFinite(actor.y)||actor.y<510)return null;
 const a=screenGround(actor.x,actor.y),side=planeSide(a);
 if(side<12||side>465)return null;
 const virtual=reflect(a);
 if(virtual[2]<=0)return null;
 const foot=project(virtual);
 // Top project includes the plane's slight lean. Drawn sprite remains
 // upright in its atlas instead of being stretched to fill the frame.
 const physicalH=spriteH*groundScale*a[2]/f;
 const top=project(reflect([a[0],physicalH,a[2]]));
 const hs=clamp(foot.y-top.y,0,360),ws=hs*spriteW/spriteH*.93;
 if(hs<1||foot.x+ws*.53<bounds.l||foot.x-ws*.53>bounds.r||foot.y<bounds.t||top.y>bounds.b)return null;
 const xAt=y=>foot.x+(top.x-foot.x)*(foot.y-y)/hs;
 let inSight=false;
 for(let i=0;i<=12;i++){
  const y=top.y+hs*i/12;
  if(y<bounds.t||y>bounds.b)continue;
  const [lo,hi]=paneWidth(y),x=xAt(y);
  if(x+ws*.40>=lo&&x-ws*.40<=hi){inSight=true;break;}
 }
 if(!inSight)return null;
 const [dx,dy]=compass[actor.heading]??compass[1];
 const dir=sub(screenGround(actor.x+dx*10,actor.y+dy*10),a);
 const atCamera=unit([reflectedCamera[0]-a[0],0,reflectedCamera[2]-a[2]]);
 const right=unit([-atCamera[2],0,atCamera[0]]);
 const heading=compassIndex(dot(dir,right),dot(dir,atCamera));
 const tint=(.65+.25*(1-smooth(110,450,side)))*smooth(12,35,side);
 return {x:foot.x,y:foot.y,w:ws,h:hs,heading,skew:top.x-foot.x,alpha:tint,distance:virtual[2]};
}
const trace=(g,poly)=>{g.beginPath();poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();};
const contours=[
 {poly:[[1384,175],[1424,183],[1404,435],[960,622],[812,611],[1230,350]],o:.18},
 {poly:[[1443,178],[1483,157],[1472,446],[1110,665],[1003,647],[1310,357]],o:.19},
 {poly:[[1507,153],[1545,147],[1557,463],[1233,719],[1127,683],[1420,371]],o:.16},
 {poly:[[1574,149],[1618,147],[1640,475],[1382,740],[1264,719],[1506,370]],o:.10},
];
const dustLines=[
 [[1377,308],[1023,560]], [[1435,298],[1110,595]], [[1503,330],[1197,622]],
 [[1541,350],[1290,656]], [[1598,370],[1408,689]],
];
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const random=rng(0x5157204);
const motes=Array.from({length:38},(_,i)=>({
 path:i%dustLines.length,p:random(),speed:.020+random()*.040,dx:(random()-.5)*54,dy:(random()-.5)*79,
 phase:random()*Math.PI*2,size:1.05+random()**1.7*2.95,light:.16+random()*.43
}));
export function roomDust(ms){
 const t=Math.max(0,ms)*.001;
 return motes.map(m=>{
  const [[x0,y0],[x1,y1]]=dustLines[m.path];
  const p=(m.p+t*m.speed)%1;
  const x=x0+(x1-x0)*p+m.dx+Math.sin(t*.68+m.phase)*8;
  const y=y0+(y1-y0)*p+m.dy+Math.sin(t*.49+m.phase*.49)*9;
  const alpha=m.light*smooth(0,.16,p)*(1-smooth(.83,1,p))*(.79+.21*Math.sin(t*.51+m.phase));
  return {x,y,alpha,r:m.size};
 });
}
// Re-use the exact outdoor crown/sole correction for the room sprite and
// its two optical copies without modifying the navigation or shadow root.
export function paintRoomPose(ctx,pose,registered,ink=pose.sheet,inkRect=pose.rect){
 const [sx,sy,w,h]=inkRect;
 if(!registered){ctx.drawImage(ink,sx,sy,w,h,-pose.foot,-h,w,h);return;}
 const lower=Math.min(h-1,70),top=h-lower,x=registered.x-pose.foot,y=registered.y-h;
 ctx.drawImage(ink,sx,sy,w,top,x,y,w,top);
 ctx.drawImage(ink,sx,sy+top,w,lower,x,y+top,w,lower+registered.lower);
}
export function makeRoomOptics(buffer,roomObjects){
 const x0=795,y0=135,w=870,h=624;
 const beams=buffer(w,h),g=beams.getContext('2d');
 g.save();g.translate(-x0,-y0);
 for(const v of contours){
  const [a,b]=v.poly;trace(g,v.poly);
  const grad=g.createLinearGradient(...a,1020,650);
  grad.addColorStop(0,'rgba(255,220,153,0)');
  grad.addColorStop(.18,'rgba(255,221,164,'+v.o*.66+')');
  grad.addColorStop(.48,'rgba(255,216,144,'+v.o+')');
  grad.addColorStop(.87,'rgba(249,190,112,'+v.o*.22+')');grad.addColorStop(1,'rgba(249,184,108,0)');
  g.fillStyle=grad;g.fill();
 }
 // Floor bounce is triangular and in the same direction as the pane
 // shafts; it is cut around foreground furniture using its art silhouette.
 trace(g,[[1346,430],[1617,471],[1420,740],[923,688],[868,616],[1256,501]]);
 const floor=g.createRadialGradient(1222,598,22,1222,598,297);
 floor.addColorStop(0,'rgba(255,210,128,.166)');floor.addColorStop(.44,'rgba(254,203,117,.105)');floor.addColorStop(.73,'rgba(249,193,103,.032)');floor.addColorStop(1,'rgba(249,193,103,0)');
 g.fillStyle=floor;g.fill();
 g.globalCompositeOperation='destination-out';
 for(const o of roomObjects){
  const hit=o.hit.map(({x,y})=>[x,y]);
  if(!hit.length)continue;trace(g,hit);g.fill();
 }
 g.restore();
 // Sample the actual already-occluded light mask. Keep the glyph/Sprite
 // silhouettes, then paint only a small physically located warm response.
 const lightMask=(()=>{
  const rgba=g.getImageData(0,0,w,h).data,alpha=new Uint8Array(w*h);
  for(let i=0;i<alpha.length;i++)alpha[i]=rgba[i*4+3];
  return alpha;
 })();
 // The room beam renders behind the painted stand; the existing actor-light
 // sample above is intentionally kept intact. Reuse this native beam canvas.
 g.save();
 g.translate(-x0,-y0);
 g.globalCompositeOperation='destination-out';
 g.globalAlpha=.72;
 for(const part of roomMusicStandParts){
  trace(g,part.outline.map(({x,y})=>[x,y]));
  g.fill();
 }
 g.restore();
 const warmth=new WeakMap();
 const dustBlockers=roomObjects.filter(o=>o.id==='cello'||o.id==='stand'||o.id==='music-chair'||o.id==='chest').map(({hit})=>({hit,l:Math.min(...hit.map(p=>p.x)),r:Math.max(...hit.map(p=>p.x)),t:Math.min(...hit.map(p=>p.y)),b:Math.max(...hit.map(p=>p.y))}));
 function amountAt(x,y){
  const u=Math.floor(x-x0),v=Math.floor(y-y0);
  return u<0||v<0||u>=w||v>=h?0:lightMask[v*w+u]/255;
 }
 function tintSprite(ctx,pose,actor,z,elapsed,reduced,registered,standingBasis=pose){
  const [sx,sy,wide,high]=pose.rect;
  const [,,sampleW,sampleH]=standingBasis.rect;
  const l=actor.x+(sampleW*.5-standingBasis.foot)*z,v=actor.y-sampleH*z*.52;
  const level=(amountAt(l,v)*2+amountAt(l+13*z,v-10*z)+amountAt(l-13*z,v+10*z))*.25;
  const factor=reduced?.84:smooth(0,1700,elapsed)*(.84+.08*Math.sin(elapsed*.00048));
  const bounce=reduced?0:amountAt(actor.x,actor.y-6*z)*.14;
  const alpha=smooth(.012,.25,Math.max(level,level*.82+bounce))*factor*.25;
  if(alpha<.007)return;
  let local=warmth.get(pose);
  if(!local){
   local=buffer(wide,high);
   const paint=local.getContext('2d');
   paint.drawImage(pose.sheet,sx,sy,wide,high,0,0,wide,high);
   paint.globalCompositeOperation='source-atop';
   paint.fillStyle='#ffe8b1';paint.globalAlpha=.82;paint.fillRect(0,0,wide,high);
   warmth.set(pose,local);
  }
  ctx.save();ctx.globalAlpha=alpha;paintRoomPose(ctx,pose,registered,local,[0,0,wide,high]);ctx.restore();
 }
 function drawLight(ctx,ms,reduced){
  if(reduced)return;
  const t=ms*.001, opening=smooth(0,1700,ms);
  ctx.save();ctx.globalAlpha=opening*(.58+.08*Math.sin(t*.40)+.06*Math.sin(t*.94+.65));
  ctx.drawImage(beams,x0,y0);
  // Airborne dust sits in front of back wall, but then passes behind
  // foreground cello/chair. No floor speckle or particle emitters elsewhere.
  for(const m of roomDust(ms)){
   if(m.alpha<.015)continue;
   const darkened=dustBlockers.some(({hit,l,r,t,b})=>m.x>=l&&m.x<=r&&m.y>=t&&m.y<=b&&inside(hit,m.x,m.y));
   if(darkened)continue;
   ctx.globalAlpha=opening*m.alpha;ctx.fillStyle='#ffe8bb';
   ctx.beginPath();ctx.ellipse(m.x,m.y,m.r,m.r*.77,-.26,0,Math.PI*2);ctx.fill();
   ctx.globalAlpha=opening*m.alpha*.21;ctx.beginPath();ctx.arc(m.x,m.y,m.r*1.68,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
 }
 function drawMirror(ctx,original,actors,groundScale){
  const seen=[];
  for(const {actor,layer,sprite,paintPose} of actors){
   if(!actor)continue;
   const normal=layer.idle[actor.heading]??layer.idle[1];
   if(!normal)continue;
   const [,,w,h]=normal.rect,z=groundScale(actor.y);
   const p=mirrorProjection(actor,w,h,z);
   if(!p)continue;
   const walk=actor.walking&&layer.steps?.length;
   const step=actor.walkPose??(Math.floor((actor.travel??0)/layer.stride)%2);
   const {pose,registered,standingBasis}=sprite?sprite(p.heading):{pose:walk?layer.steps[p.heading*2+step]:layer.idle[p.heading]};
   if(pose)seen.push({...p,pose,registered,standingBasis,paintPose});
  }
  if(!seen.length)return false;
  ctx.save();trace(ctx,mirrorGlass);ctx.clip();
  for(const p of seen.sort((a,b)=>b.distance-a.distance)){
   const [,,w,h]=p.pose.rect;
   const sx=p.pose.foot/w,turn=p.skew/p.h;
   ctx.save();ctx.globalAlpha=p.alpha;ctx.translate(p.x,p.y);
   ctx.transform(-1,0,-turn,1,0,0);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='low';
   if(p.paintPose){ctx.scale(p.w/w,p.h/h);p.paintPose(ctx,p.pose,p.heading);}
   else if(p.registered||p.standingBasis){const [,,basisW,basisH]=p.standingBasis?.rect??p.pose.rect;ctx.scale(p.w/basisW,p.h/basisH);paintRoomPose(ctx,p.pose,p.registered);}
   else ctx.drawImage(p.pose.sheet,...p.pose.rect,-p.w*sx,-p.h,p.w,p.h);
   ctx.restore();
  }
  // Keep the real pane's painted window streaks and amber glass tint
  // visible over the virtual picture, as a reflection in glass.
  ctx.globalAlpha=.17;ctx.drawImage(original,0,0);ctx.restore();
  return true;
 }
 return {drawLight,drawMirror,tintSprite,amountAt};
}
function inside(list,x,y){
 let r=false;
 for(let i=0,j=list.length-1;i<list.length;j=i++){
  const a=list[i],b=list[j];
  if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)r=!r;
 }
 return r;
}
