// Native piano-room points. Motion is tied to the real door and floor,
// not to screen or device size.
export const exitReachRoot=Object.freeze({x:176,y:785});
export const exitReachHeading=5;
export const exitPullTo=.50;
// Hold a narrower angle that still leaves the 18 px
// crossing envelope clear, including the oak edge and both jambs.
export const exitCrossAt=.725;
export const exitReleaseRoot=Object.freeze({x:188,y:815});
export const exitDetour=Object.freeze([{x:163,y:871},{x:110,y:872},{x:110,y:749}].map(Object.freeze));
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>x*x*(3-2*x);
export const exitPullMs=980;
const durations={reach:390,pull:exitPullMs,lower:330};
// A short backed step happens while the hand carries load and the latch
// moves. Keep the tail of the existing release route and actual opening.
export function exitPullFootRoot(progress){
 const u=ease(clamp((progress-.115)/(.5-.115)));
 return {x:exitReachRoot.x+13*u,y:exitReachRoot.y+11*u};
}
export function roomExitDoorClock(phase,elapsed,reduced=false){
 const fraction=durationFraction(phase,elapsed,reduced);
 const eased=ease(fraction);
 return {
  fraction,
  // The heavy slab carries its momentum only while she lowers her arm.
  // Both subsequent walking legs start at and keep the same held angle.
  progress:phase==='pull'?exitPullTo*eased:phase==='lower'?exitPullTo+(exitCrossAt-exitPullTo)*eased:
   phase==='step'||phase==='cross'?exitCrossAt:0,
 };
}
function durationFraction(phase,elapsed,reduced){
 const duration=durations[phase]??0;
 return reduced?1:duration?clamp(elapsed/duration):0;
}
// The projected latch edge on the floor includes the actual 2× oak
// thickness, not just the near image face.
export function exitDoorFloorEdge(opening){
 const angle=opening*Math.PI*.57,c=Math.cos(angle),s=Math.sin(angle);
 const scale=1/(1-.11*(s+30/146*c));
 return {hinge:{x:206,y:755},latch:{x:206-(146*c+30*s)*scale,y:755+(96*c+66*s+30*(-.48*s+.39*c))*scale}};
}
export function exitDoorClearance(point,opening){
 const {hinge:a,latch:b}=exitDoorFloorEdge(opening);
 const dx=b.x-a.x,dy=b.y-a.y;
 const u=clamp(((point.x-a.x)*dx+(point.y-a.y)*dy)/(dx*dx+dy*dy));
 return Math.hypot(point.x-a.x-u*dx,point.y-a.y-u*dy);
}
export const exitClearOfDoor=(point,opening,radius=10)=>exitDoorClearance(point,opening)>=radius;
