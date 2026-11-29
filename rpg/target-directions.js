// Sprite authoring cells follow the camera-facing compass. World +y points down.
export const headings=['south','southeast','east','northeast','north','northwest','west','southwest'];
const mathOrder=[2,1,0,7,6,5,4,3];
export function headingFor(dx,dy,fallback=1){
 if(!Number.isFinite(dx)||!Number.isFinite(dy)||Math.hypot(dx,dy)<1e-5)return fallback;
 return mathOrder[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
}
export function walkingFrame(travel,stride,count){
 if(!Number.isFinite(travel)||!(stride>0)||!(count>0))return 0;
 return Math.floor(Math.max(0,travel)/stride)%count;
}
// This action is anchored in world space; only the authored pose changes.
export function stretchFrame(ms,count=4){
 if(ms<0||ms>=2050||count!==4)return -1;
 return ms<235?0:ms<585?1:ms<1435?2:3;
}

// Each half-step is driven by distance rather than frame count or wall time.
// Between the two authored contacts, the support boot/paw moves backward
// as the body moves forward; the swing foot lifts between contacts.
const walkAxis=[[0,1],[Math.SQRT1_2,Math.SQRT1_2],[1,0],[Math.SQRT1_2,-Math.SQRT1_2],
 [0,-1],[-Math.SQRT1_2,-Math.SQRT1_2],[-1,0],[-Math.SQRT1_2,Math.SQRT1_2]];
export function walkingGait(travel,stride,heading=1,quadruped=false){
 const valid=Number.isFinite(travel)&&Number.isFinite(stride)&&stride>0, steps=valid?Math.max(0,travel)/stride:0;
 const i=Math.floor(steps),progress=steps-i;
 const [dx,dy]=walkAxis[heading]??walkAxis[1];
 const arc=Math.sin(Math.PI*progress);
 return {pose:i%2,progress,dx,dy,bob:-(quadruped?.85:1.5)*arc,
  support:(valid?stride:0)*(.5-progress)*.72,swing:(valid?stride:0)*(progress-.5)*.42,
  swingLift:-(quadruped?3.1:4.6)*arc};
}
