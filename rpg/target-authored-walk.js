// The PNG atlas is row-major: standing (8 headings), then four original
// walking rows in contact / passing / opposite contact / passing order.
// Travel rather than frame time makes playback match the movement speed.
export const authoredHeadings=8;
export const authoredWalkFrames=4;
export function authoredPoseIndex(heading,travel,cycleDistance,walking=true){
 const h=Number.isInteger(heading)&&heading>=0&&heading<authoredHeadings?heading:1;
 if(!walking||!Number.isFinite(travel)||!(cycleDistance>0))return h;
 const phase=Math.floor(Math.max(0,travel)/cycleDistance*authoredWalkFrames)%authoredWalkFrames;
 return (phase+1)*authoredHeadings+h;
}
