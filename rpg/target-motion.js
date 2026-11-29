import {patch as plateSource,cat as catWalk,hero as heroWalk} from './target-motion-assets.js?v=077';
import {createCompanion} from './target-companion.js?v=077';
import {createTargetNavigation, inPond, objectAt, targetObjects, targetSize} from './target-ground.js?v=078';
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
const masks={
 hero:{crop:[573,412,107,160], foot:[70,157],edge:[[0,100],[3,74],[10,62],[10,45],[18,26],[20,10],[30,1],[48,2],[59,7],[63,16],[70,12],[86,16],[98,26],[106,42],[102,56],[101,69],[95,77],[99,95],[96,115],[90,125],[92,139],[83,154],[47,158],[44,146],[44,127],[31,126],[12,122],[3,114]]},
 cat:{crop:[701,503,56,57],foot:[36,52],edge:[[0,31],[4,30],[8,35],[7,42],[11,45],[17,44],[19,37],[23,29],[20,15],[22,4],[26,1],[30,9],[43,9],[48,1],[53,4],[54,14],[51,20],[55,24],[53,33],[48,38],[47,47],[50,53],[46,56],[21,56],[15,51],[7,52],[1,43]]}
};
function sprite(def){
 const [x,y,w,h]=def.crop,b=buffer(w,h),g=b.getContext('2d',{willReadFrequently:true});
 // Render only the original design's silhouette; new movement never
 // modifies the pinned original image or the clean plate.
 g.beginPath();def.edge.forEach(([a,b],j)=>j?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.clip();
 g.drawImage(original,x,y,w,h,0,0,w,h);
 const old=g.getImageData(0,0,w,h), blank=buffer(w,h), q=blank.getContext('2d',{willReadFrequently:true});
 q.drawImage(backdrop,x,y,w,h,0,0,w,h);const behind=q.getImageData(0,0,w,h).data;
 for(let i=0;i<old.data.length;i+=4){
  const change=Math.max(Math.abs(old.data[i]-behind[i]),Math.abs(old.data[i+1]-behind[i+1]),Math.abs(old.data[i+2]-behind[i+2]));
  // Thin transparent border removes inpainted path and lawn fragments
  // while crisp changed sprite pixels retain their original colours.
  if(change<10)old.data[i+3]=0;
  else if(change<26)old.data[i+3]=Math.round(old.data[i+3]*(change-10)/16);
 }
 g.putImageData(old,0,0);return {bitmap:b,foot:def.foot};
}
function walkingAtlas(sheet, desiredHeight){
 const c=buffer(sheet.naturalWidth,sheet.naturalHeight), g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(sheet,0,0);const {width:w,height:h}=c, alpha=g.getImageData(0,0,w,h).data;
 const marks=[];for(let x=0;x<w;x++){
  let filled=false;for(let y=0;y<h;y++)if(alpha[4*(y*w+x)+3]>155){filled=true;break;}
  marks.push(filled);
 }
 // Use image alpha, not a hard slice through the feet. Long clear
 // gutters separate poses; very small islands are not poses.
 const groups=[];let start=-1,last=-1;
 for(let x=0;x<w;x++)if(marks[x]){
  if(start<0)start=x;
  else if(x-last>Math.max(12,w*.024)){groups.push([start,last+1]);start=x;}
  last=x;
 }
 if(start>=0)groups.push([start,last+1]);
 return groups.filter(([a,b])=>b-a>w*.05).slice(0,4).map(([x,xx])=>{
  let y=h, yy=0;
  for(let j=0;j<h;j++)for(let i=x;i<xx;i++)if(alpha[4*(j*w+i)+3]>155){y=Math.min(y,j);yy=Math.max(yy,j+1);}
  const width=xx-x,height=yy-y, dw=Math.round(desiredHeight*width/height);
  return {sheet,rect:[x,y,width,height],size:[dw,desiredHeight]};
 });
}
const petFrames=walkingAtlas(await image(catWalk),53);
const heroFrames=walkingAtlas(await image(heroWalk),154);
const hero=sprite(masks.hero),pet=sprite(masks.cat); let companion,player,path=[],last,wake=false;
let keys=new Set(), ready=true, lastDraw='', ripples=[];
const clipPoints=(points)=>{const p=new Path2D();points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p;};
const waterClip=clipPoints(targetObjects.find(o=>o.id==='pond').water);
const silhouettes=targetObjects.filter(o=>o.silhouette).map(o=>({depth:o.depth,clip:clipPoints(o.silhouette),minX:Math.min(...o.silhouette.map(p=>p[0])),maxX:Math.max(...o.silhouette.map(p=>p[0]))}));
const still=matchMedia('(prefers-reduced-motion: reduce)');
function reset(){
 player={...initial,walking:false,facing:1,travel:0};companion=createCompanion({navigation:nav,initial:catHome,gap:62,pace:230,catchUp:315});path=[];keys.clear();wake=false;lastDraw='';ripples=[];cx.drawImage(original,0,0);
 status.textContent='草地和小徑都可以走。點地面或按方向鍵，橘白貓會跟上。';
}
reset();
function marker(x,y,scale){cx.fillStyle='rgba(74,50,30,.24)';cx.beginPath();cx.ellipse(x,y+1,18*scale,5*scale,0,0,Math.PI*2);cx.fill();}
function paint(layer,actor,direction=1,invert=false){
 const [fx,fy]=layer.foot,step=actor.walking&&!still.matches?Math.sin(actor.travel*.18)*1.8:0;
 marker(actor.x,actor.y,layer===pet?.48:1);
 cx.save();cx.translate(Math.round(actor.x),Math.round(actor.y+step));cx.scale(invert?-direction:direction,1);
 const frames=layer===pet?petFrames:heroFrames, stride=layer===pet?9:15;
 const walking=actor.walking&&!still.matches&&frames.length>1?frames[Math.floor(actor.travel/stride)%frames.length]:null;
 if(walking){
  cx.imageSmoothingEnabled=false;const [dw,dh]=walking.size;
  cx.drawImage(walking.sheet,...walking.rect,-Math.round(dw*.49),-dh,dw,dh);
 }else cx.drawImage(layer.bitmap,-fx,-fy);
 cx.restore();
}
function move(q,budget){
 const dx=q.x-player.x, dy=q.y-player.y, dn=Math.hypot(dx,dy);
 if(dn<1e-5)return true;
 const move=Math.min(budget,dn),s=move/dn,p={x:player.x+dx*s,y:player.y+dy*s};
 if(!nav.isWalkable(p.x,p.y)||!nav.lineClear(player,p))return false;
 Object.assign(player,p); if(Math.abs(dx)>Math.abs(dy)*.7)player.facing=dx<0?-1:1;
 player.walking=true;player.travel+=move;wake=true;
 return move>=dn-1e-5;
}
const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
function loop(t){
 const dt=last==null?0:Math.min(.05,(t-last)*.001);last=t;
 player.walking=false;
 if(keys.size){
  let dx=0,dy=0;for(const k of keys){dx+=arrows[k][0];dy+=arrows[k][1];}
  const l=Math.hypot(dx,dy);if(l){
   const x=player.x,y=player.y;move({x:x+dx*22/l,y:y+dy*22/l},185*dt);
   if(dx&&dy&&player.x===x&&player.y===y){move({x:x+dx*22/l,y},185*dt);if(player.x===x)move({x,y:y+dy*22/l},185*dt);}
  }
 }else if(path.length&&move(path[0],185*dt))path.shift();
 const c=wake?companion.follow(player,dt):companion.view();
 const key=[Math.round(player.x),Math.round(player.y),player.facing,player.walking,Math.round(c.x),Math.round(c.y),c.facing,c.walking,still.matches].join('|');
 const rippleWasActive=ripples.length>0;
 ripples=ripples.filter(v=>t-v.at<1600);
 if((wake&&key!==lastDraw)||rippleWasActive){
  lastDraw=key;
  cx.drawImage(wake?backdrop:original,0,0);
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
  const order=[{actor:player,layer:hero,dir:player.facing},{actor:c,layer:pet,dir:c.facing==='left'?-1:1}].sort((a,b)=>a.actor.y-b.actor.y);
  for(const v of order){
   paint(v.layer,v.actor,v.dir);
   // Reveal only the object in front of this actor. The same silhouette is
   // independent of the walkable ground and does not restrict the canopy.
   for(const o of silhouettes)if(v.actor.y<o.depth&&v.actor.x+65>=o.minX&&v.actor.x-65<=o.maxX){
    cx.save();cx.clip(o.clip);cx.drawImage(backdrop,0,0);cx.restore();
   }
  }
  }
 }
 requestAnimationFrame(loop);
}
canvas.addEventListener('pointerdown',e=>{
 canvas.focus({preventScroll:true});const r=canvas.getBoundingClientRect(),p={x:(e.clientX-r.x)*W/r.width,y:(e.clientY-r.y)*H/r.height};
 if(inPond(p.x,p.y)){
  if(!still.matches)ripples=[...ripples.slice(-3),{...p,at:performance.now()}];
  status.textContent='水面漾開了一圈。池塘不能走進去。';return;
 }
 const next=nav.findPath(player,p);
 if(!next){status.textContent=(objectAt(p.x,p.y)?.label??'前方有東西')+'擋住了。請點旁邊的空地。';return;}
 path=next;status.textContent='橘白貓會跟著你，也會繞過場景物件。';
});
canvas.addEventListener('keydown',e=>{if(!arrows[e.key])return;e.preventDefault();path=[];keys.add(e.key);});
window.addEventListener('keyup',e=>keys.delete(e.key));
canvas.addEventListener('blur',()=>keys.clear());
document.querySelector('#reset').addEventListener('click',reset);
window.__townMotion=()=>({ready,wake,ripples:ripples.length,player:{...player},cat:companion.view(),path:path.length,petFrames:petFrames.length,heroFrames:heroFrames.length});
requestAnimationFrame(loop);
