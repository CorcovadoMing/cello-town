// Complete existing East wash cels. Real chest contact receives a long
// beat; the shorter second stroke has its own anticipation and settle.
const wash=[[0,112],[1,108],[2,110],[3,115],[4,109],[5,193],[4,100],[3,142],
 [4,115],[5,143],[4,115],[3,108],[2,109],[1,104],[0,115]];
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
    leave={at:now,from:current};start=null;
   }
   if(leave){
    current=leave.from-Math.floor((now-leave.at)/29);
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
