// Cello side contact is in the authored room, not a generic reaching point.
// Height follows the same room root + native standing frame convention.
export const celloReachContact=Object.freeze({x:1440,y:655});
export const celloReachMs=771;
export function celloReachCel(elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0)return -1;
 for(const [i,hold] of [[0,55],[1,125],[2,146],[3,165],[4,138],[1,87],[0,55]]){
  if(elapsed<hold)return i;elapsed-=hold;
 }
 return -1;
}

// Registration tests locate the first painted palm contact on cel 3
// for both atlases. That cel is held by the dialogue, not a timer.
export const celloFirstContactCel=3;
export const celloUnobscuredContactMs=140;
// Start this dwell when the live loop first selects the art, not at a
// theoretical atlas timestamp that a slow callback could have skipped.
export const celloContactPreviewReady=(visibleSince,now)=>
 Number.isFinite(visibleSince)&&Number.isFinite(now)&&now-visibleSince>=celloUnobscuredContactMs;
export const celloFirstContactMs=Object.freeze({side:326,rear:291});
const celloReleaseKeys={side:[[4,138],[1,87],[0,55]],rear:[[4,130],[5,100],[0,55]]};
export function celloReleaseCel(kind,elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0)return -1;
 for(const [cel,ms] of celloReleaseKeys[kind]??[]){
  if(elapsed<ms)return cel;
  elapsed-=ms;
 }
 return -1;
}

// Both instrument approaches have the same neutral / lean / reach order
// before contact. Withdrawal uses those approved complete poses in reverse.
// This is not the post-contact release and never opens the dialog.
const abortKeys={
 1:[[1,31],[0,34]],
 2:[[2,26],[1,43],[0,35]],
};
const previewContactAbort=[[3,22],...abortKeys[2]];
export function celloAbortCel(from,elapsed,previewContact=false){
 if(!Number.isFinite(elapsed)||elapsed<0)return -1;
 for(const [cel,hold] of (previewContact&&from===celloFirstContactCel?previewContactAbort:abortKeys[from])??[]){
  if(elapsed<hold)return cel;
  elapsed-=hold;
 }
 return -1;
}
