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
  // Perspective matched at the floor: the latch retreats into the
  // room rather than pitching sharply up and exposing a false floor gap.
  bottom:bottom-(bottom-top)*.32*(1-scale)-depth*2.8
 };
}
export function doorLeafOpacity(opening){
 // Match at the original fully open door before revealing the approved
 // painting. The entire movement before the last few degrees stays solid.
 const q=lohi((opening-.86)/.14,0,1);return 1-q*q*(3-2*q);
}


// The reserved 7px at the latch is physical oak, not an invisible clearance
// line. Project the side grain only when the finished leaf actually turns.
export const exteriorLeafDepth=7;
export function projectExteriorLeafEnd(opening){
 const front=projectDoorEdge(1,opening),angle=Math.max(0,Math.min(1,opening))*Math.PI*.475;
 const thickness=Math.min(exteriorLeafDepth,10.2*Math.sin(angle));
 return {front,back:{x:front.x+thickness,top:front.top+thickness*.18,bottom:front.bottom+thickness*.34}};
}
