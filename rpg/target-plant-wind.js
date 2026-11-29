import {gardenPressure,woodyResponse,localFlutter,localBend} from './target-garden-breeze.js?v=096';
import {makeDepthVegetation} from './target-vegetation-depth.js?v=099';
import {preparePlantComposite,recomposePlantPixel} from './target-plant-composite.js?v=099';
// Articulate the *existing* web illustration. Coordinates below were traced
// from its 1050px review view and are mapped once to the native 1672px plate.
// A stem has its own grounded anchor, two or more leaf/flower sockets, and
// optionally several independent sprigs. No part redraws a rectangular crop
// of a plant unmasked, and no generated pixels replace the source painting.
const S=1672/1050;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
const groups=[
 // The western picture edge only: no overlap with the tree/shade patches.
 ['west-shrub',[[0,276,0,207,31],[22,284,12,244,23],[39,278,36,238,20],[9,240,24,193,11],[45,261,57,228,13]],'leaves'],
 ['west-lupine',[[15,229,20,193,7],[30,224,42,175,7]],'flowers'],
 ['shore-iris',[[53,324,27,283,8],[62,332,52,272,9],[67,327,72,284,9],[72,324,94,286,8],[52,333,28,310,7],[74,337,99,312,8]],'leaves'],
 ['shore-daisies',[[106,359,107,339,8],[116,365,121,334,10],[99,366,94,345,7]],'flowers'],
 ['shore-sedge',[[178,391,165,360,7],[190,396,178,346,8],[197,404,193,362,9],[207,412,222,368,8],[202,408,211,375,7],[204,411,184,377,8]],'leaves'],
 ['shore-aster',[[239,418,243,405,8],[250,421,259,403,9],[253,430,272,409,8]],'flowers'],
 ['shore-tuft',[[280,465,274,438,7],[290,471,294,443,8],[285,467,300,450,6]],'leaves'],
 ['shore-oxeye',[[293,541,278,514,9],[296,542,290,503,9],[307,549,310,514,8],[311,546,321,521,7]],'flowers'],
 ['shore-rush',[[260,588,239,538,8],[267,588,260,531,9],[273,588,283,546,9],[279,589,302,557,8],[245,589,228,562,8]],'leaves'],
 // Freestanding plants left of the house, never its window boxes, stonework
 // or flowering vines. At least an 8px gap to the left wall or foundation.
 ['lupine-bed',[[535,253,525,226,7],[540,251,535,202,8],[547,252,546,192,9],[552,252,561,202,8],[557,253,571,220,8]],'flowers'],
 ['back-shrub',[[594,231,576,197,12],[603,224,589,175,13],[615,224,607,173,13],[619,221,626,164,12],[632,218,650,168,11],[632,226,646,186,12]],'leaves'],
 ['cottage-white',[[580,260,571,245,7],[589,263,584,236,9],[599,262,599,230,10],[606,265,611,238,8],[613,263,623,247,8]],'flowers'],
 ['cottage-blue',[[634,261,625,218,13],[644,266,642,205,15],[660,269,661,219,12],[674,267,674,200,14],[684,263,691,217,12],[681,265,683,237,11],[700,263,705,222,9]],'flowers'],
 ['cottage-pink',[[677,280,687,267,7],[689,284,698,262,8],[702,282,714,270,8]],'flowers'],
 // Main planted island: leaves and petals are on independent stems, not
 // ripples applied to the soil. Some isolated blossoms use a small socket.
 ['bed-thrift',[[470,461,470,444,8],[482,456,490,424,9],[498,455,505,424,9],[510,455,518,416,10],[524,456,531,426,8],[537,455,545,412,8],[551,455,558,428,9],[566,451,578,424,8]],'flowers'],
 ['bed-hosta-low',[[511,484,486,466,13],[519,484,506,452,13],[526,488,523,457,15],[530,490,551,467,17],[550,494,574,469,15],[547,498,565,484,12],[516,480,495,477,12]],'leaves'],
 ['bed-daisies',[[622,433,612,390,9],[637,444,627,380,10],[655,444,641,366,10],[658,433,669,367,10],[671,432,675,353,11],[683,434,691,364,10],[690,441,697,382,11],[708,438,716,349,11],[719,429,734,373,10],[731,429,746,362,10],[747,421,759,347,10],[750,419,772,373,10],[771,415,781,354,10],[783,418,791,373,10],[794,420,807,349,11],[805,426,819,366,10],[808,415,815,334,9],[637,443,651,405,9]],'flowers'],
 ['bed-hosta-high',[[869,399,832,365,17],[881,397,852,345,18],[894,409,875,346,18],[912,405,902,340,17],[924,409,941,349,18],[925,418,950,369,18],[941,416,972,387,17],[882,407,859,390,15],[908,425,903,393,15],[928,421,947,400,16],[949,418,982,408,14]],'leaves'],
 ['bed-gold',[[594,509,595,481,8],[608,514,612,475,9],[622,513,627,463,8],[636,518,636,476,7],[649,514,658,465,9],[656,516,669,488,8],[671,514,684,482,8],[678,521,689,497,8]],'flowers'],
 ['bed-phlox',[[716,514,709,493,8],[728,519,721,483,8],[747,513,741,482,9],[762,516,752,471,9],[776,514,766,464,11],[794,510,790,465,11],[810,505,807,454,11],[820,507,829,449,11],[839,503,842,442,10],[859,497,857,437,11],[880,492,869,424,11],[895,484,888,415,10],[914,473,907,404,9],[932,463,930,411,10],[942,458,951,419,10],[957,459,970,432,9],[960,468,979,443,8],[789,515,782,488,10],[820,511,816,483,9],[855,502,859,470,11],[893,491,903,453,11]],'flowers'],
 ['near-right-shrub',[[963,590,947,570,15],[978,590,958,555,18],[983,590,974,555,15],
 [998,591,987,541,18],[1003,590,1004,565,14],[1011,590,1016,554,19],
 [1021,590,1036,545,17],[1033,589,1039,528,16],[1040,588,1044,560,18],[1049,588,1049,541,17],
 [1041,602,1019,579,17],[1019,604,991,577,13],[995,602,977,580,11]],'leaves'],
 ['near-right-low',[[1046,524,1033,495,12],[1042,527,1014,511,13],[1048,547,1033,526,11]],'leaves'],
 ['anchored-window-petals',[[942,194,928,184,6],[946,194,940,178,8],[951,193,957,180,7],[954,191,969,187,6]],'flowers'],
];
export const plantStems=groups.flatMap(([name,lines,kind])=>lines.map(([x,y,tx,ty,r],i)=>({
 name,kind,x:x*S,y:y*S,tx:tx*S,ty:ty*S,r:r*S,i
})));
const exclusion=(x,y)=>{
 if(x<1045&&y<269)return true; // All fence pixels, including low rail, are immutable.
 if((x<690&&y<274)||(x>=111&&x<558&&y>=274&&y<523))return true; // The shipped oak and its entire shade patch own these pixels.


 // Two pieces of protective segmentation: the stone at the bottom of the
 // hydrangeas and the overlapping rocks in the planted island. Source hues
 // mask the other stone/soil edges; these zones also protect mottled moss.
 x/=S;y/=S;
 const guards=[[636,270,14,9],[663,275,12,7],[501,493,14,10],[487,487,9,8],
 [21,329,33,21],[63,350,22,11],[142,377,21,10],[223,435,19,14],[254,463,18,13],[278,491,24,16],[217,565,26,22]];
 return guards.some(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<1);
};
function family(r,g,b,kind){
 const foliage=smooth(2,19,g-r)*smooth(12,44,g-b)*smooth(36,78,g);
 const leafyGold=smooth(-23,0,g-r)*smooth(15,43,g-b)*smooth(57,110,g);
 if(kind==='leaves')return Math.max(foliage,leafyGold*.80);
 const red=smooth(3,25,r-g)*smooth(7,33,b-g)*smooth(68,134,r);
 const blue=smooth(4,24,b-g)*smooth(61,105,b);
 const white=smooth(141,204,Math.min(r,g,b))*(1-smooth(40,62,Math.max(r,g,b)-Math.min(r,g,b)));
 const yellow=smooth(20,60,g-b)*smooth(114,179,r)*smooth(84,127,g);
 return Math.max(foliage,leafyGold*.68,red,blue,white,yellow);
}
function atlasCanvases(source,createCanvas,w,h){
 const src=createCanvas(w,h),g=src.getContext('2d',{willReadFrequently:true});
 g.drawImage(source,0,0);
 return g.getImageData(0,0,w,h).data;
}
export function plantGust(ms,bough=0){
 return {t:Math.max(0,ms)*.001,r:Math.min(1,Math.abs(gardenPressure(ms))*1.8),wind:.79*gardenPressure(ms)+.21*bough};
}
export function makePlantWind(source,createCanvas){
 const w=source.naturalWidth||source.width,h=source.naturalHeight||source.height;
 if(w!==1672||h!==941)throw RangeError('Plant wind requires the original 1672×941 reference.');
 const pixels=atlasCanvases(source,createCanvas,w,h);
 const depth=makeDepthVegetation(source,createCanvas);
 const stemIndices=new Map(plantStems.map((s,i)=>[s,i*3]));
 const patches=groups.map(([name])=>{
  const stems=plantStems.filter(s=>s.name===name);
  let l=w,t=h,r=0,b=0;
  for(const s of stems){
   l=Math.min(l,s.x-s.r,s.tx-s.r);r=Math.max(r,s.x+s.r,s.tx+s.r);
   t=Math.min(t,s.ty-s.r);b=Math.max(b,s.y);
  }
  l=Math.max(0,Math.floor(l)-10);t=Math.max(0,Math.floor(t)-10);r=Math.min(w,Math.ceil(r)+10);b=Math.min(h,Math.ceil(b)+7);
  const c=createCanvas(r-l,b-t),g=c.getContext('2d'),frame=g.createImageData(r-l,b-t);
  const active=[];
  for(let y=t;y<b;y++)for(let x=l;x<r;x++){
   if(exclusion(x,y))continue;
   const j=(y*w+x)*4,cr=pixels[j],cg=pixels[j+1],cb=pixels[j+2];
   let best=.037,win,along;
   for(const s of stems){
    // Protect planted roots and clamp end influence around the tip. The
    // foliage selection can never pass the "at ground" anchor.
    if(y>=s.y-3)continue;
    const vx=s.tx-s.x,vy=s.ty-s.y,len=vx*vx+vy*vy;
    const q=clamp(((x-s.x)*vx+(y-s.y)*vy)/len,0,1);
    const d=Math.hypot(x-s.x-q*vx,y-s.y-q*vy);
    const spread=s.r*(.39+.61*q);
    if(d>=spread)continue;
    const color=family(cr,cg,cb,s.kind);
    const support=(1-smooth(.43,1,d/spread))*smooth(4,13,s.y-y)*color;
    if(support>best){
     best=support;win=s;along=q;
    }
   }
   if(win)active.push({x,y,k:((y-t)*(r-l)+x-l)*4,j,win,along,weight:Math.min(1,best*1.18)});
  }
  return {name,c,g,frame,active,x:l,y:t,width:r-l,height:b-t};
 });
 // Patches may overlap spatially, but assign each pixel to exactly one
 // composed piece so the second patch cannot erase the first or make a halo.
 const ownership=new Map();
 for(const p of patches)for(const v of p.active){
  const prior=ownership.get(v.j);
  if(!prior||prior.weight<v.weight)ownership.set(v.j,v);
 }
 let all=0;
 const patchClaims=new Uint8Array(w*h);
 for(const p of patches){
  const active=p.active.filter(v=>ownership.get(v.j)===v); all+=active.length;
  // Joint geometry is fixed. Resolve the stem and its basis once, not once per frame.
  const nPixels=p.width*p.height,mask=new Float32Array(nPixels),rgba=new Uint8ClampedArray(nPixels*4);
  p.stem=new Int32Array(nPixels);p.basis=new Float32Array(nPixels*4);
  for(let y=0;y<p.height;y++)rgba.set(pixels.subarray(((p.y+y)*w+p.x)*4,((p.y+y)*w+p.x+p.width)*4),y*p.width*4);
  active.forEach(({x,y,k,win,along:q,weight})=>{
   const n=k/4,lamina=smooth(.38,.98,q);
   mask[n]=1;patchClaims[y*w+x]=1;p.stem[n]=stemIndices.get(win);
   p.basis.set([q*q,.95*lamina*(y-win.ty)/win.r,.65*lamina*(x-win.tx)/win.r,weight],k);
  });
  p.composite=preparePlantComposite(rgba,p.width,p.height,mask);
  delete p.active;
 }
 const poses=new Float64Array(plantStems.length*3);

 let visible=false;
 function advance(elapsed,bough=0){
  visible=elapsed>0;
  if(!visible)return;
  depth.advance(elapsed);
  for(let i=0;i<plantStems.length;i++){
   const s=plantStems[i],k=i*3,flower=s.kind==='flowers',height=Math.hypot(s.x-s.tx,s.y-s.ty);
   const lag=s.x*.11+(flower?25:96)+i%5*19;
   const bend=(flower?1.65:1.05)+Math.min(1.22,height*.014);
   const pocket=(s.x/110|0)+17*(s.y/64|0);
   const airflow=.45*gardenPressure(elapsed-lag)+.09*woodyResponse(elapsed,s.x*.11)
     +.79*localBend(elapsed,pocket+502,lag)+.59*localBend(elapsed,i*13+211,lag);
   const loose=localFlutter(elapsed,i*31+4,lag),roll=localFlutter(elapsed,i*19+31,lag+45);
   poses[k]=(s.name==='anchored-window-petals'?1.1:2.23)*bend*airflow+(flower?.79:.48)*loose;
   poses[k+1]=.41*airflow+.56*loose+1.05*localBend(elapsed,i*17+732,lag+39);
   poses[k+2]=(flower?1.27:.84)*roll;
  }
  for(const p of patches){
   const o=p.frame.data,comp=p.composite,basis=p.basis;
   for(const n of comp.active){
    const q=comp.nearest[n],b=q*4,i=p.stem[q],k=n*4,x=p.x+n%p.width,y=p.y+(n/p.width|0);
    if(!comp.mask[n]&&(patchClaims[y*w+x]||exclusion(x,y))){o[k+3]=0;continue;}
    const weight=basis[b+3],leaf=poses[i+2],bend=basis[b];
    const dx=(poses[i]*bend+basis[b+1]*leaf)*weight,dy=(poses[i+1]*bend+basis[b+2]*leaf)*weight;
    recomposePlantPixel(comp,n,dx,dy,o,k);
   }
   p.g.putImageData(p.frame,0,0);
  }
 }
 function paint(ctx){depth.paint(ctx);if(visible)for(const p of patches)ctx.drawImage(p.c,p.x,p.y);}
 const dirty=depth.dirty.concat(patches.map(({x,y,width,height,name})=>({x,y,width,height,name,restoreLayer:true})));
 return {advance,paint,dirty,activePixels:all};
}
