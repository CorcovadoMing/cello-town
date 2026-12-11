// South-east first-contact lane. Coordinates are measured on the registered
// canvas sprites (not on the larger generation strip). Do not borrow these
// sockets for other headings or for cels with a different head silhouette.
import {heroPetStrokeAt,heroPetStrokePlan,heroPetStrokeWithdrawal,petFullStrokePeriod,petFullStrokeContactMs} from './target-hero-pet-stroke.js?v=370-complete-contact';
import {outdoorActorScale} from './target-authored-walk.js';
import {aroundCompanionLeader,companionSegmentClear} from './target-companion-clearance.js?v=253-pet-visual-arc';
export const heroPetPalm=Object.freeze([null,null,Object.freeze({x:60,y:-12}),Object.freeze({x:63,y:-12}),null,null]);
export const catPetForehead=Object.freeze({x:6,y:-42});
export const contactHold=Object.freeze([105,185,440,540,225,155]);
// Fallback forehead poses touch throughout their existing hold. The fully
// authored strokes include lift/return intervals which are not petting.
export const petStrokeMs=10400;
export const minimumFloorPetContactMs=10000;
export const wholePetStrokeCount=Math.ceil(minimumFloorPetContactMs/petFullStrokeContactMs);
export const wholePetStrokeMs=wholePetStrokeCount*petFullStrokePeriod;
export const petWalkStandHold=42;
export const petPrepareHold=78;
export const crouchStudyWithdrawalMs=96;
const intro=contactHold[0]+contactHold[1],maxError=3;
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
 let action=null,queued=null,ready=null;
 const cancel=()=>{action=queued=ready=null;};
 const finish=()=>{action=null;ready=queued;queued=null;return null;};
 return {
  cancel,
  active:()=>!!action,
  queue(now,task){
   if(!action||!Number.isFinite(now))return false;
   queued=typeof task==='function'?task:null;
   if(action.exitAt===null&&action.studyHold>0&&action.lastFrame===1&&action.strokeAt===null)action.fastStudyExit=true;
   action.exitAt??=Math.max(0,now-action.started);
   return true;
  },
  takeReady(){
   const task=ready;ready=null;return task;
  },
  begin(now,hero,cat,{clear=false,reduced=false,wholeStroke=false,strokeVisible=null,studyHold=0}={}){
   if(action||!Number.isFinite(now)||!clear||reduced)return false;
   const marks=petContacts(hero,cat,scaleAt);
   if(!marks||marks.some(m=>m&&m.error>maxError))return false;
   const plan=wholeStroke?heroPetStrokePlan(hero,cat,scaleAt):null;
   const useStroke=plan&&(!strokeVisible||strokeVisible(plan));
   action={plan:useStroke?plan:null,started:now,studyHold:Math.max(0,Math.min(1800,Number(studyHold)||0)),hero:{x:hero.x,y:hero.y},cat:{x:cat.x,y:cat.y},marks,strokeAt:null,exitAt:null,withdrawAt:null,standAt:null,lastFrame:null,lastStroke:null,preparing:false};
   return true;
  },
  sample(now,hero,cat,{clear=false,reduced=false}={}){
   if(!action)return null;
   const time=Math.max(0,now-action.started);
   if(!clear||reduced||!Number.isFinite(time)||!eligible(hero)||!eligible(cat)||
      gap(hero,action.hero)>.001||gap(cat,action.cat)>.001){cancel();return null;}
   let frame,preparing=false;
   const contactAt=intro+action.studyHold;
   if(time>=contactAt&&action.exitAt===null)action.strokeAt??=time;
   let stroke=null;
   const earlyStrokeExit=action.exitAt!==null&&(action.lastStroke?.frame??9)<4;
   const exitAt=action.exitAt??((action.strokeAt??Infinity)+(action.plan?wholePetStrokeMs:petStrokeMs));
   if(time>=exitAt){
    const withdrawalMs=action.fastStudyExit?crouchStudyWithdrawalMs:contactHold[4];
    // Cel zero is the exact neutral standing pose. If no reaching cel
    // has been displayed, going directly to withdraw would invent a
    // crouch after the user has already asked to walk away.
    if(action.exitAt!==null&&action.lastFrame===0)return finish();
    // Count holds from when the renderer first sees each cel, not from the
    // event timestamp. A late frame cannot skip withdrawing or standing.
    // This exact half-bent cel is also the reverse of the last reach.
    // If it was the only pose shown, the hand is already free: stand now.
    action.withdrawAt??=action.preparing?time-contactHold[4]:time;
    const withdrawn=time-action.withdrawAt;
    if(withdrawn<withdrawalMs){
     // This registered whole-body half-rise is the original reach key
     // backwards. Use the existing return allotment; don't extend input.
     frame=earlyStrokeExit&&withdrawn>=135&&withdrawn<193?1:4;
    }else{
     action.standAt??=time;
     // Once she is physically upright, do not hold a real floor touch
     // for the leisurely end of the idle gesture. Still present the
     // planted standing cel before starting the latest requested route.
     if(time-action.standAt>=(queued?petWalkStandHold:contactHold[5])){
      return finish();
     }
     frame=5;
    }
   }else if(time<contactHold[0])frame=0;
   else if(time<contactHold[0]+petPrepareHold){
    frame=4;preparing=true;
   }else if(time<contactAt)frame=1;
   else{
    const stroke=(time-(action.strokeAt??contactAt))%(contactHold[2]+contactHold[3]);
    frame=stroke<contactHold[2]?2:3;
   }
   if(action.plan&&(frame===2||frame===3)){
    stroke=heroPetStrokeAt(time-action.strokeAt,action.plan);
    action.lastStroke=stroke;
   }else if(frame===4&&action.withdrawAt!==null){
    stroke=heroPetStrokeWithdrawal(action.plan,action.lastStroke?.frame??null,time-action.withdrawAt,earlyStrokeExit?action.lastStroke:null);
   }
   action.lastFrame=frame;action.preparing=preparing;
   if(stroke)return {frame,key:'pet:stroke:'+stroke.frame+':'+Math.round(stroke.track.weight*16),contact:stroke.mark.contact?stroke.mark:null,stroke};
   return {frame,key:'pet:'+frame,contact:action.marks[frame],studying:action.studyHold>0&&frame===1&&action.exitAt===null};
  }
 };
}

// A short final southeast approach creates the same facing the contact
// poses were drawn for. If the natural approach point is blocked, leave
// the ordinary cat/ground tap behavior alone rather than snap or turn.
export function heroPetRoute(hero,cat,navigation,{scaleAt=outdoorActorScale,maxRange=135,catClearance=0,preferBehindCat=false}={}){
 if(!valid(hero)||hero.walking||hero.seat!=null||!eligible(cat)||gap(hero,cat)>maxRange)return null;
 const goal=heroPetApproach(cat,navigation,scaleAt);
 if(!goal)return null;
 if(petContacts(hero,cat,scaleAt)?.every(m=>!m||m.error<=maxError))return {route:[],goal};
 const setup={x:goal.x-17,y:goal.y-17};
 if(!navigation.isWalkable(setup.x,setup.y)||!navigation.lineClear(setup,goal))return null;
 const route=navigation.findPath(hero,setup);
 if(!Array.isArray(route)||!route.length)return null;
 if(!(catClearance>0))return {goal,route:[...route,goal]};
 // The indoor cat stays planted throughout this approach. Treat its
 // footprint as a small, temporary obstacle, not terrain or a new paw
 // anchor. Preserve the final SE contact line and exact authored socket.
 if(!companionSegmentClear(setup,goal,cat,catClearance))return null;
 let from=hero;
 const clear=[];
 for(const to of route){
  if(gap(from,to)<.001)continue;
  const section=aroundCompanionLeader(navigation,from,to,cat,catClearance,{preferBehind:preferBehindCat});
  if(!section)return null;
  clear.push(...section);from=to;
 }
 return {goal,route:[...clear,goal]};
}
