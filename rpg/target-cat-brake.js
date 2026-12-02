// On the original side-profile cels, 1/3 are lifted passing poses and
// 2/0 are the following opposite/near planted contacts, respectively.
// No extra navigation step, no reset of distance-stride phase.
export const catBrakeMs=78;
export function catBrakePose(stride,heading){
 if((heading!==2&&heading!==6)||(stride?.frame!==1&&stride?.frame!==3))return null;
 return {frame:(stride.frame+1)%4,fraction:0,travel:stride.travel};
}
