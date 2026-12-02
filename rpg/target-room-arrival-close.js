// Exterior angle is .475π*p, interior angle is .57π*p. The hinge
// changes screen sides after crossing the wall, but the physical angle
// away from closed is invariant. Never copy either normalized percentage.
export const arrivalRoomStance=Object.freeze({x:220,y:790});
export const arrivalDoorHeading=6;
export const arrivalRoomHeading=1;
export const arrivalWoodPoint=Object.freeze({x:148,y:671});
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=v=>{const p=clamp(v);return p*p*(3-2*p);};
export const arrivalOpeningFor=outside=>clamp(outside*.475/.57);
export function sampleRoomArrivalClose(elapsed,opening,reduced=false){
 const t=Math.max(0,elapsed),phases=reduced
  ?[['arrive',25],['push',205]]
  :[['arrive',140],['turn',160],['reach',340],['contact',145],['push',1110],['release',320],['faceRoom',265]];
 let ms=t;
 for(const [phase,duration] of phases){
  if(ms<duration){
   const fraction=ms/duration;
   return {phase,fraction,progress:phase==='push'?opening*(1-ease(fraction)):phase==='release'||phase==='faceRoom'?0:opening};
  }
  ms-=duration;
 }
 return {phase:'done',fraction:1,progress:0};
}
