// Individual generated artwork and reference-registered floats; no slice of
// the painted water or ripples. Coordinates are from the 1672 × 941 reference.
export const batchLilyBounds=Object.freeze({x:0,y:719,width:190,height:155});
const refs=[
 // id, x, y, visible width/height, cut angle, ochre-light sample
 ['north',34,735,39,15,-.10,1],
 ['north-edge',17,754,43,14,.11,0],
 ['middle',71,769,45,16,-.07,1],
 ['middle-west',86,782,35,15,.15,0],
 ['middle-east',129,781,40,15,-.15,2],
 ['bronze-west',42,798,51,17,-.11,2],
 ['inner',88,798,50,18,.08,0],
 ['edge-middle',15,814,43,15,.04,1],
 ['bronze-east',160,801,43,16,-.08,3],
 ['lotus-back',52,804,40,17,.15,1],
 ['inner-east',115,810,51,19,-.11,0],
 ['flower-pad',71,829,84,24,.04,1],
 ['south-edge',18,843,48,18,-.09,0],
 ['southeast',126,839,59,23,.13,1],
 ['south',64,855,58,21,-.15,0]
];
export const batchLilyPads=Object.freeze(refs.map(([id,x,y,w,h,angle,tone])=>Object.freeze({id,x,y,w,h,angle,tone})));
const flowerId='flower-pad';
const tau=Math.PI*2;
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function batchLilyPose(ms,i=0){
 if(!(ms>0))return {x:0,y:0,angle:0,scaleY:1};
 const t=ms/1000,p=(2.3999632*i)%tau,fade=smooth(ms/1000);
 // A small water field shared by nearby plants, with individual phase
 // lags; it bobs in place rather than wandering against the boundary.
 const common=Math.sin(t*.85-i*.07),roll=Math.sin(t*(1.38+i%3*.095)+p);
 const wave=Math.sin(t*1.72+p*.45);
 return {
  x:fade*(.80*Math.sin(t*.47+p)+.75*common),
  y:fade*(1.24*roll+.39*wave),
  angle:fade*(.034*roll+.013*common),
  scaleY:1+fade*.034*wave
 };
}
function crop(img,buffer){
 const w=img.naturalWidth??img.width,h=img.naturalHeight??img.height;
 if(!(w&&h))throw new TypeError('Expected decoded water lily art');
 const c=buffer(w,h),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(img,0,0);
 const {data}=g.getImageData(0,0,w,h);
 let a=w,b=h,d=-1,e=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>=94){
  a=Math.min(a,x);b=Math.min(b,y);d=Math.max(d,x);e=Math.max(e,y);
 }
 c.width=c.height=1;
 if(d<0)throw new TypeError('Missing lily silhouette');
 a=Math.max(0,a-3);b=Math.max(0,b-3);
 return [a,b,Math.min(w,d+4)-a,Math.min(h,e+4)-b];
}
export function makeBatchLilies({bloom,pad,buffer}){
 const pr=crop(pad,buffer),br=crop(bloom,buffer);
 // Cache the calibrated colors and display scale before animation.
 const filters=['brightness(1.14) saturate(.87)','brightness(1.33) saturate(.77)',
  'brightness(1.22) hue-rotate(-13deg) sepia(.11) saturate(.79)','brightness(1.16) hue-rotate(-34deg) sepia(.23) saturate(.79)'];
 const pads=filters.map(filter=>{
  const c=buffer(128,66),g=c.getContext('2d');
  g.filter=filter;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(pad,...pr,0,0,c.width,c.height);
  return c;
 });
 const c=buffer(108,98),g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 g.drawImage(bloom,...br,0,0,c.width,c.height);
 const shade=buffer(pads[0].width,pads[0].height),s=shade.getContext('2d');
 s.drawImage(pads[0],0,0);s.globalCompositeOperation='source-in';s.fillStyle='#244748';s.fillRect(0,0,shade.width,shade.height);
 const poses=batchLilyPads.map(()=>batchLilyPose(0));let stamp=null;
 function paint(ctx,ms=0){
  if(stamp!==ms){stamp=ms;for(let i=0;i<poses.length;i++)poses[i]=batchLilyPose(ms,i);}
  ctx.save();ctx.imageSmoothingEnabled=true;
  // Depth and overlap follow the reference. The blossom shares exactly
  // the same world motion and base pivot as the pad that carries it.
  for(const shadows of [true,false])for(const [i,p] of batchLilyPads.entries()){
   const m=poses[i];
   ctx.save();ctx.translate(p.x+m.x,p.y+m.y);ctx.rotate(p.angle+m.angle);ctx.scale(1,m.scaleY);
   ctx.save();
   if(p.id!==flowerId&&(i%5===1||i%5===4))ctx.scale(-1,1);
   if(i%7===2)ctx.scale(1,-1);
   if(shadows){
    ctx.globalAlpha*=.23;ctx.drawImage(shade,-p.w/2+.7,-p.h/2+1.4,p.w,p.h);
   }else ctx.drawImage(pads[p.tone],-p.w/2,-p.h/2,p.w,p.h);
   ctx.restore();
   if(!shadows&&p.id===flowerId)ctx.drawImage(c,-13,-31,41,31);
   ctx.restore();
  }
  ctx.restore();
 }
 return {paint,bounds:batchLilyBounds,stats:()=>({pads:batchLilyPads.length,blossoms:1})};
}
