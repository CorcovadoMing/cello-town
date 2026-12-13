// The companion's real navigation root stays at the launch point while
// airborne/on furniture. This state supplies only a temporary render root.
const HOLD={lap:11000,bench:17000,table:17443,"table-play":8400,"long-bench":24500};
const UP=580, DOWN=500, APPROACH_LIMIT=7600, DWELL=3200, UP_PREPARE=.28;
// Existing full-body takeoff cels 3–4 show the paws off their support.
export function patioCatTakeoffCel(progress){
 return progress<=UP_PREPARE?Math.min(2,Math.max(0,Math.floor(progress/.10))):progress<.52?3:4;
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const clamp=n=>Math.max(0,Math.min(1,n));
const point=p=>p&&[p.x,p.y].every(Number.isFinite);
const copy=p=>({x:p.x,y:p.y});
const ease=n=>n*n*(3-2*n);
const lerp=(a,b,t)=>a+(b-a)*t;
export function createPatioCat({repeatMs=30*60*1000}={}){
 let active=null,seatId=null,readyAt=Infinity,lastAt=-Infinity,nextSearch=-Infinity;
 const endedAt=new Map(),failedUntil=new Map();
 function finish(now){
  if(active?.touched)endedAt.set(active.kind,now);
  active=null;readyAt=now+DWELL;
 }
 function view(now,{seat,cat,options=[],walkable=()=>false,blocked=false,hardReset=false,reduceMotion=false,approachFailed=false}={}){
  if(!Number.isFinite(now)||now<lastAt) return null;
  lastAt=now;
  const entered=seat?.id!==seatId;
  if(entered){seatId=seat?.id;readyAt=now+DWELL;nextSearch=readyAt;}
  if(hardReset){finish(now);return null;}
  // Reduced motion prevents new activity. If already aloft, land on the
  // original walkable root before releasing the grounded companion.
  if(reduceMotion){
   if(!active||active.phase==='approach'){finish(now);return null;}
   blocked=true;
  }
  if(active){
   const a=active;
   const expired=a.phase==='perch'&&now-a.at>=a.hold;
   const canceled=blocked||!seat||seat.id!==a.seatId;
   if(a.phase==='approach'){
    if(canceled||approachFailed||!point(cat)||!walkable(a.launch)||now-a.at>=Math.max(APPROACH_LIMIT,Math.min(16000,a.approachMs||0))){
     if(!canceled)failedUntil.set(a.kind,now+15000);
     finish(now);return null;
    }
    if(distance(cat,a.launch)>.75||cat.walking)return {phase:'approach',kind:a.kind,goal:copy(a.launch)};
    // Exactly use the live navigation root; no teleport even if stepToward
    // reported arrival inside its numerical tolerance.
    a.ground=copy(cat);a.phase='up';a.at=now;
   }else if(a.phase==='up'&&canceled&&now-a.at<=UP*UP_PREPARE){
    // The paws have not left the ground. Avoid a false landing hop.
    finish(now);return null;
   }else if(a.phase!=='down'&&(canceled||expired)){
    a.from=position(a,now);a.airAbort=a.phase==='up';
    // A low interrupted hop lands sooner than a completed leap. Timing
    // follows its actual painted lift; natural dismounts stay unchanged.
    const lift=Math.max(0,a.ground.y-a.from.y);
    a.downMs=a.airAbort?Math.round(270+230*Math.min(1,Math.sqrt(lift/42))):DOWN;
    a.phase='down';a.at=now;
   }
   if(a.phase==='up'&&now-a.at>=UP){a.phase='perch';a.at=now;a.touched=a.kind!=='table-play';}
   if(a.phase==='down'&&now-a.at>=a.downMs){finish(now);return null;}
   const xy=position(a,now),u=clamp((now-a.at)/(a.phase==='down'?a.downMs:UP));
   return {phase:a.phase,kind:a.kind,pose:a.phase==='perch'?a.pose:'hop',
    heading:a.heading,surfaceId:a.surfaceId,x:xy.x,y:xy.y,groundY:a.ground.y,
    drawDepth:a.drawDepth,
    // Even on a canceled upward hop, keep the hero seated until the
    // render root is back on the companion's real ground root.
    holdHero:a.kind==='lap',
    maxHold:a.hold,poseProgress:a.phase==='perch'?clamp((now-a.at)/a.hold):u};
  }
  if(blocked||!seat?.id||!point(cat)||now<readyAt||now<nextSearch)return null;
  const choice=(typeof options==='function'?options():options).filter(o=>Object.hasOwn(HOLD,o.kind)&&point(o.launch)&&point(o.land)&&
   typeof o.surfaceId==='string'&&Number.isFinite(o.drawDepth)&&Number.isInteger(o.heading)&&o.heading>=0&&o.heading<8&&
   ['lap','rest','groom','play'].includes(o.pose)&&distance(o.land,o.launch)>4&&
   walkable(o.launch)&&now>=(failedUntil.get(o.kind)??-Infinity)&&now-(endedAt.get(o.kind)??-Infinity)>=repeatMs)
   .sort((a,b)=>(endedAt.get(a.kind)??-1)-(endedAt.get(b.kind)??-1)||(a.rank??0)-(b.rank??0)||distance(cat,a.launch)-distance(cat,b.launch))[0];
  if(!choice){nextSearch=now+300;return null;}
  active={...choice,hold:choice.kind==='table'&&Number.isFinite(choice.durationMs)&&choice.durationMs>=15000?choice.durationMs:HOLD[choice.kind],launch:copy(choice.launch),land:copy(choice.land),at:now,phase:'approach',seatId:seat.id};
  return {phase:'approach',kind:active.kind,goal:copy(active.launch)};
 }
 function position(a,now){
  if(a.phase==='perch')return a.land;
  const down=a.phase==='down',from=down?a.from:a.ground,to=down?a.ground:a.land;
  const timeline=clamp((now-a.at)/(down?a.downMs:UP));
  if(down&&a.airAbort){
   // This cat is already airborne. The regular push from a supporting
   // seat would hold midair for .30 of the descent and lift a second time.
   // Carry the already-painted position into a continuous falling path.
   // Keep the same initial slope, but end at rest before handing back the ground root.
   const s=timeline*(.35+timeline*(2.3-1.65*timeline));
   return {x:lerp(from.x,to.x,s),y:lerp(from.y,to.y,s)};
  }
  const prepare=down?.30:UP_PREPARE,t=clamp((timeline-prepare)/(1-prepare)),s=ease(t);
  // Preserve endpoints; vertical arc supplies lift rather than stretching cels.
  const curve=Math.sin(Math.PI*t);
  return {x:lerp(from.x,to.x,s),y:lerp(from.y,to.y,s)-(down?9*curve*curve:16*curve)};
 }
 function markPawVisible(){
  if(active?.kind==='table-play'&&active.phase==='perch')active.touched=true;
 }
 return {sample:view,markPawVisible,reset(now){if(Number.isFinite(now)&&active?.touched)endedAt.set(active.kind,now);active=null;seatId=null;readyAt=Infinity;lastAt=-Infinity;nextSearch=-Infinity;if(!Number.isFinite(now))endedAt.clear();failedUntil.clear();}};
}
