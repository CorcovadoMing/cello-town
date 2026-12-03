// Only selects complete registered dyad slots. No hitbox or actor route.
const pause=6550;
// Ordinary open eyes remain the exact existing heroine and cat artwork.
const strokes=[[12,165],[13,245],[1,390],[2,300],[3,420],[4,515],[5,245]];
// The interruption is only the existing 83ms hand-off into the cat's
// established dismount. Leave from the last rendered whole pair, not
// the end-of-stroke drawing if her hand hasn't reached the tail yet.
const withdrawal={
 12:[12],13:[13,12],1:[1,13,12],2:[2,1,13,12],
 3:[3,5],4:[4,5],5:[5],
};
export function createLapAffection(){
 let style=null,at=null,interrupt=null,seen=false,live=-1;
 const reset=()=>{style=at=interrupt=null;seen=false;live=-1;};
 const pose=(raw,kind)=>raw>=12?raw+(kind==='folded'?2:0):raw+(kind==='folded'?6:0);
 return {
  reset,
  sample(now,{phase=null,poseStyle='palms',enabled=false}={}){
   if(!enabled||!Number.isFinite(now)){reset();return null;}
   if(phase==='prep-down'&&live>=0){
    interrupt??={at:now,last:now,step:0};
    if(now-interrupt.at<83){
     const path=withdrawal[live];
     // Never skip the actual withdrawing hand on a late mobile paint.
     // The cat's next phase still cuts this optional pose at the old cap.
     if(interrupt.step+1<path.length&&now-interrupt.last>=14){
      interrupt.step++;interrupt.last=now;
     }
     return {index:pose(path[interrupt.step],style),action:'interrupt'};
    }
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

// Registered 112×147 whole-pair face regions from the redrawn cels. These
// intentionally omit the ears near the sleeve and the hand on the shoulder.
// The caller still tests source alpha at the actual rendered atlas point.
const pairedCatFaces=Object.freeze({
 palms:[[77,93],[84,88],[89,90],[93,94],[94,99],[90,104],[80,105],[77,101]],
 folded:[[77,91],[83,86],[89,87],[94,93],[94,99],[89,103],[79,103],[76,98]],
});
export function wholePairCatFacePixel(x,y,style){
 const outline=pairedCatFaces[style];
 if(!outline||!Number.isFinite(x)||!Number.isFinite(y))return false;
 let inside=false;
 for(let i=0,j=outline.length-1;i<outline.length;j=i++){
  const [ax,ay]=outline[i],[bx,by]=outline[j];
  if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
 }
 return inside;
}
