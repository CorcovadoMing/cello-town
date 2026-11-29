import {makeBatchSun} from './target-batch-sun.js?v=110';
import {makeFarBackground} from './target-batch-far.js?v=110';
import {makeBatchLilies} from './target-batch-lilies.js?v=108';
import {makeBatchShore} from './target-batch-shore.js?v=110';
import {makeBatchOak} from './target-batch-oak.js?v=107';
import {makeBatchHostaRig} from './target-batch-hosta-rig.js?v=110';
import {refHostaBox,refHostaRoot} from './target-batch-registration.js?v=107';
import {bindPatioArtwork,generatedPatioParts} from './target-patio.js?v=104';
// This experiment uses two independent source images. It never snips the
// foreground from the background or touches the baseline renderer's buffers.
export async function loadArtBatch(image,variant="ref-pass",showWoodland=true){
 const decode=async promise=>image((await promise).source);
 const [plateImage,plantImage]=await Promise.all([
  decode(import('./target-batch-01-plate.js')),variant==='low'?
   decode(import('./target-batch-01-plant.js')):decode(import('./target-batch-01-plant-ref.js'))
 ]);
 const [clean,treeA,treeB]=await Promise.all([
  decode(import('./target-batch-01-outdoor-no-far-trees.js')),
  decode(import('./target-batch-01-far-tree-a.js')),
  decode(import('./target-batch-01-far-tree-b.js'))
 ]);
 const oak=await Promise.all([
  import('./target-batch-01-oak-trunk-registered.js'),import('./target-batch-01-oak-spray-left.js'),
  import('./target-batch-01-oak-spray-right.js'),import('./target-batch-01-oak-leaf-registered.js')
 ]).then(all=>Promise.all(all.map(value=>image(value.source))));
 const [bloom,pad,reed,flowers]=await Promise.all([
  decode(import('./target-batch-01-pink-lily.js')),decode(import('./target-batch-01-round-pad.js')),
  decode(import('./target-batch-01-shore-reed.js')),decode(import('./target-batch-01-shore-daisies.js'))
 ]);
 const furniture=await Promise.all([
  import('./target-batch-01-table.js'),import('./target-batch-01-chair-west.js'),import('./target-batch-01-chair-east.js')
 ]).then(all=>Promise.all(all.map(value=>image(value.source)))).catch(e=>{console.warn('New patio unavailable',e);return null;});
 return {
  plantVariant:variant,
  makePondPlants(buffer){return {lilies:makeBatchLilies({bloom,pad,buffer}),shore:makeBatchShore({reed,flowers,buffer})};},
  makeOak(buffer){const [trunk,spray,sprayRight,leaf]=oak;return makeBatchOak({trunk,spray,sprayRight,leaf,buffer});},
  hasFurniture:!!furniture,
  makeFurniture(buffer){
   if(!furniture)return null;
   const ids=['patio-table','patio-chair-west','patio-chair-east'];
   return bindPatioArtwork(null,{artParts:Object.fromEntries(furniture.map((image,i)=>{
    const id=ids[i],{dest}=generatedPatioParts[id];
    const c=buffer(image.naturalWidth,image.naturalHeight),g=c.getContext('2d',{willReadFrequently:true});
    g.drawImage(image,0,0);
    const [x,y,width,height]=getCrop(g,image);c.width=c.height=1;
    const scale=Math.min(dest.width/width,dest.height/height),w=width*scale,h=height*scale;
    return [id,{image,src:{x,y,width,height},dest:{x:dest.x+(dest.width-w)/2,y:dest.y+dest.height-h,width:w,height:h}}];
   }))});
  },
  makePlate(buffer){return makeFarBackground({previous:plateImage,clean,treeA,treeB,buffer,show:showWoodland});},
  makeSun(buffer,waterClip,oak,plant,shore,plate){
   const plantCaster=variant==='low'?[]:[{x:1280,y:521,w:351,h:175,depth:refHostaRoot.y,paint(ctx,ms){plant.paint(ctx,ms,false);}}];
   return makeBatchSun({buffer,waterClip,casters:[
    {x:0,y:0,w:675,h:450,depth:oak.root.y,paint(ctx,ms){oak.paint(ctx,ms);}},
    ...plantCaster,...shore.casters,...(plate.caster?[plate.caster]:[]),
   ]});
  },
  makePlant(buffer,box){
   if(variant==='low')return makeBatchPlant(plantImage,buffer,box);
   const layer=makeBatchHostaRig({reference:plantImage,buffer,box:refHostaBox,root:refHostaRoot});
   return variant==='still'?{paint(ctx,_ms,ground=true){layer.paint(ctx,0,ground);}}:layer;
  }
 };
}
function getCrop(ctx,img){
 const w=img.naturalWidth,h=img.naturalHeight;
 const {data}=ctx.getImageData(0,0,w,h);
 let left=w,top=h,right=-1,bottom=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>=96){
  left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
 }
 if(right<0)throw Error('No foreground alpha');
 const a=Math.max(0,left-2),b=Math.max(0,top-2);
 return [a,b,Math.min(w,right+3)-a,Math.min(h,bottom+3)-b];
}
function makeBatchPlant(img,buffer,{x,y,width,height}){
 const mask=buffer(img.naturalWidth,img.naturalHeight),mc=mask.getContext('2d',{willReadFrequently:true});
 mc.drawImage(img,0,0);
 const crop=getCrop(mc,img),ratio=Math.min((width-12)/crop[2],(height-18)/crop[3]);
 const w=Math.round(crop[2]*ratio),h=Math.round(crop[3]*ratio);
 const left=Math.round(x+151-w/2),top=Math.round(y+192-h);
 const plant=buffer(w,h),p=plant.getContext('2d');p.imageSmoothingQuality='high';p.drawImage(img,...crop,0,0,w,h);
 mask.width=1;mask.height=1;
 const shade=buffer(w,h),s=shade.getContext('2d');s.drawImage(plant,0,0);
 s.globalCompositeOperation='source-in';s.fillStyle='#292f16';s.fillRect(0,0,w,h);
 return {
  paint(ctx,ms){
   // Continuous bending by height. Soil and base stay fixed. The shadow
   // uses the same displaced rows and therefore follows the image, not the ground.
   const rows=28,seconds=ms/1000;
   ctx.save();ctx.translate(left+w*.53,top+h-10);ctx.scale(1,.20);
   const contact=ctx.createRadialGradient(0,0,0,0,0,w*.33);
   contact.addColorStop(0,'rgba(29,26,14,.40)');contact.addColorStop(1,'rgba(29,26,14,0)');
   ctx.fillStyle=contact;ctx.fillRect(-w*.34,-w*.34,w*.68,w*.68);ctx.restore();
   const wind=ms===0?0:Math.sin(seconds*1.85)*4.6+Math.sin(seconds*3.05+.49)*1.9;
   function bend(sample){const reach=1-sample;return wind*reach*reach+(ms?Math.sin(seconds*3.8+sample*7)*.8*reach:0);}
   ctx.save();
   ctx.imageSmoothingEnabled=true;
   ctx.globalAlpha=.19;
   for(let i=0;i<rows;i++){
    const a=Math.round(h*i/rows),b=Math.round(h*(i+1)/rows);if(b<=a)continue;
    const shift=bend((a+b)/(2*h));
    ctx.drawImage(shade,0,a,w,b-a,left+13+shift+(h-a)*.06,top+h-4+(h-a)*.13,w,Math.max(1,(b-a)*.13));
   }
   ctx.restore();
   ctx.imageSmoothingEnabled=true;
   for(let i=0;i<rows;i++){
    const a=Math.round(h*i/rows),b=Math.round(h*(i+1)/rows);if(b<=a)continue;
    ctx.drawImage(plant,0,a,w,b-a,left+bend((a+b)/(2*h)),top+a,w,b-a);
   }
  }
 };
}
