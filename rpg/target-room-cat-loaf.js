import {createCatLoafIdle} from './target-cat-loaf-idle.js?v=299-head-doze';
import {mirrorProjection} from './target-room-optics.js?v=221-strap-anchor';

const seat=[[0,100],[1,105],[2,115],[3,210]];
const seatedExit=[[17,58],[18,85],[19,70],[20,44]];
const halfSeatExit=[[18,70],[19,61],[20,44]];
function select(cues,ms){
 for(const [index,hold] of cues){if(ms<hold)return index;ms-=hold;}
 return null;
}
// The approved room plate starts with the cat already seated. The
// quiet timed wake starts on that pose, not an unrelated side-stride.
export function roomOpeningCatRise(elapsed){
 const cel=select(seatedExit,elapsed);
 return cel===null?null:{atlas:'seated',cel,phase:'wake',key:'wake:'+cel};
}
export function roomLoafVisible(cat,scale){
 return !!cat&&cat.heading===1&&Number.isFinite(scale)&&scale>0&&
  !mirrorProjection(cat,53,51,scale);
}
export function createRoomCatLoaf({quiet=2450,cooldown=71000}={}){
 const loaf=createCatLoafIdle({wait:0,cooldown});
 let phase='idle',at=0,since=null,next=0,current=null,out=[];
 const clear=()=>{phase='idle';at=0;since=null;current=null;out=[];loaf.reset();};
 const finish=now=>{clear();next=now+cooldown;return null;};
 const pose=(atlas,cel)=>({atlas,cel,phase,key:atlas+':'+phase+':'+cel});
 return {
  reset(){clear();next=0;},
  active(){return phase!=='idle';},
  fromSeated(now){
   if(phase!=='idle')return false;
   phase='loaf';at=now;return true;
  },
  sample(now,{eligible=false,departing=false,hardReset=false,hasDoze=false}={}){
   if(hardReset||!Number.isFinite(now)){clear();return null;}
   if(phase==='idle'){
    if(!eligible||departing){since=null;return null;}
    since??=now;
    if(now<next||now-since<quiet)return null;
    phase='sit';at=now;current=0;
   }
   if(phase==='sit'&&departing){
    if(current===0)return finish(now);
    out=current===3?seatedExit:halfSeatExit;phase='seat-release';at=now;
   }
   if(phase==='seat-release'){
    const i=select(out,now-at);
    return i===null?finish(now):pose('seated',i);
   }
   if(phase==='sit'){
    current=select(seat,now-at);
    if(current!==null)return pose('seated',current);
    phase='loaf';
   }
   const i=loaf.sample(now,{seated:true,departing,hasDoze});
   if(i<0)return finish(now);
   return {atlas:'loaf',cel:i,phase:loaf.phase(),key:'loaf:'+loaf.phase()+':'+i};
  },
 };
}
