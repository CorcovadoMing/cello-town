import {patioStoolTouchHull} from './target-patio-seat-projection.js?v=483-raised-stools';
import {benchTurnHeadings,benchTurnStepMs} from './target-bench.js';
// Placement and collision only. There is no fallback drawing: render
// exclusively the approved/generated transparent furniture pixels.
// The lawn is seen in perspective: bring the setting forward from the
// rear edge, and size it against the actual protagonist's standing frame.
export const patioArtBox={x:647,y:399,width:351,height:133};
export const generatedPatioParts={
 'patio-chair-west':{src:{x:2,y:15,width:118,height:166},dest:{x:659,y:427,width:72,height:99}},
 'patio-table':{src:{x:127,y:9,width:323,height:179},dest:{x:729,y:406,width:193,height:116}},
 'patio-chair-east':{src:{x:454,y:15,width:122,height:166},dest:{x:919,y:427,width:72,height:99}},
};
const chair=(id,label,solid,depth,hit,approach,seat)=>({id,label,solid,depth,hit,approach,seat,action:'patio-sit',kind:'patio-chair'});
export const patioObjects=[
 chair('patio-chair-west','庭院左側木椅',
  [[673,497],[709,495],[727,505],[714,525],[674,525],[662,512]],525,
  [[661,429],[709,427],[728,467],[730,523],[660,526],[658,472]],
  {x:632,y:469},{x:698,y:515,heading:2,depth:509}),
 {id:'patio-table',label:'庭院木桌',kind:'patio-table',depth:524,approach:{x:825,y:554},
  solid:[[745,485],[905,485],[921,500],[911,523],[743,524],[730,509]],
  hit:[[732,407],[907,406],[923,428],[922,517],[731,523],[727,434]]},
 chair('patio-chair-east','庭院右側木椅',
  [[929,498],[970,496],[987,510],[977,525],[931,525],[921,513]],525,
  [[921,427],[969,427],[989,473],[990,524],[917,526],[916,477]],
  {x:981,y:549},{x:955,y:515,heading:6,depth:509}),
];
// One world offset owns every patio component. Original/default 102 stays on
// the authored placement; the isolated preview reuses the same art farther
// back on the open lawn, clear of the dirt paths.
export function shiftPatioLayout(dx,dy){
 const shiftPoly=points=>points?.map(([x,y])=>[x+dx,y+dy]);
 const shiftPoint=point=>point&&{...point,x:point.x+dx,y:point.y+dy};
 const objects=patioObjects.map(o=>{
  const base={...o,solid:shiftPoly(o.solid),hit:shiftPoly(o.hit),depth:o.depth+dy};
  return o.approach?{...base,approach:shiftPoint(o.approach),...(o.seat?{seat:{...shiftPoint(o.seat),depth:o.seat.depth+dy}}:{})}:base;
 });
 return {dx,dy,objects,plate:shiftPoint(patioArtBox)};
}
// Registered to the independently generated preview table. Keep grass around
// and beneath the four posts outside the hit mask, independent of navigation.
const tableWood=[
 ['top and fascia',407,[[117,99],[121,94],[145,71],[156,68],[305,85],[311,89],[308,100],[287,119],[275,125],[251,128],[122,110],[118,107]]],
 ['left front post',411,[[134,107],[153,108],[151,125],[149,150],[149,164],[134,168],[131,163],[133,144]]],
 ['left rear post',390,[[162,105],[185,109],[183,119],[182,141],[175,147],[165,144],[164,128]]],
 ['middle brace',402,[[144,116],[162,113],[179,119],[205,122],[234,128],[257,128],[258,141],[250,143],[220,135],[186,135],[165,130],[147,138]]],
 ['right rear post',402,[[274,117],[291,114],[296,120],[294,141],[293,155],[282,159],[276,151]]],
 ['right front post',422,[[252,119],[277,117],[275,135],[270,149],[270,172],[258,177],[250,173],[251,153]]],
];
export const previewPatioTableWood=Object.freeze(tableWood.map(([id,depth,poly])=>Object.freeze({
 id,depth,hit:Object.freeze(poly.map(([x,y])=>Object.freeze([x+455,y+245]))),
})));
const outdoorPlacement=shiftPatioLayout(-155,-100);
export const previewPatioLayout={...outdoorPlacement,
 // Bench and table artwork share a setup, but the near table posts touch
 // at different projected heights. Keep these contacts preview-only.
 tableContacts:[[.163,-12],[.756,-1]],objects:outdoorPlacement.objects.map(prop=>{
 if(prop.kind==='patio-table')return {...prop,wood:previewPatioTableWood};
 if(prop.kind!=='patio-chair')return prop;
 const west=prop.id.endsWith('west');
 // Arrange both stools on the table's projected long axis, with matching
 // clearance at the ends. Move art, walkable footprint, target, and pose together.
 const dx=west?12:-12,dy=west?-11:12;
 const dest=generatedPatioParts[prop.id].dest;
 const boardAt={...dest,x:dest.x+outdoorPlacement.dx+dx,y:dest.y+outdoorPlacement.dy+dy};
 const relocate=point=>({...point,x:point.x+dx,y:point.y+dy});
 // The new seat is backless: don't trigger the old tall chair silhouette
 // by clicking empty lawn over it. Keep solid feet and approach unchanged.
 return {...prop,artOffset:{x:dx,y:dy},depth:prop.depth+dy,
  solid:prop.solid.map(([x,y])=>[x+dx,y+dy]),approach:relocate(prop.approach),
  seat:{...relocate(prop.seat),depth:prop.seat.depth+dy},
  catPerch:{x:prop.seat.x+dx,y:388+dy},catLaunch:{x:prop.seat.x+dx-16,y:west?365:372},
  bootFloorOffset:8,hit:patioStoolTouchHull(west?'west':'east',boardAt)};
})};
const q=p=>p.hit??p.solid;
function inside(list,x,y){
 let t=false;
 for(let i=0,j=list.length-1;i<list.length;j=i++){
  const [a,b]=list[i],[c,d]=list[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)t=!t;
 }
 return t;
}
export const patioAt=(x,y,objects=patioObjects)=>objects.find(o=>o.wood?o.wood.some(p=>inside(p.hit,x,y)):inside(q(o),x,y));
export const patioSeats=patioObjects.filter(o=>o.action==='patio-sit');
export function patioFootAt(x,y,objects=patioObjects){return objects.find(o=>inside(o.solid,x,y));}
export function nearestPatioSeat(actor,max=76,objects=patioObjects){
 let seat=null,dist=max;
 for(const o of objects){if(o.action!=='patio-sit')continue;const d=Math.hypot(actor.x-o.approach.x,actor.y-o.approach.y);if(d<dist){seat=o;dist=d;}}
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
export function bindPatioArtwork(image,{layout,plate=layout?.plate??patioArtBox,source,artParts}={}){
 if(!image&&!artParts)throw TypeError('Expected generated furniture asset');
 const fullSource=source??(image?{x:0,y:0,width:image.naturalWidth??image.width,height:image.naturalHeight??image.height}:null);
 const pieces=(layout?.objects??patioObjects).map(o=>{
  const specification=artParts?.[o.id];
  if(specification){
   const {dest}=specification;
   return {...specification,o,dest:layout?{...dest,x:dest.x+layout.dx+(o.artOffset?.x??0),y:dest.y+layout.dy+(o.artOffset?.y??0)}:dest};
  }
  if(!fullSource)return null;
  const clip=bounds(o.hit),l=Math.max(clip.x,plate.x),r=Math.min(clip.x+clip.width,plate.x+plate.width);
  const t=Math.max(clip.y,plate.y),b=Math.min(clip.y+clip.height,plate.y+plate.height);
  const sx=fullSource.width/plate.width,sy=fullSource.height/plate.height;
  return {o,src:{x:fullSource.x+(l-plate.x)*sx,y:fullSource.y+(t-plate.y)*sy,width:(r-l)*sx,height:(b-t)*sy},dest:{x:l,y:t,width:r-l,height:b-t}};
 }).filter(Boolean);
 const drawSource=(ctx,p)=>{
  const {src:s,dest:d}=p;if(s.width<=0||s.height<=0||d.width<=0||d.height<=0)return;
  ctx.drawImage(p.image??image,s.x,s.y,s.width,s.height,d.x,d.y,d.width,d.height);
 };
 let tableLip=null;
 function tableLipInk(p,doc){
  const x=574,y=341,w=169,h=35;
  const art=doc.createElement('canvas');art.width=w;art.height=h;
  const q=art.getContext('2d',{willReadFrequently:true});q.translate(-x,-y);drawSource(q,p);
  const raw=q.getImageData(0,0,w,h),out=q.createImageData(w,h);
  let l=w,t=h,right=-1,bottom=-1;
  for(let row=0;row<h;row++)for(let col=0;col<w;col++){
   const i=(row*w+col)*4,[r,g,b,alpha]=raw.data.subarray(i,i+4);
   if(alpha<155||r<64||r-g<6||g-b<9)continue;
   const gx=x+col,gy=y+row,u=(gx-576)/161;
   const edge=348+16*u, v=gy-edge;
   const fall=Math.max(0,Math.min(1,u*15,(1-u)*15));
   const lip=Math.max(0,1-Math.abs(v+1.2)/2.6),face=Math.max(0,1-Math.abs(v-4.4)/6.0);
   // The near-right return is a separate cut face. Limit the warm rim
   // and a shaded rebate to pixels that actually belong to the timber.
   const rightEdge=327+.19*(gx-714), corner=Math.max(0,Math.min(1,(gx-711)/10,(741-gx)/8));
   const taper=Math.max(0,1-Math.abs(gy-rightEdge-18)/5.1)*corner;
   const cut=taper*Math.max(0,Math.sin((gx+gy*.30)*.092)*.24+.76);
   if(!lip&&!face&&!cut)continue;
   const variation=.63+.37*Math.sin(gx*.156+v*.28)**2;
   const returnFace=cut>Math.max(lip,face);
   const ink=returnFace?(gy<rightEdge+18?[232,172,108]:[66,40,25]):lip>=face?[248,194,123]:[65,39,24];
   const a=Math.round(fall*variation*(returnFace?95*cut:(lip>=face?55*lip:89*face))*alpha/255);
   if(!a)continue;
   out.data.set([...ink,a],i);
   l=Math.min(l,col);t=Math.min(t,row);right=Math.max(right,col);bottom=Math.max(bottom,row);
  }
  q.putImageData(out,0,0);
  if(right<l)return {art,x,y};
  const w1=right-l+1,h1=bottom-t+1,compact=doc.createElement('canvas');compact.width=w1;compact.height=h1;
  compact.getContext('2d').drawImage(art,l,t,w1,h1,0,0,w1,h1);
  return {art:compact,x:x+l,y:y+t};
 }
 function draw(ctx,p){
  drawSource(ctx,p);
  const doc=ctx.canvas?.ownerDocument;
  if(doc?.createElement&&layout===previewPatioLayout&&p.o.id==='patio-table'){
   tableLip??=tableLipInk(p,doc);
   ctx.drawImage(tableLip.art,tableLip.x,tableLip.y);
  }
 }
 const depthClips=new WeakMap();
 function foregroundAt(p,y){
  let n=0;for(const f of p.o.wood??[])if(y<f.depth)n++;
  if(!n)return null;
  let clips=depthClips.get(p);
  if(!clips){clips=new Map();depthClips.set(p,clips);}
  if(!clips.has(n)){
   const clip=new Path2D();
   for(const part of p.o.wood){
    if(y>=part.depth)continue;
    for(const [i,[x,py]] of part.hit.entries())i?clip.lineTo(x,py):clip.moveTo(x,py);
    clip.closePath();
   }
   clips.set(n,clip);
  }
  return clips.get(n);
 }

 // Contact gradients are fixed to the furniture. Cache per destination
 // canvas for the ordinary identity-space paint; nonidentity callers keep fresh gradients.
 const contactsFor=new WeakMap();
 return {
  rect:plate,
  paint(ctx){
   // Small soft contact penumbrae at the feet, not another texture or
   // footprint. Tighter and warmer than the old shadow beneath the bench.
   const reusable=ctx.getTransform?.().isIdentity===true;
   let cache=reusable?contactsFor.get(ctx):null;
   if(reusable&&!cache){cache=[];contactsFor.set(ctx,cache);}
   let contactIndex=0;
   ctx.save();
   for(const p of pieces){
    if(layout===previewPatioLayout&&p.o.id==='patio-table'){
     // Ground contacts traced from the four posts' actual art footprints.
     // Far posts cast tighter shadows than the near pair. Baked only into
     // the static backdrop; not included in hit/occlusion geometry.
     for(const [x,y,r,flatten] of [[594,412,15,.42],[629,392,10,.39],[742,404,10,.38],[716,422,15,.42]]){
      ctx.save();ctx.translate(x,y);ctx.scale(1,flatten);
      const foot=ctx.createRadialGradient(0,0,0,0,0,r);
      foot.addColorStop(0,'rgba(37,39,18,.68)');
      foot.addColorStop(.46,'rgba(37,39,18,.40)');
      foot.addColorStop(1,'rgba(37,39,18,0)');
      ctx.fillStyle=foot;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore();
     }
     for(const [x,y,r,flatten] of [[650,399,65,.22],[686,407,49,.25]]){
      ctx.save();ctx.translate(x,y);ctx.scale(1,flatten);
      const board=ctx.createRadialGradient(0,0,0,0,0,r);
      board.addColorStop(0,'rgba(40,46,22,.22)');
      board.addColorStop(.55,'rgba(40,46,22,.12)');
      board.addColorStop(1,'rgba(40,46,22,0)');
      ctx.fillStyle=board;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore();
     }
     continue;
    }
    const d=p.dest,x=d.x+d.width*.52,y=d.y+d.height-2,r=d.width*.48;
    ctx.save();ctx.translate(x,y);ctx.scale(1,.27);
    let shadow=cache?.[contactIndex];
    if(!shadow){
     shadow=ctx.createRadialGradient(0,0,1,0,0,r);
     shadow.addColorStop(0,'rgba(55,42,19,.32)');shadow.addColorStop(.65,'rgba(55,42,19,.18)');shadow.addColorStop(1,'rgba(55,42,19,0)');
     if(cache)cache[contactIndex]=shadow;
    }
    contactIndex++;
    ctx.fillStyle=shadow;ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.fill();ctx.restore();
    // Seat-board penumbra remains diffuse. Anchor the west stool's
    // short darker contact to the two actual post bottoms.
    const table=p.o.id==='patio-table';
    const contacts=p.contacts??(p.o.id==='patio-chair-west'?[[.17,-8],[.78,0]]:table?(layout?.tableContacts??[]):[]);
    for(const [f,dy] of contacts){
     ctx.save();ctx.translate(d.x+d.width*f,y+dy);ctx.scale(1,.41);
     const radius=d.width*(table ? .057 : p.contacts?.length ? .055 : .139);
     let foot=cache?.[contactIndex];
     if(!foot){
      foot=ctx.createRadialGradient(0,0,0,0,0,radius);
      foot.addColorStop(0,'rgba(34,36,16,.60)');foot.addColorStop(.53,'rgba(34,36,16,.36)');foot.addColorStop(1,'rgba(34,36,16,0)');
      if(cache)cache[contactIndex]=foot;
     }
     contactIndex++;
     ctx.fillStyle=foot;ctx.fillRect(-radius,-radius,2*radius,2*radius);ctx.restore();
    }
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
    if(!p.o.wood){draw(ctx,p);continue;}
    const clip=foregroundAt(p,y);
    if(clip){ctx.save();ctx.clip(clip);draw(ctx,p);ctx.restore();}
   }
  },
 };
}
// A fixed desk-chair pose brings boots to the older seat height. Keep
// pelvis/torso fixed to the new stool and ease only the lower cels to its floor.
export function patioBootContact(offset,seatProgress){
 const q=Math.max(0,Math.min(1,(seatProgress-.65)/.35));
 return (offset??0)*q*q*(3-2*q);
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=x=>x*x*(3-2*x);
const SIT=390,EAST_PLANTED=.42;
// Physical navigation remains at the outside of the solid footprints. Only
// the visual figure passes over the oak seat during its sit/stand animation.
export function createPatioSeat({eastAnticipation=()=>false}={}){
 let mode=null;
 function go(o,actor,navigation,now=0){
  if(o?.action!=='patio-sit'||(mode?.phase==='seated'&&mode.o.id===o.id))return null;
  const route=navigation.findPath(actor,o.approach);
  if(!Array.isArray(route))return null;
  // A different chair is a real destination. Prove its route before
  // starting to stand, then retain the intent until both feet are down.
  if(mode?.phase==='seated')leave(now);
  if(mode?.phase==='standing')mode.next=o;
  else mode={phase:'approach',o};
  return route;
 }
 function arrive(now,actor,reduced=false){
  if(mode?.phase!=='approach'||Math.hypot(actor.x-mode.o.approach.x,actor.y-mode.o.approach.y)>2)return false;
  mode.eastArt=!reduced&&mode.o.id==='patio-chair-east'&&eastAnticipation();
  const headings=reduced?[]:benchTurnHeadings(actor.heading,mode.o.seat.heading);
  if(headings.length){mode.phase='turning';mode.at=now;mode.headings=headings;}
  else{mode.phase='seated';mode.at=now;if(Number.isInteger(actor.heading))actor.heading=mode.o.seat.heading;}
  return true;
 }
 function leave(now){
  if(!mode)return false;
  if(mode.phase==='approach'||mode.phase==='turning'){mode=null;return false;}
  if(mode.phase==='seated'){
   const u=clamp((now-mode.at)/SIT,0,1);
   // Before the east-chair weight transfer there is nothing to reverse:
   // both projected feet are still at the approach, so the new tap wins.
   if(mode.eastArt&&u<=EAST_PLANTED){mode=null;return false;}
   mode.phase='standing';mode.at=now;mode.start=u;
  }else if(mode.phase==='standing')mode.next=null;
  return true;
 }
 function figure(now,actor,reduced=false){
  if(!mode||mode.phase==='approach')return actor;
  if(mode.phase==='turning'){
   const i=Math.max(0,Math.floor((now-mode.at)/benchTurnStepMs));
   if(!reduced&&i<mode.headings.length){actor.heading=mode.headings[i];return actor;}
   mode.phase='seated';mode.at=now;actor.heading=mode.o.seat.heading;
  }
  const {phase,o,at,start}=mode,t=clamp((now-at)/SIT,0,1);
  const u=phase==='seated'?(reduced?1:t):(reduced?0:start-t);
  if(phase==='standing'&&u<=0){mode=mode.next?{phase:'approach',o:mode.next}:null;return actor;}
  const east=!reduced&&mode.eastArt;
  const q=east?clamp((u-EAST_PLANTED)/(1-EAST_PLANTED),0,1):u;
  const f=ease(q),seat=q>.65?2:q>.27?1:0;
  const chairAnticipation=east&&u<=EAST_PLANTED?
    u<.05?0:u<.135?1:u<.30?2:u<.39?4:6:null;
  return {...actor,x:actor.x+(o.seat.x-actor.x)*f,y:actor.y+(o.seat.y-actor.y)*f,
   groundY:actor.y,drawDepth:actor.y+(o.seat.depth-actor.y)*f,heading:o.seat.heading,seat,chairAnticipation,seatId:o.id,bootContact:patioBootContact(o.bootFloorOffset,q),walking:false};
 }
 const settledView=now=>mode?.phase==='seated'&&now-mode.at>=SIT?{...mode.o.seat,id:mode.o.id}:null;
 return {go,arrive,leave,figure,settledView,seatedOn:id=>mode?.phase==='seated'&&mode.o.id===id,phase:()=>mode?.phase??null,reset(){mode=null;}};
}
