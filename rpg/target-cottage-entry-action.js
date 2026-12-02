import {doorSection,projectDoorEdge} from './target-door-projection.js?v=089';
import {cottageStep} from './target-cottage-door.js?v=306-redrawn-oak';
import {outdoorActorScale} from './target-authored-walk.js?v=212-registered-stride';

export const cottageEntryStance=cottageStep;
export const cottageEntryPushPoint=Object.freeze({x:1300,y:356});
export const cottageEntryHeading=3;
export const cottagePass=Object.freeze({x:1286,stepY:438,sillY:394,exitY:381});
export const cottagePushEnd=.36;
export const cottagePassOpen=.72;
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const prepare=760,contact=145,push=790,align=425,cross=560;
export const cottageEntryDuration=prepare+contact+push+align+cross;

export function projectCottagePushPoint(opening){
 const u=(cottageEntryPushPoint.x-doorSection.left)/(doorSection.right-doorSection.left);
 const v=(cottageEntryPushPoint.y-doorSection.top)/(doorSection.bottom-doorSection.top);
 const p=projectDoorEdge(u,opening);
 return {x:p.x,y:mix(p.top,p.bottom,v)};
}
export function cottageEntryGap(opening){
 // Reserve 7 px for the thick wood edge and 2.5 px at the actual stone.
 return {left:projectDoorEdge(1,opening).x+7,right:1323};
}
export function cottageEntryCrossClear(point,opening,halfSpan=34){
 const {left,right}=cottageEntryGap(opening);
 return point.x-halfSpan>left&&point.x+halfSpan<right;
}
export function cottageEntryCamera(fraction,reduced=false){
 const progress=reduced?0:ease(fraction),zoom=1+.28*progress;
 // The optical push never lifts a planted boot. Horizontal bias is
 // clamped to the native scene, and rooms retain their existing camera.
 const tx=Math.max(1672*(1-zoom),(1-zoom)*cottageStep.x-93*progress);
 const ty=(1-zoom)*cottageStep.y;
 const start=outdoorActorScale(cottageStep.y),room=1.334;
 return {zoom,tx,ty,heroScale:mix(start,room,progress)/zoom,progress};
}
export function unprojectCottageEntry(point,camera){
 return !camera?point:{x:(point.x-camera.tx)/camera.zoom,y:(point.y-camera.ty)/camera.zoom};
}
export function sampleCottageEntry(elapsed,reduced=false){
 const skip=reduced?prepare+contact:0;
 const t=Math.max(0,elapsed)+skip;
 const camera=cottageEntryCamera(t/prepare,reduced);
 const planted={x:cottageStep.x,y:cottageStep.y};
 if(t<prepare)return {phase:'prepare',fraction:clamp(t/prepare),door:0,...planted,camera};
 if(t<prepare+contact)return {phase:'contact',fraction:clamp((t-prepare)/contact),door:0,...planted,camera};
 if(t<prepare+contact+push){
  const f=clamp((t-prepare-contact)/(reduced?1:push));
  if(!reduced)return {phase:'push',fraction:f,door:cottagePushEnd*ease(f),...planted,camera};
 }
 const moving=Math.max(0,reduced?t-prepare-contact:t-prepare-contact-push);
 if(moving<align){
  const f=clamp(moving/align);
  return {phase:'align',fraction:f,door:mix(cottagePushEnd,cottagePassOpen,ease(f)),x:mix(planted.x,cottagePass.x,ease(f)),y:planted.y,camera};
 }
 const f=clamp((moving-align)/cross);
 return {phase:f===1?'arrived':'cross',fraction:f,door:cottagePassOpen,x:cottagePass.x,y:mix(cottagePass.stepY,cottagePass.exitY,ease(f)),camera};
}
