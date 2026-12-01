// South-east first-contact lane. Coordinates are measured on the registered
// canvas sprites (not on the larger generation strip). Do not borrow these
// sockets for other headings or for cels with a different head silhouette.
import {outdoorActorScale} from './target-authored-walk.js';
export const heroPetPalm=Object.freeze([null,null,Object.freeze({x:60,y:-12}),Object.freeze({x:63,y:-12}),null,null]);
export const catPetForehead=Object.freeze({x:6,y:-42});
export const contactHold=Object.freeze([105,185,230,290,225,125]);
const duration=contactHold.reduce((a,b)=>a+b,0), maxError=3;
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const valid=actor=>actor&&Number.isFinite(actor.x)&&Number.isFinite(actor.y);
const eligible=actor=>valid(actor)&&actor.heading===1&&!actor.walking&&actor.seat==null&&!actor.placeAboveBench;
const project=(root,local,scaleAt)=>{
 const scale=scaleAt(root.groundY??root.y);
 return {x:root.x+local.x*scale,y:root.y+local.y*scale};
};
export function petContacts(hero,cat,scaleAt=outdoorActorScale){
 if(!eligible(hero)||!eligible(cat))return null;
 const head=project(cat,catPetForehead,scaleAt);
 return heroPetPalm.map(p=>p?{hand:project(hero,p,scaleAt),head,error:gap(project(hero,p,scaleAt),head)}:null);
}
export function heroPetApproach(cat,navigation,scaleAt=outdoorActorScale){
 if(!eligible(cat)||!navigation)return null;
 const head=project(cat,catPetForehead,scaleAt);
 const average={x:(heroPetPalm[2].x+heroPetPalm[3].x)/2,y:heroPetPalm[2].y};
 let y=head.y-average.y;
 for(let i=0;i<4;i++)y=head.y-average.y*scaleAt(y);
 const x=head.x-average.x*scaleAt(y),root={x,y,heading:1};
 if(!navigation.isWalkable(x,y)||!navigation.lineClear(root,cat))return null;
 return root;
}
export function createHeroPetContact({scaleAt=outdoorActorScale}={}){
 let action=null;
 const cancel=()=>{action=null;};
 return {
  cancel,
  active:()=>!!action,
  begin(now,hero,cat,{clear=false,reduced=false}={}){
   if(action||!Number.isFinite(now)||!clear||reduced)return false;
   const marks=petContacts(hero,cat,scaleAt);
   if(!marks||marks.some(m=>m&&m.error>maxError))return false;
   action={started:now,hero:{x:hero.x,y:hero.y},cat:{x:cat.x,y:cat.y},marks};
   return true;
  },
  sample(now,hero,cat,{clear=false,reduced=false}={}){
   if(!action)return null;
   let time=Math.max(0,now-action.started);
   if(!clear||reduced||!Number.isFinite(time)||time>=duration||!eligible(hero)||!eligible(cat)||
      gap(hero,action.hero)>.001||gap(cat,action.cat)>.001){cancel();return null;}
   for(let frame=0;frame<contactHold.length;frame++){
    if(time<contactHold[frame])return {frame,key:'pet:'+frame,contact:action.marks[frame]};
    time-=contactHold[frame];
   }
   cancel();return null;
  }
 };
}

// A short final southeast approach creates the same facing the contact
// poses were drawn for. If the natural approach point is blocked, leave
// the ordinary cat/ground tap behavior alone rather than snap or turn.
export function heroPetRoute(hero,cat,navigation,{scaleAt=outdoorActorScale,maxRange=135}={}){
 if(!valid(hero)||hero.walking||hero.seat!=null||!eligible(cat)||gap(hero,cat)>maxRange)return null;
 const goal=heroPetApproach(cat,navigation,scaleAt);
 if(!goal)return null;
 if(petContacts(hero,cat,scaleAt)?.every(m=>!m||m.error<=maxError))return {route:[],goal};
 const setup={x:goal.x-17,y:goal.y-17};
 if(!navigation.isWalkable(setup.x,setup.y)||!navigation.lineClear(setup,goal))return null;
 const route=navigation.findPath(hero,setup);
 if(!Array.isArray(route)||!route.length)return null;
 return {goal,route:[...route,goal]};
}
