// Classifies only completed canvas ground and interaction taps. Route replacement itself is synchronous.
import {heroLocomotionSpeed} from './target-authored-walk.js?v=212-registered-stride';
export const touchLocomotionSpeed=mode=>mode==='run'?heroLocomotionSpeed.run:heroLocomotionSpeed.walk;
const DOUBLE_MS=300, DOUBLE_RADIUS=24, HOLD_MS=340, DRAG_RADIUS=11;
const at=e=>({x:e.clientX,y:e.clientY,t:e.timeStamp});
const near=(a,b,r)=>((a.x-b.x)**2+(a.y-b.y)**2)<=r*r;
const sameRect=(a,b)=>!a&&!b||!!a&&!!b&&
 ['left','top','width','height'].every(k=>Math.abs(a[k]-b[k])<.5);
export function createTouchRoute(){
 let contact=null,prior=null,lastRect=null;
 const clearPair=()=>{prior=null;};
 const touches=new Set();
 return {
  begin(e,eligible,rect=null){
   if(e.pointerType!=='touch')return;
   touches.add(e.pointerId);
   if(touches.size!==1||e.isPrimary===false||!eligible){
    contact=null;clearPair();return;
   }
   contact={...at(e),id:e.pointerId,rect};
  },
  move(e){
   if(contact?.id===e.pointerId&&!near(contact,at(e),DRAG_RADIUS)){contact=null;clearPair();}
  },
  end(e,eligible,rect=null){
   touches.delete(e.pointerId);
   if(contact?.id!==e.pointerId)return false;
   const start=contact,p=at(e);contact=null;
   const duration=p.t-start.t;
   const tap=eligible&&sameRect(start.rect,rect)&&duration>=0&&duration<=HOLD_MS&&near(p,start,DRAG_RADIUS);
   if(!tap)clearPair();
   lastRect=tap?rect:null;
   return tap;
  },
  cancel(e){touches.delete(e.pointerId);contact=null;clearPair();},
  reset(){touches.clear();contact=null;lastRect=null;clearPair();},
  interrupt:clearPair,
  destination(e,target=null){
   const p={...at(e),target,rect:lastRect};
   const rapid=q=>q&&sameRect(p.rect,q.rect)&&p.target===q.target&&p.t>=q.t&&p.t-q.t<=DOUBLE_MS&&(target!==null||near(p,q,DOUBLE_RADIUS));
   // Each accepted tap extends the same-target burst. No cooldown or
   // second-tap consumption: the latest intent runs until the burst goes
   // quiet, targets another object, or a non-tap clears the pairing.
   const mode=rapid(prior)?'run':'walk';
   prior=p;return mode;
  }
 };
}
