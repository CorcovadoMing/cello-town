// High-confidence visible source grass and footpath at their native world placement.
export const exactOakGroundBounds=Object.freeze({x:73,y:280,w:764,h:350});
const flecks=Object.freeze([[219,477,8,3],[365,463,8,4],[412,482,11,3],[487,508,11,4],[284,510,7,3],[345,520,7,3],[414,538,9,4],[459,552,8,4],[514,553,9,4],[788,541,10,4]]);
const TAU=2*Math.PI;
export function makeExactOakGround(image,buffer,oakWindow){
 const {x,y,w,h}=exactOakGroundBounds;
 if(image.naturalWidth!==w||image.naturalHeight!==h)throw Error('Invalid exact oak ground art bounds');
 const mask=buffer(w,h),m=mask.getContext('2d',{willReadFrequently:true});
 m.drawImage(image,0,0);const data=m.getImageData(0,0,w,h).data;
 const safeFlecks=flecks.filter(([px,py,rx,ry])=>{
  for(let yy=py-ry;yy<=py+ry;yy++)for(let xx=px-rx;xx<=px+rx;xx++)
   if(data[((yy-y)*w+xx-x)*4+3]<255)return false;
  return true;
 });
 if(oakWindow)oakWindow.remove(m,x,y,w,h);
 const blink=safeFlecks.filter(([px,py])=>!oakWindow?.weight(px,py)).map(([px,py,rx,ry],i)=>{
  const ink=buffer(rx*2,ry*2),g=ink.getContext('2d');
  g.setTransform(rx,0,-.35,ry,rx,ry);
  const fade=g.createRadialGradient(0,0,.14,0,0,1);
  fade.addColorStop(0,i%3===0?'#393935':'#e8cf8b');
  fade.addColorStop(1,i%3===0?'rgba(57,57,53,0)':'rgba(232,207,139,0)');
  g.fillStyle=fade;g.beginPath();g.ellipse(0,0,1,.95,0,0,TAU);g.fill();
  return {ink,px:px-rx,py:py-ry,i};
 });
 return {paint(ctx,ms=0){
  ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  ctx.drawImage(oakWindow?mask:image,x,y);
  if(ms>0){
   const t=ms*.001,f=Math.min(1,t/.85);
   for(const {ink,px,py,i} of blink){
    ctx.globalCompositeOperation=i%3===0?'multiply':'screen';
    ctx.globalAlpha=(.008+.012*(.5+.5*Math.sin(t*(1.16+.13*i)+i*2.39996)))*f*f*(3-2*f);
    ctx.drawImage(ink,px,py);
   }
  }
  ctx.restore();
 },bounds:exactOakGroundBounds,localFleckCount:blink.length};
}
