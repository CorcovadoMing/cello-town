// Complete existing East wash cels. Real chest contact receives a long
// beat; the shorter second stroke has its own anticipation and settle.
const wash=[[0,112],[1,108],[2,110],[3,115],[4,109],[5,193],[4,100],[3,142],
 [4,115],[5,143],[4,115],[3,108],[2,109],[1,104],[0,115]];
// Clear the head and shoulder first, speed up through upright and hold the
// neutral body very briefly before the locomotion sampler takes over.
const releaseHold=[22,28,34,38,42,46];
const maxReleaseMs=270;
function find(seq,age){
 for(const [cel,hold] of seq){if(age<hold)return cel;age-=hold;}
 return -1;
}
export function createRoomCatEastWash({quiet=2300,cooldown=30*60*1000}={}){
 let since=null,start=null,leave=null,current=-1,next=0;
 const reset=()=>{since=start=leave=null;current=-1;};
 const pose=(i,phase)=>({atlas:'eastWash',cel:i,phase,key:'east-wash:'+phase+':'+i});
 return {reset,
  sample(now,{eligible=false,departing=false,hardReset=false}={}){
   if(hardReset||!Number.isFinite(now)){reset();return null;}
   if(start!==null&&(departing||!eligible)){
    if(current<=0){reset();return null;}
    leave={at:now,next:now+releaseHold[current]};start=null;
   }
   if(leave){
    if(now-leave.at>=maxReleaseMs){reset();return null;}
    // Returning the last drawn rather than elapsed cel avoids jumping over an
    // authored shoulder position if one callback is delayed.
    if(now>=leave.next){--current;leave.next=now+(releaseHold[current]??0);}
    if(current>=0)return pose(current,'release');
    reset();return null;
   }
   if(!eligible||departing||now<next&&start===null){since=null;return null;}
   since??=now;
   if(start===null){
    if(now-since<quiet)return null;
    start=now;next=now+cooldown;
   }
   current=find(wash,now-start);
   if(current<0){reset();return null;}
   return pose(current,'action');
  }
 };
}
