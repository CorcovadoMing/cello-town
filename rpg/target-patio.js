// Placement and collision only. There is no fallback drawing: render
// exclusively the approved/generated transparent furniture pixels.
export const patioArtBox={x:660,y:364,width:230,height:98};
export const generatedPatioParts={
 'patio-chair-west':{src:{x:2,y:15,width:118,height:166},dest:{x:668,y:388,width:51,height:64}},
 'patio-table':{src:{x:127,y:9,width:323,height:179},dest:{x:708,y:371,width:126,height:78}},
 'patio-chair-east':{src:{x:454,y:15,width:122,height:166},dest:{x:828,y:386,width:51,height:64}},
};
const chair=(id,label,solid,depth,hit,approach,seat)=>({id,label,solid,depth,hit,approach,seat,action:'patio-sit',kind:'patio-chair'});
export const patioObjects=[
 chair('patio-chair-west','庭院左側木椅',
  [[674,435],[703,434],[715,440],[708,450],[675,450],[667,443]],450,
  [[668,388],[708,387],[719,419],[717,453],[666,454],[664,415]],
  {x:644,y:427},{x:696,y:446,heading:2,depth:443}),
 {id:'patio-table',label:'庭院木桌',kind:'patio-table',depth:451,
  solid:[[712,421],[829,421],[836,437],[827,450],[713,452],[705,440]],
  hit:[[710,370],[828,370],[835,390],[835,448],[708,452],[706,394]]},
 chair('patio-chair-east','庭院右側木椅',
  [[833,434],[868,433],[878,441],[871,449],[838,449],[829,443]],449,
  [[830,386],[874,386],[882,413],[879,453],[830,451],[823,423]],
  {x:895,y:469},{x:850,y:444,heading:6,depth:441}),
];
const q=p=>p.hit??p.solid;
function inside(list,x,y){
 let t=false;
 for(let i=0,j=list.length-1;i<list.length;j=i++){
  const [a,b]=list[i],[c,d]=list[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)t=!t;
 }
 return t;
}
export const patioAt=(x,y)=>patioObjects.find(o=>inside(q(o),x,y));
export const patioSeats=patioObjects.filter(o=>o.action==='patio-sit');
export function patioFootAt(x,y){return patioObjects.find(o=>inside(o.solid,x,y));}
export function nearestPatioSeat(actor,max=76){
 let seat=null,dist=max;
 for(const o of patioSeats){const d=Math.hypot(actor.x-o.approach.x,actor.y-o.approach.y);if(d<dist){seat=o;dist=d;}}
 return seat;
}
function bounds(points){
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const x=Math.min(...xs),y=Math.min(...ys);
 return {x,y,width:Math.max(...xs)-x,height:Math.max(...ys)-y};
}
// The caller can supply a single transparent plate laid out like this area
// or separate generated, pre-cut sprites (artParts), each with explicit
// natural-image source and world destination rectangles.
export function bindPatioArtwork(image,{plate=patioArtBox,source,artParts}={}){
 if(!image)throw TypeError('Expected generated furniture asset');
 const fullSource=source??{x:0,y:0,width:image.naturalWidth??image.width,height:image.naturalHeight??image.height};
 const pieces=patioObjects.map(o=>{
  const specification=artParts?.[o.id];
  if(specification)return {...specification,o};
  const clip=bounds(o.hit),l=Math.max(clip.x,plate.x),r=Math.min(clip.x+clip.width,plate.x+plate.width);
  const t=Math.max(clip.y,plate.y),b=Math.min(clip.y+clip.height,plate.y+plate.height);
  const sx=fullSource.width/plate.width,sy=fullSource.height/plate.height;
  return {o,src:{x:fullSource.x+(l-plate.x)*sx,y:fullSource.y+(t-plate.y)*sy,width:(r-l)*sx,height:(b-t)*sy},dest:{x:l,y:t,width:r-l,height:b-t}};
 });
 const draw=(ctx,p)=>{
  const {src:s,dest:d}=p;if(s.width<=0||s.height<=0||d.width<=0||d.height<=0)return;
  ctx.drawImage(image,s.x,s.y,s.width,s.height,d.x,d.y,d.width,d.height);
 };

 return {
  rect:plate,
  paint(ctx){
   // Small soft contact penumbrae at the feet, not another texture or
   // footprint. Tighter and warmer than the old shadow beneath the bench.
   ctx.save();
   for(const p of pieces){
    const d=p.dest,x=d.x+d.width*.52,y=d.y+d.height-2,r=d.width*.48;
    ctx.save();ctx.translate(x,y);ctx.scale(1,.27);
    const shadow=ctx.createRadialGradient(0,0,1,0,0,r);
    shadow.addColorStop(0,'rgba(55,42,19,.32)');shadow.addColorStop(.65,'rgba(55,42,19,.18)');shadow.addColorStop(1,'rgba(55,42,19,0)');
    ctx.fillStyle=shadow;ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.fill();ctx.restore();
   }
   ctx.restore();
   for(const p of pieces)draw(ctx,p);
  },
  paintProps(ctx){for(const p of pieces)draw(ctx,p);},
  occlude(ctx,actor){
   // The furniture already drawn before actors is painted back only where
   // foreground needs depth occlusion, using the sprite's actual alpha.
   const y=actor.drawDepth??actor.groundY??actor.y;
   for(const p of pieces){
    const d=p.dest;
    if(actor.seatId===p.o.id||y>=p.o.depth||actor.x+84<d.x||actor.x-84>d.x+d.width||y<d.y)continue;
    draw(ctx,p);
   }
  },
 };
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=x=>x*x*(3-2*x);
const SIT=390;
// Physical navigation remains at the outside of the solid footprints. Only
// the visual figure passes over the oak seat during its sit/stand animation.
export function createPatioSeat(){
 let mode=null;
 function go(o,actor,navigation){
  if(mode||o?.action!=='patio-sit')return null;
  const route=navigation.findPath(actor,o.approach);
  if(!Array.isArray(route))return null;
  mode={phase:'approach',o};return route;
 }
 function arrive(now,actor){
  if(mode?.phase!=='approach'||Math.hypot(actor.x-mode.o.approach.x,actor.y-mode.o.approach.y)>2)return false;
  mode.phase='seated';mode.at=now;return true;
 }
 function leave(now){
  if(!mode)return false;
  if(mode.phase==='approach'){mode=null;return false;}
  if(mode.phase==='seated'){
   const u=clamp((now-mode.at)/SIT,0,1);
   mode.phase='standing';mode.at=now;mode.start=u;
  }
  return true;
 }
 function figure(now,actor,reduced=false){
  if(!mode||mode.phase==='approach')return actor;
  const {phase,o,at,start}=mode,t=clamp((now-at)/SIT,0,1);
  const u=phase==='seated'?(reduced?1:t):(reduced?0:start-t);
  if(phase==='standing'&&u<=0){mode=null;return actor;}
  const f=ease(u),seat=u>.65?2:u>.27?1:0;
  return {...actor,x:actor.x+(o.seat.x-actor.x)*f,y:actor.y+(o.seat.y-actor.y)*f,
   groundY:actor.y,drawDepth:actor.y+(o.seat.depth-actor.y)*f,heading:o.seat.heading,seat,seatId:o.id,walking:false};
 }
 return {go,arrive,leave,figure,phase:()=>mode?.phase??null,reset(){mode=null;}};
}
