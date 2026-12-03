import {neutralIdle} from './target-actor-idle.js?v=272-emphatic-room-cat';
import {headingFor} from './target-directions.js';
import {benchTurnHeadings} from './target-bench.js';

export const catRoomTapDuration=525;
export function roomCatTapResponse(heading,elapsed){
 if(!Number.isInteger(heading)||heading<0||heading>7||!(elapsed>=0)||elapsed>=catRoomTapDuration)return null;
 const u=elapsed/catRoomTapDuration;
 // An ear catches the sound, the head tips toward it, and the opposite
 // ear and clear tail counterbalance the return. Feet stay planted.
 const pulse=(start,end)=>u<start||u>end?0:Math.sin(Math.PI*(u-start)/(end-start))**2;
 const quant=(v,n=24)=>Math.round(v*n)/n||0,side=heading<=3?-1:1;
 const ear=quant(side*(3.3*pulse(.015,.47)-2.25*pulse(.50,.91)));
 const look=quant(side*(-.105*pulse(0,.24)+.255*pulse(.12,.63)-.13*pulse(.58,.95)),96);
 const nod=quant(.8*pulse(.09,.48)-.4*pulse(.56,.87));
 const tail=quant(-side*1.55*pulse(.26,.83));
 return {...neutralIdle,key:['room-ear',heading,ear,look,nod,tail].join(':'),ear,look,lookCos:Math.cos(look),lookSin:Math.sin(look),nod,tail,action:'ear'};
}

// This is a stationary acknowledgment, not a call or a new route.
// Plan only when the nearby listener and the cat share a safe sightline.
export function roomCatTapFocus(cat,listener,clear=()=>true){
 if(!cat||!listener||!Number.isInteger(cat.heading)||cat.heading<0||cat.heading>7)return [];
 const dx=listener.x-cat.x,dy=listener.y-cat.y,d=Math.hypot(dx,dy);
 if(!Number.isFinite(d)||d<31||d>128||!clear(cat,listener))return [];
 const to=headingFor(dx,dy,cat.heading);
 return to===cat.heading?[]:benchTurnHeadings(cat.heading,to);
}
const earLead=72,wholeTurnHold=59;
export function roomCatTapSample(heading,elapsed,turn=[]){
 if(!(elapsed>=0)||elapsed>=catRoomTapDuration)return null;
 let cueTime=elapsed;
 if(turn.length>1){
  heading=turn[0];
  if(elapsed<earLead)cueTime=elapsed*.8;
  else{
   const finish=earLead+(turn.length-2)*wholeTurnHold;
   if(elapsed<finish){
    heading=turn[1+Math.floor((elapsed-earLead)/wholeTurnHold)];
    // Use the existing complete compass pose with no eye/limb additions.
    return {...neutralIdle,key:'room-ear-turn:'+heading,heading,turning:true,cueTime:null};
   }
   heading=turn.at(-1);
   cueTime=(elapsed-finish)*catRoomTapDuration/(catRoomTapDuration-finish);
  }
 }
 const motion=roomCatTapResponse(heading,cueTime);
 return motion?{...motion,heading,cueTime}:null;
}

// If the listener would cover the cat's face, a short forward step can
// bring it in front of her apron without entering her personal space.
export function roomCatWakeStep(cat,listener,clear){
 if(!cat||!listener||cat.y>listener.y||Math.abs(cat.x-listener.x)<40)return null;
 const goal={x:cat.x,y:listener.y+13};
 if(goal.y-cat.y>38||Math.hypot(goal.x-listener.x,13)>58||!clear(cat,goal))return null;
 return goal;
}
// A direct touch on the initially seated cat is already an acknowledgment.
// Finish its native rise, then turn toward the visible listener using only
// complete standing cels. Leave ordinary timer/route wakes unchanged.
export function createRoomCatWakeLook(){
 let turn=[],sawRise=false,at=null,index=0;
 const reset=()=>{turn=[];sawRise=false;at=null;index=0;};
 return {
  reset,
  request(cat,listener,clear){
   reset();turn=roomCatTapFocus(cat,listener,clear);
  },
  sample(now,{rising=false,blocked=false}={}){
   if(blocked||!Number.isFinite(now)){reset();return null;}
   if(turn.length<2)return null;
   if(rising){sawRise=true;return null;}
   if(!sawRise){reset();return null;}
   at??=now;
   if(now-at>=(index===turn.length-1?116:58)){
    if(++index===turn.length){reset();return null;}
    at=now;
   }
   return turn[index];
  },
 };
}
