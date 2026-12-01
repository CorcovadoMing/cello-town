// Classifies only completed outdoor ground and interaction taps. Route replacement itself is synchronous.
import {heroLocomotionSpeed} from './target-authored-walk.js?v=212-registered-stride';
export const touchLocomotionSpeed=mode=>mode==='run'?heroLocomotionSpeed.run:heroLocomotionSpeed.walk;
const DOUBLE_MS=300, DOUBLE_RADIUS=24, HOLD_MS=340, DRAG_RADIUS=11;
const at=e=>({x:e.clientX,y:e.clientY,t:e.timeStamp});
const near=(a,b,r)=>((a.x-b.x)**2+(a.y-b.y)**2)<=r*r;
export function createTouchRoute(){
 let contact=null,prior=null,consumed=null;
 const clearPair=()=>{prior=consumed=null;};
 const touches=new Set();
 return {
  begin(e,eligible){
   if(e.pointerType!=='touch')return;
   touches.add(e.pointerId);
   if(touches.size!==1||e.isPrimary===false||!eligible){
    contact=null;clearPair();return;
   }
   contact={...at(e),id:e.pointerId};
  },
  move(e){
   if(contact?.id===e.pointerId&&!near(contact,at(e),DRAG_RADIUS)){contact=null;clearPair();}
  },
  end(e,eligible){
   touches.delete(e.pointerId);
   if(contact?.id!==e.pointerId)return false;
   const start=contact,p=at(e);contact=null;
   const duration=p.t-start.t;
   const tap=eligible&&duration>=0&&duration<=HOLD_MS&&near(p,start,DRAG_RADIUS);
   if(!tap)clearPair();
   return tap;
  },
  cancel(e){touches.delete(e.pointerId);contact=null;clearPair();},
  reset(){touches.clear();contact=null;clearPair();},
  interrupt:clearPair,
  destination(e,target=null){
   const p={...at(e),target};
   const rapid=q=>q&&p.target===q.target&&p.t>=q.t&&p.t-q.t<=DOUBLE_MS&&(target!==null||near(p,q,DOUBLE_RADIUS));
   // A third nearby tap is a fresh walk, not a second double. Keep its
   // cluster consumed until it goes quiet or the user taps another spot.
   if(rapid(consumed)){consumed=p;return 'walk';}
   if(rapid(prior)){consumed=p;prior=null;return 'run';}
   consumed=null;prior=p;return 'walk';
  }
 };
}
