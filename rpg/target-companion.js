import {aroundCompanionLeader,companionSegmentClear,visibleCompanionSide,visiblePatioRest,companionYieldPoint} from './target-companion-clearance.js?v=415-foreground-rest-option';
// Character-specific companion. Village cats keep their own schedules.
// All points use the camera/scene's world coordinates; never snap across walls.
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const point=(p)=>({x:p.x,y:p.y});
const valid=(p)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
export function createCompanion({navigation,initial,gap=38,pace=128,catchUp=192,runPace=pace,temperament=false,idleClearance=false,recallGap=null}){
 if(!valid(initial)||!navigation.isWalkable(initial.x,initial.y)||!navigation.findPath||!navigation.lineClear)throw new TypeError('Companion must start on navigable ground');
 let cat={...point(initial),facing:'right',walking:false,travel:0},trail=[],route=[],lastGoal=null,queued=null,rejoining=false,leaderLast=null;
 const spacing=Math.max(2,gap/9);
 const calm=temperament===true?{}:temperament;
 const radius=calm?.radius??106;
 const wait=calm?.idleDelay??6.4;
 const clearance=idleClearance===true?{}:idleClearance,r=clearance?.radius??24;
 let leader=null,side=null,seatSide=null;
 let restStep=null,nextRestAt=0,restHoldUntil=0;let age=0,idle=0,quietUntil=wait,outing=null,called=false,expedition=0,mode='follow',desiredGap=gap;
 function resetTemper(){
  idle=0;quietUntil=age+wait;outing=null;called=false;mode='follow';desiredGap=gap;leader=side=seatSide=null;
 }
 function clearRoute(){route=[];lastGoal=queued=null;}
 function pickOuting(player){
  const turn=expedition++*2.399963+Math.atan2(cat.y-player.y,cat.x-player.x);
  for(let attempt=0;attempt<12;attempt++){
   const angle=turn+attempt*2.399963, range=radius*(.55+.20*Math.sin(expedition*1.75+attempt));
   const dest={x:player.x+Math.cos(angle)*range,y:player.y+Math.sin(angle)*range*.78};
   if(d(cat,dest)<28||!navigation.isWalkable(dest.x,dest.y)||!navigation.lineClear(cat,dest))continue;
   // Direct outbound and a valid return both remain within the small area.
   const back=navigation.findPath(dest,cat);
   if(!Array.isArray(back)||!back.length||back.some(p=>d(p,player)>radius))continue;
   return {home:point(cat),goal:dest,leader:point(player),until:age+1.4+expedition%3*.5,returning:false};
  }
  return null;
 }
 function moveRoute(left,beforeStep){
  for(let i=0;i<5&&route.length&&left>1e-6;i++){
   let aim=route[0];
   if(clearance&&leader&&!companionSegmentClear(cat,aim,leader,r)){
    const around=aroundCompanionLeader(navigation,cat,aim,leader,r);
    if(!around){clearRoute();break;}
    route.splice(0,1,...around);aim=route[0];
   }
   const dx=aim.x-cat.x,dy=aim.y-cat.y,range=Math.hypot(dx,dy);
   if(range<1e-6){route.shift();continue;}
   const step=Math.min(left,range),ratio=step/range,next={x:cat.x+dx*ratio,y:cat.y+dy*ratio};
   if(!navigation.isWalkable(next.x,next.y)||!navigation.lineClear(cat,next)){clearRoute();break;}
   if(beforeStep&&!beforeStep(cat,aim))return;
   cat.x=next.x;cat.y=next.y;cat.walking=true;cat.travel+=step;
   cat.facing=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'back':'front');
   left-=step;if(step===range)route.shift();
  }
 }

 function yieldTo(player,dt,options){
  if(!Number.isFinite(dt)||dt<=0)return null;
  const goal=companionYieldPoint(navigation,cat,player,options);
  if(!goal)return null;
  // Keep the breadcrumb input current; never pursue a stale retarget
  // after the short avoidance step.
  breadcrumb(player,gap);leaderLast=point(player);
  clearRoute();outing=null;idle=0;quietUntil=age+wait;mode=called?'called':'follow';cat.walking=false;
  route=[goal];moveRoute(Math.min(dt,.04)*Math.min(catchUp,320));
  clearRoute();
  return {...cat};
 }
 function breadcrumb(target,gap){
  const last=trail.at(-1);
  if(!last||d(last,target)>=spacing)trail.push(point(target));
  if(trail.length>90)trail.shift();
  let remaining=gap,tip=target;
  for(let i=trail.length-1;i>=0;i--){
   const prev=trail[i],len=d(prev,tip);
   if(len>=remaining){
    const q=remaining/len;return {x:tip.x+(prev.x-tip.x)*q,y:tip.y+(prev.y-tip.y)*q};
   }
   remaining-=len;tip=prev;
  }
  return tip;
 }
 function follow(player,elapsed,{roamAllowed=true,beforeStep,beforeOutingReturn,seatedView=null,standingFaceHidden=false,preferRest=false,restFacing=false}={}){
  if(!valid(player)||!Number.isFinite(elapsed)||elapsed<=0)return {...cat};
  const dt=Math.min(.10,elapsed),distance=d(cat,player);
  const leadSpeed=leaderLast?d(player,leaderLast)/elapsed:0;leaderLast=point(player);
  leader=clearance?player:null;
  const running=player.locomotionMode==='run';
  if(calm){
   age+=dt;
   const moving=player.walking===true||leadSpeed>8;
   if(moving||!roamAllowed){
    if(side&&!side.arrived)clearRoute();
    side=null;
   }
   if(clearance&&moving&&called){called=rejoining=false;clearRoute();}
   if(moving||!roamAllowed||called){
    idle=0;quietUntil=age+wait;
    if(outing){outing=null;clearRoute();rejoining=true;}
   }else idle+=dt;
   if(moving||!roamAllowed||called||!preferRest){restHoldUntil=0;if(restStep){restStep=null;clearRoute();}}
   if(restHoldUntil>age){cat.walking=false;mode='follow';return {...cat};}
   if(!restStep&&preferRest&&!restFacing&&!outing&&!called&&!moving&&roamAllowed&&idle>=3.5&&age>=nextRestAt&&distance>=52&&distance<=radius){
    const goal={x:cat.x+17,y:cat.y+17};
    if(navigation.isWalkable(goal.x,goal.y)&&navigation.lineClear(cat,goal)&&d(goal,player)>=48&&d(goal,player)<=radius&&companionSegmentClear(cat,goal,player,r)){
     clearRoute();restStep=goal;route=[goal];nextRestAt=age+65;quietUntil=age+8;
    }else nextRestAt=age+10;
   }
   if(restStep){
    cat.walking=false;mode='follow';moveRoute(dt*pace*.42);
    if(!route.length||d(cat,restStep)<.1){if(d(cat,restStep)<1){restHoldUntil=age+7;quietUntil=age+8;}restStep=null;clearRoute();}
    return {...cat};
   }
   if(!outing&&!called&&!moving&&roamAllowed&&(!side||side.arrived)&&idle>=wait&&age>=quietUntil&&distance<=radius&&navigation.lineClear(cat,player)){
    outing=pickOuting(player);quietUntil=age+wait+1.8;
   }
   if(outing){
    cat.walking=false;
    if(!outing.returning&&age>=outing.until){outing.returning=true;outing.goal=outing.home;}
    if(!navigation.lineClear(cat,outing.goal)){outing=null;clearRoute();rejoining=true;}
    else{
     mode=outing.returning?'return':'explore';
     route=[outing.goal];
     moveRoute(dt*pace*(outing.returning?.43:.32),outing.returning&&!outing.departed&&beforeOutingReturn
      ? (root,aim)=>{if(!beforeOutingReturn(root,aim))return false;outing.departed=true;return true;}
      : beforeStep);
     if(outing.returning&&d(cat,outing.goal)<1.5){
      outing=null;clearRoute();mode='follow';idle=0;quietUntil=age+wait+1;
     }
     return {...cat};
    }
   }
   mode=called?'called':'follow';
   if(seatSide&&(moving||called||seatSide.id!==seatedView?.id)){
    if(seatSide.engaged)clearRoute();
    seatSide=null;
   }
   if(clearance&&!moving&&!called&&seatedView){
    if(!seatSide&&!cat.walking&&seatedView.hidden){
     const path=visiblePatioRest(navigation,cat,seatedView);
     seatSide={id:seatedView.id,engaged:!!path};
     if(path){clearRoute();route=path;}
    }
    if(seatSide?.engaged){
     leader=seatedView;
     cat.walking=false;moveRoute(dt*pace*.56);
     return {...cat};
    }
   }
   if(clearance&&!moving&&(called||roamAllowed)){
    const separated=Math.abs(cat.x-player.x)>=(clearance.visibleX??54);
    if(!side&&(called||((!separated||standingFaceHidden)&&distance<=radius))){
     const chosen=visibleCompanionSide(navigation,cat,player,{...clearance,radius:r,foregroundOnly:!called&&standingFaceHidden});
     if(chosen){side={...chosen,leader:point(player),arrived:false};route=chosen.path.slice();}
    }
    if(side&&d(side.leader,player)<4){
     cat.walking=false;
     if(!side.arrived){
      if(!route.length&&d(cat,side.p)>1){side=null;}
      else{
       moveRoute(dt*pace*(called?1:.78),beforeStep);
       if(d(cat,side.p)<.75){
        side.arrived=true;clearRoute();called=rejoining=false;mode='follow';idle=0;quietUntil=age+wait;
       }
      }
     }
     if(side)return {...cat};
    }else if(side){side=null;clearRoute();}
   }
   // Personal space changes while following a moving leader, not while
   // sharing a settled spot. Otherwise the shrinking idle target crosses
   // the cat's current distance every few seconds and cues one-tick steps.
   // An explicit call can still shorten the gap and take over immediately.
   if(moving||called){
    const target=called?(recallGap??gap*.51):gap*(1+.18*Math.sin(age*.36)+.11*Math.sin(age*.19+1.6));
    desiredGap+=(target-desiredGap)*Math.min(1,dt*(called?3.8:.82));
   }
  }
  const activeGap=calm?desiredGap:gap,settle=activeGap*.28;
  const limit=distance>gap*2.75?catchUp:(running?runPace:pace);
  let left=dt*limit;
  const crumb=breadcrumb(player,activeGap),crumbDistance=d(cat,crumb),nearCrumb=crumbDistance<settle;
  cat.walking=false;
  // Screen proximity is not reachable proximity across a bench, root or wall.
  // Once a breadcrumb has already been reached, look for a route to the
  // player itself instead of repeatedly settling on the wrong side.
  const close=distance<activeGap||(!called&&nearCrumb),clearWhenClose=(close||rejoining)&&navigation.lineClear(cat,player);
  if(close&&!clearWhenClose)rejoining=true;
  // While the person is walking along a clear breadcrumb, match that pace
  // and close the error gradually instead of catching up, stopping, repeat.
  // Leave obstacle routing and the normal settled distance untouched.
  const steady=player.walking===true&&leadSpeed>1&&!rejoining&&distance>=activeGap*.70&&navigation.lineClear(cat,crumb);
  if(clearWhenClose&&!steady&&(rejoining?distance<(called?(recallGap===null?gap*.49:recallGap-gap*.02):activeGap*.62):close)){
   clearRoute();rejoining=false;called=false;mode='follow';return {...cat};
  }
  let goal=steady?crumb:close||rejoining?player:crumb;
  if(clearance&&d(goal,player)<r+.25){
   // A rejoin used to target the player's exact root when there was no
   // accessible breadcrumb. That point is now a dynamic obstacle too.
   if(d(crumb,player)>r+3&&navigation.isWalkable(crumb.x,crumb.y))goal=crumb;
   else{
    const legal=visibleCompanionSide(navigation,cat,player,{...clearance,radius:r});
    if(!legal){clearRoute();return {...cat};}
    route=legal.path;lastGoal=legal.p;queued=null;
    moveRoute(left,beforeStep);return {...cat};
   }
  }
  if(steady)left=dt*Math.max(0,Math.min(limit,leadSpeed+(crumbDistance-1.4)*6));
  // Prefer the player’s breadcrumb. Only plan around a bend when the
  // original navigation cannot move there directly.
  if(navigation.lineClear(cat,goal)){route=[goal];lastGoal=point(goal);queued=null;}
  else if((!lastGoal||d(lastGoal,goal)>spacing*2.2)&&(!queued||d(queued,goal)>spacing*2.2)){
   queued=point(goal);
   const next=navigation.findPath(cat,goal);
   if(Array.isArray(next)&&next.length){route=next.map(point);lastGoal=point(goal);queued=null;}
  }
  moveRoute(left,beforeStep);
  return {...cat};
 }
 function stepToward(goal,elapsed){
  cat.walking=false;
  if(!valid(goal)||!Number.isFinite(elapsed)||elapsed<0||!navigation.isWalkable(goal.x,goal.y)||!navigation.lineClear(cat,goal))return {cat:{...cat},blocked:true};
  if(d(cat,goal)<.05)return {cat:{...cat},finished:true};
  leader=null;clearRoute();route=[point(goal)];
  moveRoute(Math.min(.04,elapsed)*Math.min(pace,112));
  return {cat:{...cat},finished:false};
 }
 function rebase(ground,travel=cat.travel){
  if(!valid(ground)||!navigation.isWalkable(ground.x,ground.y))return false;
  Object.assign(cat,point(ground),{walking:false,travel});
  trail=[];clearRoute();leaderLast=null;rejoining=false;resetTemper();
  return true;
 }
 function call(){
  if(!calm)return false;
  outing=null;side=null;clearRoute();called=true;rejoining=true;mode='called';idle=0;quietUntil=age+wait;
  return true;
 }
 return {follow,yieldTo,stepToward,rebase,call,behavior:()=>({mode,desiredGap,outing:outing?point(outing.goal):null}),view:()=>({...cat})};
}
