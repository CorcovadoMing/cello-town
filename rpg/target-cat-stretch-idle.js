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

// Alternate which authored gesture leads at the next stop. After a
// naturally completed first action, the other can follow a calm gap even
// without another tap; never chain the same gesture within one stop.
export function createCatStandChoice(gap=650){
 let choice=null,started=false,turn=0,secondAt=Infinity;
 const seen=new Set();
 const leave=()=>{choice=null;started=false;secondAt=Infinity;seen.clear();};
 return {
  reset(){leave();turn=0;},
  sample(eligible,canStretch,canAlert,now=0){
   if(!eligible){leave();return null;}
   if(choice===null&&(seen.size===0||seen.size===1&&now>=secondAt)){
    if(turn%2&&canAlert&&!seen.has('alert'))choice='alert';
    else if(canStretch&&!seen.has('stretch'))choice='stretch';
    else if(canAlert&&!seen.has('alert'))choice='alert';
   }
   return choice;
  },
  begin(){
   if(!started&&choice){turn=choice==='alert'?0:1;started=true;}
  },
  finish(now){
   if(!started||!choice)return;
   seen.add(choice);choice=null;started=false;secondAt=now+gap;
  }
 };
}
