import {makePondFlow,pondWaveBounds} from './target-pond-waves.js?v=092';
import {makePondTreeReflection} from './target-pond-reflection.js?v=092';

let flow,reflection,atlas,g;
self.onmessage=({data:{water,ink,elapsed,wind,epoch}})=>{
 if(water){
  const alloc=(w,h)=>new OffscreenCanvas(w,h);
  reflection=makePondTreeReflection(water,alloc,ink);
  flow=makePondFlow(water,alloc);
  water.close();ink.close();
  atlas=alloc(pondWaveBounds.width,pondWaveBounds.height);g=atlas.getContext('2d');
  self.postMessage({ready:true});return;
 }
 if(!atlas)return;
 reflection.advance(elapsed,wind);flow.advance(elapsed,wind?.bough??0);
 g.setTransform(1,0,0,1,-pondWaveBounds.x,-pondWaveBounds.y);
 reflection.paint(g);flow.paint(g);
 const frame=atlas.transferToImageBitmap();
 self.postMessage({frame,epoch,stats:{flow:flow.stats(),reflection:reflection.stats()}},[frame]);
};
