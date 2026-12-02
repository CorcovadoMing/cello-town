// Individual generated artwork and reference-registered floats; no slice of
// the painted water or ripples. Coordinates are from the 1672 × 941 reference.
export const batchLilyBounds=Object.freeze({x:0,y:719,width:190,height:155});
const refs=[
 // id, x, y, visible width/height, cut angle, ochre-light sample
 ['north',32,734,40,13,-.02,2],
 ['north-edge',17,753,43,14,-.05,0],
 ['middle',69,768,41,15,-.05,1],
 ['middle-west',88,781,37,13,.025,0],
 ['middle-east',130,781,38,14,-.09,1],
 ['bronze-west',41,796,47,18,-.06,2],
 ['inner',87,796,48,16,-.06,0],
 ['edge-middle',19,816,43,21,-.17,2],
 ['bronze-east',158,801,42,15,-.06,3],
 ['lotus-back',53,805,42,18,.14,0],
 ['inner-east',116,810,48,21,-.02,1],
 ['flower-pad',69,827,79,25,.04,0],
 ['south-edge',17,840,51,22,-.10,1],
 ['southeast',126,839,57,24,.06,1],
 ['south',63,853,58,22,-.06,1]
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
function makeNativeLilies({image,parts},eastLilyStem,lowerEastWaterContact,bronzePadLip,midEastBroadLamina,upperLilyDepth){
 const padIndex=parts.findIndex(p=>p.id===flowerId),f=parts.find(p=>p.id==='bloom');
 if(padIndex<0||!f||parts.length!==16)throw Error('Native lily atlas needs the pads and paired blossom');
 const pads=parts.filter(p=>p!==f),poses=pads.map(()=>batchLilyPose(0));let stamp=null;
 function sprite(ctx,p,x,y){ctx.drawImage(image,p.sx,p.sy,p.w,p.h,x,y,p.w,p.h);}
 return {bounds:batchLilyBounds,stats:()=>({pads:pads.length,blossoms:1}),paint(ctx,ms=0){
  if(stamp!==ms){stamp=ms;for(let i=0;i<poses.length;i++)poses[i]=batchLilyPose(ms,i);}
  ctx.save();ctx.imageSmoothingEnabled=true;
  for(let i=0;i<pads.length;i++){
   const p=pads[i],m=poses[i],cx=p.x+p.w/2,cy=p.y+p.h/2;
   ctx.save();ctx.translate(cx+m.x,cy+m.y);ctx.rotate(m.angle);ctx.scale(1,m.scaleY);
   if(p.id==="small-east"&&eastLilyStem)ctx.drawImage(eastLilyStem,109-cx,780-cy);
   if(p.id==='lower-east'&&lowerEastWaterContact){
    // A transparent pad-contact layer, not a copy of the pond surface.
    ctx.save();ctx.globalAlpha*=ms>0?.89+.11*Math.cos(ms/1700):1;
    ctx.drawImage(lowerEastWaterContact,92-cx,826-cy);ctx.restore();
   }
   if(p.id==='bronze-right'&&bronzePadLip)ctx.drawImage(bronzePadLip,130-cx,793-cy);
   if(upperLilyDepth){
    if(p.id==='mid')ctx.drawImage(upperLilyDepth,0,0,72,22,45-cx,758-cy,72,22);
    if(p.id==='small-west')ctx.drawImage(upperLilyDepth,0,22,72,13,45-cx,780-cy,72,13);
   }
   if(p.id==='center-east'&&midEastBroadLamina)ctx.drawImage(midEastBroadLamina,85-cx,799-cy);
   else sprite(ctx,p,-p.w/2,-p.h/2);
   // Keep the bloom on the very same pad pivot, including during roll.
   if(p.id===flowerId)sprite(ctx,f,f.x-cx,f.y-cy);
   ctx.restore();
  }
  ctx.restore();
 }};
}
export function makeBatchLilies({bloom,pad,buffer,native,eastLilyStem,lowerEastWaterContact,bronzePadLip,midEastBroadLamina,upperLilyDepth}){
 if(native)return makeNativeLilies(native,eastLilyStem,lowerEastWaterContact,bronzePadLip,midEastBroadLamina,upperLilyDepth);
 const pr=crop(pad,buffer),br=crop(bloom,buffer);
 // Cache the calibrated colors and display scale before animation.
 const filters=['brightness(.80) saturate(.90)','brightness(.99) saturate(.86)',
  'brightness(1.10) hue-rotate(-12deg) saturate(.84)','brightness(1.02) hue-rotate(-34deg) sepia(.24) saturate(.76)'];
 const pads=filters.map(filter=>{
  const c=buffer(128,66),g=c.getContext('2d');
  g.filter=filter;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(pad,...pr,0,0,c.width,c.height);
  return c;
 });
 const c=buffer(128,86),g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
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
    ctx.globalAlpha*=.37;ctx.drawImage(shade,-p.w/2+.6,-p.h/2+2.1,p.w,p.h);
   }else ctx.drawImage(pads[p.tone],-p.w/2,-p.h/2,p.w,p.h);
   ctx.restore();
   if(!shadows&&p.id===flowerId)ctx.drawImage(c,-11,-26,42,28);
   ctx.restore();
  }
  ctx.restore();
 }
 return {paint,bounds:batchLilyBounds,stats:()=>({pads:batchLilyPads.length,blossoms:1})};
}
