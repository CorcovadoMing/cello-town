// Optional outdoor action. Rendering has its own clock and does not mutate
// position, heading, path, focus, or touch state.
export const strapHeading=1;
export const strapHoldMs=Object.freeze([150,180,210,260,180,155]);
export const strapDuration=strapHoldMs.reduce((a,b)=>a+b,0);
export function strapFrameAt(elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0||elapsed>=strapDuration)return -1;
 for(let c=0;c<strapHoldMs.length;c++){
  if(elapsed<strapHoldMs[c])return c;
  elapsed-=strapHoldMs[c];
 }
 return -1;
}
// Zero-based cels in the original approved action: 0/5 neutral, 1/2
// reach, 3 grip, 4 release. Early interrupts reverse an incomplete reach;
// from the held pose, finish the existing hand-release (4) then settle (5).
const recoveries=[
 null, [[1,45],[0,45]], [[2,45],[1,55],[0,45]],
 [[3,48],[4,85],[5,58]], [[4,62],[5,50]], null,
];
export function createHeroStrapIdle({delay=3950,cooldown=14000,maxTick=800,supportsHeading=heading=>heading===strapHeading}={}){
 let started=null,last=null,due=0,lastFrame=-1,activeHeading=null,recovery=null,neutralUntil=0;
 const finish=now=>{started=recovery=null;lastFrame=-1;last=now;due=now+cooldown;neutralUntil=now+180;return null;};
 const reset=()=>{started=last=null;due=0;lastFrame=-1;activeHeading=null;recovery=null;neutralUntil=0;};
 const body=(frame,releasing=false)=>({key:'strap:'+frame,action:'strap',frame,heading:activeHeading,...(releasing?{releasing}:null)});
 return {reset,
  active:()=>lastFrame>=0||!!recovery,
  // Fade unrelated breathing to the literal standing pose before the first
  // strap cel, and keep that pose across the settle→idle seam.
  proceduralWeight(now){
   if(started!==null||recovery)return 0;
   if(last===null)return 1;
   const lead=Math.max(0,Math.min(1,(due-now-120)/360));
   const trail=neutralUntil?Math.max(0,Math.min(1,(now-neutralUntil)/360)):1;
   const x=Math.min(lead,trail);return x*x*(3-2*x);
  },
  recover(now,{requested=false,snap=false}={}){
   if(snap||!Number.isFinite(now)){reset();return null;}
   if(!recovery){
    if(!requested||lastFrame<0)return null;
    if(last===null||now<last||now-last>maxTick){reset();return null;}
    const plan=recoveries[lastFrame];
    // Cels 0 and 5 are the exact planted neutral artwork. No reach has
    // started (or the hand has already let go), so don't hold the tap.
    if(!plan)return finish(now);
    recovery={plan,step:0,at:now};started=null;
   }
   if(now<recovery.at||now-recovery.at>maxTick){reset();return null;}
   const {plan}=recovery;
   if(now-recovery.at>=plan[recovery.step][1]){
    // At most one cel per display tick: a lost frame cannot jump from a
    // closed grip directly to walking without ever showing the release.
    recovery.step++;recovery.at=now;
   }
   if(recovery.step>=plan.length)return finish(now);
   return body(plan[recovery.step][0],true);
  },
  sample(now,{eligible=false,heading=null}={}){
   if(!eligible||!supportsHeading(heading)||!Number.isFinite(now)){reset();return null;}
   if(last===null||heading!==activeHeading||now<last||now-last>maxTick){started=null;lastFrame=-1;due=now+delay;}
   activeHeading=heading;last=now;
   if(started===null&&now>=due)started=now;
   if(started===null)return null;
   const frame=strapFrameAt(now-started);
   if(frame<0){started=null;lastFrame=-1;due=now+cooldown;neutralUntil=now+180;return null;}
   lastFrame=frame;return body(frame);
  }
 };
}
