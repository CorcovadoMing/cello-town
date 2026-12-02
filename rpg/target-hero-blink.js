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

// Both scenes use the same packed whole-body artwork, logical gait key and
// decoded image. A scene change neither reloads it nor resets the blink clock.
export function createDirectionalBlinkBank(heading,load,{neutralOnly=false}={}){
 let job=null,frames=null;
 return {
  get ready(){return !!frames;},
  supports(moving){return !moving||!neutralOnly;},
  warm(){return job??=Promise.resolve().then(load).then(out=>frames=out).catch(()=>null);},
  pose(key,mode,moving,phase){
   if((moving&&neutralOnly)||(phase!==0&&phase!==1)||!frames||!Number.isInteger(key)||key%8!==heading||
      (moving?(key<8+heading||key>64+heading):key!==heading))return null;
   const index=moving?2+(mode==='run'?8:0)+(key-heading)/8-1:mode==='run'?1:0;
   return frames[index*2+phase]??null;
  },
 };
}

export const createEastBlinkBank=load=>createDirectionalBlinkBank(2,load);
