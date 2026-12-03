import {exitDoorClearance} from './target-room-exit-action.js?v=356-settled-before-crossing';

const waits=Object.freeze([{x:312,y:861},{x:348,y:889},{x:298,y:892},{x:354,y:810}].map(Object.freeze));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
// Keep the cat in the room-side lane. The original moving panel and
// crossing heroine occupy the other side of this line.
const roomSide=225,doorMargin=30,personMargin=57;

// One room-side destination owns the cat through all outward handoffs.
export const roomExitCatOwnsRoute=({approach=false,pressure=null,pressureDirection=null,trailing=false}={})=>
 !!approach||!!trailing||pressureDirection==='out'&&!!pressure&&!pressure.finished;

export function planRoomExitCat(navigation,origin){
 for(const goal of waits){
  if(!navigation.isWalkable(goal.x,goal.y))continue;
  const route=navigation.findPath(origin,goal);
  if(route?.length||route&&distance(origin,goal)<.2)return {goal,route:route.slice()};
 }
 return null;
}
export function advanceRoomExitCat({current,goal,hero,opening,navigation,dt,run=false}){
 if(!goal||!(dt>0))return null;
 const d=distance(current,goal),pace=d>180?(run?335:275):195;
 const step=Math.min(d,pace*Math.min(.04,dt));
 if(step<.01)return null;
 const k=step/d,to={x:current.x+(goal.x-current.x)*k,y:current.y+(goal.y-current.y)*k};
 if(!navigation.lineClear(current,to))return null;
 if(to.x<roomSide&&to.x<=current.x)return null;
 const here=exitDoorClearance(current,opening),there=exitDoorClearance(to,opening);
 if(there<doorMargin&&there<=here)return null;
 const howClose=distance(to,hero);
 if(howClose<personMargin&&howClose<=distance(current,hero))return null;
 return {to,step,arrived:step===d};
}
