import {createCatStretchIdle,createCatStretchReturn} from './target-cat-stretch-idle.js';

import {createCatGroomIdle} from './target-cat-groom-idle.js?v=436-wash-paw-release';
import {createRoomCatLoaf} from './target-room-cat-loaf.js?v=299-head-doze';

// Room idle choice uses the exact outdoor wash and resting assets. All
// navigation/foreground/mirror eligibility stays with the room renderer.
export function createRoomCatRest({cooldown=71000,faceWashCadence}={}){
 const gesture=createCatStretchIdle(620),stretchReturn=createCatStretchReturn();
 let standingDone=false,standingActive=null,standingChoice='alert',standingCel=-1,alertRelease=null;
 const stopStanding=()=>{gesture.reset();stretchReturn.reset();standingActive=alertRelease=null;standingCel=-1;};
 const wash=createCatGroomIdle(undefined,faceWashCadence),loaf=createRoomCatLoaf({cooldown});
 let nextKind='wash',phase=null,leaving=false,next=0;
 const clear=()=>{wash.reset();loaf.reset();phase=null;leaving=false;};
 const finish=now=>{clear();next=now+cooldown;return null;};
 const wrap=(cel,mode)=>({atlas:'seated',cel,phase:mode,key:'wash:'+mode+':'+cel});
 return {
  reset(){clear();next=0;stopStanding();standingDone=false;},
  sample(now,{eligible=false,departing=false,hardReset=false,groomFrame,alertTiming,stretchTiming,stretchClear=()=>true,hasDoze=false}={}){
   if(hardReset||!Number.isFinite(now)){clear();stopStanding();return null;}
   if(phase==='wash'){
    leaving||=departing;
    if(!leaving&&wash.seated()){
     wash.handOffSeated(now);
     loaf.fromSeated(now);phase='loaf';
     return loaf.sample(now,{eligible:true,hasDoze});
    }
    const i=wash.sample(now,{heading:1,departure:leaving},groomFrame);
    return i<0?finish(now):wrap(i,leaving?'release':'action');
   }
   if(phase==='loaf'){
    const current=loaf.sample(now,{eligible,departing,hasDoze});
    return current??finish(now);
   }
   if(!alertRelease&&departing&&standingActive==='alert'){
    // The first near-side glance has its own authored neck line. Return
    // through the keys already shown, never jump across to the other look.
    const cels=standingCel===6?
     // The second-sound key still carries the near-side lean. If the
     // player leaves here, reverse it rather than jump to neutral or
     // play the not-yet-seen far-side look.
     [[6,27],[5,29],[4,27],[3,30],[2,33],[1,27],[0,26]]:
     standingCel>=2&&standingCel<=5?
     Array.from({length:standingCel+1},(_,i)=>[standingCel-i,i===0?28:i===standingCel?28:37]):
     // The early cross-turn already has momentum, but has not
     // reached the far hold. Finish that small rotation with its
     // next full-body key before recentering; don't add the held look.
     standingCel===7?[[7,28],[8,46],[10,55],[11,50],[12,36]]:
     standingCel>=8&&standingCel<=10?[[10,55],[11,50],[12,36]]:null;
    if(cels)alertRelease={cels,index:0,at:now};
   }
   if(alertRelease){
    const r=alertRelease;
    if(now-r.at>=r.cels[r.index][1]){
     if(++r.index===r.cels.length){stopStanding();return null;}
     r.at=now;
    }
    // This affects the companion only; the heroine route already started.
    const frame=r.cels[r.index][0];
    return {atlas:'alert',cel:frame,phase:'release',key:'alert:'+frame};
   }
   const stretchCel=stretchReturn.sample(now,{
    from:standingActive==='stretch'?standingCel:-1,requested:departing,
   });
   if(stretchCel>=0){
    // Freeze only the cat's ground contact while the extended forepaws
    // withdraw. The new player route is already active in the room loop.
    gesture.reset();standingActive=null;standingCel=-1;
    return {atlas:'stretch',cel:stretchCel,phase:'release',key:'stretch:'+stretchCel};
   }
   const ready=eligible&&!departing&&now>=next;
   // Only one standing action per visit. Alternate when the player
   // returns; if the stretched profile does not fit, use the compact look.
   if(!standingDone||standingActive){
    const kind=standingActive??(standingChoice==='stretch'&&stretchTiming&&stretchClear()?'stretch':'alert');
    const timing=kind==='stretch'?(standingActive&&!stretchClear()?null:stretchTiming):alertTiming;
    const cel=gesture.sample(now,ready,timing);
    if(cel>=0){
     standingCel=cel;
     if(!standingActive){standingActive=kind;standingDone=true;standingChoice=kind==='alert'?'stretch':'alert';}
     return {atlas:kind,cel,phase:'action',key:kind+':'+cel};
    }
    if(standingActive)stopStanding();
    else if(!standingDone&&ready&&timing)return null;
   }
   if(nextKind==='wash'&&typeof groomFrame==='function'&&wash.canStart(now)){
    const i=wash.sample(now,{eligible:ready,heading:1},groomFrame);
    if(i<0)return null;
    phase='wash';nextKind='loaf';return wrap(i,'action');
   }
   const current=loaf.sample(now,{eligible:ready});
   if(current){phase='loaf';nextKind='wash';}
   return current;
  },
 };
}
