// Character-specific companion. Village cats keep their own schedules.
// All points use the camera/scene's world coordinates; never snap across walls.
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const point=(p)=>({x:p.x,y:p.y});
const valid=(p)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
export function createCompanion({navigation,initial,gap=38,pace=128,catchUp=192,runPace=pace}){
 if(!valid(initial)||!navigation.isWalkable(initial.x,initial.y)||!navigation.findPath||!navigation.lineClear)throw new TypeError('Companion must start on navigable ground');
 let cat={...point(initial),facing:'right',walking:false,travel:0},trail=[],route=[],lastGoal=null,queued=null,rejoining=false,leaderLast=null;
 const spacing=Math.max(2,gap/9), settle=gap*.28;
 function breadcrumb(target){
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
 function follow(player,elapsed){
  if(!valid(player)||!Number.isFinite(elapsed)||elapsed<=0)return {...cat};
  const dt=Math.min(.10,elapsed),distance=d(cat,player);
  const leadSpeed=leaderLast?d(player,leaderLast)/elapsed:0;leaderLast=point(player);
  const running=player.locomotionMode==='run';
  const limit=distance>gap*2.75?catchUp:(running?runPace:pace);
  let left=dt*limit;
  const crumb=breadcrumb(player),crumbDistance=d(cat,crumb),nearCrumb=crumbDistance<settle;
  cat.walking=false;
  // Screen proximity is not reachable proximity across a bench, root or wall.
  // Once a breadcrumb has already been reached, look for a route to the
  // player itself instead of repeatedly settling on the wrong side.
  const close=distance<gap||nearCrumb,clearWhenClose=(close||rejoining)&&navigation.lineClear(cat,player);
  if(close&&!clearWhenClose)rejoining=true;
  // While the person is walking along a clear breadcrumb, match that pace
  // and close the error gradually instead of catching up, stopping, repeat.
  // Leave obstacle routing and the normal settled distance untouched.
  const steady=player.walking===true&&leadSpeed>1&&!rejoining&&distance>=gap*.70&&navigation.lineClear(cat,crumb);
  if(clearWhenClose&&!steady&&(rejoining?distance<gap*.62:close)){
   route=[];lastGoal=null;queued=null;rejoining=false;return {...cat};
  }
  const goal=steady?crumb:close||rejoining?player:crumb;
  if(steady)left=dt*Math.max(0,Math.min(limit,leadSpeed+(crumbDistance-1.4)*6));
  // Prefer the player’s breadcrumb. Only plan around a bend when the
  // original navigation cannot move there directly.
  if(navigation.lineClear(cat,goal)){route=[goal];lastGoal=point(goal);queued=null;}
  else if((!lastGoal||d(lastGoal,goal)>spacing*2.2)&&(!queued||d(queued,goal)>spacing*2.2)){
   queued=point(goal);
   const next=navigation.findPath(cat,goal);
   if(Array.isArray(next)&&next.length){route=next.map(point);lastGoal=point(goal);queued=null;}
  }
  for(let i=0;i<5&&route.length&&left>1e-6;i++){
   const aim=route[0],dx=aim.x-cat.x,dy=aim.y-cat.y,range=Math.hypot(dx,dy);
   if(range<1e-6){route.shift();continue;}
   const step=Math.min(left,range),ratio=step/range,next={x:cat.x+dx*ratio,y:cat.y+dy*ratio};
   if(!navigation.isWalkable(next.x,next.y)||!navigation.lineClear(cat,next)){route=[];lastGoal=null;break;}
   cat.x=next.x;cat.y=next.y;cat.walking=true;cat.travel+=step;
   cat.facing=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'back':'front');
   left-=step;if(step===range)route.shift();
  }
  return {...cat};
 }
 function rebase(ground,travel=cat.travel){
  if(!valid(ground)||!navigation.isWalkable(ground.x,ground.y))return false;
  Object.assign(cat,point(ground),{walking:false,travel});
  trail=[];route=[];lastGoal=queued=leaderLast=null;rejoining=false;
  return true;
 }
 return {follow,rebase,view:()=>({...cat})};
}
