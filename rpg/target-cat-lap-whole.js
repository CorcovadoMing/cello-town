// Each lap draws a separately painted full feline, never a cropped/warped
// head or replacement paw. Existing world roots own jumps and collisions.
export function fullLapCel(phase,elapsed,style,continuousLanding=false){
 if(!Number.isFinite(elapsed)||elapsed<0||!['palms','folded'].includes(style))return -1;
 const row=style==='folded'?6:0;
 if(phase==='anticipate'&&elapsed>=320)return row;
 if(phase==='hop-up')return elapsed<240?12:13;
 if(phase==='settle'){
  if(elapsed<235)return row+1;
  if(elapsed<545)return row+2;
  return row+3;
 }
 if(phase==='lap')return row+3;
 if(phase==='prep-down'){
  if(elapsed<50)return row+4;
  if(elapsed<91)return row+5;
  if(elapsed<155)return 14;
  return 15;
 }
 if(phase==='hop-down')return elapsed<370?16:continuousLanding?17:15;
 if(phase==='land'){
  if(continuousLanding)return elapsed<82?18:elapsed<177?19:-1;
  if(elapsed<125)return 15;
 }
 return -1;
}

// The final authored weight-transfer cel has already been seen. The cat
// is on the ordinary floor root during its remaining settle timer, so
// her own rise may begin without interrupting any of the cat's art.
export const canRiseWhileLapSettles=(before,now)=>
 before?.phase==='land'&&before.wholeLapCel===19&&
 now?.phase==='land'&&now.wholeLapCel===-1&&!now.airborne;
