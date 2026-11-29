// Prepare the source masks off the render thread. One shelf atlas is
// transferred per breeze sample; no separate image upload per plant.
import {makePlantWind} from './target-plant-wind.js?v=092';
let rig,atlas,context,slices;
self.onmessage=({data:{source,elapsed,bough,epoch}})=>{
 if(source){
  rig=makePlantWind(source,(w,h)=>new OffscreenCanvas(w,h));
  source.close();
  let x=0,y=0,h=0;
  slices=rig.dirty.map(p=>{
   if(x+p.width>768){y+=h;x=0;h=0;}
   const result={...p,u:x,v:y};x+=p.width;h=Math.max(h,p.height);
   return result;
  });
  atlas=new OffscreenCanvas(768,y+h);context=atlas.getContext('2d');
  self.postMessage({ready:true,slices});
  return;
 }
 if(!rig)return;
 let index=0;
 // transferToImageBitmap resets the backing surface for the next frame.
 rig.advance(elapsed,bough);
 rig.paint({drawImage(image){const p=slices[index++];context.drawImage(image,p.u,p.v);}});
 const frame=atlas.transferToImageBitmap();
 self.postMessage({frame,epoch},[frame]);
};
