import {doorSection,projectDoorEdge} from './target-door-projection.js';
// The palm braces on a real oak board just below the original ring,
// projected with exactly the same affine panel slices as the oak face.
export const exteriorEntryRoot=Object.freeze({x:1246,y:438});
export const exteriorEntryHeading=3;
export const exteriorEntryPreparedScale=1.0421875;
export const exteriorEntryGripWorld=Object.freeze({x:1300,y:356});
export const exteriorEntryHoldThrough=.36;
export const exteriorEntryPushKeys=Object.freeze([0,.045,.09,.135,.18,.225,.27,.315,.36]);
const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,Number.isFinite(v)?v:0));
export function exteriorEntryGrip(opening){
 const {left,right,top,bottom}=doorSection;
 const slip=clamp(opening/exteriorEntryHoldThrough),blend=slip*slip*(3-2*slip);
 // Her flat palm slides over real grain as the hinged plane turns.
 // This keeps the wrist clear of the cheek without moving the anchored boot.
 const u=(exteriorEntryGripWorld.x-left)/(right-left)+.105*blend,v=(exteriorEntryGripWorld.y-top)/(bottom-top);
 const p=projectDoorEdge(u,clamp(opening));
 return {x:p.x,y:p.top+(p.bottom-p.top)*v};
}
export function exteriorEntryTarget(opening,scale=exteriorEntryPreparedScale,root=exteriorEntryRoot){
 const {x,y}=exteriorEntryGrip(opening);
 return {x:(x-root.x)/scale,y:(y-root.y)/scale};
}
export const exteriorEntryCel=(kind,fraction,opening)=>{
 const f=clamp(fraction);
 if(kind==='contact')return 3;
 if(kind==='prep'||kind==='prepare'||kind==='reach')return Math.min(3,Math.floor(4*f));
 if(kind==='push')return 3+exteriorEntryPushKeys.reduce((best,q,i)=>Math.abs(q-clamp(opening,0,exteriorEntryHoldThrough))<Math.abs(exteriorEntryPushKeys[best]-clamp(opening,0,exteriorEntryHoldThrough))?i:best,0);
 if(kind==='release'||kind==='align')return 12+Math.min(2,Math.floor(3*f));
 if(kind==='twist')return f<.23?19:f<.48?18:f<.73?20:21;
 if(kind==='sidestep')return [21,22,23,24,22,23,24,24][Math.min(7,Math.floor(8*f))];
 if(kind==='squeeze'||kind==='slip'||kind==='cross')return 15+Math.min(2,Math.floor(3*f));
 return -1;
};
