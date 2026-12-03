import {fullLapCel} from './target-cat-lap-whole.js?v=357-lap-west-touch';
import {benchTurnHeadings} from './target-bench.js';
// Original eight-heading atlas, rendered in place. Both rigs have fixed
// ground contacts; idle affects drawn pixels, not position or navigation.
const clamp=(t,a,b)=>Math.max(a,Math.min(b,t));
const smooth=(a,b,t)=>{const x=clamp((t-a)/(b-a),0,1);return x*x*(3-2*x);};
const quant=x=>Math.round(x*24)/24;
const sin=Math.sin, pi=Math.PI;
export const neutralIdle=Object.freeze({key:'0',x:0,y:0,ear:0,tail:0,groom:0,loaf:0,action:null});
function rng(seed){
 let n=seed>>>0;
 return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
}
export function createActorIdle(kind,seed,{ambientLoaf=true,ambientWash=true}={}){
 if(kind!=='hero'&&kind!=='cat')throw RangeError('Need a hero or cat articulated idle rig');
 const random=rng(seed),period=3300+random()*670,phase=random()*pi*2;
 const actions=['wash','lick','rest','ear','tail'];
 let entered=null,next=0,start=0,action='',variant=0,pick=0;
 return {
  reset(){entered=null;next=0;action='';},
  sample(now,eligible){
   if(!eligible||!Number.isFinite(now)){
    entered=null;action='';return neutralIdle;
   }
   if(entered===null||now<entered){
    entered=now;action='';next=now+(kind==='cat'?2900+random()*4200:1800+random()*2100);
   }
   const elapsed=now-entered;
   if(elapsed<640)return neutralIdle;
   if(now>=next&&!action){
    start=now; variant=random()<.5?-1:1;
    action=kind==='hero'?'settle':actions[(pick+Math.floor(random()*2))%actions.length];
    if(kind==='cat'){
     pick=(actions.indexOf(action)+1)%actions.length;
     // Native grooming requires the separately authored seated cels.
     // In other headings a gentle ear response is valid; a standing
     // pseudo-wash uses legacy paw sockets which distort the native legs.
     if(action==='wash'&&!ambientWash)action='ear';
    }
   }
   const duration={ear:625,tail:1160,wash:2350,lick:2600,rest:7000,settle:1680}[action]??0;
   const life=(now-start)/duration;
   if(action&&life>=1){
    action='';next=now+(kind==='hero'?6700+random()*7600:3600+random()*9200);
   }
   const swell=action?Math.pow(sin(pi*clamp(life,0,1)),2):0;
   if(kind==='hero'){
    const fade=smooth(640,1550,elapsed), breath=sin(phase+elapsed*pi*2/period)*fade;
    const x=quant(.46*breath+1.16*swell*variant),y=quant(-.89*breath+.38*swell);
    return x||y?{key:'h'+x+':'+y,x,y,ear:0,tail:0}:neutralIdle;
   }
   const ear=action==='ear'?quant(1.36*swell*(.80+.20*sin(life*3*pi))*variant):0;
   const tail=action==='tail'?quant(2.25*swell*sin((.45+.92*life)*pi)*variant):0;
   const curl=smooth(0,.14,life)*(1-smooth(.80,1,life));
   // Three face strokes or four slower licks, bracketed by anticipation
   // and the downward return. The loaf holds at full settle, not a blink.
   const groom=action==='wash'?quant(curl*(.55+.45*sin(life*pi*6-.25)**2)):
     action==='lick'?quant(curl*(.22+.78*sin(life*pi*4.5)**2)):0;
   // Native outdoor art has an actual tuck/rest/rise sequence. Keep the
   // old schedule cadence but don't squash its upright standing sprite
   // when that hidden legacy ground-rest slot elapses.
   const loaf=action==='rest'&&ambientLoaf?quant(curl):0;
   return ear||tail||groom||loaf?{key:['c',action,ear,tail,groom,loaf].join(':'),x:0,y:0,ear,tail,groom,loaf,action}:neutralIdle;
  }
 };
}
// Coordinates measured against each existing idle WebP cell (x,y,radius).
// A twitch occurs at the distal coordinate; the root axis remains fixed.
export const catAttachments=[
 {ears:[[5,11,8],[23,6,7]],tail:[4,41,6,8,42]},
 {ears:[[17,8,8],[37,5,7]],tail:[4,13,9,11,33]},
 {ears:[[31,8,8],[48,6,8]],tail:[5,16,10,13,32]},
 {ears:[[22,6,8],[38,5,8]],tail:[4,26,9,14,36]},
 {ears:[[6,7,8],[26,7,8]],tail:[15,37,7,14,28]},
 {ears:[[8,6,8],[22,7,8]],tail:[35,24,10,30,38]},
 {ears:[[6,8,8],[20,6,8]],tail:[50,17,10,40,33]},
 {ears:[[6,5,8],[27,9,8]],tail:[38,16,9,33,34]},
];
// The shipped standing PNG has different silhouettes from the old WebPs.
// Atlas-local [tipX, tipY, rootX, rootY, halfWidth] for the two visible ears
// and tail (when clear of the face/body). The crop is neither flipped nor
// normalized across headings; the left/right silhouette is intentionally
// asymmetrical.
const authoredCatAppendages=[
 {ears:[[4,6,8,19,5],[26,6,23,19,5]],tail:null},
 {ears:[[20,5,23,17,5],[39,3,34,16,5]],tail:[12,4,7,24,7]},
 {ears:[[39,4,44,18,5],[50,4,51,16,4]],tail:[14,4,7,24,8]},
 {ears:[[31,3,33,16,5],[43,2,42,16,4]],tail:[12,12,8,27,7]},
 {ears:[[5,4,9,17,5],[27,4,23,17,5]],tail:[16,24,16,43,5]},
 {ears:[[8,2,8,15,5],[20,3,19,15,5]],tail:[42,10,40,31,7]},
 {ears:[[13,3,15,16,5],[25,3,22,17,5]],tail:[48,5,50,26,8]},
 {ears:[[8,3,12,17,5],[26,3,23,18,5]],tail:[38,3,39,20,6]},
];
function attachedTip(rig,x,y,amount,ear){
 if(!rig)return [0,0];
 const [tx,ty,rx,ry,width]=rig,dx=tx-rx,dy=ty-ry,L=Math.hypot(dx,dy);
 const p=((x-rx)*dx+(y-ry)*dy)/(L*L);
 const side=Math.abs((x-rx)*dy-(y-ry)*dx)/L;
 // No transform at a joint or onto an adjacent body part. Padding follows
 // the tip through its excursion so neither duplicate tips nor gaps appear.
 const weight=smooth(0,.97,p)*(1-smooth(.55,1,side/width))*(1-smooth(1.10,1.30,p));
 return ear?[amount*weight,-.30*Math.abs(amount)*weight]:
  [-dy/L*amount*weight,dx/L*amount*weight];
}
// Local head and raised front-paw locations, taken from the same atlas.
const groomSockets=[
 [14,16,13,14,40],[25,15,15,29,38],[39,15,15,33,38],[31,14,14,34,42],
 [14,16,13,19,41],[14,16,15,15,41],[17,15,15,22,39],[18,15,14,16,38]
];
export function catLoaf(amount){
 const loaf=quant(clamp(amount,0,1));
 return loaf?{...neutralIdle,loaf,action:'rest',key:'lap:'+loaf}:neutralIdle;
}
export function idleDisplacement(kind,heading,x,y,w,h,idle,authoredCat=false){
 if(idle.key==='0'||y>=h-2)return [0,0];
 if(kind==='hero'){
  // Settle from the knees to the shoulders, with the cello/straps moving
  // continuously along the torso and both boots absolutely stationary.
  const q=1-smooth(.10,.80,y/h), pivot=.86+.14*smooth(.08,.40,x/w);
  return [idle.x*q*pivot,idle.y*q];
 }
 if(authoredCat&&heading===6&&idle.action==='lick'&&idle.groom){
  // The native west muzzle points left of its neck. Tilt it down and
  // back toward the chest around its measured neck socket, without
  // bending the eye/ear region or pulling the tail/lower body.
  if(y>=35||x>=31)return [0,0];
  const bend=idle.groom,a=-.32*bend,c=Math.cos(a),s=sin(a);
  const u=x-23,v=y-25;
  const head=(1-smooth(28,35,y))*(1-smooth(23,31,x));
  return [head*(2.0*bend+(c-1)*u-s*v),head*(2.1*bend+s*u+(c-1)*v)];
 }
 if(authoredCat&&!idle.loaf&&!idle.groom){
  const mapped=authoredCatAppendages[heading]??authoredCatAppendages[1];
  if(idle.petTrack&&heading===1&&w===45&&h===51){
   const p=idle.petTrack,ox=22+p.x,oy=51+p.y;
   if(y>=39)return [0,0];
   const u=x-ox,v=y-oy,angle=-.18*p.weight*(1-smooth(.14,.65,p.progress));
   const s=Math.sin(angle),c=Math.cos(angle);
   const head=(1-smooth(23,39,y))*(1-smooth(12,20,Math.abs(x-28)));
   const arch=smooth(2,9,x)*(1-smooth(19,26,x))*smooth(14,25,y)*(1-smooth(28,39,y));
   const [tx,ty]=attachedTip(mapped.tail,x,y,idle.tail??0,false);
   const point=smooth(0,6,Math.hypot(u,v));
   return [((c-1)*u-s*v)*head+tx*point,s*u*head+(c-1)*v*head+(-5*p.progress*p.weight*arch+ty)*point];
  }
  if(idle.petTilt!==undefined&&heading===1&&w===45&&h===51){
   // Same 45x51 registered SE idle the forehead socket was measured on.
   // Rotate about the held forehead (22+6, 51-42), never around center.
   // The joint blends out at shoulder height and the paws stay exact.
   if(y>=39)return [0,0];
   const ox=28,oy=9,u=x-ox,v=y-oy;
   const c=Math.cos(idle.petTilt),s=Math.sin(idle.petTilt);
   const head=(1-smooth(24,39,y))*(1-smooth(15,23,Math.abs(u)));
   const [tx,ty]=attachedTip(mapped.tail,x,y,idle.tail??0,false);
   return [((c-1)*u-s*v)*head+tx,s*u*head+(c-1)*v*head+ty];
  }
  if(idle.look!==undefined){
   const depth=y/h;if(depth>=.76)return [0,0];
   const [e0,e1]=mapped.ears,hx=(e0[2]+e1[2])*.5,hy=(e0[3]+e1[3])*.5+3;
   const head=(1-smooth(hy-1,hy+12,y))*(1-smooth(12,21,Math.abs(x-hx)));
   const u=x-hx,v=y-hy,c=idle.lookCos??Math.cos(idle.look),s=idle.lookSin??Math.sin(idle.look);
   const [ex,ey]=idle.ear?attachedTip(mapped.ears[idle.ear<0?0:1],x,y,idle.ear,true):[0,0];
   const [tx,ty]=idle.tail?attachedTip(mapped.tail,x,y,idle.tail,false):[0,0];
   const tail=(1-head)*(1-smooth(.61,.76,depth));
   return [((c-1)*u-s*v+(idle.reachX??0))*head+ex+tx*tail,(s*u+(c-1)*v-idle.nod)*head+ey+ty*tail];
  }
  if(idle.ear)return attachedTip(mapped.ears[idle.ear<0?0:1],x,y,idle.ear,true);
  if(idle.tail)return attachedTip(mapped.tail,x,y,idle.tail,false);
 }
 const rig=catAttachments[heading]??catAttachments[1];
 if(idle.loaf){
  const t=1-smooth(.34,1,y/h);
  // Keep the entire head shape while lowering it; taper compression
  // across shoulder and chest instead of flattening the ear silhouette.
  return [idle.loaf*(x-w*.5)*.10*t,idle.loaf*10.8*t];
 }
 if(idle.groom){
  const [hx,hy,r,px,py]=groomSockets[heading]??groomSockets[1],side=heading>=5?1:-1;
  const head=(1-smooth(.68,1.55,Math.hypot(x-hx,y-hy)/r))*(1-smooth(.50,.78,y/h));
  if(idle.action==='lick'){
   // Turn the original head as a unit around its lower shoulder joint.
   // Blending begins below the head, so its ears aren't stretched.
   const turn=side*.20*idle.groom,c=Math.cos(turn),s=sin(turn);
   const u=x-hx,v=y-hy-r*.50;
   return [idle.groom*side*2.6*head+((c-1)*u-s*v)*head,
    idle.groom*2.8*head+(s*u+(c-1)*v)*head];
  }
  const paw=(1-smooth(.15,1,Math.hypot(x-px,y-py)/(h*.30)))*(1-smooth(.89,1,y/h));
  return [idle.groom*(side*1.5*head+(hx-px)*.35*paw),idle.groom*(2.4*head-8.3*paw)];
 }
 if(idle.ear){
  const [ex,ey,r]=rig.ears[idle.ear<0?0:1],d=Math.hypot(x-ex,y-ey);
  const q=(1-smooth(.22,1,d/r))*(1-smooth(ey+r*.30,ey+r*.83,y));
  return [idle.ear*q,-.38*Math.abs(idle.ear)*q];
 }
 if(idle.tail&&heading!==4){
  const [tx,ty,r,bx,by]=rig.tail, vx=tx-bx,vy=ty-by, len=vx*vx+vy*vy;
  const p=clamp(((x-bx)*vx+(y-by)*vy)/len,0,1);
  const d=Math.hypot(x-bx-p*vx,y-by-p*vy),q=p*p*(1-smooth(.38,1,d/r))*(1-smooth(.76,.88,y/h));
  const scale=idle.tail*q/Math.sqrt(len);
  return [-vy*scale,vx*scale];
 }
 return [0,0];
}
export function makeActorIdlePainter(buffer){
 const normalCache=new WeakMap(),listenCache=new WeakMap();
 function get(pose,cache,PAD){
  let entry=cache.get(pose);
  if(entry)return entry;
  const [sx,sy,w,h]=pose.rect, W=w+PAD*2,H=h+PAD*2;
  const c=buffer(W,H),g=c.getContext('2d',{willReadFrequently:true});
  g.drawImage(pose.sheet,sx,sy,w,h,PAD,PAD,w,h);
  entry={c,g,base:g.getImageData(0,0,W,H).data,out:g.createImageData(W,H),key:null,w,h,W,H};
  cache.set(pose,entry);return entry;
 }
 return function paint(ctx,pose,kind,heading,idle,authoredCat=false){
  const [,,w,h]=pose.rect;
  if(idle.key==='0'){
   ctx.drawImage(pose.sheet,...pose.rect,-pose.foot,-h,w,h);
   return;
  }
  const listening=kind==='cat'&&authoredCat&&(idle.look!==undefined||idle.petTilt!==undefined||idle.petTrack);
  const PAD=listening?8:4,cache=listening?listenCache:normalCache;
  const e=get(pose,cache,PAD),{c,g,base,out,W,H}=e;
  const key=`${heading}:${authoredCat}:${idle.key}`;
  if(e.key!==key){
   const o=out.data,last=(kind==='hero'?Math.ceil(.80*h):Math.ceil((idle.groom||idle.loaf?1:.88)*h))+PAD;
   // Stop at the last moving row; the entire foot/paw strip is byte-exact.
   o.set(base);
   for(let y=0;y<last;y++)for(let x=1;x<W-1;x++){
    const [dx,dy]=idleDisplacement(kind,heading,x-PAD,y-PAD,w,h,idle,authoredCat);
    if(Math.abs(dx)+Math.abs(dy)<.002)continue;
    const xx=clamp(x-dx,0,W-1.001),yy=clamp(y-dy,0,H-1.001);
    const x0=xx|0,y0=yy|0,u=xx-x0,v=yy-y0,p=(y0*W+x0)*4,k=(y*W+x)*4;
    // Premultiplied sampling avoids black outlines or unmatting pixel art
    // when a thin ear silhouette moves across a transparent source pixel.
    const a=(1-u)*(1-v)*base[p+3],b=u*(1-v)*base[p+7];
    const d=(1-u)*v*base[p+W*4+3],f=u*v*base[p+W*4+7],alpha=a+b+d+f;
    o[k+3]=alpha;
    for(let i=0;i<3;i++)o[k+i]=alpha<.5?0:(a*base[p+i]+b*base[p+4+i]+d*base[p+W*4+i]+f*base[p+W*4+4+i])/alpha;
   }
   g.putImageData(out,0,0,0,0,W,Math.max(last,e.last??0));
   e.last=last;
   e.key=key;
  }
  ctx.drawImage(c,-pose.foot-PAD,-h-PAD);
 };
}

// The bench director owns only the cat while a lap visit is underway.
// Its release is always an actual last grounded location, never a fresh
// breadcrumb or an assignment to the apex of an unfinished hop.
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const point=p=>({x:p.x,y:p.y});
const blend=(a,b,q)=>({x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q});
// The lap supports the very same native loaf atlas as the lawn. Choose
// fixed cels at contact, not a transformed standing silhouette.
const lapSettle=[1,2,3,4,5],lapBreathe=[5,6,7,8,7,9,6,5],lapPrepare=[5,11,3,12];
export function catLapLoafCel(phase,elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0)return -1;
 if(phase==='settle')return lapSettle[Math.min(lapSettle.length-1,Math.floor(elapsed/(780/lapSettle.length)))];
 if(phase==='lap')return lapBreathe[Math.floor(elapsed/420)%lapBreathe.length];
 if(phase==='prep-down')return lapPrepare[Math.min(lapPrepare.length-1,Math.floor(elapsed/(235/lapPrepare.length)))];
 return -1;
}
export function catLapTakeoff(phase,elapsed,turn){
 if(!turn||!Number.isFinite(elapsed)||elapsed<0)return null;
 if(phase==='hop-up'&&elapsed<155)return {heading:2,cel:4};
 if(phase!=='anticipate')return null;
 const pivot=turn.length*37;
 if(elapsed<pivot)return {heading:turn[Math.floor(elapsed/37)],cel:-1};
 const load=Math.max(0,Math.min(.999,(elapsed-pivot)/Math.max(1,410-pivot)));
 return {heading:2,cel:Math.min(3,Math.floor(4*load))};
}
export function catLapDismount(phase,elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0)return null;
 if(phase==='prep-down'){
  if(elapsed<48)return null;
  if(elapsed<107)return {heading:0,cel:0};
  if(elapsed<167)return {heading:7,cel:1};
  return {heading:6,cel:2};
 }
 if(phase==='hop-down')return {heading:6,cel:elapsed<228?3:4};
 if(phase==='land')return {heading:6,cel:-1};
 return null;
}
// Resolve the landing with native paw-contact/load key drawings, not a
// raster squeeze. The ground root is unchanged for the entire old hold.
export function catLapGroundContact(phase,elapsed){
 if(phase!=='land'||!Number.isFinite(elapsed)||elapsed<0)return null;
 if(elapsed<105)return {frame:2};
 if(elapsed<198)return {frame:1};
 return null;
}
export function createCatLap({navigation,seed=0x6b312d,pace=112}){
 const random=rng(seed);
 let state=null,readyAt=null,attempted=false,prev=null,visit=0;
 const view=()=>state?{...state.draw,phase:state.name,groundY:state.name==='approach'?state.draw.y:state.launch.y,
  airborne:['hop-up','hop-down'].includes(state.name),airborneGroundY:state.groundY,
  placeAboveBench:['hop-up','settle','lap','prep-down','hop-down'].includes(state.name),
  canStand:false,travel:state.travel,walking:state.name==='approach',
  body:state.body??neutralIdle,landingStride:catLapGroundContact(state.name,Math.max(0,prev-state.at)),takeoff:catLapTakeoff(state.name,Math.max(0,prev-state.at),state.turn),
  wholeLapCel:state.wholeStyle?fullLapCel(state.name,Math.max(0,prev-state.at),state.wholeStyle,state.continuousLanding):-1,
  wholeLapStyle:state.wholeStyle??null,
  dismount:state.hasDismount?catLapDismount(state.name,Math.max(0,prev-state.at)):null,loafCel:catLapLoafCel(state.name,Math.max(0,prev-state.at))}:null;
 function startPhase(name,now){state.name=name;state.at=now;}
 function sample(now,{cat,benchSeated,exitRequested=false,reduced=false,launch,lap,nativeEastLaunch=false,nativeWestDismount=false,fullArt=false,wholeLandingReady=false}){
  const dt=prev===null?0:clamp((now-prev)*.001,0,.08);prev=now;
  const cancel=exitRequested||!benchSeated||reduced;
  if(!benchSeated&&!state){readyAt=null;attempted=false;}
  if(!state){
   if(cancel||attempted||!launch||!lap)return null;
   readyAt??=now+1100+random()*1300;
   if(now<readyAt||!cat||cat.walking)return null;
   attempted=true;
   const route=navigation.findPath(cat,launch);
   if(!route||!navigation.isWalkable(launch.x,launch.y))return null;
   state={name:'approach',at:now,draw:point(cat),launch:point(launch),lap:point(lap),
    groundY:cat.y,route:route.map(point),travel:cat.travel??0,exit:false,hasDismount:nativeWestDismount,hasWholeArt:fullArt,continuousLanding:wholeLandingReady&&nativeWestDismount};
   if(!state.route.length&&dist(cat,launch)>.01){state=null;return null;}
  }
  const s=state;
  if(cancel)s.exit=true;
  const release=()=>{
   const out={phase:'release',canStand:true,release:point(s.draw),travel:s.travel};
   if(s.name==='anticipate'&&s.turn&&Number.isInteger(cat?.heading))out.cancelHeading=cat.heading;
   else if(s.name==='land'&&s.hasDismount)out.cancelHeading=6;
   state=null;return out;
  };
  if(s.name==='approach'){
   if(s.exit)return release();
   let budget=dt*pace;
   while(budget>0&&s.route.length){
    const p=s.route[0],d=dist(s.draw,p),step=Math.min(d,budget);
    if(d>.001){
     const next=blend(s.draw,p,step/d);
     if(!navigation.lineClear(s.draw,next))return release();
     s.draw=next;s.travel+=step;s.groundY=next.y;
    }
    budget-=step;if(d<=step||d<.001)s.route.shift();
   }
   if(!s.route.length){
    if(dist(s.draw,s.launch)>.25)return release();
    if(s.hasWholeArt)s.wholeStyle=visit%2===0?'palms':'folded';
    if(nativeEastLaunch)s.turn=benchTurnHeadings(cat?.heading??2,s.wholeStyle?1:2);
    startPhase('anticipate',now);
   }
  }else if(s.name==='anticipate'){
   if(s.exit)return release();
   const q=clamp((now-s.at)/410,0,1);s.body=s.turn?neutralIdle:catLoaf(.80*q);
   if(q>=1)startPhase('hop-up',now);
  }else if(s.name==='hop-up'){
   const q=clamp((now-s.at)/450,0,1);
   s.draw=blend(s.launch,s.lap,q);s.draw.y-=25*sin(pi*q);
   s.body=catLoaf(.8*(1-smooth(0,.30,q))+.7*smooth(.72,1,q));
   if(q>=1)startPhase('settle',now);
  }else if(s.name==='settle'){
   const q=clamp((now-s.at)/780,0,1);
   s.body=catLoaf(.7+.3*smooth(0,1,q));
   if(q>=1){if(!s.exit&&s.wholeStyle)visit++;startPhase(s.exit?'prep-down':'lap',now);}
  }else if(s.name==='lap'){
   if(s.exit)startPhase('prep-down',now);
  }else if(s.name==='prep-down'){
   const q=clamp((now-s.at)/235,0,1);
   s.body=catLoaf(1-.24*q);
   if(q>=1)startPhase('hop-down',now);
  }else if(s.name==='hop-down'){
   const q=clamp((now-s.at)/465,0,1);
   s.draw=blend(s.lap,s.launch,q);s.draw.y-=20*sin(pi*q);
   s.body=catLoaf(.76*(1-smooth(0,.45,q))+.81*smooth(.77,1,q));
   if(q>=1)startPhase('land',now);
  }else if(s.name==='land'){
   const q=clamp((now-s.at)/480,0,1);
   s.body=catLoaf(.81*(1-smooth(0,1,q)));
   if(q>=1)return release();
  }
  return view();
 }
 return {sample,view,reset(){state=null;readyAt=prev=null;attempted=false;visit=0;}};
}
