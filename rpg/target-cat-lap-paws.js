export function lapPawStyle(completedPreviousVisits){
 return completedPreviousVisits%2===0?'palms':'folded';
}
export function lapPawPose(style,phase,elapsed){
 if(!['palms','folded'].includes(style)||!Number.isFinite(elapsed)||elapsed<0)return null;
 const offset=style==='palms'?0:3;
 let key=-1;
 if(phase==='settle'&&elapsed>=372)key=elapsed<585?0:1;
 else if(phase==='lap')key=[1,2,1,1][Math.floor(elapsed/680)%4];
 // No change to the later established pivot or airborne exit.
 else if(phase==='prep-down'&&elapsed<48)key=1;
 return key<0?null:{style,cel:offset+key};
}
