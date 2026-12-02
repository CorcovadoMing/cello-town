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

// Manual motion starts immediately. The cat alone keeps its supporting
// paws planted while the native weight and shoulders return to standing.
export function createCatStretchReturn(){
 let plan=null,index=0,at=0;
 const reset=()=>{plan=null;index=0;at=0;};
 return {reset,sample(now,{from=-1,requested=false,snap=false}={}){
  if(snap||!Number.isFinite(now)){reset();return -1;}
  if(!plan){
   if(!requested||!Number.isInteger(from)||from<2||from>11)return -1;
   const cels=from<=5?Array.from({length:from+1},(_,i)=>from-i):
    [...(from<8?[from]:[]),...Array.from({length:13-Math.max(8,from)},(_,i)=>Math.max(8,from)+i)];
   // The intermediate loading cels have not reached the deep hold.
   // Retrace those contacts instead of pushing the chest farther down
   // after the heroine has started away.
   plan=cels.map((cel,i)=>[cel,from===4||from===5?36:i===0?38:cel===12||cel===0?40:56]);
   index=0;at=now;
  }
  if(now-at>=plan[index][1]){
   if(++index===plan.length){reset();return -1;}
   at=now; // one displayed recovery cel per available frame
  }
  return plan[index][0];
 }};
}

// A manual cue can start between RAF ticks. Draw a fixed standing pivot
// toward the one authored stretch direction before changing poses.
export function manualCatStretchPose(now,at,heading,timing){
 const elapsed=Math.max(0,now-at),d=(1-heading+8)%8,n=Math.min(d,8-d),step=d<=4?1:-1;
 const turnMs=n*64;
 if(elapsed<turnMs)return {heading:(heading+Math.floor(elapsed/64)*step+8)%8,cel:-1,finished:false};
 const cel=timing.frame(elapsed-turnMs);
 return {heading:1,cel,finished:cel<0};
}


// The strongly turned alert poses need their original unwind before the
// paws start a new route. This sampler never owns the player's route.
export function createCatAlertReturn(){
 let cel=-1,at=0;
 const reset=()=>{cel=-1;at=0;};
 return {reset,sample(now,{from=-1,requested=false,snap=false}={}){
  if(snap||!Number.isFinite(now)){reset();return -1;}
  if(cel<0){
   if(!requested||from<7||from>10)return -1;
   cel=10;at=now;
  }else if(now-at>=(cel===10?55:cel===11?50:36)){
   if(cel===12){reset();return -1;}
   cel++;at=now;
  }
  return cel;
 }};
}

// Review visibility at the original deep stretch: forehead, muzzle and
// planted front paw in root-local native pixels. Never move or reorder actors.
export const stretchReadPoints=Object.freeze([[22,-24],[26,-16],[18,-4]].map(Object.freeze));
export function readableStandingStretch(cat,scale,foremostOpaque){
 let obscured=0;
 for(const [dx,dy] of stretchReadPoints)
  if(foremostOpaque({x:cat.x+dx*scale,y:cat.y+dy*scale})&&++obscured>=2)return false;
 return true;
}
