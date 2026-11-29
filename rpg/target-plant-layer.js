import {makePlantWind,plantStems} from './target-plant-wind.js?v=100';

export function createPlantLayer(source,buffer){
 let worker=null,sync=null,slices=[],current=null,pending=false,enabled=false,epoch=0,newFrame=false;
 let costly=0,count=0;
 function clear(){epoch++;current?.close();current=null;newFrame=false;}
 function fallback(){worker?.terminate();worker=null;pending=false;enabled=true;clear();}
 if(typeof Worker==='function'&&typeof OffscreenCanvas==='function'&&typeof createImageBitmap==='function'){
  try{
   worker=new Worker(new URL('./target-plant-worker.js?v=100',import.meta.url),{type:'module'});
   worker.onerror=fallback;
   worker.onmessage=({data})=>{
    if(data.ready){slices=data.slices;enabled=true;return;}
    pending=false;
    if(data.epoch!==epoch){data.frame.close();return;}
    current?.close();current=data.frame;newFrame=true;count++;
   };
   createImageBitmap(source).then(bitmap=>{
    if(worker)worker.postMessage({source:bitmap},[bitmap]);else bitmap.close();
   }).catch(fallback);
  }catch{fallback();}
 }else fallback();
 return {
  advance(elapsed,bough){
   if(!enabled)return;
   if(worker){
    if(pending)return;
    pending=true;worker.postMessage({elapsed,bough,epoch});
   }else{
    const start=performance.now();
    sync??=makePlantWind(source,buffer);
    sync.advance(elapsed,bough);costly=performance.now()-start;count++;
   }
  },
  consume(){const res=newFrame;newFrame=false;return res;},
  clear,
  paint(ctx){
   if(current)for(const p of slices)ctx.drawImage(current,p.u,p.v,p.width,p.height,p.x,p.y,p.width,p.height);
   else if(!worker)sync?.paint(ctx);
  },
  get dirty(){return worker?(current?slices:[]):sync?.dirty??[];},
  stats(){return {paints:count,cost:costly,stems:count?plantStems.length:0,depthPatches:(worker?slices:sync?.dirty??[]).filter(p=>p.depthLayer).length,worker:!!worker};}
 };
}
