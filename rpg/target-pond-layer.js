// Pixel remaps happen off-thread when supported. The initial and reduced
// plates are already correctly painted, independent of worker readiness.
import {makePondFlow,pondWaveBounds} from './target-pond-waves.js?v=094';
import {makePondDapple} from './target-pond-dapple.js';
import {makePondTreeReflection} from './target-pond-reflection.js?v=092';

export function createPondPixelLayer(plate,original,buffer){
 let worker=null,ready=false,pending=false,epoch=0,frame=null,changed=false,flow,reflection,dapple;
 let latest={flow:{frames:0},reflection:{frames:0},light:{frames:0}};
 function clear(){epoch++;frame?.close();frame=null;changed=false;dapple?.clear();}
 function fallback(){worker?.terminate();worker=null;pending=false;clear();}
 if(typeof Worker==='function'&&typeof OffscreenCanvas==='function'&&typeof createImageBitmap==='function'){
  try{
   worker=new Worker(new URL('./target-pond-worker.js?v=094',import.meta.url),{type:'module'});
   worker.onerror=fallback;
   worker.onmessage=({data:d})=>{
    if(d.ready){ready=true;return;}
    pending=false;
    if(d.epoch!==epoch){d.frame.close();return;}
    frame?.close();frame=d.frame;latest=d.stats;changed=true;
   };
   Promise.allSettled([createImageBitmap(plate),createImageBitmap(original)]).then(pair=>{
    if(!worker||pair.some(r=>r.status==='rejected')){
     for(const r of pair)if(r.status==='fulfilled')r.value.close();
     if(worker)fallback();
     return;
    }
    const [water,ink]=pair.map(r=>r.value);
    try{worker.postMessage({water,ink},[water,ink]);}
    catch{water.close();ink.close();fallback();}
   });
  }catch{fallback();}
 }
 return {
  advance(elapsed,wind){
   if(worker){
    if(!ready||pending)return;
    pending=true;worker.postMessage({elapsed,wind,epoch});
   }else{
    flow??=makePondFlow(plate,buffer);reflection??=makePondTreeReflection(plate,buffer,original);
    dapple??=makePondDapple(buffer);
    reflection.advance(elapsed,wind);flow.advance(elapsed,wind?.bough??0);dapple.advance(elapsed,wind?.bough??0);
    latest={flow:flow.stats(),reflection:reflection.stats(),light:dapple.stats()};
   }
  },
  consume(){const updated=changed;changed=false;return updated;},
  paint(target){
   if(frame)target.drawImage(frame,pondWaveBounds.x,pondWaveBounds.y);
   else if(!worker){reflection?.paint(target);flow?.paint(target);dapple?.paint(target);}
  },
  clear,
  stats:()=>({...latest,worker:!!worker}),
 };
}
