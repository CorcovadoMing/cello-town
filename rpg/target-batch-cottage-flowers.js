// Each pin is in the approved 1672×941 cottage composition. Keep the
// existing barrel, stones, vine and doorstep on the background plate.
import {gardenPressure,localFlutter} from './target-garden-breeze.js';

const piece=(id,asset,x,y,width,height,phase,stiffness,lock=0,flip=false,shadow=true)=>
 Object.freeze({id,asset,x,y,width,height,phase,stiffness,lock,flip,shadow});

export const cottageFlowerPins=Object.freeze([
 // Set the shaded shrub behind all blossoms; its footing is not the
 // flower cushion footprint and it never covers the wall or the door.
 piece('shaded-shrub-behind-blossoms','rearShrub',979,382,151,105,22,.47,0,true),
 // Companion silhouettes keep the exact authored world registration.
 piece('lupins-left-of-hydrangeas','lupin',914,438,194,158,1,.84,.12),
 piece('hydrangeas-below-lantern','blueHydrangea',1068.5,441,193,139,3,.58),
 piece('white-blossoms-aligned','white',914,438,194,158,9,.71,.09),
 piece('pink-blossoms-on-left-path-verge','pink',1123,448,100,47,11,.68),
 // The barrel comes from the untouched prop on the plate, not this layer.
 piece('pink-blossoms-in-existing-barrel','barrelFlower',1378,396,74,65,14,.59,.07,false,false),
 // The bottom section contains the pot and its lowest leaves; keep both rooted.
 // That section is pinned completely to the original window sill.
 piece('window-pot-and-blossoms','windowFlower',1502.5,329,73,61,19,.49,.43,false,false),
]);

const clamp=(x,n=0,m=1)=>Math.min(m,Math.max(n,x));
const smooth=v=>{const x=clamp(v);return x*x*(3-2*x);};
export function cottageFlowerOffset(ms,pin,u,v){
 return flowerOffset(ms,pin,u,v);
}
function flowerOffset(ms,pin,u,v,pressure){
 if(!Number.isFinite(ms)||ms<=0||v<=pin.lock)return {x:0,y:0};
 const reach=smooth((v-pin.lock)/(1-pin.lock));
 const phase=pin.phase, lag=phase*24;
 const gust=pressure??gardenPressure(ms-lag);
 const lane=clamp(u)*2,k=Math.min(1,lane|0),mix=smooth(lane-k);
 const tip=localFlutter(ms,phase*17+k,lag)*(1-mix)+localFlutter(ms,phase*17+k+1,lag+77)*mix;
 const gain=pin.stiffness*reach;
 return {x:gain*(1.65*gust+.70*tip),y:gain*(.21*gust+.34*tip)};
}
function transparentBounds(image,buffer){
 const width=image?.naturalWidth||image?.width,height=image?.naturalHeight||image?.height;
 if(!width||!height)throw new TypeError('Missing decoded cottage flower asset');
 const c=buffer(width,height),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(image,0,0);
 const a=g.getImageData(0,0,width,height).data;
 let x1=width,y1=height,x2=-1,y2=-1,n=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(a[(y*width+x)*4+3]>=86){
  x1=Math.min(x1,x);y1=Math.min(y1,y);x2=Math.max(x2,x);y2=Math.max(y2,y);n++;
 }
 c.width=1;c.height=1;
 if(!n||n>=width*height*.985)throw new TypeError('Cottage flowers need transparent alpha');
 x1=Math.max(0,x1-1);y1=Math.max(0,y1-1);
 return [x1,y1,Math.min(width,x2+2)-x1,Math.min(height,y2+2)-y1];
}
const margin=6;
// Physically freestanding plants can overlap an actor; wall vines and the
// window box are behind the walkable plane. Barrel flowers move from their
// rim, but sort at the barrel's measured ground contact, not at the rim.
const barrelFlowerId='pink-blossoms-in-existing-barrel';
const barrelFlowerActorDepth=441;
const actorDepthPins=new Set(['shaded-shrub-behind-blossoms','lupins-left-of-hydrangeas','hydrangeas-below-lantern','white-blossoms-aligned',barrelFlowerId]);
export function cottageActorOccluders(layers,footY,{x,y,w,h}){
 return layers.filter(layer=>actorDepthPins.has(layer.id)&&footY<(layer.id===barrelFlowerId?barrelFlowerActorDepth:layer.depth-4)&&
  x+w>layer.x&&x<layer.x+layer.w&&y+h>layer.y&&y<layer.y+layer.h);
}

export const cottageFrameInterval=40;
export function cottageRasterTime(ms,phase){
 const stagger=(phase%4)*(cottageFrameInterval/4);
 return Math.max(1,Math.floor((ms+stagger)/cottageFrameInterval)*cottageFrameInterval-stagger);
}
function prepare(image,source,pin,buffer){
 const {width,height}=pin,w=width+margin*2,h=height+margin*2;
 const base=buffer(w,h),g=base.getContext('2d',{willReadFrequently:true});
 g.imageSmoothingQuality='high';
 if(pin.flip){g.translate(w,0);g.scale(-1,1);}
 g.drawImage(image,...source,margin,margin,width,height);
 const sourcePixels=g.getImageData(0,0,w,h),rgba=sourcePixels.data;
 if(pin.asset==='rearShrub'){
  // Leaves beneath the white crowns are cooler and darker, not sunlit
  // yellow like the same foliage growing along the open garden edge.
  for(let i=0;i<rgba.length;i+=4)if(rgba[i+3]){
   rgba[i]*=.69;rgba[i+1]*=.80;rgba[i+2]*=.88;
  }
  g.putImageData(sourcePixels,0,0);
 }
 const layer=buffer(w,h),dest=layer.getContext('2d');
 const imageData=dest.createImageData(w,h);
 const ns=new Uint32Array(w*h);let count=0;
 const tile=8,cols=Math.ceil(w/tile),rows=Math.ceil(h/tile),occupied=new Uint8Array(cols*rows);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(rgba[(y*w+x)*4+3]>4)occupied[(y/tile|0)*cols+(x/tile|0)]=1;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
  const a=x/tile|0,b=y/tile|0;
  let on=false;
  for(let j=Math.max(0,b-1);j<=Math.min(rows-1,b+1)&&!on;j++)
   for(let i=Math.max(0,a-1);i<=Math.min(cols-1,a+1);i++)if(occupied[j*cols+i]){on=true;break;}
  if(on)ns[count++]=(y<<16)|x;
 }
 const active=ns.subarray(0,count),x=Math.round(pin.x-width/2)-margin,y=pin.y-height-margin;
 const data=imageData.data,reach=new Float32Array(h);
 // These never change between poses. Staggered updates can spend their
 // time resampling pixels instead of rebuilding the horizontal blend.
 const lane=new Uint8Array(w),blend=new Float32Array(w);
 for(let i=0;i<w;i++){
  const u=clamp((i-margin)/width)*2,k=Math.min(1,u|0);
  lane[i]=k;blend[i]=smooth(u-k);
 }
 for(let j=0;j<h;j++)reach[j]=smooth((clamp((h-margin-j)/height)-pin.lock)/(1-pin.lock));
 const flowX=new Float64Array(w),flowY=new Float64Array(w);
 let previous=null,frames=0;
 return {id:pin.id,x,y,w,h,depth:pin.y,frames:()=>frames,active:count,
  raster(ms){
   if(!(ms>0))return base;
   const tick=cottageRasterTime(ms,pin.phase);
   if(previous===tick)return layer;previous=tick;
   data.set(rgba);
   // All three tips share the same gust; only their local flutter differs.
   const pressure=gardenPressure(tick-pin.phase*24);
   const tips=[flowerOffset(tick,pin,0,1,pressure),flowerOffset(tick,pin,.5,1,pressure),flowerOffset(tick,pin,1,1,pressure)];
   // The three tips only mix horizontally. Retain the original blend
   // precision and multiply by each row's bend after that mix.
   for(let x=0;x<w;x++){
    const k=lane[x],t=blend[x],a=tips[k],b=tips[k+1];
    flowX[x]=a.x+(b.x-a.x)*t;flowY[x]=a.y+(b.y-a.y)*t;
   }
   for(const xy of active){
    const px=xy&65535,py=xy>>>16,flex=reach[py];
    if(!flex)continue;
    const d=(py*w+px)*4,dx=flowX[px]*flex,dy=flowY[px]*flex;
    if(dx===0&&dy===0)continue;
    const sx=px-dx,sy=py-dy;
    if(sx<0||sy<0||sx>=w-1||sy>=h-1){data[d+3]=0;continue;}
    const x0=sx|0,y0=sy|0,fx=sx-x0,fy=sy-y0,a=(y0*w+x0)*4,b=a+4,c=a+w*4,e=c+4;
    const wa=rgba[a+3]*(1-fx)*(1-fy),wb=rgba[b+3]*fx*(1-fy),wc=rgba[c+3]*(1-fx)*fy,wd=rgba[e+3]*fx*fy;
    const alpha=wa+wb+wc+wd;data[d+3]=alpha;
    if(alpha>.01)for(let q=0;q<3;q++)data[d+q]=(rgba[a+q]*wa+rgba[b+q]*wb+rgba[c+q]*wc+rgba[e+q]*wd)/alpha;
   }
   dest.putImageData(imageData,0,0);frames++;return layer;
  },
  paint(ctx,ms){ctx.drawImage(this.raster(ms),x,y);},
 };
}
export const cottageHydrangeaPinkPin=piece('native-pink-below-hydrangea','nativeVergePink',1117.5,456,113,58,11,.45,.2,false,false);
export const cottageWallVinePin=piece('native-wall-vine','wallVine',1176,278,156,157,23,.33,.18,false,false);
export function makeCottageFlowers({lowerLanternIvy,meadowRearFork,ivoryWallBacking,ivoryWallShoots,blueHydrangea,lupin,windowFlower,wallVine,barrelFlower,white,pink,nativeVergePink,nativeRearShrub,rearShrub,buffer}){
 const art={lowerLanternIvy,blueHydrangea,lupin,windowFlower,barrelFlower,white,pink,rearShrub,...(nativeRearShrub?{nativeRearShrub}:{}),...(nativeVergePink?{nativeVergePink}:{}),...(wallVine?{wallVine}:{})};
 const pins=cottageFlowerPins.map(p=>{
  if(nativeRearShrub&&p.asset==='rearShrub')return {...p,asset:'nativeRearShrub',flip:false};
  return nativeVergePink&&p.id==='pink-blossoms-on-left-path-verge'?cottageHydrangeaPinkPin:p;
 });
 if(lowerLanternIvy)pins.push(piece('lower-lantern-ivy','lowerLanternIvy',1154,337,54,75,23,.23,.19,false,false));
 if(wallVine)pins.push(cottageWallVinePin);
 // Select the actual art first; a native replacement needs no scan of its fallback.
 const used=new Set(pins.map(pin=>pin.asset));
 const boxes=Object.fromEntries(Object.entries(art).filter(([asset])=>used.has(asset)).map(([k,img])=>[k,['nativeRearShrub','lowerLanternIvy','blueHydrangea','white','lupin','windowFlower','barrelFlower','wallVine','nativeVergePink'].includes(k)?[0,0,img.naturalWidth||img.width,img.naturalHeight||img.height]:transparentBounds(img,buffer)]));
 if(nativeVergePink&&(boxes.nativeVergePink[2]!==cottageHydrangeaPinkPin.width||boxes.nativeVergePink[3]!==cottageHydrangeaPinkPin.height))throw Error('Native hydrangea companion dimensions disagree');
 const layers=pins.map(pin=>prepare(art[pin.asset],boxes[pin.asset],pin,buffer));
 const casters=layers.filter((_,i)=>pins[i].shadow);
 return {actorOccluders:(y,rect)=>cottageActorOccluders(layers,y,rect),paint(ctx,ms=0){
  ctx.save();ctx.imageSmoothingEnabled=true;
  // Hydrangeas sit behind the lower white cluster. The barrel has one
  // independently rooted plant, not a second flower cluster over its staves.
  for(let i=0;i<layers.length;i++){
   layers[i].paint(ctx,ms);
   if(i===0){
    if(meadowRearFork)ctx.drawImage(meadowRearFork,941,332);
    if(ivoryWallBacking)ctx.drawImage(ivoryWallBacking,990,235);
    if(ivoryWallShoots){
     ctx.save();
     // Width guard isolates the motion from the fixed masonry immediately east.
     ctx.beginPath();ctx.rect(990,235,82,80);ctx.clip();
     ctx.translate(1042,308);ctx.transform(1,0,.011*Math.sin(ms/1370),1,0,0);
     ctx.drawImage(ivoryWallShoots,-52,-73);ctx.restore();
    }
   }
  }
  ctx.restore();
 },casters,stats:()=>({groups:layers.length,casts:casters.length,frames:Math.max(...layers.map(x=>x.frames())),
  activePixels:layers.reduce((acc,x)=>acc+x.active,0)})};
}
