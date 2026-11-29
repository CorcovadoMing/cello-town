// Placement and collision only. There is no fallback drawing: render
// exclusively the approved/generated transparent furniture pixels.
export const patioArtBox={x:1468,y:474,width:168,height:67};
export const generatedPatioParts={
 'patio-chair-west':{src:{x:4,y:4,width:110,height:154},dest:{x:1474,y:481,width:38,height:53}},
 'patio-table':{src:{x:122,y:16,width:147,height:142},dest:{x:1528,y:482,width:54,height:52}},
 'patio-chair-east':{src:{x:277,y:4,width:114,height:154},dest:{x:1593,y:480,width:40,height:54}},
};
const chair=(id,label,solid,depth,hit,approach,seat)=>({id,label,solid,depth,hit,approach,seat,action:'patio-sit',kind:'patio-chair'});
export const patioObjects=[
 chair('patio-chair-west','庭院左側木椅',
  [[1482,515],[1503,513],[1511,522],[1504,532],[1483,532],[1476,525]],532,
  [[1470,488],[1505,486],[1516,514],[1512,534],[1479,535]],{x:1473,y:495},{x:1493,y:524}),
 {id:'patio-table',label:'庭院木桌',kind:'patio-table',depth:531,
  solid:[[1534,510],[1573,509],[1583,521],[1574,530],[1537,531],[1528,522]],
  hit:[[1528,485],[1556,475],[1585,484],[1588,516],[1579,533],[1532,534]]},
 chair('patio-chair-east','庭院右側木椅',
  [[1598,511],[1620,508],[1629,518],[1623,527],[1601,529],[1593,523]],528,
  [[1598,479],[1631,480],[1636,510],[1629,532],[1597,533],[1590,511]],{x:1615,y:485},{x:1611,y:521}),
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
  occlude(ctx,actor){
   // The furniture already drawn before actors is painted back only where
   // foreground needs depth occlusion, using the sprite's actual alpha.
   const y=actor.groundY??actor.y;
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
   groundY:actor.y,seat,seatId:o.id,walking:false};
 }
 return {go,arrive,leave,figure,phase:()=>mode?.phase??null,reset(){mode=null;}};
}
