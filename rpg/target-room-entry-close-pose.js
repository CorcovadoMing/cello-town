// Phase clock and door angle are supplied by the actual room controller.
// Pose 0 and final release are exact original west body/case, not alternate idle.
export const roomEntryCloseKeys=Object.freeze([0,.03,.06,.09,.12,.15,.18,.21,.24,.27,.30,.33,.36,.39,.42,.45,.48,.51,.54,.57,.60]);
const clamp=(value,max=1)=>Math.max(0,Math.min(max,Number.isFinite(value)?value:0));
export function roomEntryCloseCel(phase,fraction,opening){
 const f=clamp(fraction);
 if(phase==='reach')return f<.25?0:f<.56?1:f<.87?2:3;
 if(phase==='contact'||phase==='push')return 4+roomEntryCloseKeys.reduce((best,p,i)=>Math.abs(p-clamp(opening,.6))<Math.abs(roomEntryCloseKeys[best]-clamp(opening,.6))?i:best,0);
 if(phase==='release')return 25+Math.min(3,Math.floor(f*4));
 return -1;
}
