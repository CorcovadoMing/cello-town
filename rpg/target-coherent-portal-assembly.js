// Renderer and floor consumers share ONE complete physical portal.
export const dimensions=Object.freeze({
 width:1.634,leafDepth:.155,sillTop:0,crownSpring:1.815,crownRise:.607,
 casingRadius:.043,casingWidth:.225,wallDepth:.57,hingeInset:.035,
 angle:68.55*Math.PI/180,
});
export const view=Object.freeze({
 room:{hinge:[206,755],a:{x:-143/1.634,y:95/1.634},b:{x:14.2,y:53.5891784142548},h:-483/1.815},
 garden:{hinge:[1198.5,394],a:{x:127.5/1.634,y:0},b:{x:1.5,y:-12},h:-118/1.815},
});
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
export const leafSpace=(u,h,d,a)=>{
 const s=Math.sin(a),c=Math.cos(a);
 return {u:u*c-d*s,h,d:u*s+d*c};
};
export function project(q,v){
 const m=view[v];
 return {x:m.hinge[0]+m.a.x*q.u+m.b.x*q.d,y:m.hinge[1]+m.a.y*q.u+m.b.y*q.d+m.h*q.h};
}
export function hingePoint(u,h,d,angle,v){return project(leafSpace(u,h,d,angle),v);}
export function oakFloorPolygon(angle,v){
 return [[0,0],[dimensions.width,0],[dimensions.width,dimensions.leafDepth],[0,dimensions.leafDepth]]
  .map(([u,d])=>hingePoint(u,0,d,angle,v));
}
const arch=(a,r=0)=>({u:dimensions.width/2+(dimensions.width/2+r)*Math.cos(a),h:dimensions.crownSpring+(dimensions.crownRise+r)*Math.sin(a)});
const profile=Array.from({length:65},(_,i)=>arch(i*Math.PI/64));
const face=[{u:0,h:0},{u:dimensions.width,h:0},...profile];
const fixed=(x,y,z)=>({u:x,h:y,d:z});
function polygon(vertices,material,id){return {vertices,material,id};}
function volume(points,a,b,side,front,id){
 const near=points.map(({u,h})=>fixed(u,h,a)),far=points.map(({u,h})=>fixed(u,h,b)),faces=[];
 faces.push(polygon(near.slice().reverse(),front,id+'-near'),polygon(far,front,id+'-far'));
 for(let i=0;i<near.length;i++){
  const j=(i+1)%near.length;
  faces.push(polygon([near[i],near[j],far[j],far[i]],side,id+'-depth-'+i));
 }
 return faces;
}
const radius=dimensions.casingRadius;
const staticGeometry=[];
for(const [l,r,label] of [[-dimensions.casingWidth-radius,-radius,'hinge'],[dimensions.width+radius,dimensions.width+radius+dimensions.casingWidth,'latch']]){
 for(let j=0;j<6;j++){
  const y=j*dimensions.crownSpring/6,tip=(j+1)*dimensions.crownSpring/6;
  staticGeometry.push(...volume([{u:l,h:y},{u:r,h:y},{u:r,h:tip},{u:l,h:tip}],
   -.21,.36,'stone-cut','stone-face',label+'-stone-'+j));
 }
}
for(let i=0;i<13;i++){
 const a=i*Math.PI/13,b=(i+1)*Math.PI/13;
 const outer=Array.from({length:9},(_,j)=>arch(a+(b-a)*j/8,radius+dimensions.casingWidth));
 const inner=Array.from({length:9},(_,j)=>arch(b-(b-a)*j/8,radius));
 staticGeometry.push(...volume([...outer,...inner],-.21,.36,'stone-cut','stone-face','arch-'+i));
}
staticGeometry.push(...volume([{u:-radius,h:-.025},{u:dimensions.width+radius,h:-.025},
 {u:dimensions.width+radius,h:0},{u:-radius,h:0}],-.21,.36,'stone-threshold','stone-threshold','sill'));
const slab=volume(face,0,dimensions.leafDepth,'oak-endgrain','oak-board','oak');
const roomSocket=(x,y)=>{
 const u=(x-view.room.hinge[0])/view.room.a.x;
 return {u,h:(y-view.room.hinge[1]-u*view.room.a.y)/view.room.h,d:0};
};
const gardenSocket=(x,y)=>{
 const u=(x-view.garden.hinge[0])/view.garden.a.x;
 return {u,h:(y-view.garden.hinge[1]-u*view.garden.a.y)/view.garden.h,d:dimensions.leafDepth};
};
const ringCenter=roomSocket(110.5,594);
const outerRingCenter=gardenSocket(1301,344);
const pulls=[roomSocket(108,592),roomSocket(113,596)];
const pushes=[roomSocket(148,671),roomSocket(161,695)];
function ironRing(center,id){
 const faces=[],r=.055,outer=.063,depth=id==='interior'?-.014:.014;
 for(let i=0;i<28;i++){
  const phi=[i,i+1].map(k=>k*Math.PI/14);
  const p=(a,d)=>fixed(center.u+d*Math.cos(a),center.h+d*Math.sin(a),center.d+depth);
  faces.push(polygon([p(phi[0],r),p(phi[0],outer),p(phi[1],outer),p(phi[1],r)],'forged-iron',id+'-ring-'+i));
 }
 return faces;
}
slab.push(...ironRing(ringCenter,'interior'),...ironRing(outerRingCenter,'exterior'));
export const motionSockets=Object.freeze({insidePull:pulls,insidePush:pushes});
export function portalSockets(angle,v,key){
 return motionSockets[key]?.map(({u,h,d})=>hingePoint(u,h,d,angle,v))??null;
}
const fixedFaces=new Map(Object.keys(view).map(v=>[v,staticGeometry.map(f=>({...f,vertices:f.vertices.map(p=>project(p,v))}))]));
export function portalFrame(angle,v){
 const a=clamp(angle,0,dimensions.angle);
 const fixed=fixedFaces.get(v);
 const moving=slab.map(f=>({...f,vertices:f.vertices.map(({u,h,d})=>hingePoint(u,h,d,a,v))}));
 const sockets=Object.fromEntries(Object.keys(motionSockets).map(k=>[k,portalSockets(a,v,k)]));
 return {fixed,moving,leafFloor:oakFloorPolygon(a,v),sockets};
}
