const descend=[[0,95],[1,160],[2,168],[3,175],[4,185]];
const sleep=[[6,1250],[7,1500],[6,1300]];
const duration=steps=>steps.reduce((n,[,ms])=>n+ms,0);
function select(steps,elapsed){
 for(const [frame,ms] of steps){if(elapsed<ms)return frame;elapsed-=ms;}
 return -1;
}
export function createCatExtendedRest({wait=1800,awake=3500,hold=23500,cooldown=30*60*1000}={}){
 let state='idle',frame=-1,quiet=null,begin=0,allowed=0,out=[];
 function reset(){state='idle';frame=-1;quiet=null;begin=0;out=[];}
 function rise(now){
  out=Array.from({length:Math.max(0,frame)+1},(_,j)=>[Math.max(0,frame)-j,68]);
  state='rise';begin=now;
 }
 return {reset,active:()=>state!=='idle',phase:()=>state,fullBody:()=>state!=='idle',
  sample(now,{seated=false,departing=false,hardReset=false,fullBodySequence=false}={}){
   if(hardReset||!Number.isFinite(now)||!fullBodySequence){reset();return -1;}
   if(state==='idle'){
    if(!seated||departing){quiet=null;return -1;}
    quiet??=now;if(now<allowed||now-quiet<wait)return -1;
    state='descend';begin=now;frame=0;allowed=now+cooldown;
   }
   if(departing&&state!=='rise')rise(now);
   if(state==='descend'){
    const t=now-begin;frame=select(descend,t);
    if(frame>=0)return frame;
    state='rest';begin+=duration(descend);
   }
   if(state==='rest'){
    if(now-begin<awake){frame=5;return frame;}
    if(now-begin<awake+hold){frame=select(sleep,(now-begin-awake)%duration(sleep));return frame;}
    rise(now);
   }
   const pose=select(out,now-begin);
   if(pose<0)reset();
   return pose;
  }
 };
}
