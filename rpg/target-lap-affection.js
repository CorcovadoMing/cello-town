// Only selects complete registered dyad slots. No hitbox or actor route.
const pause=6550;
// Ordinary open eyes remain the exact existing heroine and cat artwork.
const strokes=[[12,165],[13,245],[1,390],[2,300],[3,420],[4,515],[5,245]];
export function createLapAffection(){
 let style=null,at=null,interruptedAt=null,seen=false,live=-1;
 const reset=()=>{style=at=interruptedAt=null;seen=false;live=-1;};
 const pose=(raw,kind)=>raw>=12?raw+(kind==='folded'?2:0):raw+(kind==='folded'?6:0);
 return {
  reset,
  sample(now,{phase=null,poseStyle='palms',enabled=false}={}){
   if(!enabled||!Number.isFinite(now)){reset();return null;}
   if(phase==='prep-down'&&live>=0){
    interruptedAt??=now;
    if(now-interruptedAt<83)return {index:pose(5,style),action:'interrupt'};
    live=-1;
    return null;
   }
   if(phase!=='lap'){
    if(phase!=='prep-down')reset();
    return null;
   }
   if(seen)return null;
   style??=poseStyle==='folded'?'folded':'palms';
   at??=now;
   let elapsed=now-at-pause;
   if(elapsed<0)return null;
   for(const [index,hold] of strokes){
    if(elapsed<hold){
     live=index;
     return {index:pose(index,style),action:index===2?'forehead':index===3?'shoulders':index===4?'tail-root':index===5?'release':index===1?'close':index>=12?'closing':'rest-open'};
    }
    elapsed-=hold;
   }
   seen=true;live=-1;
   return null;
  },
 };
}
