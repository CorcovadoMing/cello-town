// Registration contract for independently positionable cello-case art.
// Other facings/gaits retain their previous art until their clean poses exist.
export const seCarry=Object.freeze({heading:1, frameCount:6, standingFrame:0,
  cell:Object.freeze({width:152,height:169,foot:76}), depth:'ground-anchor'});
export function previewCarryMode(search){
 const mode=new URLSearchParams(search).get('carryPreview');
 return mode==='hidden'||mode==='parked'?mode:'attached';
}
export function paintParkedCase(ctx,pose,{x,y,scale}){
 if(!pose)return;
 const [,,w,h]=pose.rect;
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.imageSmoothingEnabled=false;
 // Independent world anchor is at the silhouette bottom, not hero feet.
 ctx.drawImage(pose.sheet,...pose.rect,-pose.foot,-h+25,w,h);
 ctx.restore();
}
