// Seated action scheduler. A request to leave stops the grooming and plays
// a planted recovery before normal navigation is allowed to advance.
const waitForRepeat=8400;
// The authored wet, cheek and over-ear contact poses. Approach, suspended
// breathing, lowering and grounded release cels never spend the cadence,
// even when a slow frame skipped all earlier contact on the same timeline.
const washContacts=new Set([7,9,10,21,22,28,29]);
const recovery=[[15,90],[16,95],[17,75],[18,115],[19,95],[20,70]];
// One cat carries visible face-wash history across indoor/outdoor venue changes.
export const catFaceWashCadenceMs=30*60*1000;
export function createCatFaceWashCadence(){
 let last=-Infinity;
 return {ready:now=>Number.isFinite(now)&&now-last>=catFaceWashCadenceMs,
  sawContact(now){if(Number.isFinite(now))last=Math.max(now,last);}};
}
export function createCatGroomIdle(seed=0xb87c28,cadence=createCatFaceWashCadence()){
 let idleSince=null,next=0,started=null,state=seed>>>0,phase='idle',at=0,sequence=recovery,cel=-1,sawWash=false,nextEarBridge=null;
 const vary=(base,range)=>{
  state=(Math.imul(state,1664525)+1013904223)>>>0;
  return base+state/4294967296*range;
 };
 const reset=()=>{idleSince=started=null;next=0;phase='idle';cel=-1;sawWash=false;nextEarBridge=null;};
 function leave(now){
  const latest=cel;
  if(latest<=0){reset();return;}
  // If a stroke is interrupted, retain the exact current cel briefly, then
  // fold the paw down. Seated cats with both paws down can rise directly.
  const highEar=latest>=25&&latest<=31;
  const raised=latest>=4&&latest<=12||latest>=21&&latest<=24||latest===32||latest>=35&&latest<=38;
  sequence=highEar?[[latest,45],[32,105],[33,90],...recovery.slice(2)]:
    raised?[[latest,55],...recovery]:
    latest===1||latest===2?recovery.slice(3):recovery.slice(2);
  nextEarBridge=highEar?1:null;
  at=now;phase='recover';
 }
 return {
  reset,canStart:cadence.ready,active:()=>phase!=='idle',seated:()=>phase==='seated',
  handOffSeated(now){
   if(phase!=='seated')return false;
   reset();next=now+waitForRepeat;return true;
  },
  sample(now,{eligible,heading,departure=false,hardReset=false},frame){
   if(hardReset||!Number.isFinite(now)||typeof frame!=='function'){reset();return -1;}
   if(phase!=='idle'&&phase!=='recover'&&(departure||heading!==1))leave(now);
   if(phase==='recover'){
    let elapsed=now-at,offset=0;
    for(let i=0;i<sequence.length;i++){
     const [index,hold]=sequence[i];
     if(i===nextEarBridge){
      // These two full poses move the raised paw down and plant it.
      // Only reschedule when a missed display would skip a pose. The
      // heroine's new route is independent of this cat-only recovery.
      if(elapsed>=hold){at=now-offset;elapsed=0;}
      nextEarBridge=i===1?2:null;
     }
     if(elapsed<hold){cel=index;return cel;}
     elapsed-=hold;offset+=hold;
    }
    reset();next=now+waitForRepeat;return -1;
   }
   if(phase==='seated'){cel=14;return cel;}
   if(phase==='action'){
    cel=frame(now-started);
    if(!sawWash&&washContacts.has(cel)){sawWash=true;cadence.sawContact(now);}
    if(cel<0){phase='seated';cel=14;}
    return cel;
   }
   if(!eligible||departure||heading!==1||!cadence.ready(now)){idleSince=null;return -1;}
   if(idleSince===null||now<idleSince){idleSince=now;next=Math.max(next,now+vary(2360,575));}
   if(now<next)return -1;
   started=now;phase='action';cel=0;return 0;
  },
 };
}
