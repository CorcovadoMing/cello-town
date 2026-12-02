// Monotonic clock is independent from the selected pose and action state.
export function createHeroBlink({initial=3200,minGap=3900,spread=2900,seed=0x6946821d}={}){
 let next=null,s=seed>>>0;
 return (now,{reduced=false,hidden=false}={})=>{
  if(!Number.isFinite(now))return -1;
  next??=now+initial;
  if(now>=next+151){
   s=(Math.imul(s,1664525)+1013904223)>>>0;
   next=now+minGap+s%(spread+1);
  }
  if(reduced||hidden||now<next)return -1;
  const time=now-next;
  return time>=38&&time<103?1:0;
 };
}
