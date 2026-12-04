const fold=[[0,90],[1,150],[2,160],[3,165],[4,175],[5,175]];
const dozeBeat=[[21,115],[22,145],[23,1370],[22,145],[21,115],[5,70]];
const breathing=[[5,550],[6,245],[7,230],[8,680],[7,255],[9,310],[6,280],[5,490]];
// Between lifting the forefoot and planting both, reuse the same native
// partial wrist fold in reverse. It keeps the eye and planted foot sharp.
const rise=[[10,61],[11,41],[3,52],[12,60],[13,63],[14,31],
 [17,61],[18,57],[19,56],[20,45],[15,45],[16,43]];
const authoredRise=[[10,125],[11,105],[12,110],[16,125]];
const authoredShortRise=authoredRise.map(([i,hold])=>[i,Math.round(hold*.72)]);
const shortRise=rise.map(([i,hold])=>[i,Math.round(hold*.72)]);
const upright=shortRise.slice(shortRise.findIndex(([cel])=>cel===14));
const total=sequence=>sequence.reduce((t,[,ms])=>t+ms,0);
function cue(sequence,time){
 for(const [frame,hold] of sequence){if(time<hold)return frame;time-=hold;}
 return -1;
}
export function createCatLoafIdle({wait=1800,cooldown=65000,rest=11200,fullBodyExtraHold=4800,seed=0x5e1a39}={}){
 let phase='idle',quiet=null,at=0,available=0,frame=-1,exit=rise,wakeAt=0,dozed=false,authored=false,state=seed>>>0;
 function reset(){phase='idle';quiet=null;at=available=0;frame=-1;exit=rise;dozed=false;}
 return {
  reset,active:()=>phase!=='idle',phase:()=>phase,fullBody:()=>phase!=='idle'&&authored,
  sample(now,{seated=false,departing=false,hardReset=false,hasDoze=false,fullBodySequence=false}={}){
   if(hardReset||!Number.isFinite(now)){reset();return -1;}
   if(phase==='idle'){
    if(!seated||departing){quiet=null;return -1;}
    quiet??=now;
    if(now<available||now-quiet<wait)return -1;
    phase='fold';at=now;frame=0;authored=fullBodySequence;
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    wakeAt=now+total(fold)+rest+(authored?fullBodyExtraHold:0)+(state%1800);
   }
   if(departing&&phase==='doze'){
    // Close the current head arc before unfolding the legs. Never
    // restart the doze if the player retargets during this short lift.
    exit=frame>=21?Array.from({length:frame-20},(_,i)=>[frame-i,40]).concat([[5,30]]):[[5,30]];
    phase='doze-wake';at=now;
   }
   if(phase==='doze-wake'){
    frame=cue(exit,now-at);
    if(frame>=0)return frame;
    phase='rise';exit=shortRise;at=now;
   }
   if(departing&&phase!=='rise'){
    // React to the *current* weight pose; do not teleport from a partial
    // tuck to chest-down, or reverse the entire breathing cycle to stand.
    const early=frame<4;
    exit=authored?(early?[...fold.slice(0,Math.max(0,frame)).reverse().map(([i])=>[i,65]),[16,80]]:authoredShortRise):early?[...fold.slice(1,Math.max(1,frame)).reverse().map(([i])=>[i,55]),...upright]:shortRise;
    phase='rise';at=now;
   }
   if(phase==='fold'){
    frame=cue(fold,now-at);
    if(frame>=0)return frame;
    phase='rest';at+=total(fold);
   }
   if(phase==='rest'&&hasDoze&&!dozed&&now<wakeAt&&now-at>=2*total(breathing)){
    dozed=true;phase='doze';at+=2*total(breathing);
   }
   if(phase==='doze'){
    frame=cue(dozeBeat,now-at);
    if(frame>=0)return frame;
    phase='rest';at+=total(dozeBeat);
   }
   if(phase==='rest'){
    if(now<wakeAt){frame=cue(breathing,(now-at)%total(breathing));return frame;}
    phase='rise';exit=authored?authoredRise:rise;at=now;
   }
   frame=cue(exit,now-at);
   if(frame<0){reset();available=now+cooldown;}
   return frame;
  },
 };
}
