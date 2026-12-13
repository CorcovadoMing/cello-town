import {headingFor} from './target-directions.js';
import {benchTurnHeadings} from './target-bench.js';

const hold=5400,cooldown=30*60*1000,quietRetry=1900;
const q=(v)=>Math.round(v*20)/20;
const ramp=(a,b,v)=>{const r=Math.max(0,Math.min(1,(v-a)/(b-a)));return r*r*(3-2*r);};
// The dry southeast shoreline has an open sightline across the water.
// Granite is solid; this is a glance across it, not a reaching/touch pose.
export const inPondWatchArea=cat=>cat.x>=438&&cat.x<=518&&cat.y>=785&&cat.y<=925;
// A seven-pixel local stencil keeps the small neutral touch margin without
// giving the transparent corners of the whole animated silhouette ownership.
export const pondCatHitDiameter=7;
export function pondCatOpaqueTouch(rgba){
 const center=3;
 return [[0,0],[-3,0],[3,0],[0,-3],[0,3]].some(([x,y])=>
  rgba[((center+y)*pondCatHitDiameter+center+x)*4+3]>=112);
}
export function pondWatchTarget(cat,fish,preferred=-1){
 if(!inPondWatchArea(cat))return null;
 let best=null,index=-1,d=Infinity;
 for(let j=0;j<fish.length;j++){
  const f=fish[j];if(!f||!(f.x<cat.x-85))continue;
  const dd=Math.hypot(f.x-cat.x,f.y-cat.y);
  if(dd>=100&&dd<=270){
   if(j===preferred)return {...f,index:j,d:dd};
   if(dd<d){best=f;index=j;d=dd;}
  }
 }
 return best?{...best,index,d}:null;
}
// Only an autonomous return may wait. Movement, access or reduced motion never waits for a gaze.
export function canFinishAutonomousPondWatch({departing,walking,route,input,sceneChange,reduced,hidden}){
 return !departing&&!walking&&!route&&!input&&!sceneChange&&!reduced&&!hidden;
}
export function createCatPondWatch(){
 let active=null,candidateAt=null,candidateIndex=-1,next=0,lift=null;
 const end=(now)=>{if(active&&!active.watched&&Number.isFinite(now))next=Math.max(next,now+quietRetry);active=null;candidateAt=null;};
 return {
  holding(){return !!active;},
  markBendPainted(now){
   if(active?.visibleBend&&!active.watched){
    active.watched=true;next=now+cooldown;
   }
  },
  reset(){active=null;candidateAt=null;lift=null;},
  // A floor tap starts the heroine immediately. Only the cat completes
  // the raised-head motion before its own pursuit uses the existing route.
  // Sampling the actual last drawn values avoids starting a second bend.
  recover(now,{requested=false,snap=false,lostTarget=false}={}){
   if(snap){lift=null;return null;}
   if((requested||lostTarget)&&active){
    const from=active.pose;end(now);
    if(from&&Math.hypot(from.body.reachX,from.body.nod)>2)
     lift={at:now,from};
   }
   if(!lift)return null;
   const remaining=1-ramp(0,168,now-lift.at);
   if(!remaining){lift=null;return null;}
   const {heading,body}=lift.from;
   const [look,nod,ear,tail,reachX]=['look','nod','ear','tail','reachX'].map(key=>q(body[key]*remaining));
   return {heading,body:{key:['pond-lift',heading,look,nod,ear,reachX,tail].join(':'),
     look,nod,ear,tail,reachX,action:'pond-lift'}};
  },
  sample(now,{eligible,cat,fish}){
   if(!eligible){end(now);return null;}
   if(!active){
    const target=now>=next?pondWatchTarget(cat,fish,candidateAt===null?-1:candidateIndex):null;
    if(!target){candidateAt=null;return null;}
    if(candidateAt===null||candidateIndex!==target.index){candidateAt=now;candidateIndex=target.index;}
    if(now-candidateAt<270)return null;
    const to=headingFor(target.x-cat.x,target.y-cat.y,cat.heading);
    active={at:now,heading:cat.heading,turn:benchTurnHeadings(cat.heading,to),index:target.index};
    // Reserve the long interval only after the look has visibly started.
   }
   const a=active,t=now-a.at;
   const current=fish[a.index];
   const outside=current&&(current.x>cat.x-66||Math.hypot(current.x-cat.x,current.y-cat.y)>292);
   if(!current||outside){
    a.pendingHeading=null;
    a.retarget=null;
    // A brief dip shouldn't end the watch. Keep the last drawn pose
    // without inventing movement, then raise back up if the fish stays out.
    a.lostAt??=now;
    if(a.pose&&now-a.lostAt<280&&t<hold)return {heading:a.pose.heading,body:a.pose.body};
    // Keep the same watch only when another fish is beside the last
    // visible one; don't whip the cat around for a distant replacement.
    const at=a.pose?.target;
    let replacement=-1,best=30;
    if(at&&!a.switched&&t>570&&t<hold-570){
     for(let j=0;j<fish.length;j++){
      const f=fish[j];if(!f||!(f.x<cat.x-85))continue;
      const distance=Math.hypot(f.x-cat.x,f.y-cat.y);
      const gap=Math.hypot(f.x-at.x,f.y-at.y);
      if(distance>=100&&distance<=270&&(gap<best||gap===best&&replacement<0)){
       replacement=j;best=gap;
      }
     }
    }
    if(replacement>=0){
      a.index=replacement;a.switched=true;a.retarget={x:at.x,y:at.y,t:now};
    }else return this.recover(now,{lostTarget:true});
   }
   if(a.lostAt!=null&&a.pose?.target&&!a.retarget&&current&&!outside){
    a.retarget={x:a.pose.target.x,y:a.pose.target.y,t:now};
   }
   a.lostAt=null;
   if(t>=hold){end(now);return null;}
   const nativeTarget=fish[a.index];
   const progress=a.retarget?ramp(0,260,now-a.retarget.t):1;
   const target=progress<1?{x:a.retarget.x+(nativeTarget.x-a.retarget.x)*progress,
     y:a.retarget.y+(nativeTarget.y-a.retarget.y)*progress}:nativeTarget;
   if(progress===1)a.retarget=null;
   if(t>=130){
    if(a.turn.length&&t<130+a.turn.length*86)a.heading=a.turn[Math.floor((t-130)/86)];
    else if(!a.initialTurnComplete){
     // Complete the authored first orientation even if a frame was missed.
     a.heading=a.turn.at(-1)??a.heading;a.initialTurnComplete=true;
    }else {
     const goal=headingFor(target.x-cat.x,target.y-cat.y,a.heading);
     const step=benchTurnHeadings(a.heading,goal)[1]??a.heading;
     if(step===a.heading){a.pendingHeading=null;}
     else if(a.pendingHeading!==step){a.pendingHeading=step;a.pendingSince=now;}
     else if(now-a.pendingSince>=300){a.heading=step;a.pendingHeading=null;}
    }
   }
   const alive=1-ramp(hold-570,hold,t),interest=ramp(120,570,t)*alive;
   const bearing=Math.atan2(target.y-cat.y,Math.max(20,cat.x-target.x));
   const nod=q(-(4.15+1.1*Math.sin(bearing*3))*interest);
   const look=q((-.16+.14*Math.sin(bearing))*interest);
   const ear=q(2.05*ramp(0,110,t)*(1-ramp(125,390,t))+.88*interest*Math.sin(t*.005));
   const reachX=q(-5.6*interest*Math.cos(bearing));
   const tail=q(2.25*interest*Math.sin(t*.0028));
   a.visibleBend=interest>=.20;
   const key=['pond-watch',a.heading,look,nod,ear,reachX,tail].join(':');
   return a.pose={heading:a.heading,target:{x:target.x,y:target.y},body:{key,look,nod,ear,tail,reachX,action:'pond-watch'}};
  },
 };
}
