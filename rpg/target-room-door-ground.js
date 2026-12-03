// A single pinned oak prism: all four floor contacts and all texture
// columns rotate in the same two axes before applying room perspective.
export const roomOakHinge=Object.freeze({x:206,y:755});
export const roomOakRun=146,roomOakDepth=30;
const closedFall=96,orthogonalFall=66;
export function projectRoomDoorOak(u,sourceY,opening,z=0){
 const d=roomOakRun*(1-u),angle=opening*Math.PI*.57,cos=Math.cos(angle),sin=Math.sin(angle);
 const x=d*cos+z*sin,depth=d*sin-z*cos,scale=1/(1-.11*depth/roomOakRun);
 const foot=roomOakHinge.y+(x*closedFall/roomOakRun+depth*orthogonalFall/roomOakRun)*scale;
 const sourceFloor=roomOakHinge.y+d*closedFall/roomOakRun;
 return {x:roomOakHinge.x-x*scale,y:foot+((sourceY??242)-sourceFloor)*scale,foot,scale,base:242-sourceFloor};
}
export function roomDoorGroundCorners(opening){
 return [[1,0],[0,0],[0,roomOakDepth],[1,roomOakDepth]].map(([u,z])=>{
  const {x,foot:y}=projectRoomDoorOak(u,null,opening,z);
  return {x,y};
 });
}
export function roomDoorGroundClearance(p,opening){
 const corners=roomDoorGroundCorners(opening);
 let previous=0,inside=true,minimum=Infinity;
 for(let i=0;i<4;i++){
  const a=corners[i],b=corners[(i+1)%4],dx=b.x-a.x,dy=b.y-a.y,x=p.x-a.x,y=p.y-a.y;
  const side=Math.sign(dx*y-dy*x);
  if(previous&&side&&side!==previous)inside=false;
  if(side)previous=side;
  const u=Math.max(0,Math.min(1,(x*dx+y*dy)/(dx*dx+dy*dy)));
  minimum=Math.min(minimum,Math.hypot(x-u*dx,y-u*dy));
 }
 return inside?-minimum:minimum;
}
