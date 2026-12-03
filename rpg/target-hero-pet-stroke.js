const clamp=x=>Math.min(1,Math.max(0,x));
// Coordinates local to original SE actor pivots. The first seven are
// the calico's forehead, neck, back, and tail ROOT. The last three lift
// the heroine's hand clear of the body before returning to the forehead.
export const petStrokeSockets=Object.freeze([[6,-42],[2,-40],[-3,-36],[-6,-33],[-10,-30],[-13,-29],[-14,-27],[-14,-34],[-10,-42],[-4,-46]].map(Object.freeze));
const strokeClock=[0,100,205,310,420,525,640,765,900,1040];
export const petFullStrokePeriod=1190;
// Forehead through tail-root contact ends when the hand first lifts.
export const petFullStrokeContactMs=strokeClock[7];
const palm=([x,y])=>[60+(x-6)*1.02,-12+(y+42)*1.02];
const project=({x,y},[dx,dy],z)=>({x:x+dx*z,y:y+dy*z});
export function heroPetStrokePlan(hero,cat,scaleAt){
 if(!hero||!cat||hero.heading!==1||cat.heading!==1)return null;
 const ah=scaleAt(hero.groundY??hero.y),ac=scaleAt(cat.groundY??cat.y);
 const points=petStrokeSockets.map((socket,i)=>{
  const hand=project(hero,palm(socket),ah),head=project(cat,socket,ac);
  return {hand,head,error:Math.hypot(hand.x-head.x,hand.y-head.y),contact:i<7};
 });
 return points.slice(0,7).every(m=>m.error<=3)?points:null;
}
export function heroPetStrokeAt(time,plan){
 if(!plan||!Number.isFinite(time))return null;
 const elapsed=Math.max(0,time)%petFullStrokePeriod;
 let i=0;
 while(i+1<strokeClock.length&&elapsed>=strokeClock[i+1])i++;
 const [x,y]=petStrokeSockets[i];
 return {frame:i,mark:plan[i],track:{x,y,weight:i<7?clamp(elapsed/185)*(.62+.38*i/6):[.70,.32,0][i-7],progress:Math.min(1,i/6)}};
}
export const catBackPetPose=stroke=>{
 if(!stroke?.track?.weight)return null;
 const {x,y,weight,progress}=stroke.track;
 const intensity=Math.round(weight*16)/16;
 return {key:'cat-back-stroke:'+stroke.frame+':'+intensity,action:'cat-back-stroke',
  petTrack:{x,y,weight:intensity,progress},tail:progress*intensity*3.6};
};

export function paintStrokeHand(ctx,sprite,actor,z,frame){
 if(!sprite||!petStrokeSockets[frame])return;
 const [px,py]=palm(petStrokeSockets[frame]),[,,w,h]=sprite.rect;
 ctx.save();ctx.translate(actor.x,actor.y);ctx.scale(z,z);
 ctx.beginPath();ctx.ellipse(px-2,py-2,11.5,8.5,0,0,Math.PI*2);ctx.clip();
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(sprite.sheet,...sprite.rect,-sprite.foot,-h+sprite.yRise,w,h);ctx.restore();
}

export function heroPetStrokeWithdrawal(plan,lastFrame,time,lastPose=null){
 if(!plan||lastFrame===null||time<0||time>=135)return null;
 // An early interruption starts beside the cat's actual head, not at
 // the imagined last stroke. Ease pressure out at the same body socket.
 if(lastPose?.frame===lastFrame&&lastFrame<4){
  const i=time<34?lastFrame:lastFrame>1&&time<86?8:9;
  const u=clamp((time-34)/101),gain=1-u*u*(3-2*u);
  return {frame:i,mark:plan[i],track:{...lastPose.track,weight:lastPose.track.weight*gain}};
 }
 const first=lastFrame>=4&&lastFrame<=7?7:lastFrame===2||lastFrame===3||lastFrame===8?8:9;
 const i=time<70?first:Math.min(9,first+1),[x,y]=petStrokeSockets[i];
 return {frame:i,mark:plan[i],track:{x,y,weight:[.42,.22,0][i-7]*(1-clamp(time/135)),progress:1}};
}
