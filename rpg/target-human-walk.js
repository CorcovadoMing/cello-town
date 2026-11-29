// The authored walk atlas does not alternate drawn screen-side contact in all
// directions. Coordinates are traced from the lowest opaque sole in each of
// the sixteen frames. The sprite origin (foot) is not the between-boots seam.
export const humanBoots=[
 [33,48,43],[46,31,37], [66,40,52],[57,43,47],
 [63,29,43],[64,35,48], [45,66,58],[43,64,56],
 [28,45,37],[44,28,35], [51,20,33],[43,27,31],
 [19,48,35],[20,49,36], [25,54,42],[34,52,46],
].map(([sole,swing,split])=>Object.freeze({sole,swing,split}));
export const outdoorStepDistance=41;
export const indoorStepDistance=47;
const axes=[[0,1],[Math.SQRT1_2,Math.SQRT1_2],[1,0],[Math.SQRT1_2,-Math.SQRT1_2],
 [0,-1],[-Math.SQRT1_2,-Math.SQRT1_2],[-1,0],[-Math.SQRT1_2,Math.SQRT1_2]];
const clamp=(q,a,b)=>Math.max(a,Math.min(b,q));
const smooth=(a,b,v)=>{const p=clamp((v-a)/(b-a),0,1);return p*p*(3-2*p);};
export function humanWalkSample(travel,distance=outdoorStepDistance,heading=1,zoom=1){
 const valid=Number.isFinite(travel)&&Number.isFinite(distance)&&distance>0;
 const step=valid?Math.max(0,travel)/distance:0,index=Math.floor(step),phase=step-index;
 const [dx,dy]=axes[heading]??axes[1], scale=Math.max(.70,Math.min(1.75,zoom||1));
 // The support sole is world-locked through midstance. Blend into and out
 // of that correction at heel acceptance and toe release to avoid snapping
 // when the authored atlas swaps which leg is taking the load.
 const stance=smooth(.04,.32,phase)*(1-smooth(.68,.96,phase));
 const counter=valid?-distance*(phase-.50)*stance/scale:0;
 const passing=smooth(.12,.45,phase)*(1-smooth(.57,.91,phase));
 const reach=3.1*(phase-.45)*passing;
 return {pose:index%2,progress:phase,dx,dy,bob:0,support:counter,swing:reach,
  supportX:dx*counter,supportY:dy*counter,swingX:dx*reach,swingY:dy*reach-1.55*passing,swingLift:-1.55*passing};
}
const PAD=10, lowerRows=45;
export function humanLegOffset(localX,localY,rig,cycle){
 const later=smooth(0,27,localY);
 // The whole contact boot moves as one block: no x/y rotation, heel lift,
 // stretching or perspective skew. Only the garment/ankle joint blends.
 const right=smooth(rig.split-2,rig.split+2,localX);
 const isSupport=rig.sole<rig.split?1-right:right;
 return [later*(cycle.swingX+(cycle.supportX-cycle.swingX)*isSupport),
  later*(cycle.swingY+(cycle.supportY-cycle.swingY)*isSupport)];
}
export function makeHumanWalkPainter(buffer){
 const cache=new WeakMap();
 function bind(pose){
  let c=cache.get(pose);if(c)return c;
  const [sx,sy,w,h]=pose.rect,W=w+PAD*2,H=lowerRows+PAD*2;
  const image=buffer(W,H),g=image.getContext('2d',{willReadFrequently:true});
  g.drawImage(pose.sheet,sx,sy+h-lowerRows,w,lowerRows,PAD,PAD,w,lowerRows);
  c={image,g,W,H,src:g.getImageData(0,0,W,H).data,out:g.createImageData(W,H),last:''};
  cache.set(pose,c);return c;
 }
 return function paintHuman(ctx,pose,cycle,heading=1){
  const [sx,sy,w,h]=pose.rect,cut=h-lowerRows,rig=humanBoots[heading*2+cycle.pose]??humanBoots[2];
  ctx.drawImage(pose.sheet,sx,sy,w,cut,-pose.foot,-h,w,cut);
  const c=bind(pose),{src,out,W,H}=c,o=out.data;
  const quant=n=>Math.round(n*16)/16;
  const sample={supportX:quant(cycle.supportX),supportY:quant(cycle.supportY),
   swingX:quant(cycle.swingX),swingY:quant(cycle.swingY)};
  const key=Object.values(sample).join('|');
  if(c.last!==key){
   o.set(src);
   for(let y=PAD+1;y<H;y++){
    const wY=smooth(0,27,y-PAD);
    for(let x=1;x<W-1;x++){
     const right=smooth(rig.split-2,rig.split+2,x-PAD),s=rig.sole<rig.split?1-right:right;
     const dx=wY*(sample.swingX+(sample.supportX-sample.swingX)*s);
     const dy=wY*(sample.swingY+(sample.supportY-sample.swingY)*s);
     if(dx===0&&dy===0)continue;
     const xx=clamp(x-dx,0,W-1.001),yy=clamp(y-dy,0,H-1.001),i=xx|0,j=yy|0,u=xx-i,v=yy-j,p=(j*W+i)*4,k=(y*W+x)*4, row=W*4;
     const a=(1-u)*(1-v)*src[p+3],b=u*(1-v)*src[p+7],d=(1-u)*v*src[p+row+3],f=u*v*src[p+row+7];
     const alpha=a+b+d+f;
     o[k+3]=alpha;
     for(let z=0;z<3;z++)o[k+z]=alpha>=.5?(a*src[p+z]+b*src[p+4+z]+d*src[p+row+z]+f*src[p+row+4+z])/alpha:0;
    }
   }
   c.g.putImageData(out,0,0);c.last=key;
  }
  ctx.drawImage(c.image,-pose.foot-PAD,-lowerRows-PAD);
 };
}
