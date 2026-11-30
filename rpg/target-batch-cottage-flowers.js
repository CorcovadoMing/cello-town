// Each pin is in the approved 1672×941 cottage composition. Keep the
// existing barrel, stones, vine and doorstep on the background plate.
import {gardenPressure,localFlutter} from './target-garden-breeze.js';

const piece=(id,asset,x,y,width,height,phase,stiffness,lock=0,flip=false,shadow=true)=>
 Object.freeze({id,asset,x,y,width,height,phase,stiffness,lock,flip,shadow});

export const cottageFlowerPins=Object.freeze([
 // Set the shaded shrub behind all blossoms; its footing is not the
 // flower cushion footprint and it never covers the wall or the door.
 piece('shaded-shrub-behind-blossoms','rearShrub',979,382,151,105,22,.47,0,true),
 piece('lupins-left-of-hydrangeas','lupin',866,410,111,121,1,.96),
 piece('hydrangeas-below-lantern','blueHydrangea',1049,429,162,113,3,.58),
 // Two irregular attached leaf fans show below the white crowns.
 piece('white-cushion-leaf-west','underleaf',927,426,79,50,23,.62,0,true),
 piece('white-cushion-leaf-east','underleaf',967,433,77,57,27,.67),
 // The low white cushion is taller at its center. Offset the crowns
 // diagonally so the smaller blossoms overlap without mirroring in rows.
 piece('white-blossoms-rear','white',942,407,75,64,5,.71,0,true),
 piece('white-blossoms-west','white',923,420,71,52,6,.69),
 piece('white-blossoms-slope','white',968,414,66,58,13,.63),
 piece('white-blossoms-front','white',944,434,74,57,9,.78,0,true),
 // Wider open ivory petals face the viewer above the foliage skirt.
 piece('white-open-west','ivoryDaisy',929,419,85,64,25,.65,0,true),
 piece('white-open-east','ivoryDaisy',969,431,79,55,29,.73),
 piece('white-blossoms-east-toe','white',977,432,51,45,15,.60,0,true),
 piece('pink-blossoms-on-left-path-verge','pink',1123,448,100,47,11,.68),
 piece('lupin-young-shoots-near-stones','lupin',837,416,44,66,7,.80,0,true),
 piece('pink-groundcover-beside-barrel','pink',1387,422,70,41,17,.67,0,false),
 // The barrel comes from the untouched prop on the plate, not this layer.
 piece('pink-blossoms-in-existing-barrel','pink',1371,393,72,59,14,.59,.07,true,false),
 // The bottom 43% of this generated image contains its terracotta pot.
 // That section is pinned completely to the original window sill.
 piece('window-pot-and-blossoms','windowFlower',1503,327,61,55,19,.49,.43,false,false),
]);

const clamp=(x,n=0,m=1)=>Math.min(m,Math.max(n,x));
const smooth=v=>{const x=clamp(v);return x*x*(3-2*x);};
export function cottageFlowerOffset(ms,pin,u,v){
 if(!Number.isFinite(ms)||ms<=0||v<=pin.lock)return {x:0,y:0};
 const reach=smooth((v-pin.lock)/(1-pin.lock));
 const phase=pin.phase, lag=phase*24;
 const gust=gardenPressure(ms-lag);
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
export const cottageFrameInterval=40;
export function cottageRasterTime(ms,phase){
 const stagger=(phase%4)*(cottageFrameInterval/4);
 return Math.max(1,Math.floor((ms+stagger)/cottageFrameInterval)*cottageFrameInterval-stagger);
}
// Centers are registered to individual florets in the 640×426 hydrangea
// export, not distributed across a head. Their tiny ochre/lilac tones survive
// reduction to the game scale, and then share the source sprite's wind pose.
const hydrangeaEyes=[
 [78,139],[100,147],[124,152],[92,171],[116,180],[145,160],[76,179],
 [159,75],[179,61],[194,78],[214,76],[171,89],[192,101],[214,99],
 [283,47],[304,31],[327,39],[342,54],[297,61],[319,68],[329,79],
 [218,166],[239,150],[257,160],[277,171],[297,181],[234,184],[252,194],[272,204],[289,211],[208,208],[229,221],[255,232],
 [347,130],[367,121],[384,116],[402,128],[355,149],[373,157],[397,151],
 [419,80],[439,73],[461,84],[475,96],[441,96],[453,113],[477,112],
 [405,217],[422,206],[443,210],[461,223],[387,242],[410,244],[432,243],[454,248],[413,268],[439,265],[463,266],
 [520,169],[542,164],[559,171],[530,187],[550,193],[566,194],
];
function paintHydrangeaEyes(g,image,source,width,height){
 if((image.naturalWidth||image.width)!==640||(image.naturalHeight||image.height)!==426)return;
 const [left,top,w,h]=source;
 for(let i=0;i<hydrangeaEyes.length;i++){
  const [u,v]=hydrangeaEyes[i],x=margin+(u-left)*width/w,y=margin+(v-top)*height/h;
  // A cool recessed ring, a warm head and a tiny uneven catchlight.
  g.fillStyle=i%3===0?'#52639891':'#655b8b96';
  g.beginPath();g.ellipse(x,y,1.13,.94,0,0,Math.PI*2);g.fill();
  // Small ivory/violet highlights retain contrast on the lit faces while
  // the side petals recede to rose-ochre instead of a uniform polka dot.
  g.fillStyle=['#f5e7cc','#e0c79c','#bdb2df','#ece4fb','#d6aa89'][i%5];
  g.beginPath();g.ellipse(x-.13,y-.10,.72+(i%3)*.09,.63,0,0,Math.PI*2);g.fill();
  if(i%3!==2){g.fillStyle='#fff2d5';g.fillRect(x-.60,y-.59,.68,.55);}
 }
}
function prepare(image,source,pin,buffer){
 const {width,height}=pin,w=width+margin*2,h=height+margin*2;
 const base=buffer(w,h),g=base.getContext('2d',{willReadFrequently:true});
 g.imageSmoothingQuality='high';
 if(pin.flip){g.translate(w,0);g.scale(-1,1);}
 g.drawImage(image,...source,margin,margin,width,height);
 if(pin.asset==='blueHydrangea')paintHydrangeaEyes(g,image,source,width,height);
 const sourcePixels=g.getImageData(0,0,w,h),rgba=sourcePixels.data;
 if(pin.asset==='underleaf'||pin.asset==='rearShrub'){
  // Leaves beneath the white crowns are cooler and darker, not sunlit
  // yellow like the same foliage growing along the open garden edge.
  for(let i=0;i<rgba.length;i+=4)if(rgba[i+3]){
   rgba[i]*=.69;rgba[i+1]*=.80;rgba[i+2]*=.88;
  }
  g.putImageData(sourcePixels,0,0);
 }
 const layer=buffer(w,h),dest=layer.getContext('2d');
 const imageData=dest.createImageData(w,h);
 const ns=new Uint16Array(w*h);let count=0;
 const tile=8,cols=Math.ceil(w/tile),rows=Math.ceil(h/tile),occupied=new Uint8Array(cols*rows);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(rgba[(y*w+x)*4+3]>4)occupied[(y/tile|0)*cols+(x/tile|0)]=1;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
  const a=x/tile|0,b=y/tile|0;
  let on=false;
  for(let j=Math.max(0,b-1);j<=Math.min(rows-1,b+1)&&!on;j++)
   for(let i=Math.max(0,a-1);i<=Math.min(cols-1,a+1);i++)if(occupied[j*cols+i]){on=true;break;}
  if(on)ns[count++]=y*w+x;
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
 let previous=null,frames=0;
 return {x,y,w,h,depth:pin.y,frames:()=>frames,active:count,
  raster(ms){
   if(!(ms>0))return base;
   const tick=cottageRasterTime(ms,pin.phase);
   if(previous===tick)return layer;previous=tick;
   data.set(rgba);
   const tips=[0,.5,1].map(u=>cottageFlowerOffset(tick,pin,u,1));
   for(const n of active){
    const px=n%w,py=n/w|0,k=lane[px],t=blend[px],d=n*4;
    const aTip=tips[k],bTip=tips[k+1],flex=reach[py];
    const dx=(aTip.x+(bTip.x-aTip.x)*t)*flex,dy=(aTip.y+(bTip.y-aTip.y)*t)*flex;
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
export function makeCottageFlowers({blueHydrangea,lupin,windowFlower,white,pink,underleaf,rearShrub,ivoryDaisy,buffer}){
 const art={blueHydrangea,lupin,windowFlower,white,pink,underleaf,rearShrub,ivoryDaisy};
 const boxes=Object.fromEntries(Object.entries(art).map(([k,img])=>[k,transparentBounds(img,buffer)]));
 const layers=cottageFlowerPins.map(pin=>prepare(art[pin.asset],boxes[pin.asset],pin,buffer));
 const casters=layers.filter((_,i)=>cottageFlowerPins[i].shadow);
 return {paint(ctx,ms=0){
  ctx.save();ctx.imageSmoothingEnabled=true;
  // Hydrangeas sit behind the lower white cluster; the two pink accents
  // and window are independent from both the door and the existing vine.
  for(const lay of layers)lay.paint(ctx,ms);
  ctx.restore();
 },casters,stats:()=>({groups:layers.length,casts:casters.length,frames:Math.max(...layers.map(x=>x.frames())),
  activePixels:layers.reduce((acc,x)=>acc+x.active,0)})};
}
