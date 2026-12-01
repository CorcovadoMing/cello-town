// Optional outdoor action. Rendering has its own clock and does not mutate
// position, heading, path, focus, or touch state.
export const strapHeading=1;
export const strapHoldMs=Object.freeze([150,180,210,260,180,155]);
export const strapDuration=strapHoldMs.reduce((a,b)=>a+b,0);
export function strapFrameAt(elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0||elapsed>=strapDuration)return -1;
 for(let c=0;c<strapHoldMs.length;c++){
  if(elapsed<strapHoldMs[c])return c;
  elapsed-=strapHoldMs[c];
 }
 return -1;
}
export function createHeroStrapIdle({delay=3950,cooldown=14000,maxTick=800}={}){
 let started=null,last=null,due=0;
 const reset=()=>{started=last=null;due=0;};
 return {reset,
  sample(now,{eligible=false,heading=null}={}){
   if(!eligible||heading!==strapHeading||!Number.isFinite(now)){reset();return null;}
   if(last===null||now<last||now-last>maxTick){started=null;due=now+delay;}
   last=now;
   if(started===null&&now>=due)started=now;
   if(started===null)return null;
   const frame=strapFrameAt(now-started);
   if(frame<0){started=null;due=now+cooldown;return null;}
   return {key:'strap:'+frame,action:'strap',frame};
  }
 };
}
