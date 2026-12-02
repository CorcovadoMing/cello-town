// Actor source pose sampler only. The hinge/collision controller owns room
// position, navigation, transition and the moving wood, not this artwork.
export const exitReachStance=Object.freeze({x:176,y:785});
export const exitRingGrip=Object.freeze({x:108,y:592});
export const exitReachScale=y=>Math.max(.9,Math.min(1.63,1.17+(y-650)*.00123));
export function projectExitRing(progress){
 const u=(exitRingGrip.x-60)/146,d=1-u,angle=progress*Math.PI*.57;
 const cos=Math.cos(angle),sin=Math.sin(angle),z=1/(1-.11*d*sin);
 return {x:206-146*d*cos*z,y:755+(d*(96*cos+66*sin)+exitRingGrip.y-755-d*96)*z};
}
export const gripOpenings=Object.freeze([0,.055,.11,.165,.22,.275,.33,.385,.44,.475,.5]);
const schedule=Object.freeze({
 reach:[[0,.12],[1,.33],[2,.63],[3,.82],[4,1.01]],
 lower:[[15,.22],[16,.44],[17,.72],[18,1.01]],
});
const smooth=(q)=>q*q*(3-2*q);
export function roomExitReachCel(kind,normalized,opening){
 if(!Number.isFinite(normalized))return -1;
 const q=Math.max(0,Math.min(1,normalized));
 if(kind==='pull'){
  const p=Number.isFinite(opening)?opening:.5*smooth(q);
  let closest=0;
  for(let i=1;i<gripOpenings.length;i++)if(Math.abs(gripOpenings[i]-p)<Math.abs(gripOpenings[closest]-p))closest=i;
  return 4+closest;
 }
 return schedule[kind]?.find(([,end])=>q<end)?.[0]??-1;
}
export function doorReachTarget(progress,stance=exitReachStance){
 const ring=projectExitRing(progress),scale=exitReachScale(stance.y);
 return {x:(ring.x-stance.x)/scale,y:(ring.y-stance.y)/scale};
}
