import {makePondFlow,pondWaveBounds} from './target-pond-waves.js?v=094';
import {makePondDapple} from './target-pond-dapple.js';
import {makePondTreeReflection} from './target-pond-reflection.js?v=092';

let flow,reflection,dapple,atlas,g;
self.onmessage=({data:{water,ink,elapsed,wind,epoch}})=>{
 if(water){
  const alloc=(w,h)=>new OffscreenCanvas(w,h);
  reflection=makePondTreeReflection(water,alloc,ink);
  flow=makePondFlow(water,alloc);dapple=makePondDapple(alloc);
  water.close();ink.close();
  atlas=alloc(pondWaveBounds.width,pondWaveBounds.height);g=atlas.getContext('2d');
  self.postMessage({ready:true});return;
 }
 if(!atlas)return;
 reflection.advance(elapsed,wind);flow.advance(elapsed,wind?.bough??0);dapple.advance(elapsed,wind?.bough??0);
 g.setTransform(1,0,0,1,-pondWaveBounds.x,-pondWaveBounds.y);
 reflection.paint(g);flow.paint(g);dapple.paint(g);
 const frame=atlas.transferToImageBitmap();
 self.postMessage({frame,epoch,stats:{flow:flow.stats(),reflection:reflection.stats(),light:dapple.stats()}},[frame]);
};
