import {headingFor} from './target-directions.js';
import {benchTurnHeadings} from './target-bench.js';

const turnHold=44;
export function createCatRecallPivot(){
 let waiting=false,plan=null,at=0;
 function reset(){waiting=false;plan=null;}
 return {
  reset,
  request(allowed){reset();waiting=allowed;},
  sample(now,from,cat,firstStep){
   if(!waiting)return null;
   if(!plan){
    const to=headingFor(firstStep.x-cat.x,firstStep.y-cat.y,from);
    const turn=benchTurnHeadings(from,to);
    // Adjacent bearings already transition cleanly into the first step.
    if(turn.length<=2){reset();return null;}
    plan=turn;at=now;
   }
   const i=Math.max(0,Math.floor((now-at)/turnHold));
   if(i>=plan.length){reset();return null;}
   return plan[i];
  },
 };
}
