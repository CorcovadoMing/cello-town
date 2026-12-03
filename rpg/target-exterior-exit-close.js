export const trailingCut=.66;
export const trailingMaterial=Object.freeze([1.28,.79,.252]);
export const exteriorExitFoot=Object.freeze({settled:1262,y:438});
export const roomTrailingStart=Object.freeze({x:145,y:748});
export const roomTrailingFinish=Object.freeze({x:80,y:748});
export const roomTrailingDuration=1140;
export const exteriorExitDuration=930;
const clamp=t=>Math.max(0,Math.min(1,t));
const smooth=t=>t*t*(3-2*t);
const mix=(a,b,t)=>a+(b-a)*t;
const roomFrame=(stage,f,close,x,cel)=>({stage,f,close,x,y:748,opening:.725*(1-close),cel});
const exteriorFrame=(stage,f,close,cel,heading=4)=>({stage,f,close,x:1262,y:438,opening:.695*(1-close),cel,heading});

export function sampleRoomTrailing(elapsed,{reduced=false}={}){
 const t=Math.max(0,elapsed);
 if(reduced||t>=roomTrailingDuration)return roomFrame('cut',1,trailingCut,80,11);
 if(t<240){const f=clamp(t/240);return roomFrame('approach',f,0,mix(110,145,smooth(f)),-1);}
 if(t<460){const f=clamp((t-240)/220);return roomFrame('reach',f,0,145,Math.min(2,Math.floor(f*3)));}
 const f=smooth(clamp((t-460)/680));
 return roomFrame('pull',f,trailingCut*f,mix(145,80,f),3+Math.round(f*8));
}
export function sampleExteriorExitClose(elapsed,{reduced=false}={}){
 const t=Math.max(0,elapsed);
 if(reduced)return exteriorFrame('done',1,1,13,0);
 if(t>=exteriorExitDuration)return {...exteriorFrame('done',1,1,-1,0),x:1240,y:451};
 if(t<420){const f=smooth(clamp(t/420));return exteriorFrame('pull',f,mix(trailingCut,1,f),Math.round(f*8));}
 if(t<650){const f=clamp((t-420)/230);return exteriorFrame('release',f,1,9+Math.min(2,Math.floor(f*3)));}
 if(t<730)return exteriorFrame('return',clamp((t-650)/80),1,12,6);
 const f=clamp((t-730)/200);
 return {...exteriorFrame('recovery-step',f,1,-1,7),x:mix(1262,1240,smooth(f)),y:mix(438,451,smooth(f))};
}
