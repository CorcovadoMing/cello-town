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

// Native pixels of advance inside each authored image interval. Contact →
// passing values for E/W come from aligning the same visible sole/paw in
// the PNG; the other values are camera-projected starting points.
// These positions are renderer pacing only, never collision coordinates.
export const walkTraversal=Object.freeze({
 hero:Object.freeze([[12,16,13,16],[8,19,7,19],[26,14,21,14],[14,17,15,17],[12,15,12,15],[9,18,9,18],[26,14,20,14],[9,18,8,18]].map(Object.freeze)),
 cat:Object.freeze([[9,13,9,12],[7,14,7,14],[14,15,8,15],[8,14,10,14],[9,12,8,13],[8,14,8,13],[16,13,6,14],[8,14,8,13]].map(Object.freeze)),
});
export function stableWalkHeading(heading,dx,dy,previous,margin=Math.PI/24){
 const a=Math.atan2(dy,dx),base=[Math.PI*.5,Math.PI*.25,0,-Math.PI*.25,-Math.PI*.5,-Math.PI*.75,Math.PI,Math.PI*.75][previous];
 if(!(Math.hypot(dx,dy)>1e-5)||base===undefined)return heading;
 const distance=Math.abs(Math.atan2(Math.sin(a-base),Math.cos(a-base)));
 return distance<=Math.PI/8+margin?previous:heading;
}
export function outdoorActorScale(y){return Math.max(.82,Math.min(1.17,1+(y-569)*.00065));}
export function advanceAuthoredStride(previous,travel,heading,kind,scale=1){
 const t=Number.isFinite(travel)?travel:0;
 const distance=walkTraversal[kind]?.[heading]??walkTraversal.hero[1];
 let frame=previous?.frame??0, fraction=previous?.fraction??0;
 // Keep the same foot phase when turning. Recomputing travel%cycle for a
 // different direction can skip straight to an unrelated support leg.
 let left=Math.max(0,t-(previous?.travel??t))/Math.max(.72,Number.isFinite(scale)?scale:1);
 left%=distance.reduce((a,b)=>a+b,0);
 for(let i=0;i<=4&&left>1e-8;i++){
  const remainder=distance[frame]*(1-fraction);
  if(left+1e-8<remainder){fraction+=left/distance[frame];break;}
  left-=remainder;frame=(frame+1)%4;fraction=0;
 }
 return {frame,fraction,travel:t};
}
export function frameFromStride(heading,stride,moving){
 const h=Number.isInteger(heading)&&heading>=0&&heading<8?heading:1;
 return moving&&stride?(stride.frame+1)*8+h:h;
}

// Offset the artwork, not the navigation root. The visible support sole
// advances less during a contact cel; the passing cel returns the offset.
// This stays continuous at the cel boundaries and only affects mostly
// horizontal directions, for which the painted contact soles were measured.
export function heroSupportOffset(stride,direction){
 if(!stride||!direction||!Number.isFinite(direction.x)||!Number.isFinite(stride.fraction))return 0;
 const horizontal=Math.max(0,Math.min(1,(Math.abs(direction.x)-.72)/.28))*Math.sign(direction.x);
 const phase=Math.max(0,Math.min(1,stride.fraction));
 return 3.5*horizontal*(stride.frame%2?2*phase-1:1-2*phase);
}

// Cat contact poses have much shorter paw spans than the hero's sole.
// Keep the artwork nearer the same planted paw during the two contact
// cels; only E/W are calibrated. Navigation and the authored atlas stay put.
export function catSupportOffset(stride,heading){
 if(!stride||!Number.isFinite(stride.fraction)||(heading!==2&&heading!==6))return 0;
 const phase=Math.max(0,Math.min(1,stride.fraction));
 const gain=heading===2?1.70:-1.45;
 return gain*(stride.frame%2?2*phase-1:1-2*phase);
}

// The sole correction is a visual translation, not a change in collision
// position. At start/stop or a heading change, keep the last visible
// translation on the first frame and return smoothly to the new target.
// Normal movement within each heading still uses exactly the authored pose.
export function settleAuthoredSupport(previous,{now,desired=0,moving=false,heading,snap=false}){
 const next={now,moving,heading,from:desired,since:now,offset:desired};
 if(snap||!previous)return next;
 const transition=previous.moving!==moving||(moving&&previous.heading!==heading);
 const since=transition?now:previous.since;
 const from=transition?previous.offset:previous.from;
 const u=Math.min(1,Math.max(0,(now-since)/100));
 return {...next,since,from,offset:desired+(from-desired)*(1-u*u*(3-2*u))};
}

// Eight distinct cels per direction: both legs perform contact, load,
// pass and release for identical travel. Keep the existing scene speed;
// only animation timing and pose are replaced. The two half-cycles use
// the same projection-dependent length.
export const heroEightPhaseCycle=Object.freeze([56,53,75,64,56,64,75,53]);
export function advanceBalancedHeroStride(previous,travel,heading,scale=1){
 const t=Number.isFinite(travel)?travel:0;
 const perFrame=(heroEightPhaseCycle[heading]??heroEightPhaseCycle[1])/8;
 let phase=(previous?.frame??0)+(previous?.fraction??0);
 phase=(phase+Math.max(0,t-(previous?.travel??t))/(Math.max(.72,Number.isFinite(scale)?scale:1)*perFrame))%8;
 const frame=Math.min(7,Math.floor(phase+1e-9));
 return {frame,fraction:Math.max(0,phase-frame),travel:t};
}
export function balancedHeroSupport(stride,dx){
 if(!stride||!Number.isFinite(dx))return 0;
 const phase=((stride.frame%4)+stride.fraction)/4;
 return Math.max(-1,Math.min(1,dx))*3.0*Math.cos(2*Math.PI*phase);
}

// Outdoor locomotion keeps the existing walk movement speed. Both modes
// separate cadence from movement speed using atlas-specific stride distance.
// The shared phase representation preserves left/right support when turning
// or switching mode without resetting the accumulated navigation distance.
export const heroLocomotionSpeed=Object.freeze({walk:185,run:240});
export const heroLocomotionCycles=Object.freeze({
 walk:Object.freeze([96,96,108,100,96,100,108,96]),
 run:Object.freeze([124,126,137,130,124,130,137,126]),
});
export function advanceHeroLocomotion(previous,travel,heading,scale=1,mode='walk'){
 const distance=heroLocomotionCycles[mode==='run'?'run':'walk'];
 const t=Number.isFinite(travel)?travel:0;
 const perFrame=(distance[heading]??distance[1])/8;
 const last=previous?(previous.frame+previous.fraction):0;
 const advance=Math.max(0,t-(previous?.travel??t))/(Math.max(.72,Number.isFinite(scale)?scale:1)*perFrame);
 const phase=(last+advance)%8, frame=Math.min(7,Math.floor(phase+1e-9));
 return {frame,fraction:Math.max(0,phase-frame),travel:t};
}
export function heroLocomotionSupport(stride,dx,mode='walk'){
 if(!stride||!Number.isFinite(dx))return 0;
 const phase=((stride.frame%4)+stride.fraction)/4;
 const strength=mode==='run'?3.1:4.4;
 return Math.max(-1,Math.min(1,dx))*strength*Math.cos(2*Math.PI*phase);
}

// Rendered pelvis/atlas lift for the run's push/flight, in atlas-space
// pixels. Footprint, collision and ground shadow stay on the world plane.
const runFlight=Object.freeze([0,0,1,7]);
export function heroRunLift(stride){
 if(!stride)return 0;
 const frame=((stride.frame??0)%4+4)%4;
 const t=Math.max(0,Math.min(1,stride.fraction??0));
 const eased=t*t*(3-2*t);
 return runFlight[frame]+(runFlight[(frame+1)%4]-runFlight[frame])*eased;
}
