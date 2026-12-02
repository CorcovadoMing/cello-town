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
