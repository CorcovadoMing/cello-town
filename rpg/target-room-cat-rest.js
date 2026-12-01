import {createCatGroomIdle} from './target-cat-groom-idle.js?v=216-seated-transfer';
import {createRoomCatLoaf} from './target-room-cat-loaf.js?v=223-seated-handoff';

// Room idle choice uses the exact outdoor wash and resting assets. All
// navigation/foreground/mirror eligibility stays with the room renderer.
export function createRoomCatRest({cooldown=71000}={}){
 const wash=createCatGroomIdle(),loaf=createRoomCatLoaf({cooldown});
 let nextKind='wash',phase=null,leaving=false,next=0;
 const clear=()=>{wash.reset();loaf.reset();phase=null;leaving=false;};
 const finish=now=>{clear();next=now+cooldown;return null;};
 const wrap=(cel,mode)=>({atlas:'seated',cel,phase:mode,key:'wash:'+mode+':'+cel});
 return {
  reset(){clear();next=0;},
  sample(now,{eligible=false,departing=false,hardReset=false,groomFrame}={}){
   if(hardReset||!Number.isFinite(now)){clear();return null;}
   if(phase==='wash'){
    leaving||=departing;
    if(!leaving&&wash.seated()){
     wash.handOffSeated(now);
     loaf.fromSeated(now);phase='loaf';
     return loaf.sample(now,{eligible:true});
    }
    const i=wash.sample(now,{heading:1,departure:leaving},groomFrame);
    return i<0?finish(now):wrap(i,leaving?'release':'action');
   }
   if(phase==='loaf'){
    const current=loaf.sample(now,{eligible,departing});
    return current??finish(now);
   }
   const ready=eligible&&!departing&&now>=next;
   if(nextKind==='wash'&&typeof groomFrame==='function'){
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
