const smooth=t=>{const q=Math.min(1,Math.max(0,t));return q*q*(3-2*q);};
const pose=(tilt,tail)=>{
 tilt=Math.round(tilt*100)/100;tail=Math.round(tail*4)/4;
 return tilt||tail?{key:`pet-lean:${tilt}:${tail}`,action:'pet-lean',petTilt:tilt,tail}:null;
};
// One response to a real forehead touch, not a repeated idle or an
// extra hold in the player's interaction. Resolve while the hand moves away.
export function createCatPetResponse(){
 let contact=null,last=null,releaseAt=null,releasePose=null;
 function reset(){contact=last=releaseAt=releasePose=null;}
 return {reset,sample(now,{enabled=false,touching=false,withdrawing=false}={}){
  if(!enabled||!Number.isFinite(now)){reset();return null;}
  if(touching){
   contact??=now;
   const time=Math.max(0,now-contact);
   const up=smooth(time/320);
   const lean=up*(1-smooth((time-570)/740));
   const tail=smooth((time-110)/360)*(1-smooth((time-645)/820));
   last=pose(-.30*lean,4.8*tail);return last;
  }
  if(withdrawing&&contact!==null){
   if(releaseAt===null){releaseAt=now;releasePose=last;}
   if(!releasePose)return null;
   const q=1-smooth((now-releaseAt)/168);
   return pose(releasePose.petTilt*q,releasePose.tail*q);
  }
  reset();return null;
 }};
}
