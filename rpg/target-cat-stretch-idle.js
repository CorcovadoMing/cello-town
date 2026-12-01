// A stand-alone idle gesture, with no authority over navigation.
export function catStretchTiming(frames){
 const length=frames.reduce((sum,f)=>sum+f.holdMs,0);
 return {length,frame(ms){
  if(!Number.isFinite(ms)||ms<0||ms>=length)return -1;
  for(const [i,f] of frames.entries()){if(ms<f.holdMs)return i;ms-=f.holdMs;}
  return -1;
 }};
}
export function createCatStretchIdle(wait=1350,cooldown=24000){
 let quiet=null,at=null,next=0;
 return {
  reset(){quiet=at=null;next=0;},
  active(){return at!==null;},
  sample(now,eligible,timing){
   if(!eligible||!timing){quiet=null;if(at!==null)next=now+cooldown;at=null;return -1;}
   if(quiet===null)quiet=now;
   if(at===null&&now>=next&&now-quiet>=wait)at=now;
   if(at===null)return -1;
   const frame=timing.frame(now-at);
   if(frame<0){at=null;quiet=null;next=now+cooldown;}
   return frame;
  },
 };
}
