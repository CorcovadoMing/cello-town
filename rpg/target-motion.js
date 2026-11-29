import {patch as plateSource} from './target-motion-assets.js?v=077';
import {heroIdle,catIdle,heroSteps,catSteps,catStretch} from './target-direction-assets.js?v=079';
import {headingFor,stretchFrame,walkingFrame,walkingGait} from './target-directions.js?v=086';
import {createCompanion} from './target-companion.js?v=086';
import {createTargetNavigation, inPond, objectAt, targetObjects, targetSize} from './target-ground.js?v=080';
import {townBench,benchApproach,benchFeet,benchSitDuration,benchPose} from './target-bench.js?v=080';
import {makeTreeWind,crownPatch,shadePatch} from './target-tree-wind.js?v=085';
import {heroSeating} from './target-bench-art.js?v=080';
const {width:W,height:H}=targetSize,canvas=document.querySelector('canvas'),cx=canvas.getContext('2d',{alpha:false}),status=document.querySelector('#status');
const initial={x:643,y:569},catHome={x:737,y:555};
const nav=createTargetNavigation();
const image=async src=>{const i=new Image();i.src=src;await i.decode();return i;};
// One published copy of the exact reference, shared by the still and motion previews.
const html=await fetch('visual-target.html?v=076').then(r=>{if(!r.ok)throw Error('參考圖無法載入');return r.text();});
const reference=html.match(/id="target"[^>]*src="(data:image\/png;base64,[^"]+)"/)?.[1];
if(!reference)throw Error('找不到原圖');
const original=await image(reference);
cx.drawImage(original,0,0);
const cleanPatch=await image(plateSource);
const buffer=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const backdrop=buffer(W,H), bg=backdrop.getContext('2d',{alpha:false});
bg.drawImage(original,0,0);
// The inpainted replacement is restricted to the tiny area hidden by the
// two actors. Every other original reference pixel remains byte-identical.
const patch=[562,403,223,181];bg.drawImage(cleanPatch,patch[0],patch[1]);
async function prepareAtlas(asset){
 const sheet=await image(asset.source);return asset.frames.map(frame=>({...frame,sheet}));
}
const [heroPoses,petPoses,heroMotion,petMotion,petStretch,seatFrames]=await Promise.all(
 [heroIdle,catIdle,heroSteps,catSteps,catStretch,heroSeating].map(prepareAtlas)
);
const hero={idle:heroPoses,steps:heroMotion,stride:23},pet={idle:petPoses,steps:petMotion,stride:15};
let companion,player,path=[],last,wake=false,catHeading=1,lastCat,stretch=null,bench=null;
let keys=new Set(),ready=true,lastDraw='',ripples=[],heroGait=null,petGait=null;
let treeWind=null,treeStart=null,treeFrameAt=-Infinity,treeVisible=false,treePaints=0,treeCost=0;
const clipPoints=(points)=>{const p=new Path2D();points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p;};
const waterClip=clipPoints(targetObjects.find(o=>o.id==='pond').water);
const silhouettes=targetObjects.filter(o=>o.silhouette).map(o=>({id:o.id,depth:o.depth,clip:clipPoints(o.silhouette),minX:Math.min(...o.silhouette.map(p=>p[0])),maxX:Math.max(...o.silhouette.map(p=>p[0]))}));
const still=matchMedia('(prefers-reduced-motion: reduce)');
let treeMotionReduced=still.matches;
function reset(){
 player={...initial,walking:false,facing:1,heading:1,travel:0};catHeading=1;lastCat={...catHome};stretch=null;bench=null;companion=createCompanion({navigation:nav,initial:catHome,gap:62,pace:230,catchUp:315});path=[];keys.clear();wake=false;heroGait=null;petGait=null;lastDraw='';ripples=[];treeStart=null;treeVisible=false;treeFrameAt=-Infinity;cx.drawImage(original,0,0);
 status.textContent='草地和小徑都可以走。點地面或按方向鍵，橘白貓會跟上。';
}
reset();
function marker(x,y,scale){cx.fillStyle='rgba(74,50,30,.24)';cx.beginPath();cx.ellipse(x,y+1,18*scale,5*scale,0,0,Math.PI*2);cx.fill();}
function paint(layer,actor,now){
 const stride=layer.stride,span=actor.heading??1,isPet=layer===pet;
 const step=isPet&&stretch?stretchFrame(now-stretch.at,petStretch.length):-1;
 const seat=actor.seat;
 const gait=seat==null&&step<0&&actor.walking&&!still.matches?walkingGait(actor.travel,stride,span,isPet):null;
 if(isPet)petGait=gait;else heroGait=gait;
 const pose=seat!=null?seatFrames[seat]:step>=0?petStretch[step]:gait
   ? layer.steps[span*2+gait.pose]
   : layer.idle[span];
 if(!pose)return;
 // Slight perspective scaling along the ground under the fixed 2.5D camera.
 const zoom=Math.max(.82,Math.min(1.17,1+((actor.groundY??actor.y)-569)*.00065));
 marker(actor.x,actor.y,zoom*(isPet?.48:1));
 cx.save();cx.translate(actor.x,actor.y);cx.scale(zoom,zoom);
 if(step>=0&&stretch.direction<0)cx.scale(-1,1);
 cx.imageSmoothingEnabled=false;
 const [,,w,h]=pose.rect, rearBias=step>=0?Math.round(w*.20):0;
 if(gait)paintStride(cx,pose,gait,isPet,span);
 else cx.drawImage(pose.sheet,...pose.rect,-pose.foot-rearBias,-h,w,h);
 cx.restore();
}
function paintStride(g,pose,cycle,isPet,heading){
 const [sx,sy,w,h]=pose.rect;
 const cutY=Math.round(h*(isPet?.76:.82)),lo=h-cutY;
 const split=Math.max(2,Math.min(w-2,pose.foot));
 const planted=(cycle.pose+(heading>=5?1:0))%2;
 g.drawImage(pose.sheet,sx,sy,w,cutY,-pose.foot,-h+cycle.bob,w,cutY);
 // Two independent foot regions; the affine joint is attached at its top
 // edge. A support foot resists forward movement while the other rises.
 for(const side of [1-planted,planted]){
  const start=side?split:0,wide=side?w-split:split,support=side===planted;
  const distance=support?cycle.support:cycle.swing;
  const x=cycle.dx*distance,y=cycle.dy*distance+(support?0:cycle.swingLift);
  g.save();g.translate(start-pose.foot,-lo+cycle.bob);
  g.transform(1,0,x/lo,1+(y-cycle.bob)/lo,0,0);
  g.drawImage(pose.sheet,sx+start,sy+cutY,wide,lo,0,0,wide,lo);
  g.restore();
 }
}
function tryStretch(now){
 const p=companion.view(),left=catHeading>=5,direction=left?-1:1;
 if(!wake||stretch||p.walking||player.walking||path.length||keys.size||still.matches)return false;
 if(!nav.lineClear(p,{x:p.x+direction*26,y:p.y}))return false;
 stretch={at:now,direction};status.textContent='橘白貓伸了個懶腰。';return true;
}
function useBench(now){
 if(bench?.state==='seated'){
  bench={state:'standing',at:now};status.textContent='你從長椅站起來。';return true;
 }
 if(bench?.state==='standing')return true;
 const way=nav.findPath(player,benchApproach);if(!way)return false;
 path=way;bench={state:'approach'};status.textContent='走到長椅坐一會。';return true;
}
function stopBench(now){
 if(bench?.state==='seated')bench={state:'standing',at:now};
 else if(bench?.state==='approach')bench=null;
}
function benchFigure(t){
 if(bench?.state!=='seated'&&bench?.state!=='standing')return player;
 const t0=still.matches?benchSitDuration:t-bench.at;
 const elapsed=bench.state==='seated'?t0:Math.max(0,benchSitDuration-t0);
 const u=Math.min(1,Math.max(0,elapsed/benchSitDuration)),ease=u*u*(3-2*u);
 return {...player,y:player.y+(benchFeet.y-player.y)*ease,groundY:player.y,seat:benchPose(elapsed,still.matches)};
}
function move(q,budget){
 const dx=q.x-player.x, dy=q.y-player.y, dn=Math.hypot(dx,dy);
 if(dn<1e-5)return true;
 const move=Math.min(budget,dn),s=move/dn,p={x:player.x+dx*s,y:player.y+dy*s};
 if(!nav.isWalkable(p.x,p.y)||!nav.lineClear(player,p))return false;
 Object.assign(player,p); player.heading=headingFor(dx,dy,player.heading); if(Math.abs(dx)>Math.abs(dy)*.7)player.facing=dx<0?-1:1;
 player.walking=true;player.travel+=move;wake=true;
 return move>=dn-1e-5;
}
const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
function loop(t){
 const dt=last==null?0:Math.min(.05,(t-last)*.001);last=t;
 player.walking=false;
 if(bench?.state==='standing'&&(still.matches||t-bench.at>=benchSitDuration))bench=null;
 if(bench?.state==='seated'||bench?.state==='standing'){
  // Ground pose stays at the reachable spot; the actor visually settles on
  // the seat without violating the collider or moving the companion anchor.
 }else if(keys.size){
  let dx=0,dy=0;for(const k of keys){dx+=arrows[k][0];dy+=arrows[k][1];}
  const l=Math.hypot(dx,dy);if(l){
   const x=player.x,y=player.y;move({x:x+dx*22/l,y:y+dy*22/l},185*dt);
   if(dx&&dy&&player.x===x&&player.y===y){move({x:x+dx*22/l,y},185*dt);if(player.x===x)move({x,y:y+dy*22/l},185*dt);}
  }
 }else if(path.length&&move(path[0],185*dt)){
  path.shift();
  if(!path.length&&bench?.state==='approach'){
   bench={state:'seated',at:t};player.walking=false;player.heading=1;
   status.textContent='坐一下，橘白貓在旁邊陪你。';
  }
 }
 const c=wake?companion.follow(player,dt):companion.view();
 if(c.walking){catHeading=headingFor(c.x-lastCat.x,c.y-lastCat.y,catHeading);}
 lastCat=c;c.heading=catHeading;
 if(stretch&&(c.walking||player.walking||stretchFrame(t-stretch.at,petStretch.length)<0))stretch=null;
 const stretchPose=stretch?stretchFrame(t-stretch.at,petStretch.length):-1;
 const figure=benchFigure(t);
 const key=[player.x,figure.y,figure.seat,player.heading,player.walking,walkingFrame(player.travel,hero.stride,2),c.x,c.y,c.heading,c.walking,walkingFrame(c.travel,pet.stride,2),stretchPose,still.matches].join('|');
 // Rejoining after reduced motion begins from the original pixels, not
 // a stale gust phase accumulated while the animation was invisible.
 if(still.matches!==treeMotionReduced){
  treeMotionReduced=still.matches;
  treeStart=treeMotionReduced?null:t;
  treeFrameAt=-Infinity;
 }
 if(!treeMotionReduced)treeStart??=t+2100;
 let treeChanged=false;
 const movingTree=!treeMotionReduced&&t>treeStart;
 if(movingTree&&t-treeFrameAt>=1000/24){
  treeWind??=makeTreeWind(original,buffer);
  const start=performance.now();treeWind.advance(t-treeStart);treeCost=performance.now()-start;
  treeFrameAt=t;treeChanged=true;treePaints++;
 }else if(treeVisible&&!movingTree)treeChanged=true;
 treeVisible=movingTree&&treeWind!==null;
 const rippleWasActive=ripples.length>0;
 ripples=ripples.filter(v=>t-v.at<1600);
 const touchesTree=a=>[crownPatch,shadePatch].some(p=>a.x+115>=p.x&&a.x-115<=p.x+p.width&&
   a.y+10>=p.y&&a.y-165<=p.y+p.height);
 if(treeChanged&&treeVisible&&!rippleWasActive&&(!wake||(key===lastDraw&&!touchesTree(figure)&&!touchesTree(c)))){
  treeWind.paint(cx); // The canopy doesn't redraw 1.6 million unrelated pixels.
 }else if((wake&&key!==lastDraw)||rippleWasActive||treeChanged){
  lastDraw=key;
  cx.drawImage(wake?backdrop:original,0,0);
  if(treeVisible)treeWind.paint(cx);
  if(ripples.length&&!still.matches){
   cx.save();cx.clip(waterClip);
   for(const v of ripples){
    const life=(t-v.at)/1600;
    for(let j=0;j<3;j++){
     const q=life-j*.13;if(q<0)continue;
     cx.strokeStyle='rgba(219,242,223,'+(.43*(1-life)*(1-j*.19))+')';cx.lineWidth=1.4;
     cx.beginPath();cx.ellipse(v.x,v.y,3+q*46,2+q*22,0,0,Math.PI*2);cx.stroke();
    }
   }
   cx.restore();
  }
  if(wake){
  const order=[{actor:figure,layer:hero},{actor:c,layer:pet}].sort((a,b)=>(a.actor.groundY??a.actor.y)-(b.actor.groundY??b.actor.y));
  for(const v of order){
   paint(v.layer,v.actor,t);
   // Reveal only the object in front of this actor. The same silhouette is
   // independent of the walkable ground and does not restrict the canopy.
   for(const o of silhouettes)if(!(v.actor.seat!=null&&o.id===townBench.id)&&v.actor.y<o.depth&&v.actor.x+65>=o.minX&&v.actor.x-65<=o.maxX){
    cx.save();cx.clip(o.clip);cx.drawImage(backdrop,0,0);cx.restore();
   }
  }
  }
 }
 requestAnimationFrame(loop);
}
canvas.addEventListener('pointerdown',e=>{
 canvas.focus({preventScroll:true});const r=canvas.getBoundingClientRect(),p={x:(e.clientX-r.x)*W/r.width,y:(e.clientY-r.y)*H/r.height};
 const cat=companion.view();
 if(Math.abs(p.x-cat.x)<25&&p.y<=cat.y+7&&p.y>=cat.y-48&&tryStretch(performance.now()))return;
 if(inPond(p.x,p.y)){
  if(!still.matches)ripples=[...ripples.slice(-3),{...p,at:performance.now()}];
  status.textContent='水面漾開了一圈。池塘不能走進去。';return;
 }
 const object=objectAt(p.x,p.y);
 if(object?.id===townBench.id&&useBench(performance.now()))return;
 const next=nav.findPath(player,p);
 if(!next){status.textContent=(object?.label??'前方有東西')+'擋住了。請點旁邊的空地。';return;}
 stopBench(performance.now());path=next;status.textContent='橘白貓會跟著你，也會繞過場景物件。';
});
canvas.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='c'&&tryStretch(performance.now())){e.preventDefault();return;}if(e.key.toLowerCase()==='e'&&(bench?.state==='seated'||Math.hypot(player.x-benchApproach.x,player.y-benchApproach.y)<130)&&useBench(performance.now())){e.preventDefault();return;}if(!arrows[e.key])return;e.preventDefault();stopBench(performance.now());path=[];keys.add(e.key);});
window.addEventListener('keyup',e=>keys.delete(e.key));
canvas.addEventListener('blur',()=>keys.clear());
document.querySelector('#reset').addEventListener('click',reset);
window.__townMotion=()=>({ready,wake,ripples:ripples.length,player:{...player},cat:companion.view(),path:path.length,catHeading,stretch:!!stretch,bench:bench?.state??null,treeVisible,treePaints,treeCost,gait:{hero:heroGait,pet:petGait},petFrames:petMotion.length,heroFrames:heroMotion.length,petPoses:petPoses.length,heroPoses:heroPoses.length});
requestAnimationFrame(loop);
