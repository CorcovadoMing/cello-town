import {headingFor} from './target-directions.js';

const dip=[[0,85],[1,75],[2,81],[3,96],[4,106],[5,165],[6,310],[7,125],[8,110],[9,100],[10,105]];
export function heroNoticeTarget(hero,cat){
 if(!hero||!cat||!Number.isInteger(hero.heading)||cat.walking||cat.placeAboveBench)return null;
 const x=cat.x-hero.x,y=cat.y-hero.y,d=Math.hypot(x,y);
 if(!Number.isFinite(d)||d<34||d>104)return null;
 const angle=hero.heading*Math.PI/4;
 // Facing order rotates from the world +y vector toward +x. The cross
 // product disambiguates the semicircle in an exact four-slot turn.
 return {heading:headingFor(x,y,hero.heading),clockwise:x*Math.cos(angle)-y*Math.sin(angle)>=0,
  side:x>=0?1:-1};
}
export function heroNoticeTurn(from,to,clockwise){
 const forward=(to-from+8)%8;
 const step=forward===4?(clockwise?1:-1):forward<4?1:-1;
 const count=Math.min(forward,8-forward);
 return Array.from({length:count},(_,i)=>(from+step*(i+1)+8)%8);
}
function celAt(sequence,ms){
 for(const [pose,hold] of sequence){if(ms<hold)return pose;ms-=hold;}
 return null;
}
function pose(heading,phase,frame=null){
 return {action:'notice',heading,frame,phase,key:'notice:'+heading+':'+phase+':'+(frame??'still')};
}
function action(origin,target,hasDip,hasNWDip,hasEDip,lookHold){
 const headings=heroNoticeTurn(origin,target.heading,target.clockwise);
 const southeast=hasDip&&target.heading===1,northwest=hasNWDip&&target.heading===5;
 const east=hasEDip&&target.heading===2;
 const opts=southeast||northwest||east?dip.map(([frame,hold])=>[
  pose(target.heading,'look',(southeast&&target.side<0?11:0)+frame),hold+(frame===6?lookHold:0)]):
  [[pose(target.heading,'look'),840+lookHold]];
 return [
  ...(headings.length?[[pose(origin,'prepare'),87],...headings.map(h=>[pose(h,'turn'),71])]:[]),
  ...opts,
  ...headings.slice(0,-1).reverse().concat(headings.length?[origin]:[]).map(h=>[pose(h,'return'),65]),
 ];
}
export function createHeroNotice({quiet=1320,cooldown=26500,lookHold=0}={}){
 let phase='idle',at=null,next=0,seen=null,current=null,sequence=[],completed=null,dwell=null,dwellSent=false;
 const clear=()=>{phase='idle';at=null;seen=null;current=null;sequence=[];};
 const end=now=>{clear();next=now+cooldown;return null;};
 const finishLoss=now=>{
  const f=current?.frame;
  if(current?.phase!=='look'||!Number.isInteger(f))return end(now);
  const inner=f%11,heading=current.heading;
  // When the cat (not the player) moves, lift through the original back
  // half of the head dip and then continue its authored adjacent headings.
  // The supporting feet and actor's navigation state are not touched.
  const lift=[];
  if(inner>0&&inner<10){
   const first=f-inner;
   // A dip that barely started should lift from where it actually is.
   // Use the already traversed native approach in reverse rather than
   // dropping the head to the deepest release drawing after Recall.
   if(inner<6){
    for(let i=inner;i>=0;i--)
     lift.push([pose(heading,'release',first+i),i===inner?35:50]);
   }else{
    for(let i=Math.max(7,inner);i<=10;i++)
     lift.push([pose(heading,'release',first+i),i===inner?44:i===7?80:65]);
   }
  }
  sequence=[...lift,...sequence.filter(([q])=>q.phase==='return')];
  if(!sequence.length)return end(now);
  at=now;phase='loss';
  current=celAt(sequence,0);
  return current;
 };
 return {
  reset(){clear();next=0;completed=null;dwell=null;dwellSent=false;},takeCompletedLook(){const c=completed;completed=null;return c;},takeFullDwell(){const c=dwell;dwell=null;return c;},active:()=>phase!=='idle',
  recover(now,{requested=false,snap=false}={}){
   if(snap)return phase!=='idle'?end(now):null;
   if(phase==='loss'&&requested)return end(now);
   if(requested&&phase==='notice'){
    // A body turn can yield directly to the actual movement bearing.
    // Only a deeply dipped neck needs this short visual release.
    const f=current?.frame;
    if(!Number.isInteger(f)||f%11<2||f%11>=9)return end(now);
    const first=f>=11?11:0;
    const {heading}=current;
    if(f%11<6){
     // The player may leave before the head has reached the deep dip.
     // Lift through the native approach in reverse, within the same
     // short input window; jumping to the deep exit reads as a bow.
     sequence=[];
     for(let i=f%11-1;i>=1;i--)sequence.push([pose(heading,'release',first+i),21]);
    }else{
     const strong=f%11===6;
     // The deeper authored bow needs its intermediate release pose. Fit
     // it in the existing 124 ms max; a newer floor touch never waits longer.
     sequence=[
      ...(strong?[[pose(heading,'release',first+7),32]]:[]),
      [pose(heading,'release',first+8),strong?40:60],[pose(heading,'release',first+9),strong?32:42],
      [pose(heading,'release',first+10),strong?20:22],
     ];
    }
    phase='release';at=now;
   }
   if(phase!=='release'&&phase!=='loss')return null;
   current=celAt(sequence,now-at);
   return current??end(now);
  },
  sample(now,{enabled,target,origin,hasDip=false,hasNWDip=false,hasEDip=false}={}){
   if(phase==='release'||phase==='loss')return this.recover(now);
   if(!enabled||!target||!Number.isInteger(origin)){
    if(phase==='notice')return enabled?finishLoss(now):end(now);
    at=null;seen=null;return null;
   }
   if(phase==='idle'){
    if(at===null||seen!==target.heading){at=now;seen=target.heading;}
    if(now<next||now-at<quiet)return null;
    phase='notice';at=now;dwell=null;dwellSent=false;sequence=action(origin,target,hasDip,hasNWDip,hasEDip,lookHold);
   }else if(target.heading!==seen)return finishLoss(now);
   current=celAt(sequence,now-at);
   if(current){if(!dwellSent&&current.phase==='look'&&Number.isInteger(current.frame)&&current.frame%11>=7){dwell=target;dwellSent=true;}return current;}
   completed=target;return end(now);
  }
 };
}
