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
