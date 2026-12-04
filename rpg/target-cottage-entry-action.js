import {projectExteriorLeafEnd} from './target-door-projection.js?v=385-constant-oak-depth';
import {exteriorEntryRoot,exteriorEntryGrip,exteriorEntryGripWorld,exteriorEntryHeading} from './target-exterior-entry-reach.js?v=353-nw-two-palms';
import {outdoorActorScale} from './target-authored-walk.js?v=212-registered-stride';

export const cottageEntryStance=exteriorEntryRoot;
export const cottageEntryPushPoint=exteriorEntryGripWorld;
export const cottageEntryHeading=exteriorEntryHeading;
// She looks back toward the oak, independent of her northward travel.
export const cottageDoorWatchHeading=5;
export function cottageEntryHeadingFor(phase,wide=false){
 if(phase==='twist')return cottageDoorWatchHeading;
 if(phase==='cross'||phase==='arrived')return wide?4:cottageDoorWatchHeading;
 return cottageEntryHeading;
}
export const cottagePass=Object.freeze({x:1284,stepY:438,sillY:394,exitY:381});
export const cottagePushEnd=.36;
export const cottagePassOpen=.695;
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const prepare=760,contact=145,push=1010,align=340,heavyAlign=790,turn=315,cross=820;
export const cottageEntryDuration=prepare+contact+push+align+turn+cross;

export const projectCottagePushPoint=exteriorEntryGrip;
export function cottageEntryGap(opening){
 // Use both physical faces for the oak edge; reserve 2.5 px at the stone.
 return {left:Math.max(...Object.values(projectExteriorLeafEnd(opening)).map(q=>q.x)),right:1323};
}
export function cottageEntryCrossClear(point,opening,footprint={left:-28,right:28}){
 const {left,right}=cottageEntryGap(opening);
 return point.x+footprint.left>=left&&point.x+footprint.right<=right;
}
export function cottageEntryCamera(fraction,reduced=false){
 const progress=reduced?0:ease(fraction),zoom=1+.28*progress;
 // The optical push never lifts a planted boot. Horizontal bias is
 // clamped to the native scene, and rooms retain their existing camera.
 const tx=Math.max(1672*(1-zoom),(1-zoom)*cottageEntryStance.x-93*progress);
 const ty=(1-zoom)*cottageEntryStance.y;
 const start=outdoorActorScale(cottageEntryStance.y),room=1.334;
 return {zoom,tx,ty,heroScale:mix(start,room,progress)/zoom,progress};
}
export function unprojectCottageEntry(point,camera){
 return !camera?point:{x:(point.x-camera.tx)/camera.zoom,y:(point.y-camera.ty)/camera.zoom};
}
export function sampleCottageEntry(elapsed,reduced=false,wide=false,heavyOak=false){
 const weighted=heavyOak&&!reduced;
 const skip=reduced?prepare+contact:0;
 const t=Math.max(0,elapsed)+skip;
 const camera=cottageEntryCamera(t/prepare,reduced);
 const planted={x:cottageEntryStance.x,y:cottageEntryStance.y};
 if(t<prepare)return {phase:'prepare',fraction:clamp(t/prepare),door:0,...planted,camera};
 if(t<prepare+contact)return {phase:'contact',fraction:clamp((t-prepare)/contact),door:0,...planted,camera};
 if(t<prepare+contact+push){
  const f=clamp((t-prepare-contact)/(reduced?1:push));
  if(!reduced)return {phase:'push',fraction:f,door:cottagePushEnd*(weighted?f*f*(1.5-.5*f):ease(f)),...planted,camera};
 }
 const passX=wide?1286:cottagePass.x,doorStop=wide?.72:cottagePassOpen;
 const moving=Math.max(0,reduced?t-prepare-contact:t-prepare-contact-push);
 const alignTime=weighted?heavyAlign:align,alignDoor=wide?.72:cottagePassOpen-.012;
 if(moving<alignTime){
  const f=clamp(moving/alignTime),delta=alignDoor-cottagePushEnd;
  // A heavy leaf carries its contact velocity through release, then settles.
  // Separate the actor's original walking cadence from the slower oak coast.
  const velocity=1.5*cottagePushEnd/push;
  const door=weighted?cottagePushEnd+delta*ease(f)+velocity*alignTime*f*(1-f)*(1-f):mix(cottagePushEnd,alignDoor,ease(f));
  const step=weighted?clamp((moving-(heavyAlign-align))/align):f;
  return {phase:'align',fraction:step,door,x:mix(planted.x,passX,ease(step)),y:mix(planted.y,cottagePass.stepY,ease(step)),camera};
 }
 if(!reduced&&!wide&&moving<alignTime+turn){
  const f=clamp((moving-alignTime)/turn);
  return {phase:'twist',fraction:f,door:mix(cottagePassOpen-.012,cottagePassOpen,ease(f)),x:cottagePass.x,y:cottagePass.stepY,camera};
 }
 const f=clamp((moving-alignTime-(reduced||wide?0:turn))/cross);
 return {phase:f===1?'arrived':'cross',fraction:f,door:doorStop,x:passX,y:mix(cottagePass.stepY,cottagePass.exitY,ease(f)),camera};
}
