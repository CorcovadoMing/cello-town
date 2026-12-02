// Cello side contact is in the authored room, not a generic reaching point.
// Height follows the same room root + native standing frame convention.
export const celloReachContact=Object.freeze({x:1451,y:644});
export const celloReachMs=708;
export function celloReachCel(elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0)return -1;
 for(const [i,hold] of [[0,50],[1,80],[2,88],[3,88],[4,160],[3,64],[2,64],[1,64],[0,50]]){
  if(elapsed<hold)return i;elapsed-=hold;
 }
 return -1;
}
