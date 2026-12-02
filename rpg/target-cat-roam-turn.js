import {headingFor} from './target-directions.js';
import {benchTurnHeadings} from './target-bench.js';

// When either 180-degree arc is equivalent, show the cat's nearer face
// instead of turning its back fully to the fixed camera.
function headings(from,to){
 const opposite=(to-from+8)%8===4;
 if(!opposite)return benchTurnHeadings(from,to).slice(1);
 const a=Array.from({length:4},(_,i)=>(from+i+1)%8);
 const b=Array.from({length:4},(_,i)=>(from-i-1+8)%8);
 return a.includes(0)?a:b;
}
export const catRoamTurnHold=58;
export function createCatRoamReturnTurn(){
 let frames=null,at=0;
 return {reset(){frames=null;},
  sample(now,from,root,aim){
   if(frames===null){
    const to=headingFor(aim.x-root.x,aim.y-root.y,from);
    const path=headings(from,to);
    if(path.length<2)return null;
    frames=path;at=now;
   }
   const index=Math.floor(Math.max(0,now-at)/catRoamTurnHold);
   return frames[index]??null;
  }};
}
