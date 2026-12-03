// The generated panel is mapped onto a single hinged sheet. Perspective
// compression changes continuously across the board, rather than sliding it.
export const doorSection=Object.freeze({left:1198.5,top:216,right:1326,bottom:394});
const lohi=(v,a,b)=>Math.min(b,Math.max(a,v));
// Keep the registered front face, including both existing palm sockets.
// A second parallel oak face has one constant 10.65-unit depth before
// rotation. Both faces use the same camera calibration, not an added
// horizontal screen-space strip. The axes share a single pinned hinge.
export const exteriorLeafDepth=10.65;
export function projectExteriorOakColumn(u,opening,through=0){
 const p=lohi(opening,0,1),{left,right,top,bottom}=doorSection,run=right-left;
 const angle=p*Math.PI*.475;
 const c=Math.cos(angle),s=Math.sin(angle);
 const depth=s*u-through*c/run,scale=1/(1+.59*depth);
 return {
  x:left+(run*u*c+through*s)*scale,
  top:top+(bottom-top)*.365*(1-scale)-depth*2.8,
  bottom:bottom-(bottom-top)*.32*(1-scale)-depth*2.8
 };
}
export const projectDoorEdge=(u,opening)=>projectExteriorOakColumn(u,opening);
export function projectExteriorOakPoint(u,v,opening,through=0){
 const column=projectExteriorOakColumn(u,opening,through);
 return {x:column.x,y:column.top+(column.bottom-column.top)*v};
}

// Register moving vertical columns to the existing closed arch without
// substituting a different outline or cutting across it with the fixed
// doorway each time the oak turns.
export function exteriorOakTop(u){
 const {left,top,right,bottom}=doorSection,x=left+(right-left)*lohi(u,0,1);
 const paths=x<=1256?[[1198.5,276],[1198.5,243],[1225,219],[1256,219]]:
  [[1256,219],[1290,219],[1318,243],[1324.5,271]];
 const interp=(t,k)=>{const a=1-t;return a*a*a*paths[0][k]+3*a*a*t*paths[1][k]+3*a*t*t*paths[2][k]+t*t*t*paths[3][k];};
 let a=0,b=1;for(let i=0;i<18;i++){const m=(a+b)/2;if(interp(m,0)<x)a=m;else b=m;}
 return (interp((a+b)/2,1)-top)/(bottom-top);
}

export function doorLeafOpacity(opening){
 // Match at the original fully open door before revealing the approved
 // painting. The entire movement before the last few degrees stays solid.
 const q=lohi((opening-.86)/.14,0,1);return 1-q*q*(3-2*q);
}


// The far face is present even while closed, but the stone masks it
// then. The aperture and collision both reserve its genuinely projected tip.
export function projectExteriorLeafEnd(opening){
 return {front:projectExteriorOakColumn(1,opening),
  back:projectExteriorOakColumn(1,opening,exteriorLeafDepth)};
}
