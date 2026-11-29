// The generated panel is mapped onto a single hinged sheet. Perspective
// compression changes continuously across the board, rather than sliding it.
export const doorSection=Object.freeze({left:1198.5,top:216,right:1326,bottom:394});
const lohi=(v,a,b)=>Math.min(b,Math.max(a,v));
export function projectDoorEdge(u,opening){
 const p=lohi(opening,0,1),{left,right,top,bottom}=doorSection;
 const angle=p*Math.PI*.475,depth=Math.sin(angle)*u,scale=1/(1+.59*depth);
 return {
  x:left+(right-left)*u*Math.cos(angle)*scale,
  top:top+(bottom-top)*.365*(1-scale)-depth*2.8,
  bottom:bottom-(bottom-top)*.635*(1-scale)-depth*2.8
 };
}
export function doorLeafOpacity(opening){
 // Match at the original fully open door before revealing the approved
 // painting. The entire movement before the last few degrees stays solid.
 const q=lohi((opening-.86)/.14,0,1);return 1-q*q*(3-2*q);
}
