import {exitDoorClearance} from './target-room-exit-action.js?v=356-settled-before-crossing';

const waits=Object.freeze([{x:312,y:861},{x:348,y:889},{x:298,y:892},{x:354,y:810}].map(Object.freeze));
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
// Keep the cat in the room-side lane. The original moving panel and
// crossing heroine occupy the other side of this line.
const roomSide=225,doorMargin=30,personMargin=57;

// One room-side destination owns the cat through all outward handoffs.
export const roomExitCatOwnsRoute=({approach=false,pressure=null,pressureDirection=null,trailing=false}={})=>
 !!approach||!!trailing||pressureDirection==='out'&&!!pressure&&!pressure.finished;

export function planRoomExitCat(navigation,origin,{skip=null,initialStep=null}={}){
 for(const goal of waits){
  if(skip&&distance(skip,goal)<.1)continue;
  if(!navigation.isWalkable(goal.x,goal.y))continue;
  const route=navigation.findPath(origin,goal);
  if(route?.length&&initialStep&&!initialStep(route[0]))continue;
  if(route?.length||route&&distance(origin,goal)<.2)return {goal,route:route.slice()};
 }
 return null;
}
// A blocked approach needs a geometrically safe route, not a larger frame step.
export function planRoomExitCatDetour(navigation,current,hero,opening,skip){
 const away=Math.atan2(current.y-hero.y,current.x-hero.x);
 const radials=[Math.PI/2-.03,-Math.PI/2+.03,Math.PI/3,-Math.PI/3,0].map(k=>away+k);
 function safeSegment(a,b){
  const len=distance(a,b);if(len<.01)return true;
  if(!navigation.lineClear(a,b)||(a.x>=roomSide&&b.x<roomSide)||(b.x<roomSide&&b.x<=a.x))return false;
  const dx=b.x-a.x,dy=b.y-a.y,da=distance(a,hero);
  const towards=(hero.x-a.x)*dx+(hero.y-a.y)*dy;
  if(da<personMargin&&towards>0)return false;
  const f=Math.max(0,Math.min(1,towards/(len*len)));
  if(da>=personMargin&&distance({x:a.x+dx*f,y:a.y+dy*f},hero)<personMargin)return false;
  let behind=exitDoorClearance(a,opening);
  for(let u=1,n=Math.ceil(len/2);u<=n;u++){
   const at={x:a.x+dx*u/n,y:a.y+dy*u/n},c=exitDoorClearance(at,opening);
   if(c<doorMargin&&c<=behind)return false;
   behind=c;
  }
  return true;
 }
 const starts=[current];
 for(const r of [12,22,32])for(const theta of radials){
  const pt={x:current.x+Math.cos(theta)*r,y:current.y+Math.sin(theta)*r};
  if(navigation.isWalkable(pt.x,pt.y)&&safeSegment(current,pt))starts.push(pt);
 }
 for(const start of starts)for(const goal of waits){
  if(skip&&distance(skip,goal)<.1)continue;
  if(!navigation.isWalkable(goal.x,goal.y))continue;
  const route=navigation.findPath(start,goal);
  if(!route?.length)continue;
  let at=current;
  const joints=start===current?route:[start,...route];
  if(!joints.every(pt=>{const ok=safeSegment(at,pt);at=pt;return ok;}))continue;
  return {goal,route:joints.slice()};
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
