// Alpha-verified soles of the original sprite; the depth offsets bring
// each shoe, not the whole character, onto the contact plane. Side and
// diagonal authored steps exposed the matching side in both frames.
export const humanBoots=[
 [33,48,43,0,13,0],[31,46,37,11,0,1],
 [40,66,52,15,0,1],[43,57,47,10,0,0],
 [29,63,43,7,0,1],[35,64,48,9,0,0],
 [45,66,58,0,18,0],[43,64,56,0,16,1],
 [28,45,37,1,6,0],[28,44,35,14,0,1],
 [20,51,33,9,0,1],[27,43,31,17,0,0],
 [19,48,35,0,13,0],[20,49,36,0,14,1],
 [25,54,42,0,15,0],[34,52,46,0,15,1],
].map(([left,right,split,leftDrop,rightDrop,stance])=>Object.freeze({
 left,right,split,leftDrop,rightDrop,stance,sole:stance?right:left,swing:stance?left:right,
}));
export const outdoorStepDistance=41;
export const indoorStepDistance=47;
const axes=[[0,1],[Math.SQRT1_2,Math.SQRT1_2],[1,0],[Math.SQRT1_2,-Math.SQRT1_2],
 [0,-1],[-Math.SQRT1_2,-Math.SQRT1_2],[-1,0],[-Math.SQRT1_2,Math.SQRT1_2]];
const clamp=(q,a,b)=>Math.max(a,Math.min(b,q));
const smooth=(a,b,v)=>{const p=clamp((v-a)/(b-a),0,1);return p*p*(3-2*p);};
export function humanWalkSample(travel,distance=outdoorStepDistance,heading=1,zoom=1,actualDirection=null){
 const valid=Number.isFinite(travel)&&Number.isFinite(distance)&&distance>0;
 const step=valid?Math.max(0,travel)/distance:0,index=Math.floor(step),phase=step-index;
 // Artwork still faces its nearest authored direction. Compensation,
 // however, follows the actual route (which need not be one of eight axes).
 const x=actualDirection?.x,y=actualDirection?.y, d=Math.hypot(x,y);
 const [dx,dy]=Number.isFinite(d)&&d>1e-5?[x/d,y/d]:(axes[heading]??axes[1]);
 const scale=Math.max(.70,Math.min(1.75,zoom||1));
 // The support sole is world-locked through midstance. Blend into and out
 // of that correction at heel acceptance and toe release to avoid snapping
 // when the authored atlas swaps which leg is taking the load.
 const stance=smooth(.04,.32,phase)*(1-smooth(.68,.96,phase));
 const counter=valid?-distance*(phase-.50)*stance/scale:0;
 const passing=smooth(.12,.45,phase)*(1-smooth(.57,.91,phase));
 const reach=3.1*(phase-.45)*passing;
 return {pose:index%2,progress:phase,dx,dy,bob:0,support:counter,swing:reach,
  supportX:dx*counter,supportY:dy*counter,swingX:dx*reach,swingY:dy*reach-4.15*passing,swingLift:-4.15*passing};
}
// Interpolate only the contact instant. Most of the step uses one
// clear, grounded drawing; the transition doesn't alter travel or pace.
export function humanPoseBlend(travel,distance,heading,zoom,direction){
 const g=humanWalkSample(travel,distance,heading,zoom,direction);
 const i=Math.floor(Math.max(0,travel)/distance),edge=.12;
 if(g.progress<edge&&i>0){
  return {from:humanWalkSample(i*distance-distance*1e-7,distance,heading,zoom,direction),
   to:g,mix:smooth(-edge,edge,g.progress)};
 }
 if(g.progress>1-edge){
  return {from:g,to:humanWalkSample((i+1)*distance,distance,heading,zoom,direction),
   mix:smooth(-edge,edge,g.progress-1)};
 }
 return null;
}
export function consumeWalkRoute(path,budget,attempt){
 while(path.length&&budget>1e-5){
  const {arrived,spent}=attempt(path[0],budget);
  if(!arrived)break;
  path.shift();
  budget-=Math.max(0,spent);
 }
 return path.length===0;
}
const PAD=22,lowerRows=45;
// The soles reach full correction before the earliest authored sole level
// (45-19=26), and turn off smoothly before the coat/skirt anchors.
const flex=y=>smooth(0,23,y);
function offsets(rig,cycle,side){
 const support=rig.stance===side;
 return [support?cycle.supportX:cycle.swingX,
  (support?cycle.supportY:cycle.swingY)+(side?rig.rightDrop:rig.leftDrop)];
}
export function humanLegOffset(localX,localY,rig,cycle){
 const side=+(localX>=rig.split),a=offsets(rig,cycle,side),w=flex(localY);
 return [a[0]*w,a[1]*w];
}
export function makeHumanWalkPainter(buffer){
 const cache=new WeakMap();
 let transitionBuffer,tc;
 function bind(pose){
  let c=cache.get(pose);if(c)return c;
  const [sx,sy,w,h]=pose.rect,W=w+PAD*2,H=lowerRows+PAD*2;
  const image=buffer(W,H),g=image.getContext('2d',{willReadFrequently:true});
  g.drawImage(pose.sheet,sx,sy+h-lowerRows,w,lowerRows,PAD,PAD,w,lowerRows);
  c={image,g,W,H,src:g.getImageData(0,0,W,H).data,out:g.createImageData(W,H),last:''};
  cache.set(pose,c);return c;
 }
 function paintHuman(ctx,pose,cycle,heading=1){
  const [sx,sy,w,h]=pose.rect,cut=h-lowerRows,rig=humanBoots[heading*2+cycle.pose]??humanBoots[2];
  ctx.drawImage(pose.sheet,sx,sy,w,cut,-pose.foot,-h,w,cut);
  const c=bind(pose),{src,out,W,H}=c,o=out.data;
  const quant=n=>Math.round(n*16)/16;
  const sample={supportX:quant(cycle.supportX),supportY:quant(cycle.supportY),
   swingX:quant(cycle.swingX),swingY:quant(cycle.swingY)};
  const key=Object.values(sample).join('|');
  if(c.last!==key){
   o.fill(0);
   const left=offsets(rig,sample,0),right=offsets(rig,sample,1),stride=W*4;
   const seam=PAD+rig.split;
   // Inverse y is computed once per scanline and shoe. Newton works at
   // both compression and extension; two candidates are then blended only
   // near the authored seam. A shoe can cross that seam without clipping.
   const lookup=(y,off)=>{
    let inY=clamp(y-off[1],0,H-1.001);
    for(let k=0;k<4;k++){
     const q=clamp((inY-PAD)/23,0,1),f=q*q*(3-2*q);
     const jac=Math.max(.3,1+off[1]*6*q*(1-q)/23);
     inY=clamp(inY-(inY+off[1]*f-y)/jac,0,H-1.001);
    }
    return [inY,off[0]*flex(inY-PAD)];
   };
   const l=new Float64Array(4),r=new Float64Array(4);
   function px(x,yy,shift,side,out){
    const xx=clamp(x-shift,0,W-1.001),weight=side?smooth(seam-.85,seam+.85,xx):1-smooth(seam-.85,seam+.85,xx);
    if(weight===0){out[0]=0;return;}
    const i=xx|0,j=yy|0,u=xx-i,v=yy-j,p=(j*W+i)*4;
    const a=(1-u)*(1-v)*src[p+3]*weight,b=u*(1-v)*src[p+7]*weight;
    const d=(1-u)*v*src[p+stride+3]*weight,f=u*v*src[p+stride+7]*weight;
    const alpha=a+b+d+f;out[0]=alpha;if(alpha===0)return;
    out[1]=a*src[p]+b*src[p+4]+d*src[p+stride]+f*src[p+stride+4];
    out[2]=a*src[p+1]+b*src[p+5]+d*src[p+stride+1]+f*src[p+stride+5];
    out[3]=a*src[p+2]+b*src[p+6]+d*src[p+stride+2]+f*src[p+stride+6];
   }
   for(let y=PAD;y<H;y++){
    const [ly,lx]=lookup(y,left),[ry,rx]=lookup(y,right);
    for(let x=1;x<W-1;x++){
     px(x,ly,lx,0,l);px(x,ry,rx,1,r);const alpha=l[0]+r[0];
     if(alpha<.5)continue;
     const k=(y*W+x)*4;o[k+3]=Math.min(255,alpha);
     for(let z=0;z<3;z++)o[k+z]=((l[0]?l[z+1]:0)+(r[0]?r[z+1]:0))/alpha;
    }
   }
   c.g.putImageData(out,0,0);c.last=key;
  }
  ctx.drawImage(c.image,-pose.foot-PAD,-lowerRows-PAD);
 };
 return function paint(ctx,pose,cycle,heading=1,blend=null,poses=null){
  if(!blend||!poses)return paintHuman(ctx,pose,cycle,heading);
  const prev=poses[heading*2+blend.from.pose],next=poses[heading*2+blend.to.pose];
  if(!prev||!next)return paintHuman(ctx,pose,cycle,heading);
  if(!transitionBuffer){transitionBuffer=buffer(244,275);tc=transitionBuffer.getContext('2d');}
  tc.clearRect(0,0,244,275);tc.save();tc.translate(122,220);
  tc.imageSmoothingEnabled=false;tc.globalAlpha=1-blend.mix;paintHuman(tc,prev,blend.from,heading);
  tc.globalCompositeOperation='lighter';tc.globalAlpha=blend.mix;paintHuman(tc,next,blend.to,heading);
  tc.restore();ctx.drawImage(transitionBuffer,-122,-220);
 };
}
