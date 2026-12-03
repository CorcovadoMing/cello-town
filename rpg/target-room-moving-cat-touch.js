// The room draws furniture and the player over actors where depth requires
// it. A cat texel only owns input when it still survives that composite.
export function visiblyPaintedCatColor(source,scene){
 if(!source||!scene||source[3]<224||scene[3]<224)return false;
 return Math.abs(source[0]-scene[0])+Math.abs(source[1]-scene[1])+Math.abs(source[2]-scene[2])<=32;
}

// The ordinary body affordance must not swallow adjacent floor; an exact
// painted authored extension can add coverage outside only this region.
export const roomCatOutsideStandingTouch=(point,root,z)=>
 Math.abs(point.x-root.x)>=25*z||point.y>root.y+7*z||point.y<root.y-48*z;
