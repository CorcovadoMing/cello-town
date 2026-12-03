import {canopyWindPose,createCanopyGust} from './target-canopy-gust.js?v=270-wind-frame';
import {interiorCanopyMatte} from './target-canopy-coverage.js?v=180';
import {deformEdge} from "./target-edge-deformation.js?v=180-veil";
export {edgeGroveWind} from "./target-edge-deformation.js?v=180-veil";
// Independent generated cutouts, registered to the original 1672×941 view.
// Keep the tall right root in the camera crop, its leaves higher and farther
// left, and the two low shade pockets distinct from the reeds and flower bed.
export const edgeGroveRoots=Object.freeze({
 tree:{x:1662,y:736},left:{x:25,y:466},right:{x:1625,y:954},
});
export const edgeGrovePlacement=Object.freeze({
 trunk:{x:1571,y:288,w:171,h:452},
 canopy:{x:1498,y:165,w:222,h:351},
 left:{x:-37,y:243,w:263,h:234},
 right:{x:1415,y:741,w:347,h:218},
});
// The isolated redraw is already thicker, not an enlarged former cutout.
// Its painted shaft bends right; register that bend to the reference while
// pinning the center root and canopy junction to their existing world lanes.
export const forkedTrunkBox=Object.freeze({x:1504,y:225,w:240,h:517});
export const forkedTrunkShift=y=>-17*ease(455,580,y)*(1-ease(628,736,y));
export function forkedRightShaft(y){
 // Only the exposed trunk below the fork grows into the frame. The
 // painted split and ground pin stay where they were.
 const reach=ease(416,545,y)*(1-ease(642,735,y));
 return {scale:1+.30*reach,x:-12*reach};
}
export const nativeRightOakBox=Object.freeze({x:1510,y:185,w:162,h:567});
export const nativeRightOakCanopy=Object.freeze({x:1508,y:170,w:164,h:312});
export const nativeLeftGroundBox=Object.freeze({x:0,y:251,w:188,h:222});
export const nativeRightGroundBox=Object.freeze({x:1425,y:790,w:247,h:151});
const redrawnTrunkBox={x:1528,y:288,w:265,h:452};
const redrawnTrunkLeft=1566,redrawnTrunkWidth=226;
export function redrawnEdgeTrunkShift(y){
 return -34*ease(317,466,y)*(1-ease(623,736,y));
}
const canopyOutline=[
 [1710,159],[1669,173],[1640,177],[1617,184],[1607,202],[1604,228],
 [1580,237],[1574,255],[1565,278],[1573,296],[1559,316],[1537,326],
 [1516,340],[1505,351],[1503,373],[1511,388],[1541,396],[1544,418],
 [1564,437],[1571,452],[1595,452],[1600,466],[1617,477],[1619,492],
 [1633,502],[1651,504],[1659,492],[1678,480],[1691,476],[1709,481],
];
// Distal attachments from the reference: high tips, three independent
// middle forks and low hanging leaves. The trunk is never displaced.
const joints=[
 [1660,204],[1678,242],[1647,261],[1633,286],[1654,322],[1612,346],
 [1632,372],[1574,369],[1602,411],[1645,445],[1658,471],[1678,442],
];
const ease=(a,b,p)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
function polygonWeight(points,x,y){
 let hit=false,d=1e6;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [ax,ay]=points[j],[bx,by]=points[i],u=bx-ax,v=by-ay;
  if((by>y)!==(ay>y)&&x<(ax-bx)*(y-by)/(ay-by)+bx)hit=!hit;
  const t=Math.max(0,Math.min(1,((x-ax)*u+(y-ay)*v)/(u*u+v*v)));
  d=Math.min(d,Math.hypot(x-ax-t*u,y-ay-t*v));
 }
 return hit?ease(0,11,d):0;
}
function alphaCrop(img,buffer,fraction=[0,1]){
 const fullW=img?.naturalWidth||img?.width,fullH=img?.naturalHeight||img?.height;
 if(!fullW||!fullH)throw TypeError('Each edge-grove image must be a decoded art asset');
 const s=buffer(fullW,fullH),g=s.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);
 const {data}=g.getImageData(0,0,fullW,fullH);
 let lo=fullW,hi=0;
 for(let y=0;y<fullH;y++)for(let x=0;x<fullW;x++){
  if(data[(y*fullW+x)*4+3]<93)continue;
  lo=Math.min(x,lo);hi=Math.max(x,hi);
 }
 const from=Math.max(0,Math.floor(lo+(hi-lo+1)*fraction[0])),to=Math.min(fullW,Math.ceil(lo+(hi-lo+1)*fraction[1]));
 let l=fullW,r=-1,t=fullH,b=-1;
 for(let y=0;y<fullH;y++)for(let x=from;x<to;x++){
  if(data[(y*fullW+x)*4+3]<93)continue;
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
 }
 s.width=s.height=1;
 if(r<0||b<0)throw TypeError('The edge-grove art has no usable alpha silhouette');
 l=Math.max(from,l-2);t=Math.max(0,t-2);r=Math.min(to-1,r+2);b=Math.min(fullH-1,b+2);
 return [l,t,r-l+1,b-t+1];
}
function createEdgePrefetch(){
 if(typeof Worker!=='function'||typeof document==='undefined')return null;
 let worker;
 try{worker=new Worker(new URL('./target-edge-render-worker.js?v=180-veil',import.meta.url),{type:'module'});}catch{return null;}
 const records=new Map();
 worker.onmessage=({data:{key,tick,gust,data}})=>{
  const r=records.get(key);if(!r||r.pending!==tick||r.gust!==gust)return;
  r.pending=null;r.ready={tick,gust,data:new Uint8ClampedArray(data)};metrics.completed++;
 };
 worker.onerror=()=>{worker.terminate();worker=null;records.clear();};
 const metrics={completed:0,hit:0,miss:0};
 return {
  metrics,
  register(key,m){if(!worker)return;records.set(key,{pending:null,ready:null});
   worker.postMessage({type:'init',key,...m});
  },
  use(key,tick,gust,next,frame){
   const r=records.get(key);if(!r||!worker)return false;
   const hit=r.ready?.tick===tick&&r.ready.gust===gust;
   if(hit){frame.data.set(r.ready.data);r.ready=null;metrics.hit++;}
   else metrics.miss++;
   if(r.pending===null&&r.ready?.tick!==next){
    r.pending=next;r.gust=gust;worker.postMessage({key,tick:next,gust});
   }
   return hit;
  },
 };
}

import {gradeCanopyInk} from './target-canopy-palette.js?v=265-exact-pigment';
// Stagger separate existing foliage art behind the prominent front
// branch. All three use the same bounded joint field, not a whole-tree slide.
const originalCrownHeight=289;
export const rightCrownInfill=Object.freeze([
 {x:1580,y:219,w:124,h:97},
 {x:1537,y:293,w:155,h:113},
 {x:1558,y:340,w:125,h:99},
]);
// The cutout's painted branch foot is at its lower right. Site the foot
// directly at the registered visible wood, keeping dark branches inside and
// lit tips facing the path. These grow into the fork at different heights,
// rather than filling the triangular opening with one opaque shape.
export const rightForkBridges=Object.freeze([
 {name:'inner-back-bough',x:1674,y:443,w:103,h:71,angle:-.27,light:.64,sat:.81,alpha:.93},
 {name:'middle-branch-overlap',x:1650,y:442,w:101,h:66,angle:.04,light:.71,sat:.86,alpha:1},
 {name:'lower-inner-leaf-shelf',x:1663,y:470,w:88,h:58,angle:-.06,light:.75,sat:.88,alpha:.97},
 {name:'turned-tip-near-fork',x:1653,y:442,w:61,h:41,angle:.20,light:.90,sat:.96,alpha:.92},
 {name:'sun-edge-sprig',x:1636,y:417,w:62,h:43,angle:-.11,light:1.02,sat:1.00,alpha:.89},
]);
function paintForkBridge(a,art,part,x,y){
 const {w,h}=part;
 a.save();a.translate(part.x-x,part.y-y);a.rotate(part.angle);
 a.globalAlpha=part.alpha;a.filter='brightness('+part.light+') saturate('+part.sat+')';
 // Crop registration: wood meets the end of the twig, not its alpha box.
 a.drawImage(art.img,...art.bounds,-w*.965,-h*.87,w,h);
 a.restore();
}
function rasterFor({buffer,key,img,bounds,box,outline,dynamic,prefetch,broader=false,redrawn=false,forked=false,native=false,shadeSprigs}){
 const {x,y,w,h}=box,s=buffer(w,h),a=s.getContext('2d',{willReadFrequently:true});
 a.imageSmoothingQuality='high';
 if(native){
  a.drawImage(img,0,0);
 }else if(key==='trunk'&&forked){
  const [sx,sy,sw,sh]=bounds;
  for(let dy=0;dy<h;dy++){
   const stageY=y+dy+.5;
   // The diagonal limb is painted into this new silhouette; registration
   // only bends the lower shaft lightly while keeping the bottom rooted.
   const grow=forkedRightShaft(stageY),pin=edgeGroveRoots.tree.x-x;
   const prior=18+forkedTrunkShift(stageY);
   a.drawImage(img,sx,sy+sh*dy/h,sw,sh/h,pin+(prior-pin)*grow.scale+grow.x,dy,222*grow.scale,1);
  }
 }else if(key==='trunk'&&redrawn){
  const [sx,sy,sw,sh]=bounds;
  for(let dy=0;dy<h;dy++){
   // Render new bark/roots once in native stage pixels with the original
   // root anchor. All depth and sun passes get this same alpha surface.
   const stageY=y+dy+.5,rootFlare=1-.11*ease(656,694,stageY)*(1-ease(702,732,stageY));
   const anchoredLeft=edgeGroveRoots.tree.x+(redrawnTrunkLeft-edgeGroveRoots.tree.x)*rootFlare;
   a.drawImage(img,sx,sy+sh*dy/h,sw,sh/h,anchoredLeft-x+redrawnEdgeTrunkShift(stageY),dy,redrawnTrunkWidth*rootFlare,1);
  }
 }else if(key==='canopy'&&broader){
  if(shadeSprigs){
   a.save();a.filter='brightness(.89) saturate(.94)';
   for(const part of rightCrownInfill) a.drawImage(shadeSprigs.img,...shadeSprigs.bounds,part.x-x,part.y-y,part.w,part.h);
   a.restore();
   for(const part of rightForkBridges)paintForkBridge(a,shadeSprigs,part,x,y);
  }
  a.drawImage(img,...bounds,30,8,w-28,Math.min(h,originalCrownHeight)-14);
 }else if(key==='canopy'){
  // Tipward upward registration: the original bough rises out of the
  // right crop, while the lower fork overlaps the static trunk.
  a.save();a.transform(1,-.19,0,1.145,0,2);
  a.drawImage(img,...bounds,0,0,w,h);a.restore();
 }else if(dynamic) a.drawImage(img,...bounds,6,6,w-12,h-12);
 else a.drawImage(img,...bounds,0,0,w,h);
 const source=a.getImageData(0,0,w,h),ink=source.data,active=[];
 const steadyCrown=key==='canopy'&&native;
 if(steadyCrown){
  const repairs=interiorCanopyMatte(ink,w,h);
  for(let i=0;i<ink.length;i+=4)if(repairs[i+3]){
   const over=ink[i+3],back=repairs[i+3]*(1-over/255),alpha=over+back;
   for(let n=0;n<3;n++)ink[i+n]=(ink[i+n]*over+repairs[i+n]*back)/alpha;
   ink[i+3]=alpha;
  }
 }
 let paintedPixels=0;
 for(let k=0;k<w*h;k++){
  const row=k/w|0,col=k%w,alphaIndex=k*4+3;
  if(!ink[alphaIndex])continue;
  const wx=x+col+.5,wy=y+row+.5;
  if(outline)ink[alphaIndex]*=polygonWeight(outline,wx,wy);
  if(ink[alphaIndex]>12)paintedPixels++;
 }
 if(key==='canopy'&&!native)gradeCanopyInk(ink,1.16);
 a.putImageData(source,0,0);
 if(!dynamic)return {box,paintedPixels,get:()=>s,last:()=>0};
 const c=buffer(w,h),g=c.getContext('2d'),frame=g.createImageData(w,h);
 if(steadyCrown){
  const pose=createCanopyGust({rgba:ink,w,h,x,y,side:'right',reuseOutput:true});
  let stamp=0;
  return {box,paintedPixels,active:paintedPixels,last:()=>stamp,get(ms=0){
   const step=Math.round(Math.max(ms,0)*30/1000)*1000/30;
   if(!step){stamp=0;return s;}
   if(step!==stamp){pose(frame.data,step);g.putImageData(frame,0,0);stamp=step;}
   return c;
  }};
 }
 // Allocate deformation buffers only on the path that uses them.
 const weight=new Uint8Array(w*h),zone=new Uint8Array(w*h),neighbor=new Uint8Array(w*h),blend=new Uint8Array(w*h);
 // Build a small fringe around actual alpha so a leaf can reveal new
 // background as it travels; no opaque face between leaves can be moved.
 for(let k=0;k<w*h;k++){
  const row=k/w|0,col=k%w;
  if(row<5||row>=h-5||col<5||col>=w-5)continue;
  if(!(ink[k*4+3]||ink[(k-4)*4+3]||ink[(k+4)*4+3]||
      ink[(k+4*w)*4+3]||ink[(k-4*w)*4+3]))continue;
  const wx=x+col,wy=y+row;
  let z,reach;
  if(key==='canopy'){
   let d=1e6,second=1e6,j=0;z=0;
   for(let i=0;i<joints.length;i++){
    const [u,v]=joints[i],q=(wx-u)**2+(wy-v)**2;
    if(q<d){second=d;j=z;d=q;z=i;}else if(q<second){second=q;j=i;}
   }
   // Dark bark stays still; even yellow-green laminae can flutter.
   const rgb=k*4,green=(!ink[rgb+3]||ink[rgb+1]-ink[rgb+2]>15&&ink[rgb+1]>=ink[rgb]-27)?1:.19;
   const atEdge=1-ease(.76,1,col/w);
   reach=ease(2,57,Math.sqrt(d))*green*(.73+.27*atEdge)*(native?.52:1);
   neighbor[k]=j;blend[k]=Math.round(128*(1-ease(0,27,Math.sqrt(second)-Math.sqrt(d))));
  }else{
   z=(Math.floor(col/(w*.28))+Math.floor(row/(h*.33))*3+(key==='left'?12:26))%53;
   reach=(1-ease(.23,.90,row/h))*(key==='left'?.74:.88);
  }
  if(reach<.026)continue;
  active.push(k);weight[k]=Math.round(reach*255);zone[k]=z;
 }
 const deformation={ink,w,h,active,zone,neighbor,weight,blend,steadyCrown};
 prefetch?.register(key,deformation);
 let stamp=NaN,wind=NaN;
 function get(ms=0,bough=0){
  if(!(ms>0))return s;
  // Subpixel movement below this temporal interval is under half a
  // stage pixel. Offset the three assets to avoid one heavy redraw spike.
  const offset=key==='canopy'?0:key==='left'?24:48,interval=steadyCrown?1000/30:72;
  const tick=Math.max(.001,Math.floor((ms+offset)/interval)*interval-offset);
  const gust=steadyCrown?Math.round(bough*19.2)/40:Math.round(bough*10)/10;
  if(stamp===tick&&wind===gust)return c;
  stamp=tick;wind=gust;
  // Only use finished data for the exact requested tick and wind; otherwise
  // take the original synchronous path, never show a stale pose.
  const next=(Math.floor((ms+offset)/interval)+1)*interval-offset;
  if(prefetch?.use(key,tick,gust,next,frame)){g.putImageData(frame,0,0);return c;}
  deformEdge(deformation,frame.data,tick,gust);
  g.putImageData(frame,0,0);return c;
 }
 return {box,paintedPixels,active:active.length,get,last:()=>stamp};
}
export function makeEdgeGrove({rightTrunk,benchSidePendant,rightLeaves,broaderEdge,nativeCanopy,rightWholeSunlitLeaf,rightWholeHookedLeaf,oakUnderstory,leftPurpleSpires,cornerGroundcover,buffer,redrawnTrunk=false,nativeTrunk=false,nativeGround=false,nativeLeftGround=false,placement=edgeGrovePlacement}){
 const prefetch=createEdgePrefetch();
 const forked=!nativeTrunk&&redrawnTrunk==='forked';
 const trunkBox=nativeTrunk?nativeRightOakBox:forked?forkedTrunkBox:redrawnTrunk?redrawnTrunkBox:placement.trunk;
 if(nativeTrunk&&(rightTrunk.naturalWidth!==trunkBox.w||rightTrunk.naturalHeight!==trunkBox.h))throw Error('Right oak native trunk dimensions disagree');
 const trunk=rasterFor({buffer,key:'trunk',img:rightTrunk,bounds:nativeTrunk?[0,0,trunkBox.w,trunkBox.h]:alphaCrop(rightTrunk,buffer),box:trunkBox,dynamic:false,redrawn:!nativeTrunk&&redrawnTrunk===true,forked});
 const crownBox=nativeCanopy?nativeRightOakCanopy:placement.canopy;
 if(nativeCanopy&&(nativeCanopy.naturalWidth!==crownBox.w||nativeCanopy.naturalHeight!==crownBox.h))throw Error('Right oak native canopy dimensions disagree');
 const crownArt=nativeCanopy??broaderEdge??rightLeaves;
 const canopy=rasterFor({buffer,key:'canopy',img:crownArt,bounds:nativeCanopy?[0,0,crownBox.w,crownBox.h]:alphaCrop(crownArt,buffer),box:crownBox,
  outline:nativeCanopy?null:canopyOutline,dynamic:true,prefetch,native:!!nativeCanopy,broader:!!broaderEdge,shadeSprigs:!nativeCanopy&&broaderEdge&&rightLeaves?{img:rightLeaves,bounds:alphaCrop(rightLeaves,buffer)}:null});
 const leftBox=nativeLeftGround?nativeLeftGroundBox:placement.left;
 if(nativeLeftGround&&(oakUnderstory.naturalWidth!==leftBox.w||oakUnderstory.naturalHeight!==leftBox.h))throw Error('Native left understory dimensions disagree');
 // Draw once in source coordinates. The spires and their rooted bush
 // share the exact same edge-grove deformation, so petals never drift
 // separately from the stems or appear twice.
 let leftSource=oakUnderstory;
 if(nativeLeftGround&&leftPurpleSpires){
  if(leftPurpleSpires.naturalWidth!==84||leftPurpleSpires.naturalHeight!==100)throw Error('Native spire dimensions disagree');
  leftSource=buffer(leftBox.w,leftBox.h);
  const g=leftSource.getContext('2d');g.drawImage(oakUnderstory,0,0);g.drawImage(leftPurpleSpires,0,0);
 }
 const left=rasterFor({buffer,key:'left',img:leftSource,bounds:nativeLeftGround?[0,0,leftBox.w,leftBox.h]:alphaCrop(oakUnderstory,buffer),box:leftBox,dynamic:true,prefetch,native:nativeLeftGround});
 const rightBox=nativeGround?nativeRightGroundBox:placement.right;
 if(nativeGround&&(cornerGroundcover.naturalWidth!==rightBox.w||cornerGroundcover.naturalHeight!==rightBox.h))throw Error('Native groundcover dimensions disagree');
 const right=rasterFor({buffer,key:'right',img:cornerGroundcover,bounds:nativeGround?[0,0,rightBox.w,rightBox.h]:alphaCrop(cornerGroundcover,buffer),box:rightBox,dynamic:true,prefetch,native:nativeGround});
 let selectedMs=0,selectedWind=0;
 function draw(ctx,entry,ms,bough){ctx.drawImage(entry.get(ms,bough),entry.box.x,entry.box.y);}
 function use(ms,bough){
  selectedMs=ms;selectedWind=Number.isFinite(bough)?bough:0;
 }
 const treeCasterBox={x:Math.min(crownBox.x,trunkBox.x),y:Math.min(crownBox.y,trunkBox.y)};
 treeCasterBox.w=Math.max(crownBox.x+crownBox.w,trunkBox.x+trunkBox.w)-treeCasterBox.x;
 treeCasterBox.h=Math.max(crownBox.y+crownBox.h,trunkBox.y+trunkBox.h)-treeCasterBox.y;
 const tree=buffer(treeCasterBox.w,treeCasterBox.h),t=tree.getContext('2d');
 let lastCanopy,lastStamp=NaN,rev=0;
 function poseWind(ms){return ms===selectedMs?selectedWind:0;}
 function treeRaster(ms){
  const bough=poseWind(ms);
  const img=canopy.get(ms,bough),stamp=canopy.last();
  if(lastCanopy===img&&lastStamp===stamp)return tree;
  lastCanopy=img;lastStamp=stamp;rev++;
  t.clearRect(0,0,treeCasterBox.w,treeCasterBox.h);
  t.save();t.translate(-treeCasterBox.x,-treeCasterBox.y);
  draw(t,trunk,0,0);t.drawImage(img,canopy.box.x,canopy.box.y);t.restore();return tree;
 }
 const casters=[
  {...treeCasterBox,depth:edgeGroveRoots.tree.y,shadowAlpha:.79,raster:treeRaster,revision:()=>rev},
  {...left.box,depth:edgeGroveRoots.left.y,shadowAlpha:.69,raster:ms=>left.get(ms,poseWind(ms)),revision:left.last},
  {...right.box,depth:edgeGroveRoots.right.y,shadowAlpha:.62,raster:ms=>right.get(ms,poseWind(ms)),revision:right.last},
 ];
 return {
  paintTrunk(ctx){draw(ctx,trunk,0,0);},
  paintCanopy(ctx,ms=0,bough=0){
   use(ms,bough);
   if(benchSidePendant){
    ctx.save();ctx.translate(1550,367);ctx.transform(1,0,.015*Math.sin(ms/1090),1,0,0);
    ctx.drawImage(benchSidePendant,-41,-19);ctx.restore();
   }
   draw(ctx,canopy,ms,bough);
   if(rightWholeHookedLeaf){
    const step=Math.round(Math.max(ms,0)*30/1000)*1000/30;
    const root=canopyWindPose(step,'right',1598,337),tip=canopyWindPose(step,'right',1604,321);
    ctx.drawImage(rightWholeHookedLeaf,1593+(root[0]+tip[0])*.5,317+(root[1]+tip[1])*.5);
   }
   if(rightWholeSunlitLeaf){
    // One complete leaf, coupled to two joints of the original raster.
    // The painter's caster still takes only the unmodified original crown.
    const step=Math.round(Math.max(ms,0)*30/1000)*1000/30;
    const root=canopyWindPose(step,'right',1639,277),tip=canopyWindPose(step,'right',1618,256);
    // Use native canvas placement for this short lamina; keep the branch
    // end within the same bounded subpixel reach as its two wind anchors.
    const dx=(root[0]+tip[0])*.5,dy=(root[1]+tip[1])*.5;
    ctx.drawImage(rightWholeSunlitLeaf,1612+dx,249+dy);
   }
  },
  paintPlants(ctx,ms=0,bough=0,slot='both'){
   use(ms,bough);
   if(slot!=='right')draw(ctx,left,ms,bough);
   if(slot!=='left')draw(ctx,right,ms,bough);
  },
  sample(ms=0,bough=0){use(ms,bough);},
  roots:edgeGroveRoots,casters,
  stats:()=>({trunk:trunk.paintedPixels,canopy:canopy.paintedPixels,left:left.paintedPixels,right:right.paintedPixels,
   active:[canopy,left,right].reduce((n,p)=>n+p.active,0),casters:casters.length,pose:canopy.last(),prefetch:prefetch?.metrics??null}),
 };
}
