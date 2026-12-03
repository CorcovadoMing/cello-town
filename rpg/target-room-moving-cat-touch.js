// The room draws furniture and the player over actors where depth requires
// it. A cat texel only owns input when it still survives that composite.
export function visiblyPaintedCatColor(source,scene){
 if(!source||!scene||source[3]<224||scene[3]<224)return false;
 return Math.abs(source[0]-scene[0])+Math.abs(source[1]-scene[1])+Math.abs(source[2]-scene[2])<=32;
}
