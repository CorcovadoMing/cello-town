const range=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

// The actor's foot contact is a small, local dynamic obstacle for the cat,
// not a change to town collision or to authored lap/petting contacts.
export function companionSegmentClear(a,b,leader,radius){
 const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy;
 const ax=a.x-leader.x,ay=a.y-leader.y,d0=Math.hypot(ax,ay);
 if(l<1e-12)return d0>=radius-.001;
 if(d0<radius-.001)return ax*dx+ay*dy>=-.001&&range(b,leader)>d0+1e-6;
 const t=Math.max(0,Math.min(1,-(ax*dx+ay*dy)/l));
 return Math.hypot(ax+t*dx,ay+t*dy)>=radius-.001;
}

export function aroundCompanionLeader(nav,a,b,leader,radius,{preferBehind=false}={}){
 const clear=(p,q)=>companionSegmentClear(p,q,leader,radius)&&nav.lineClear(p,q);
 if(clear(a,b))return [b];
 if(range(b,leader)<radius)return null;
 const nodes=[a,b],r=radius+13;
 for(let i=0;i<12;i++){
  const t=i*Math.PI/6,p={x:leader.x+r*Math.cos(t),y:leader.y+r*Math.sin(t)};
  if(nav.isWalkable(p.x,p.y))nodes.push(p);
 }
 const cost=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),seen=new Set();
 cost[0]=0;
 while(seen.size<nodes.length){
  let i=-1;for(let j=0;j<nodes.length;j++)if(!seen.has(j)&&(i<0||cost[j]<cost[i]))i=j;
  if(i<0||!Number.isFinite(cost[i]))break;
  if(i===1){
   const path=[];
   for(let j=1;j>0;j=prev[j])path.unshift(nodes[j]);
   return path;
  }
  seen.add(i);
  for(let j=1;j<nodes.length;j++){
   if(seen.has(j)||!clear(nodes[i],nodes[j]))continue;
   const step=range(nodes[i],nodes[j]);
   // A rear arc can keep a small stationary companion in front of the
   // heroine instead of hidden by her case. This is path choice, not draw order.
   const hides=preferBehind&&(nodes[i].y+nodes[j].y)*.5>leader.y+3&&
    Math.abs((nodes[i].x+nodes[j].x)*.5-leader.x)<radius+15;
   const c=cost[i]+step*(hides?2.8:1);
   if(c<cost[j]-.0001){cost[j]=c;prev[j]=i;}
  }
 }
 return null;
}

export function visibleCompanionSide(nav,cat,leader,{separation=62,radius=24,foregroundOnly=false}={}){
 const preferred=cat.x<leader.x-4?-1:1;
 for(const sign of [preferred,-preferred]){
  for(const dy of foregroundOnly?[18,32]:[18,32,0,-18]){
   const p={x:leader.x+sign*separation,y:leader.y+dy};
   if(!nav.isWalkable(p.x,p.y)||!nav.lineClear(leader,p))continue;
   const path=nav.findPath(cat,p);
   if(!Array.isArray(path)||!path.length)continue;
   let from=cat;
   const result=[];
   for(const dst of path){
    const section=aroundCompanionLeader(nav,from,dst,leader,radius);
    if(!section){result.length=0;break;}
    result.push(...section);from=dst;
   }
   if(result.length)return {p,path:result};
  }
 }
 return null;
}

// Proactive yield from the player's actual movement direction. Aim sideways before the heroine reaches the
// cat, without slowing her or introducing a new stationary preference.
export function companionYieldPoint(nav,cat,player,{visibleOnly=false,aheadLimit=95,sideLimit=34,preferSide=0}={}){
 const dir=player.walkDirection;
 const norm=Math.hypot(dir?.x,dir?.y);
 if(!player.walking||!Number.isFinite(norm)||norm<.0001)return null;
 const x=dir.x/norm,y=dir.y/norm,dx=cat.x-player.x,dy=cat.y-player.y;
 const ahead=dx*x+dy*y,side=dy*x-dx*y;
 if(ahead<-16||ahead>aheadLimit||Math.abs(side)>=sideLimit)return null;
 const cross={x:player.x+x*ahead,y:player.y+y*ahead};
 const candidates=[];
 for(const sign of [-1,1]){
  if(preferSide&&sign!==preferSide)continue;
  for(const clearance of visibleOnly?[47,39,30,27]:[47,39]){
   const offset=sign*clearance-side;
   if(visibleOnly&&(Math.abs(offset)<2||sideLimit>34&&sign*side>=clearance-1))continue;
   const p={x:cat.x-y*offset,y:cat.y+x*offset};
   if(!nav.isWalkable(p.x,p.y)||!nav.lineClear(cat,p)||!companionSegmentClear(cat,p,player,21))continue;
   // A clear floor gap alone is not enough. In the room's fixed camera
   // a lower foot contact sorts in front; an equally safe sideways step
   // behind the heroine can hide the entire cat under her silhouette.
   const horizontal=Math.abs(p.x-cross.x),depth=p.y-cross.y;
   if(visibleOnly&&depth<0&&horizontal<45)continue;
   // A narrow pocket is reserved for the foreground. Never tighten a
   // behind-the-actor dodge or have the cat step back into the lane.
   if(clearance<39&&(depth<24||Math.abs(side)>=clearance-2))continue;
   const occlusion=depth<0?Math.max(0,45-horizontal)*1.8:0;
   candidates.push({p,cost:Math.abs(offset)*.20- Math.min(horizontal,42)*.28
     -Math.min(Math.max(depth,0),42)*.33+occlusion+(47-clearance)*.25});
  }
 }
 candidates.sort((a,b)=>a.cost-b.cost);
 return candidates[0]?.p??null;
}

// The visible pose sits on the timber, not at the player's path approach.
// Unlike a standing player, that point need not itself be walkable.
export function visiblePatioRest(nav,cat,seat){
 const preferred=cat.x<seat.x?-1:1;
 for(const sign of [preferred,-preferred])for(const dy of [30,46,60])for(const dx of [62,74]){
  const p={x:seat.x+sign*dx,y:seat.y+dy};
  if(!nav.isWalkable(p.x,p.y))continue;
  const path=nav.findPath(cat,p);
  if(!path?.length||path.length>6)continue;
  let from=cat;const result=[];
  for(const to of path){
   const leg=aroundCompanionLeader(nav,from,to,seat,26);
   if(!leg){result.length=0;break;}
   result.push(...leg);from=to;
  }
  let distance=0;from=cat;
  for(const to of result){distance+=range(from,to);from=to;}
  if(result.length&&distance<=235)return result;
 }
 return null;
}
