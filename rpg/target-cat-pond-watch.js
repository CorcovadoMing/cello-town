import {headingFor} from './target-directions.js';
import {benchTurnHeadings} from './target-bench.js';

const hold=3400,cooldown=30*60*1000;
const q=(v)=>Math.round(v*20)/20;
const ramp=(a,b,v)=>{const r=Math.max(0,Math.min(1,(v-a)/(b-a)));return r*r*(3-2*r);};
// The dry southeast shoreline has an open sightline across the water.
// Granite is solid; this is a glance across it, not a reaching/touch pose.
export const inPondWatchArea=cat=>cat.x>=438&&cat.x<=518&&cat.y>=785&&cat.y<=925;
export function pondWatchTarget(cat,fish){
 if(!inPondWatchArea(cat))return null;
 return fish.map((f,index)=>({...f,index,d:Math.hypot(f.x-cat.x,f.y-cat.y)}))
  .filter(f=>f.d>=100&&f.d<=270&&f.x<cat.x-85).sort((a,b)=>a.d-b.d)[0]??null;
}
export function createCatPondWatch(){
 let active=null,candidateAt=null,next=0;
 return {
  holding(){return !!active;},
  reset(){active=null;candidateAt=null;},
  sample(now,{eligible,cat,fish}){
   if(!eligible){active=null;candidateAt=null;return null;}
   if(!active){
    const target=now>=next?pondWatchTarget(cat,fish):null;
    if(!target){candidateAt=null;return null;}
    candidateAt??=now;
    if(now-candidateAt<270)return null;
    const to=headingFor(target.x-cat.x,target.y-cat.y,cat.heading);
    active={at:now,heading:cat.heading,turn:benchTurnHeadings(cat.heading,to),index:target.index,last:now};
    next=now+cooldown;
   }
   const a=active,t=now-a.at;
   if(t>=hold||!fish[a.index]){active=null;candidateAt=null;return null;}
   const target=fish[a.index];
   if(t>=130){
    if(a.turn.length&&t<130+a.turn.length*86)a.heading=a.turn[Math.floor((t-130)/86)];
    else if(now-a.last>=210){
     const goal=headingFor(target.x-cat.x,target.y-cat.y,a.heading);
     a.heading=benchTurnHeadings(a.heading,goal)[1]??a.heading;a.last=now;
    }
   }
   const alive=1-ramp(2830,3400,t),interest=ramp(120,570,t)*alive;
   const bearing=Math.atan2(target.y-cat.y,Math.max(20,cat.x-target.x));
   const nod=q(-(4.15+1.1*Math.sin(bearing*3))*interest);
   const look=q((-.16+.14*Math.sin(bearing))*interest);
   const ear=q(2.05*ramp(0,110,t)*(1-ramp(125,390,t))+.88*interest*Math.sin(t*.005));
   const reachX=q(-5.6*interest*Math.cos(bearing));
   const tail=q(2.25*interest*Math.sin(t*.0028));
   const key=['pond-watch',a.heading,look,nod,ear,reachX,tail].join(':');
   return {heading:a.heading,target:{x:target.x,y:target.y},body:{key,look,nod,ear,tail,reachX,action:'pond-watch'}};
  },
 };
}
