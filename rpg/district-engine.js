window.__runDistrict=async({files,sprites,rgba,dismount,groom,run,mode,beforeImg,padMode,farOn,sideOn,retargetOn,reverseTown,edgeOn,pierOn,railStatic,westSmooth,farRest,windDaisies,laterDirty,washGuard,benchOcclusion,exitOn,dappleOn,benchDoze,padTurn,downstream,contactOn,fixPath,lowerOn,reverse,guard,alert,legacy,oldSeat,baseline,oldClock,fullClear,loafOn,mirrorOn,loafFrames,loafModule,bankGuard,detourOn,noReflect,soft,cropOn,sedgeOn,toneOn,clean,all,oldRoute,secondary,sortOn,southSort})=>{
const canSkip=!!window.__districtRequest?.onlyActiveScene;
const needWest=!canSkip||window.__districtRequest.id==='west',needSouth=!canSkip||window.__districtRequest.id==='south';
const routeSegments=new WeakMap();let segmentBuilds=0;
// A district clock advances only while visible. All visual frames and
// complete poses share it, unlike pointer duration and CPU measurements.
const pauseDistrict=!!window.__districtRequest;
let hiddenAt=null,hiddenDuration=0,districtRAF=null,districtTicks=0,lastPaintDpr=devicePixelRatio||1;
const catStoryWall=new Map();
function storyStamp(key,activeTime){
 catStoryWall.set(key,performance.timeOrigin+activeTime+hiddenDuration);
 return activeTime;
}
const districtTime=t=>(hiddenAt??t)-hiddenDuration;
const districtNow=()=>districtTime(performance.now());
function queueDistrict(){
 if(hiddenAt===null&&districtRAF===null)districtRAF=requestAnimationFrame(real=>{
  districtRAF=null;if(hiddenAt!==null)return;
  // The browser can change device density without changing CSS width
  // or dispatching resize. Use the already-running tick; no new timer.
  let changed=false;
  if(window.__districtRequest?.wideActors){
   const dpr=devicePixelRatio||1;
   if(dpr!==lastPaintDpr){lastPaintDpr=dpr;changed=updateNativeMeadow();}
  }
  const before=drawTicks;districtTicks++;tick(districtTime(real));
  if(changed&&drawTicks===before)draw();

 });
}
function setDistrictVisibility(){
 const now=performance.now();
 if(document.hidden&&hiddenAt===null){
  hiddenAt=now;
  if(districtRAF!==null){cancelAnimationFrame(districtRAF);districtRAF=null;}
  held.clear();touchContacts.clear();prevTap=null;
  creekAudioStop();
 }else if(!document.hidden&&hiddenAt!==null){
  hiddenDuration+=now-hiddenAt;hiddenAt=null;last=districtNow();
  queueDistrict();
 }
}
window.districtVisibilityProof=()=>({hidden:hiddenAt!==null,ticks:districtTicks,paused:Math.round(hiddenDuration),pending:districtRAF!==null});
const initTimes={},track=(name,fn)=>{const start=performance.now(),v=fn();initTimes[name]=performance.now()-start;return v;};
const [town,meadow,hero,cat,ref,benchFront,downAtlas,west,westRail,westTop,westConcept,wholeBridge,groomAtlas,runAtlas,alertAtlas,seatSprite,reedArt,daisies,loafAtlas,padBase,pad0,pad1,shadow0,shadow1,oakLeaf]=await Promise.all(files.map(async (src,j)=>{const i=new Image();i.src=padMode==='corrupt'&&j===20?'data:image/png;base64,'+'broken':src;
   try{await i.decode();return i;}catch(e){
    if(j===1&&src.startsWith('data:image/webp;')){
     const error=new Error('Meadow plate could not decode',{cause:e});error.name='DistrictMeadowCodecError';throw error;
    }
    if(j<19)throw e;return null;
   }}));const bg=[town,meadow,west];
const padsOn=padMode!=="old"&&[padBase,pad0,pad1,shadow0,shadow1].every(Boolean);
const c=document.querySelector('#actors'),g=c.getContext('2d'),cache=new Array(bg.length),makeBase=i=>{const x=document.createElement('canvas');x.width=836;x.height=471;x.getContext('2d').drawImage(i,0,0,836,471);if(i===meadow&&padsOn)x.getContext('2d').drawImage(padBase,26,385,padBase.naturalWidth/2,padBase.naturalHeight/2);
 if(i===west&&eastTrailTexture)x.getContext('2d').drawImage(eastTrailTexture,707,227);
 if(i===west&&bridgeCrown)x.getContext('2d').drawImage(bridgeCrown,202,212);
 if(i===west&&westArchInk)x.getContext('2d').drawImage(westArchInk,208,224);
 if(i===west&&eastBoulderInk)x.getContext('2d').drawImage(eastBoulderInk,621,322);
 if(i===meadow&&lowRoadStone)x.getContext('2d').drawImage(lowRoadStone,494,409,75,48);
 if(i===meadow&&reedShoreInk)x.getContext('2d').drawImage(reedShoreInk,119,123,71,34);
 if(i===meadow&&meadowFlowerGround)x.getContext('2d').drawImage(meadowFlowerGround,447,224,73,39);
 if(i===meadow&&deckWood)x.getContext('2d').drawImage(deckWood,...deckWoodBox);
 if(i===meadow&&meadowBenchInk)x.getContext('2d').drawImage(meadowBenchInk,...meadowBenchBox);
 return x;};
// Contact patch confined to boards under the bench feet, below actors.
// The interior deck boards catch the same warm light as the rail, but
// stay a fixed independent piece. Leave the railing and bench untouched.
// Author local material overlays directly from the source art. Logical
// coordinates are unchanged; output pixel density does not choose the sample.
const nativeMaterial=(im,[x,y,w,h],read=true)=>{
 const scale=Math.max(1,Math.round(Math.min(im.naturalWidth/836,im.naturalHeight/471)));
 const canvas=Object.assign(document.createElement('canvas'),{width:w*scale,height:h*scale});
 const q=canvas.getContext('2d',{willReadFrequently:read});
 if(read){
  // For the 1672 × 941 master, use original samples without stretching
  // its rows to the 1672 × 942 logical grid.
  const iw=im.naturalWidth,ih=im.naturalHeight;
  if(iw===836*scale&&Math.abs(ih-471*scale)<=1)
   q.drawImage(im,-x*scale,-Math.round(y*ih/471));
  else q.drawImage(im,-x*scale,-y*scale,836*scale,471*scale);
 }
 return {canvas,q,scale};
};
const deckWoodBox=[149,208,123,44];
function paintDeckWood(box=deckWoodBox){
 const {q,scale}=nativeMaterial(meadow,box,false),[x,y]=box;
 q.scale(scale,scale);q.translate(-x,-y);q.save();
 q.beginPath();[[162,216],[189,209],[220,215],[244,228],[231,246],[200,250],[163,232],[150,221]].forEach(([a,b],i)=>i?q.lineTo(a,b):q.moveTo(a,b));q.closePath();q.clip();
 q.save();q.translate(203,231);q.rotate(.22);q.scale(49,15);
 const wood=q.createRadialGradient(0,0,.13,0,0,1);
 wood.addColorStop(0,'rgba(243,194,124,.15)');wood.addColorStop(.57,'rgba(227,179,112,.085)');wood.addColorStop(1,'rgba(227,179,112,0)');
 q.fillStyle=wood;q.fillRect(-1,-1,2,2);q.restore();
 for(const [ax,ay,bx,by,opacity] of [[160,223,201,238,.25],[168,217,218,234,.25],[185,215,229,230,.23],[182,232,214,244,.22]]){
   const grain=q.createLinearGradient(ax,ay,bx,by);
   grain.addColorStop(0,'rgba(103,71,37,0)');grain.addColorStop(.47,'rgba(103,71,37,'+opacity+')');grain.addColorStop(1,'rgba(103,71,37,0)');
   q.beginPath();q.moveTo(ax,ay);q.lineTo(bx,by);q.lineWidth=.72;q.strokeStyle=grain;q.stroke();
 }
 // Catch warm light on two existing boards without painting over railings.
 q.save();q.translate(196,225);q.rotate(.29);q.scale(33,3.2);
 const faceLight=q.createRadialGradient(0,0,.08,0,0,1);
 faceLight.addColorStop(0,'rgba(250,211,145,.29)');faceLight.addColorStop(1,'rgba(250,211,145,0)');
 q.fillStyle=faceLight;q.fillRect(-1,-1,2,2);q.restore();
 // Break shadow across the actual board span with a broad low-contrast,
 // elongated surface glaze. Keep all details from the underlying plate.
 q.save();q.translate(183,233);q.rotate(.31);q.scale(45,7.5);
 const glaze=q.createRadialGradient(-.13,0,0,0,0,1);
 glaze.addColorStop(0,'rgba(255,218,147,.23)');glaze.addColorStop(.55,'rgba(241,193,121,.13)');glaze.addColorStop(1,'rgba(236,194,135,0)');
 q.fillStyle=glaze;q.fillRect(-1,-1,2,2);q.restore();
 // A broad, soft railing shadow breaks across the plank grain. Leave
 // a warm reflected rim along the exposed right board ends.
 q.save();q.translate(208,234);q.rotate(.33);q.scale(36,6);
 const shade=q.createRadialGradient(0,0,.12,0,0,1);
 shade.addColorStop(0,'rgba(53,43,28,.37)');
 shade.addColorStop(.55,'rgba(66,50,29,.22)');
 shade.addColorStop(1,'rgba(66,50,29,0)');
 q.fillStyle=shade;q.fillRect(-1,-1,2,2);q.restore();
 q.save();q.translate(224,239);q.rotate(.28);q.scale(27,3.5);
 const edge=q.createRadialGradient(0,0,.05,0,0,1);
 edge.addColorStop(0,'rgba(247,205,138,.28)');
 edge.addColorStop(1,'rgba(247,200,131,0)');
 q.fillStyle=edge;q.fillRect(-1,-1,2,2);q.restore();
 q.restore();q.save();
 // Painted deck light and the two foot-contact patches share this fixed
 // backing tile; the bench, rails and cat remain independent layers.
 q.beginPath();q.moveTo(208,209);q.lineTo(258,218);q.lineTo(270,228);q.lineTo(243,232);q.lineTo(207,220);q.closePath();q.clip();
 for(const [x,y,a,rx,ry] of [[211,215,.38,10,3.3],[256,225,.40,12,3.7]]){
  q.save();q.translate(x,y);q.scale(rx,ry);const g=q.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(43,29,12,'+a+')');g.addColorStop(.55,'rgba(50,36,18,'+(a*.63)+')');g.addColorStop(1,'rgba(45,33,19,0)');q.fillStyle=g;q.fillRect(-1,-1,2,2);q.restore();
 }
 q.restore();return q.canvas;
}
const deckWood=needSouth?(()=>{
 const full=paintDeckWood([141,195,132,58]);
 const {q,scale}=nativeMaterial(meadow,deckWoodBox,false);
 const [x,y,w,h]=deckWoodBox;
 q.drawImage(full,(x-141)*scale,(y-195)*scale,w*scale,h*scale,0,0,w*scale,h*scale);
 return q.canvas;
})():null;
const meadowBenchBox=[201,187,76,45];
function paintBenchInk(full=false){
 const {canvas,q,scale}=nativeMaterial(meadow,meadowBenchBox);
 const {width:w,height:h}=canvas,sy=full?0:5*scale-1,ey=full?h:32*scale,sx=full?0:5*scale-1,Rw=full?w:75*scale-sx,src=q.getImageData(sx,sy,Rw,ey-sy),pw=full?w:70*scale,ph=full?h:27*scale,px=full?0:5*scale,py=full?0:5*scale,out=q.createImageData(pw,ph);
 const top=new Path2D('M6 11L17 6L70 18L74 23L62 27L6 16Z');
 const side=new Path2D('M7 15L61 25L73 22L71 27L62 31L6 21Z');
 const clamp=(n)=>Math.max(0,Math.min(1,n));
 const endByColumn=full?null:Float64Array.from({length:w},(_,u)=>{
  const i=u/scale;return (Math.exp(-((i-18)**2)/83)+.70*Math.exp(-((i-65)**2)/67))*.8;
 });
 // Union of the original seat and apron silhouettes; no pixel outside can match.
 for(let v=5*scale;v<32*scale;v++)for(let u=5*scale;u<75*scale;u++){
  const i=u/scale,j=v/scale,k=((v-py)*pw+u-px)*4,p=((v-sy)*Rw+u-sx)*4,[r,g,b]=[src.data[p],src.data[p+1],src.data[p+2]];
  if(r<78||g>r*.93||g<r*.66||b>g*.87||b<g*.49)continue;
  const above=q.isPointInPath(top,(u+.5)/scale,(v+.5)/scale),below=q.isPointInPath(side,(u+.5)/scale,(v+.5)/scale);
  if(!above&&!below)continue;
  const center=Math.max(0,Math.min(1,(r-83)/76)), fade=Math.min(1,(i-5)/7,(75-i)/7);
  const edge=Math.exp(-((j-(6+.192*i))**2)/13);
  const prev=src.data[p-4],up=src.data[p-4*Rw];
  const line=clamp((r-32-(prev+up)*.5)/22+.65);
  const pore=clamp(((prev+up)*.5-r-2)/21);
  const endWear=endByColumn?.[u]??(Math.exp(-((i-18)**2)/83)+.70*Math.exp(-((i-65)**2)/67))*.8;
  // Pick out raised native fibres, leaving recesses and shaded apron cooler.
  const wear=endWear*(.35+.65*line)*center;
  const lip=clamp(1-Math.abs(j-(15.4+.169*i))/1.8)*(1-.65*pore);
  const wornSeat=clamp(1-Math.abs(j-(12+.206*i))/5)*clamp((i-14)/14)*clamp((71-i)/12);
  const lift=wornSeat*(.23+.77*line)*(1-.75*pore);
  // Keep the apron recessed but pick out its lower, worn timber edge.
  const rim=clamp(1-Math.abs(j-(18.2+.17*i))/2.65)*clamp((i-7)/9)*clamp((72-i)/11)*(.42+.58*line)*(1-.48*pore);
  const seatGrain=wornSeat*center*line*clamp(1-Math.abs((j-(10+.21*i)))/3.4);
  out.data[k]=above?r+24+15*edge+23*wear-23*pore+39*lift+26*seatGrain:r*(.61+.10*line)+31*lip+44*rim;
  out.data[k+1]=above?g+18+10*edge+23*wear-19*pore+28*lift+17*seatGrain:g*(.52+.08*line)+21*lip+34*rim;
  out.data[k+2]=above?b+5+6*edge+15*wear-10*pore+16*lift+7*seatGrain:b*(.50+.08*line)+11*lip+21*rim;
  out.data[k+3]=Math.round(255*Math.max(0,fade)*(above?.20+.35*center+.13*edge:.57));
 }
 q.clearRect(0,0,w,h);q.putImageData(out,px,py);return q.canvas;
}
const meadowBenchInk=needSouth?paintBenchInk():null;
// Underlay color on existing bridge stone faces, not a new arch silhouette.
// Reuse the approved stone silhouette. Separate the lit crown and
// ochre-gray flank without painting grass, fringe or nearby flowers.
const eastBoulderInk=needWest?(()=>{
 const [X,Y,w,h]=[621,322,105,81],a=document.createElement('canvas');a.width=w;a.height=h;
 const q=a.getContext('2d',{willReadFrequently:true});q.drawImage(west,-X,-Y,836,471);
 const src=q.getImageData(0,0,w,h),out=q.createImageData(w,h);
 const crown=new Path2D('M18 46Q26 23 42 20Q53 9 70 4L90 10L98 19L79 27L53 43L30 54Z');
 const flank=new Path2D('M22 46L48 37L66 29L86 27L78 48L66 64L41 72L30 63L18 65Z');
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const j=(y*w+x)*4,[r,g,b]=[src.data[j],src.data[j+1],src.data[j+2]];
  if(r<73||g<54||b<50||b>r*1.05||g<r*.70||b<g*.69||g>r*1.04)continue;
  const upper=q.isPointInPath(crown,x+.5,y+.5),lower=q.isPointInPath(flank,x+.5,y+.5);
  if(!upper&&!lower)continue;
  const a1=Math.max(0,1-((x-56)/52)**2-((y-32)/37)**2);
  const a2=Math.max(0,1-((x-51)/42)**2-((y-53)/30)**2);
  const path=upper?crown:flank;
  const safe=[[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]].filter(([dx,dy])=>q.isPointInPath(path,x+.5+dx,y+.5+dy)).length/5;
  const a=(upper?Math.min(.38,a1*Math.max(0,Math.min(1,(r-105)/52))*.40):a2*.38)*safe;
  if(!a)continue;
  [out.data[j],out.data[j+1],out.data[j+2]]=upper?[240,211,161]:[57,56,56];out.data[j+3]=Math.round(a*255);
 }
 q.putImageData(out,0,0);return a;
})():null;
// Shade only existing sandstone below the top lip, not the water.
const westArchInk=needWest?(()=>{
 const [X,Y,w,h]=[208,224,192,58],c=Object.assign(document.createElement('canvas'),{width:w,height:h}),q=c.getContext('2d',{willReadFrequently:true});
 q.drawImage(west,-X,-Y,836,471);const src=q.getImageData(0,0,w,h).data,out=q.createImageData(w,h),z=out.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4,r=src[i],g=src[i+1],b=src[i+2],u=(x-94)/93;
   const v=(y-(13+25*u*u+3*u))/12,core=1-u*u-v*v;
   if(core<=0||r<88||r>231||g<r*.71||g>r*.98||b<g*.63||b>g*.99)continue;
   const mortar=Math.max(0,Math.min(1,(165-r)/64)),stone=Math.max(0,Math.min(1,(r-123)/73));
   z[i]=58+152*stone;z[i+1]=54+133*stone;z[i+2]=46+105*stone;
   z[i+3]=Math.round(112*core**.76*(.82*mortar+.42*stone));
 }
 q.putImageData(out,0,0);return c;
})():null;
const bridgeCrown=needWest?(()=>{
 const b=document.createElement('canvas');b.width=195;b.height=49;
 const q=b.getContext('2d');q.drawImage(west, -202,-212,836,471);
 const d=q.getImageData(0,0,b.width,b.height),o=q.createImageData(b.width,b.height);
 for(let y=0;y<b.height;y++)for(let x=0;x<b.width;x++){
  const j=(y*b.width+x)*4, X=x+202,Y=y+212;
  const top=215+.0045*(X-288)**2+.065*(X-288);
  const u=(Y-top-5)/9, v=(X-297)/101;
  if(u*u+v*v>=1)continue;
  const [r,g,z]=[d.data[j],d.data[j+1],d.data[j+2]];
  if(r<109||z>r-17||g>r-3||z<g*.54)continue;
  // Keep light on raised existing stone; do not brighten recessed
  // mortar or throw a uniform band across the top of the bridge.
  const tonal=Math.max(0,Math.min(1,(r-124)/65));
  o.data[j]=231;o.data[j+1]=205;o.data[j+2]=156;
  const lip=Math.max(0,1-Math.abs(u+.30)*2.1);
  o.data[j+3]=Math.round((36+13*lip)*tonal*(1-u*u-v*v)**1.3);
 }
 q.putImageData(o,0,0);return b;
})():null;
// Anchor the existing pale flowers in grass, without tinting path pixels.
function paintFlowerGround(full=false){
 const {canvas:a,q,scale}=nativeMaterial(meadow,[447,224,73,39]);
 const {width:w,height:h}=a,sy=full?0:10*scale,ey=full?h:37*scale,d=q.getImageData(0,sy,w,ey-sy),dy=full?0:11*scale,dh=full?h:24*scale,o=q.createImageData(w,dh);
 const widthFalloff=full?null:Float64Array.from({length:w},(_,u)=>((u/scale-39)/35)**2);
 // This separation is done on the original source pixels. Classify
 // narrow white petals before adding ground shade, not after downsampling.
 for(let v=11*scale;v<35*scale;v++){
  const y=v/scale,limit=1-((y-23)/12)**2;
  if(limit<=0)continue;
  const edge=35*Math.sqrt(limit),l=Math.floor((39-edge)*scale),r=Math.ceil((39+edge)*scale);
  for(let u=Math.max(0,l);u<Math.min(w,r+1);u++){
   const x=u/scale,i=4*((v-dy)*w+u),p=4*((v-sy)*w+u),R=d.data[p],G=d.data[p+1],B=d.data[p+2];
   const f=limit-(widthFalloff?.[u]??((x-39)/35)**2);
   if(G<R*.98||B>G*.74||(R>178&&G>178&&B>148)||f<=0)continue;
   const blade=Math.max(0,Math.min(1,(G-87)/81)),root=Math.max(0,Math.min(1,(y-17)/13));
   const upper=Math.max(0,1-Math.abs((x-32)-.62*(y-22))/24);
   o.data[i]=42+79*blade*upper;o.data[i+1]=54+89*blade*upper;o.data[i+2]=23+26*blade*upper;
   o.data[i+3]=Math.round((60+Math.min(17,Math.max(0,(G-R)*.7))+75*root*(1-blade))*f*f);
  }
 }
 q.clearRect(0,0,w,h);q.putImageData(o,0,dy);return a;
}
const meadowFlowerGround=needSouth?paintFlowerGround():null;
// Keep the right-bank trail on its original silhouette; emphasize existing gravel.
const eastTrailTexture=needWest?(()=>{
 const c=document.createElement('canvas');c.width=118;c.height=60;const q=c.getContext('2d');
 q.drawImage(west,-707,-227,836,471);const src=q.getImageData(0,0,118,60),out=q.createImageData(118,60);
 for(let x=1;x<117;x++){
  const u=(x-59)/58,mid=40-x*.17,span=18*Math.sqrt(1-u*u);
  // One-pixel guard includes the original floating point edge.
  const lo=Math.max(1,Math.floor(mid-span)-1),hi=Math.min(58,Math.ceil(mid+span)+1);
  for(let y=lo;y<=hi;y++){
   const i=(y*118+x)*4,r=src.data[i],g=src.data[i+1],b=src.data[i+2];
   if(r-g<10||g-b<17||r<110||r>208||b<55)continue;
   const v=(y-mid)/18,f=Math.max(0,1-u*u-v*v);
   if(!f)continue;
   const delta=r-(src.data[i-4]+src.data[i+4]+src.data[i-472]+src.data[i+472])*.25;
   if(Math.abs(delta)<1)continue;
   // Follow the source gravel ridges, with cooler damp recesses and lighter faces.
   const tint=delta<0?[82,61,48]:[247,212,160];
   out.data.set(tint,i);out.data[i+3]=Math.round(f*Math.min(72,Math.abs(delta)*5.2));
  }
 }
 q.putImageData(out,0,0);return c;
})():null;
// Preserve the reed silhouette, grounding the original bank greenery in damp soil.
function paintReedShore(full=false){
 const {canvas:c,q,scale}=nativeMaterial(meadow,[119,123,71,34]);
 const {width:w,height:h}=c,sy=full?0:8*scale,W=full?w:65*scale,a=q.getImageData(0,sy,W,h-sy),Wout=full?w:65*scale,Yout=full?0:sy,o=q.createImageData(Wout,h-Yout);
 const greenByLevel=full?null:Float64Array.from({length:256},(_,g)=>Math.max(0,Math.min(1,(g-67)/70)));
 // Derive only the useful ellipse span per column, at source density.
 for(let i=0;i<w;i++){
  const x=i/scale,u=(x-31)/34,margin=1-u*u;
  if(margin<=0)continue;
  const mid=22+.24*(x-31),rad=8*Math.sqrt(margin);
  const start=Math.max(0,Math.floor((mid-rad)*scale)),stop=Math.min(h,Math.ceil((mid+rad)*scale)+1);
  for(let k=start;k<stop;k++){
   const y=k/scale,v=(y-mid)/8,f=margin-v*v;if(f<=0)continue;
   const j=4*((k-Yout)*Wout+i),p=4*((k-sy)*W+i),r=a.data[p],g=a.data[p+1],b=a.data[p+2];
   if(g<r*.92||b>g*.69||g>168||r>171)continue;
   const tip=Math.max(0,Math.min(1,(mid-y+2)/7)),green=greenByLevel?.[g]??Math.max(0,Math.min(1,(g-67)/70));
   const bottom=Math.max(0,Math.min(1,(y-mid+1)/6)),warm=green*tip;
   o.data[j]=28+112*warm;o.data[j+1]=39+99*warm;o.data[j+2]=23+29*warm;
   o.data[j+3]=Math.round((84+64*bottom)*f*f);

  }
 }
 q.clearRect(0,0,w,h);q.putImageData(o,0,Yout);return c;
}
const reedShoreInk=needSouth?paintReedShore():null;
// Add contrast only where original warm gravel is already present.
let lowRoadInkVisits=0;
function paintLowRoad(full=false){
 const {canvas:c,q,scale}=nativeMaterial(meadow,[494,409,75,48]);
 const {width:w,height:h}=c,W=full?w:63*scale,a=q.getImageData(0,0,W,h),o=q.createImageData(w,h);
 let l=w,t=h,r1=-1,b1=-1;
 for(let v=scale;v<h-scale;v++){
  const row=v/scale,mid=40-row*.33,usable=Math.max(0,1-((row-24)/23)**2),span=26*Math.sqrt(usable);
  const x0=Math.max(scale,Math.floor((mid-span)*scale)-1),x1=Math.min(w-scale,Math.ceil((mid+span)*scale)+1);
  for(let u=x0;u<x1;u++){
  lowRoadInkVisits++;
  const x=u/scale,y=v/scale,j=(v*w+u)*4,p=(v*W+u)*4,r=a.data[p],g=a.data[p+1],b=a.data[p+2];
  const f=Math.max(0,1-((x-mid)/26)**2-((row-24)/23)**2);
  if(r<133||r-g<11||g-b<19||!f)continue;
  const delta=r-(a.data[p-4*scale]+a.data[p+4*scale]+a.data[p-W*4*scale]+a.data[p+W*4*scale])*.25;
  if(Math.abs(delta)<4)continue;
  const ridge=Math.max(0,Math.min(1,(r-a.data[p-W*4*scale]-2)/31));
  const dry=Math.max(0,Math.min(1,(r-139)/92));
  const lit=delta>0,strength=lit?ridge:dry;
  o.data[j]=lit?230+13*strength:76+26*strength;
  o.data[j+1]=lit?199+13*strength:61+23*strength;
  o.data[j+2]=lit?154+11*strength:51+15*strength;
  if(o.data[j+3]=Math.round(f*Math.min(75,(Math.abs(delta)-3)*(4.2+1.15*ridge)))){
   l=Math.min(l,u);t=Math.min(t,v);r1=Math.max(r1,u);b1=Math.max(b1,v);
  }
 }}
 if(full)q.putImageData(o,0,0);else{q.clearRect(0,0,w,h);if(r1>=l)q.putImageData(o,0,0,l,t,r1-l+1,b1-t+1);}
 return c;
}
const lowRoadStone=needSouth?paintLowRoad():null;
const makeSouthBase=()=>makeBase(meadow);
const getBase=k=>cache[k]??(cache[k]=k===1?makeSouthBase():makeBase(bg[k]));
if(!window.__districtRequest?.lazyBase)bg.forEach((_,k)=>getBase(k));
const yard=[[607,566],[562,658],[552,736],[564,812],[594,900]], oldTrail=[[533,70],[502,139],[481,211],[504,282],[566,322],[678,379],[727,428],[679,447],[621,452],[553,472],[490,481],[455,479]], trail=fixPath?[[533,70],[512,138],[500,211],[544,280],[617,323],[733,381],[773,419],[732,445],...oldTrail.slice(8)]:oldTrail;
function line(ps){
 const q=ps.reduce((a,p,i)=>i?[...a,a.at(-1)+Math.hypot(p[0]-ps[i-1][0],p[1]-ps[i-1][1])]:[0],[]);
 return {end:q.at(-1),pts:ps,at(v){v=Math.max(0,Math.min(q.at(-1),v));let lo=1,hi=q.length-1;while(lo<hi){const mid=(lo+hi)>>>1;if(q[mid]<v)lo=mid+1;else hi=mid;}const k=lo;const f=(v-q[k-1])/(q[k]-q[k-1]), a=ps[k-1],b=ps[k];return a.map((d,j)=>d+(b[j]-d)*f);}};
}
const placed=(im)=>{const temp=Object.assign(document.createElement('canvas'),{width:416,height:234}),q=temp.getContext('2d');q.translate(152,121);q.rotate(.105);q.drawImage(im,-51,-15,102,29);return temp;};
let railWest,railOverlay,rq;
let liveStatic=railStatic;
function westRailCanvas(){return railWest??=placed(westRail);}
function westRailOverlay(){
 if(!railOverlay){
  railOverlay=Object.assign(document.createElement("canvas"),{width:836,height:471});rq=railOverlay.getContext('2d');
  Object.assign(railOverlay.style,{inset:'0',width:'100%',height:'100%',pointerEvents:'none',visibility:'hidden'});
  document.querySelector('#stage').append(railOverlay);
 }
 return railOverlay;
}
if(needWest){westRailCanvas();westRailOverlay();}
let railDraws=0,railPrepared=false;
function prepareRail(){if(railPrepared)return;westRailOverlay();paintRail(rq);railPrepared=true;}
function paintRail(q){q.drawImage(westRailCanvas(),0,0,836,471);railDraws++;}

let topPix=null;
const getTopPix=()=>topPix??=(placed(westTop).getContext('2d').getImageData(0,0,416,234).data);
const alpha=(x,y)=>getTopPix()[(Math.floor(y)*416+Math.floor(x))*4+3]??0;
const deckY=x=>{const y=[];for(let j=102;j<=135;j++)if(alpha(x,j)>225)y.push(j);if(y.length<3)throw Error('deck');return y[Math.floor(y.length*.5)]+.4;};
const westExitVertices=[[376,128],[394,124],[409,117],[416,115],[416,131],[402,135],[388,139],[376,141]];
const westExit=new Path2D();
const southSign=window.__districtRequest?.id==='south'&&window.__districtRequest?.southSign;
let southReturnStatus=null,southReturnIdleShadow="",signEl=null,signHits=0,southSize=null,southMeasure=0,southReturnPending=false;const southFollow=[];
const signCenter=[654,114];let southDocked=false;
if(southSign){
 signEl=document.createElement('button');signEl.type='button';signEl.id='south-exit-sign';signEl.textContent='↖ 回小鎮';signEl.setAttribute('aria-label','回小鎮');
 Object.assign(signEl.style,{position:'absolute',left:(100*signCenter[0]/1672)+'%',top:(100*signCenter[1]/942)+'%',transform:'translate(-50%,-50%)',color:'#fff4db',background:'#493a29',font:'600 12px/1.3 sans-serif',whiteSpace:'nowrap',border:'1px solid #e4c793',borderRadius:'6px',padding:'5px 9px',boxShadow:'0 2px 3px #2b261880, inset 0 1px #fff1c23b',pointerEvents:'none'});
 signEl.addEventListener('click',e=>{if((southDocked||e.detail===0)&&M===1)routeDistrictPoint(signCenter,e);});
 document.querySelector('#stage').append(signEl);
 if(typeof ResizeObserver==='function'){
  const resize=new ResizeObserver(([entry])=>{const r=entry.borderBoxSize?.[0];
   southSize=r?[r.inlineSize,r.blockSize]:[signEl.offsetWidth,signEl.offsetHeight];southMeasure++;
  });
  resize.observe(signEl);
 }
}
function southPlaqueHit(at,key){
 return Boolean(M===1&&signEl&&!southDocked&&southSize&&key&&
  Math.abs(at[0]-signCenter[0])*key[2]/1672<=southSize[0]/2&&
  Math.abs(at[1]-signCenter[1])*key[3]/942<=southSize[1]/2);
}
const westExitMark=window.__districtRequest?.id==='west'&&window.__districtRequest?.westExitSign;
const westExitCenter=[374,105],westSignCenter=[374,77];let westSignSize=null,westSignEl=null,westSignReads=0,westExitTapCount=0,exitLane=false,exitLaneProof=null;const exitFrames=[];let exitFrameCount=0;
function sampleWestExit(frame){exitFrameCount++;if(exitFrames.length<256)exitFrames.push(frame);}
if(westExitMark){
 const sign=westSignEl=document.createElement('button');sign.type='button';sign.setAttribute('aria-label','回小鎮');sign.addEventListener('click',e=>{if((e.detail===0||sign.parentElement?.id==='observation-dock')&&M===2)routeDistrictPoint(toWorld(westExitCenter),e);});sign.id='west-exit-marker';sign.textContent='小鎮 →';
 Object.assign(sign.style,{position:'absolute',left:(100*westSignCenter[0]/416)+'%',top:(100*westSignCenter[1]/234)+'%',transform:'translate(-50%,-50%)',color:'#fff4db',background:'#58412e',font:'600 12px/1.3 sans-serif',whiteSpace:'nowrap',border:'1px solid #baa27b',borderRadius:'5px',padding:'4px 6px',boxShadow:'0 2px 2px #281b1266',pointerEvents:'none'});
 document.querySelector('#stage').append(sign);
 const measure=()=>{const r=sign.getBoundingClientRect();if(sign.parentElement?.id==='stage'&&r.width>0&&r.height>0)westSignSize=[r.width,r.height];};
 if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(measure);observer.observe(sign);measure();}
}
window.westExitProof=()=>({mark:!!westExitMark,signReads:westSignReads,taps:westExitTapCount,frames:exitFrames,frameCount:exitFrameCount,last:log.at(-1),moving:moving?.action??null,hero:toWest(westActorPoint(d)),cat:toWest(westCatPoint(catD))});
const westLookoutEnabled=window.__districtRequest?.id==='west'&&window.__districtRequest.westLookout;
const observationDock=window.__districtRequest?.observationDock?document.querySelector('#observation-dock'):null;
if(observationDock)observationDock.hidden=false;
if(westSignEl&&observationDock){
 westSignEl.textContent='回小鎮 →';
 westSignEl.removeAttribute('style');
 Object.assign(westSignEl.style,{minBlockSize:'44px',pointerEvents:'auto',color:'#fff4db',background:'#58412e',font:'inherit',border:'1px solid #baa27b',borderRadius:'7px',padding:'0 12px'});
 observationDock.classList.add('west-controls');
 westSignSize=null;observationDock.append(westSignEl);
}

if(signEl&&observationDock&&typeof matchMedia==='function'){
 // Keep the return control out of the scene at every width.
 const narrow=matchMedia('(min-width: 0px)');
 const form=()=>{
  if(southDocked===narrow.matches)return;
  southDocked=narrow.matches;
  const focused=document.activeElement===signEl;
  if(southDocked){
   (document.querySelector('#meadow-observation-row')??observationDock).prepend(signEl);
   Object.assign(signEl.style,{position:'static',transform:'none',pointerEvents:'auto',minHeight:'44px'});
  }else{
   document.querySelector('#stage').append(signEl);
   Object.assign(signEl.style,{position:'absolute',transform:'translate(-50%,-50%)',pointerEvents:'none',minHeight:''});
  }
  if(focused)signEl.focus({preventScroll:true});
 };
 narrow.addEventListener('change',form);
 form();
}
const benchNotice=observationDock&&window.__districtRequest?.id==='south'?document.createElement('div'):null;
if(benchNotice){benchNotice.hidden=true;benchNotice.setAttribute('role','status');benchNotice.textContent='貓咪落地後會跟上。';observationDock.append(benchNotice);}
let westCompanionLook=null,westCompanionTurns=0,lastCompanionReturn=-Infinity;
let bankLook=null,lastBankLook=-Infinity,bankTurns=0,bridgeFromRight=false;
function finishBankLook(t){
 const b=bankLook;if(!b)return;
 if(quiet||M!==2||moving||catD!==b.station||westRoutine||bridgeAlert||leafRestFrame>=0||rainLook){
  bankLook=null;
  if(quiet&&M===2&&!moving&&catD===b.station&&b.turned&&catHeading===b.goal&&!westRoutine&&!bridgeAlert&&leafRestFrame<0&&!rainLook){
   catHeading=b.restore;draw();
  }
  return;
 }
 if(t<b.when)return;
 if(!b.turned){
  if(catHeading===b.goal){bankLook=null;return;}
  b.restore=catHeading;b.turned=true;b.when=t+1050;catHeading=b.goal;
 }else{bankLook=null;if(catHeading!==b.goal)return;catHeading=b.restore;}
 bankTurns++;draw();
}
window.bankLookProof=()=>({turns:bankTurns,catHeading,hero:toWest(westActorPoint(d)),cat:toWest(westCatPoint(catD)),pending:!!bankLook});
function tickWestCompanionLook(t){
 const listening=creekListenLook;
 if(listening&&t>=listening.at&&driftGlance===null){
  creekListenLook=null;
  if(creekVoice&&!quiet&&M===2&&!moving&&!westCaption?.hidden&&catD===listening.station&&!westRoutine&&!bridgeAlert&&leafRestFrame<0&&!rainLook&&catHeading!==listening.goal){
   catHeading=listening.goal;creekFollows++;lastCreekListen=storyStamp('creekListen',t);
   const back=face(westCatPoint(catD),westActorPoint(d));
   westCompanionLook=t-lastCompanionReturn>=1800000&&back!==catHeading?{station:catD,goal:back,at:t+1950,returning:true,from:listening.goal}:null;
   draw();
  }
 }
 const pending=westCompanionLook;if(!pending)return;
 if(M!==2||moving||westCaption?.hidden||catD!==pending.station||westRoutine||bridgeAlert||leafRestFrame>=0||driftGlance!==null||rainLook){westCompanionLook=null;return;}
 if((quiet&&pending.returning)||(pending.from!==undefined&&catHeading!==pending.from)){westCompanionLook=null;return;}
 if(!quiet&&t<pending.at)return;
 if(pending.returning&&creekVoice)return;
 westCompanionLook=null;
 if(catHeading!==pending.goal){catHeading=pending.goal;if(pending.returning)lastCompanionReturn=storyStamp('creekCompanionReturn',t);westCompanionTurns++;draw();}
 if(!quiet&&!pending.returning&&t-lastCompanionReturn>=1800000){
  const goal=face(westCatPoint(catD),westActorPoint(d));
  if(goal!==catHeading){
   westCompanionLook={station:catD,goal,at:t+2450,returning:true};
  }
 }
}

let westLookout,westCaption,westViewPose=null,lookoutArrivals=0,lastLookoutDraws=null,westAudioButton=null,creekCtx=null,creekVoice=null,creekBuffer=null,creekAudioStarts=0,creekAudioStops=0,creekGeneration=0,creekStarting=false,creekTone=null,creekGain=null,creekFollows=0,creekListenLook=null,lastCreekListen=-Infinity;
function cancelWestLookoutApproach(){
 if(M!==2||!westLookout?.hasAttribute('aria-busy')||moving?.action!=='westLookout')return false;
 moving=null;prevTap=null;westLookout.removeAttribute('aria-busy');westLookout.textContent='看溪水';draw();return true;
}
function closeWestView(){
 if(westCaption.hidden)return;
 const saved=westViewPose;if(westIdleLook?.view)westIdleLook=null;
 // A drifting leaf temporarily owns the painted heading. Closing the
 // view must use the heading under that temporary pose, not its overlay.
 const restingHeading=driftGlance??catHeading;
 const wasCatGaze=saved&&catD===saved.catD&&
   (restingHeading===saved.water||restingHeading===face(westCatPoint(catD),westActorPoint(d)));
 westViewPose=null;westCompanionLook=null;creekListenLook=null;
 westCaption.hidden=true;westLookout.textContent='看溪水';westLookout.setAttribute('aria-pressed','false');
 const headingBefore=catHeading;
 clearShoreMist();if(driftStart!==null)stopDrift(false);
 if(westAudioButton){westAudioButton.hidden=true;creekAudioStop();}
 if(wasCatGaze)catHeading=saved.head;
 if(catHeading!==headingBefore)draw();
}
function creekAudioStop(){
 creekGeneration++;creekStarting=false;creekListenLook=null;westAudioButton?.removeAttribute('aria-busy');
 if(creekVoice){const v=creekVoice;creekVoice=null;v.stop();creekAudioStops++;}
 if(westAudioButton){westAudioButton.textContent='聽溪水';westAudioButton.setAttribute('aria-pressed','false');}
}
function creekEnvelope(i,n,rate,t){
 const up=t/.22;if(up<1)return up;
 return Math.min(1,(n-i)/rate/.38);
}
async function playCreek(){
 if(!westAudioButton||westAudioButton.hidden||westCaption.hidden)return;
 if(creekStarting||creekVoice){creekAudioStop();return;}
 const ticket=++creekGeneration;creekStarting=true;westAudioButton.setAttribute('aria-busy','true');westAudioButton.textContent='取消水聲啟動';
 let voice=null;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('audio unavailable');
  if(!creekCtx){
   creekCtx=new AC();
   creekCtx.addEventListener('statechange',()=>{
    if(!creekVoice||creekCtx.state==='running')return;
    creekAudioStop();
    if(!westAudioButton.hidden)westAudioButton.textContent='水聲暫停，點按重試';
   });
  }
  await creekCtx.resume();if(ticket!==creekGeneration||document.hidden||westAudioButton.hidden||westCaption.hidden)return;
  const ctx=creekCtx;
  if(ctx.state!=='running')throw Error('audio still suspended');
  if(!creekBuffer){
   const rate=ctx.sampleRate,n=Math.ceil(rate*2.4);creekBuffer=ctx.createBuffer(1,n,rate);
   const mem=creekBuffer.getChannelData(0);let seed=10799,smooth=0,slow=0;
   for(let i=0;i<n;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;const white=seed/2147483648-1;
    smooth=.91*smooth+.09*white;slow=.995*slow+.005*smooth;
    const t=i/rate,f=creekEnvelope(i,n,rate,t);
    mem[i]=(smooth-slow)*(.55+.22*Math.sin(t*9)+.12*Math.sin(t*17))*f;
   }
  }
  if(!creekTone){const tone=ctx.createBiquadFilter(),gain=ctx.createGain();
   tone.type='lowpass';tone.frequency.value=1350;gain.gain.value=.09;
   tone.connect(gain).connect(ctx.destination);creekTone=tone;creekGain=gain;
  }
  voice=ctx.createBufferSource();voice.buffer=creekBuffer;voice.connect(creekTone);
  voice.onended=()=>{voice.disconnect();if(creekVoice===voice){creekVoice=null;creekListenLook=null;westAudioButton.textContent='聽溪水';westAudioButton.setAttribute('aria-pressed','false');}};
  voice.start();creekVoice=voice;creekAudioStarts++;
  const t=districtNow();
  if(westViewPose&&!quiet&&t-lastCreekListen>=1800000&&catHeading!==westViewPose.water)creekListenLook={station:catD,goal:westViewPose.water,at:Math.max(t+480,westIdleLook?.view?westIdleLook.until+150:0)};
  westAudioButton.textContent='停止水聲';westAudioButton.setAttribute('aria-pressed','true');
 }catch{
  if(voice&&creekVoice!==voice){voice.onended=null;voice.disconnect();}
  if(ticket===creekGeneration){creekListenLook=null;westAudioButton.textContent='水聲無法播放';westAudioButton.setAttribute('aria-pressed','false');}
 }
 finally{if(ticket===creekGeneration){creekStarting=false;westAudioButton.removeAttribute('aria-busy');}}
}
if(westLookoutEnabled){
 const stage=document.querySelector('#stage');
 westLookout=document.createElement('button');westLookout.id='west-lookout';westLookout.type='button';
 westLookout.addEventListener('click',e=>{
  if((!observationDock&&e.detail!==0)||M!==2||westLookout.hidden)return;
  if(observationDock&&cancelWestLookoutApproach())return;
  if(observationDock&&westCaption?.hidden===false){closeWestView();return;}
  routeDistrictPoint(toWorld([225,79]),e);
 });
 westLookout.textContent=observationDock?'看溪水':'看溪水 ↓';
 Object.assign(westLookout.style,{position:'absolute',left:'54%',top:'33.8%',transform:'translate(-50%,-50%)',color:'#fff5dc',background:'#25392df5',font:'600 12px/1.3 sans-serif',border:'1px solid #e7d6a2',borderRadius:'999px',padding:'5px 9px',whiteSpace:'nowrap',boxShadow:'0 2px 5px #1e25147d',pointerEvents:'none'});
 westCaption=document.createElement('div');westCaption.id='west-lookout-caption';westCaption.hidden=true;westCaption.setAttribute('role','status');
 westCaption.textContent='在岸邊聽水，想走時再點路面。';
 Object.assign(westCaption.style,{position:'absolute',bottom:'6px',left:'50%',transform:'translateX(-50%)',whiteSpace:'nowrap',color:'#fff5dc',background:'#26352ce8',font:'600 12px/1.3 sans-serif',borderRadius:'6px',padding:'3px 6px',pointerEvents:'none'});
 if(observationDock){
  westLookout.removeAttribute('style');
  Object.assign(westLookout.style,{minBlockSize:'44px',minInlineSize:'110px',pointerEvents:'auto',color:'#fff5dc',background:'#25392d',font:'inherit',border:'1px solid #b9aa83',borderRadius:'7px',padding:'0 12px'});
  observationDock.append(westLookout);westCaption.removeAttribute('style');
  observationDock.addEventListener('keydown',e=>{
   if(e.key!=='Escape'||M!==2||!([westLookout,westAudioButton,westCaption].includes(e.target)))return;
   if(!cancelWestLookoutApproach()){if(westCaption.hidden||moving)return;closeWestView();}
   e.preventDefault();e.stopPropagation();westLookout.focus({preventScroll:true});
  });
  Object.assign(westCaption.style,{boxSizing:'border-box',color:'#e9f0dc',background:'#25392d',border:'1px solid #78987d',borderRadius:'7px',padding:'3px 8px'});
  observationDock.append(westCaption);
 }else stage.append(westLookout,westCaption);
 if(window.__districtRequest?.creekAudio){
  westCaption.textContent='在岸邊看溪水，想走時再點路面。';
  westAudioButton=document.createElement('button');westAudioButton.id='west-audio';westAudioButton.type='button';
  westAudioButton.textContent='聽溪水';westAudioButton.hidden=true;westAudioButton.setAttribute('aria-pressed','false');
  Object.assign(westAudioButton.style,{position:'absolute',left:'8px',top:'8px',color:'#fff4db',background:'#283d33',font:'600 12px sans-serif',border:'1px solid #90b5a4',borderRadius:'6px',padding:'8px'});
  westAudioButton.addEventListener('click',playCreek);
  window.addEventListener('pagehide',()=>{creekAudioStop();creekCtx?.close().catch(()=>{});},{once:true});
  if(observationDock){
   Object.assign(westAudioButton.style,{position:'static',minBlockSize:'44px',pointerEvents:'auto'});
   observationDock.append(westAudioButton);
  }else stage.append(westAudioButton);
 }
}
westExitVertices.forEach(([x,y],i)=>i?westExit.lineTo(x,y):westExit.moveTo(x,y));westExit.closePath();
const preWest=needWest?[[400,131],[335,138],[284,139],[249,138],[226,131],[206,125],[196,124],...Array.from({length:23},(_,n)=>[193-4*n,deckY(193-4*n)]),[103,118],[94,120],[81,128],...(farOn?[[63,135],[48,148],[41,164],[30,181],[20,196],[16,211]]:[])]:[[400,131],[335,138]];
const toWorld=([x,y])=>[x*1672/416,y*942/234], toWest=([x,y])=>[x*416/1672,y*234/942];
function smoothCorners(points,soft=25){
 const curve=[points[0]], details=[];
 for(let i=1;i<points.length-1;i++){
  const a=points[i-1],p=points[i],b=points[i+1],da=Math.hypot(a[0]-p[0],a[1]-p[1]),db=Math.hypot(b[0]-p[0],b[1]-p[1]);
  const ax=(p[0]-a[0])/da,ay=(p[1]-a[1])/da,bx=(b[0]-p[0])/db,by=(b[1]-p[1])/db;
  const delta=Math.acos(Math.max(-1,Math.min(1,ax*bx+ay*by)));
  if(delta<Math.PI/8){curve.push(p);continue;}
  const r=Math.min(soft,da*.38,db*.38),u=[p[0]-ax*r,p[1]-ay*r],v=[p[0]+bx*r,p[1]+by*r],segment=[];
  for(let j=0;j<=10;j++){
   const f=j/10,g=1-f;
   segment.push([0,1].map(k=>g*g*u[k]+2*g*f*p[k]+f*f*v[k]));
  }
  details.push({i,p,delta,segment});curve.push(...segment);
 }
 curve.push(points.at(-1)); return {curve,details};
}
const benchSpace=window.__districtRequest?.id==='south'&&!!window.__districtRequest?.benchSpace;
const smooth=smoothCorners(benchSpace?[...trail,[410,477]]:trail), paths=[line(yard),line(smooth.curve),line(preWest.map(toWorld))];
const forkIndex=smooth.curve.reduce((best,p,i,a)=>p[0]>a[best][0]?i:best,0),prefix=smooth.curve.slice(0,forkIndex+1), fork=line(prefix).end;
const lowerNodes=[[824,480],[846,520],[902,560],[1005,600],[1081,640],[1130,690],[1152,741],[1144,780],[1107,820],[1063,860],[1035,910]];
const lower=line([...prefix,...lowerNodes]);let southRoute=paths[1];
const meadowView=window.__districtRequest?.id==='south'&&!!window.__districtRequest?.meadowView;
const viewPoint=[628,343],viewWater=[117,449],viewTarget=project(paths[1].pts,[624,371]).dist;
let viewSign=null,viewCaption=null,poolCatNotice=null,poolCatUntil=0,poolCatHits=0,poolCatStamp=null,viewLayer=null,viewQ=null,viewFrame=-1,viewBegin=null,viewPaints=0,viewArrivals=0,viewTurns=0,poolSettles=0,poolReturn=null,lastPoolLook=-Infinity;
const viewBox=[27,193,82,46];
if(meadowView){
 const stage=document.querySelector('#stage');
 viewSign=document.createElement('button');viewSign.id='meadow-view-sign';viewSign.type='button';viewSign.textContent='看池水 ↓';viewSign.setAttribute('aria-pressed','false');
 viewSign.addEventListener('click',e=>{
  if((!observationDock&&e.detail!==0)||M!==1||seating&&(!observationDock||seating.stage!=='seated'))return;
  if(observationDock&&stopMeadowApproach())return;
  if(observationDock&&viewCaption?.hidden===false){clearMeadowView();return;}
  routeDistrictPoint(viewPoint,e);
 });
 Object.assign(viewSign.style,{position:'absolute',left:(viewPoint[0]/16.72)+'%',top:(viewPoint[1]/9.42)+'%',transform:'translate(-50%,-50%)',color:'#fff8e8',background:'#293d35eb',border:'1px solid #ebd5a0',borderRadius:'7px',padding:'5px 7px',font:'600 12px sans-serif',pointerEvents:'none'});
 viewCaption=document.createElement('div');viewCaption.id='meadow-view-caption';viewCaption.hidden=true;
 viewCaption.setAttribute('role','status');viewCaption.textContent='在岸邊歇一下，看水紋慢慢散開。';
 Object.assign(viewCaption.style,{position:'absolute',bottom:'7px',left:'50%',transform:'translateX(-50%)',whiteSpace:'nowrap',color:'#fff7e5',background:'#22352ded',borderRadius:'6px',padding:'5px 8px',font:'600 12px sans-serif',pointerEvents:'none'});
 if(observationDock){
  Object.assign(viewSign.style,{position:'static',transform:'none',minBlockSize:'44px',pointerEvents:'auto'});
  viewSign.textContent='看池水';
  observationDock.append(viewSign);viewCaption.removeAttribute('style');observationDock.append(viewCaption);
  poolCatNotice=document.createElement('div');poolCatNotice.id='meadow-pool-cat';poolCatNotice.hidden=true;
  poolCatNotice.setAttribute('role','status');poolCatNotice.textContent='橘白貓在池畔陪你看水。';
  Object.assign(poolCatNotice.style,{color:'#fff4d9',background:'#27372ceb',border:'1px solid #8a99717d',borderRadius:'8px',padding:'2px 9px',maxWidth:'100%',boxSizing:'border-box'});
  observationDock.append(poolCatNotice);
 }else stage.append(viewSign,viewCaption);
}

const oakWalk=window.__districtRequest?.id==='south'&&!!window.__districtRequest?.oakWalk;
const oakNodes=[[834,449],[926,468],[1048,474],[1130,456],[1230,439]];
const oakRoad=line([...prefix,...oakNodes]);let oakNext=null,oakArrivals=0,oakCatLook=null,oakCatTurns=0,lastOakCatLook=-Infinity;
let lowerTrailMarker=null,westFootprint=null,lowerMarkerGoal=null;
function showWestFootprint(dest){
 if(!window.__districtRequest||M!==2)return;
 const p=getPath().at(dest),[x,y]=toWest(p);
 if((x>=98&&x<=202)||x>=371||creekWater([x,y]))return;
 if(!westFootprint){
  westFootprint=document.createElement('div');westFootprint.id='west-path-target';westFootprint.setAttribute('aria-hidden','true');
  Object.assign(westFootprint.style,{position:'absolute',width:'15px',height:'9px',border:'2px solid #fff1c680',boxShadow:'0 0 0 1px #44362570',borderRadius:'50%',background:'#b3874f42',transform:'translate(-50%,-50%)',pointerEvents:'none',zIndex:'1'});
  document.querySelector('#stage').append(westFootprint);
 }
 westFootprint.style.left=(p[0]/16.72)+'%';westFootprint.style.top=(p[1]/9.42)+'%';westFootprint.hidden=false;
}
function pointAtLowerTrail(goal){
 if(!window.__districtRequest)return;
 if(!lowerTrailMarker){
  lowerTrailMarker=document.createElement('div');lowerTrailMarker.id='lower-trail-target';lowerTrailMarker.setAttribute('aria-hidden','true');
  Object.assign(lowerTrailMarker.style,{position:'absolute',width:'16px',height:'7px',border:'1.25px solid #ffe6a9',boxShadow:'0 1px 1px #3d2c2090',outline:'1.5px solid #503321',borderRadius:'50%',background:'#bc914c44',transform:'translate(-50%,-50%)',pointerEvents:'none',zIndex:'9'});
  document.querySelector('#stage').append(lowerTrailMarker);
 }
 const [x,y]=lower.at(goal);
 if(lowerMarkerGoal!==goal){
  const a=lower.at(goal-12),b=lower.at(goal+12),angle=.60*Math.sin(2*Math.atan2(b[1]-a[1],b[0]-a[0]));
  lowerTrailMarker.style.left=(x/16.72)+'%';lowerTrailMarker.style.top=(y/9.42)+'%';
  lowerTrailMarker.style.transform='translate(-50%,-50%) rotate('+angle+'rad)';
  lowerMarkerGoal=goal;
 }
 lowerTrailMarker.hidden=false;
}
const routeName=x=>x===lower?'lower':x===oakRoad?'oak':'bench';
function changeSouth(route,goal,at,e,action='trail'){
 if(southRoute!==route&&Math.max(d,catD)>fork+.001){
  oakNext={route,goal,action};moving=motion(at,Math.min(d,fork-108),'oakViaFork',e);return;
 }
 if(southRoute!==route)southSwitch(route);
 moving=motion(at,goal,action,e);
}
window.oakRouteProof=()=>({route:routeName(southRoute),arrivals:oakArrivals,moving:moving?.action??null,hero:getPath().at(d),cat:catPoint(getPath(),catD),heading,catHeading,last:log.at(-1),switches:junctions.slice(-3),bounds:dappleBounds,dapCount});

const lowerTouchRows=[[250,398,435],[265,405,446],[280,424,479],[295,463,520],[310,502,554],[325,526,573],[340,543,585],[355,544,586],[370,550,596],[390,542,598],[410,520,575],[430,498,563],[450,490,534]];
function lowerRoadHit(at){
 const [x,y]=at.map(p=>p/2), rate=(a,b,t)=>a+(b-a)*t;
 const k=lowerTouchRows.findIndex(row=>row[0]>=y);if(k<=0)return false;
 const a=lowerTouchRows[k-1],b=lowerTouchRows[k],t=(y-a[0])/(b[0]-a[0]);
 return x>=rate(a[1],b[1],t)&&x<=rate(a[2],b[2],t);
}
window.roadShape=()=>lowerTouchRows;
const branchProof=[];let lowerWanted=null,benchRoadWanted=null;
function southSwitch(route){
 const roots=atPair();southRoute=route;markJunction(routeName(route)+'AtFork',roots);
 branchProof.push({d,catD,fork,root:roots});
}


const townWest=line([paths[0].at(10),paths[0].at(50),[558,590],[504,567],[441,558],[365,548],[292,535],[222,523],[173,515]]);
const linkToSouth=line([...townWest.pts.slice(1).toReversed(),...yard.slice(1)]);
let leftBranch=false,townLink=null;const getPath=()=>M===0?(townLink??(leftBranch?townWest:paths[M])):M===1?southRoute:paths[M];
const junctions=[],atPair=()=>[getPath().at(d),getPath().at(catD)];
function markJunction(name,before){
 const after=atPair(),err=before.map((p,i)=>Math.hypot(...p.map((v,j)=>v-after[i][j])));
 junctions.push({name,before,after,error:err,at:performance.now()});
 if(Math.max(...err)>0.025)throw Error('same-scene root mismatch '+JSON.stringify(junctions.at(-1)));
}

const speed={walk:185,run:296},moves=[];let prevTap=null,heroTravel=0,catTravel=0;
function motion(at,dest,action,e){
 if(signEl){
  const pending=action==='town';
  if(pending!==southReturnPending){
   southReturnPending=pending;
   if(southReturnStatus){
    southReturnStatus.textContent=pending?'正在回小鎮…':'';
    signEl.style.boxShadow=pending?'inset 0 0 0 2px #ffe3a8, '+southReturnIdleShadow:southReturnIdleShadow;
   }else signEl.textContent=pending?'↖ 回小鎮中…':'↖ 回小鎮';
   if(pending)signEl.setAttribute('aria-busy','true');else signEl.removeAttribute('aria-busy');
   // Keep the visual sign on the marker's actual return point.
  }
 }

 if(lowerTrailMarker&&action!=='lowerViaFork')lowerTrailMarker.hidden=true;
 if(westFootprint)westFootprint.hidden=true;
 if(action==='westPath')showWestFootprint(dest);
 const headsForPond=action==='meadowView'||action==='oakViaFork'&&oakNext?.action==='meadowView';
 if(!headsForPond&&viewCaption?.hidden===false){clearMeadowView(true);viewSign.hidden=true;}
 else if(!headsForPond&&viewSign?.hasAttribute('aria-busy'))resetMeadowSign();
 const atT=performance.now(),previous=prevTap;
 const repeat=moving&&previous?.map===M&&previous?.action===action&&atT-previous.time<=310&&Math.hypot(at[0]-previous.at[0],at[1]-previous.at[1])<=26;
 const keep=moving?.pace==='run'&&previous?.map===M&&previous?.action===action&&Math.abs(dest-moving.dest)<13;
 const pace=(action==='westPath'||action==='trail')&&(repeat||keep)?'run':'walk';
 prevTap={map:M,action,at,time:atT};
 const dir=Math.sign(dest-d)||moving?.dir||1;
 moves.push({M,at,action,pace,position:d,dest,dir,trust:e.isTrusted});
 return {dest,action,dir,pace};
}
let catHeading=0, disagreementSaved=false, focus=null; const directions=[], bypass=[];
let catOffset=0,passing=false,side=1,closest=Infinity;
function catPoint(route,at,shift=catOffset){
 const center=route.at(at),f=route.at(at-18),u=route.at(at+18),dx=u[0]-f[0],dy=u[1]-f[1],len=Math.hypot(dx,dy);
 return len ? [center[0]-dy*shift/len,center[1]+dx*shift/len] : center;
}
function dry(p){const [x,y]=toLocal(p);return x>=0&&y>=0&&p[0]<=1672&&p[1]<=942&&!mq.isPointInPath(water,x,y);}

let M=0,d=50,catD=10,last=0,heading=0,moving=null,tickT=0,stops=[],log=[],steps=[],moments={},commits=[],drawTicks=0;
let totalSteps=0;
const recordStep=entry=>{if(!window.__districtRequest||steps.length<512)steps.push(entry);totalSteps++;};
function project(ps,pt){
 let best2=Infinity,dist=0,bestX,bestY,segments=routeSegments.get(ps);
 if(!segments){
  let d=0;segments=[];
  for(let i=1;i<ps.length;i++){
   const a=ps[i-1],b=ps[i],vx=b[0]-a[0],vy=b[1]-a[1],len=Math.hypot(vx,vy);
   segments.push([a[0],a[1],vx,vy,len,len*len,d]);d+=len;segmentBuilds++;
  }
  routeSegments.set(ps,segments);
 }
 for(const [ax,ay,vx,vy,len,ls,d] of segments){
  const t=Math.min(1,Math.max(0,((pt[0]-ax)*vx+(pt[1]-ay)*vy)/ls));
  const x=ax+t*vx,y=ay+t*vy,dx=x-pt[0],dy=y-pt[1],e2=dx*dx+dy*dy;
  if(e2<best2){best2=e2;dist=d+t*len;bestX=x;bestY=y;}
 }
 return best2===Infinity?{error:Infinity,dist:0}:{error:Math.sqrt(best2),dist,pt:[bestX,bestY]};
}
const art=S=>S===0?hero:cat, face=(from,to)=>((Math.round(Math.atan2(to[0]-from[0],to[1]-from[1])*4/Math.PI)%8)+8)%8;
const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const BB=[0,76,300,433], W=BB[2],H=BB[3], water=new Path2D();
const toLocal=([x,y])=>[x/2,(y-76)/2];
const edge=[[0,107],[84,119],[176,129],[231,129],[305,116],[387,80],[473,81],[432,116],[333,153],[224,205],[229,248],[295,272],[339,299],[299,339],[188,363],[175,485],[151,524],[165,562],[225,582],[301,602],[368,638],[440,676],[502,713],[477,761],[428,828],[354,941],[0,941]];
edge.map(toLocal).forEach(([x,y],i)=>i?water.lineTo(x,y):water.moveTo(x,y));water.closePath();
const excluded=[
 [122,168,91,42],[85,332,91,41],[76,688,90,71],[168,847,115,53],[245,867,50,33],
 [212,250,30,32],[316,288,40,31],[187,505,34,30],[231,540,36,29],[283,579,28,23],[346,605,37,30],[418,635,57,32],
].map(([x,y,rx,ry])=>[x/2,(y-76)/2,rx/2,ry/2]);
// Only a south view uses the painted water raster. Keep the vector
// path for coordinate proofs without reading another district's pixels.
const m=make(needSouth?W:1,needSouth?H:1),mq=m.getContext('2d');
const mask=needSouth?track('meadowPigment',()=>{
 mq.fillStyle='white';mq.fill(water);
 mq.globalCompositeOperation='destination-out';for(const [x,y,rx,ry] of excluded){mq.beginPath();mq.ellipse(x,y,rx,ry,0,0,7);mq.fill();}
 const waterBacking=make(W,H),wp=waterBacking.getContext('2d');wp.drawImage(meadow,0,76,W*2,H*2,0,0,W,H);
 const rgbaWater=wp.getImageData(0,0,W,H).data,matte=mq.getImageData(0,0,W,H);
 for(let j=0;j<matte.data.length;j+=4){
  const r=rgbaWater[j],g=rgbaWater[j+1],b=rgbaWater[j+2];
  const pigment=Math.min(1,Math.max(0,(Math.min(g,b)-r-3)/23))*Math.min(1,Math.max(0,(b-r-4)/16));
  matte.data[j+3]=Math.round(matte.data[j+3]*pigment);
 }
 mq.putImageData(matte,0,0);return matte;
}):null;
let viewStencil=null,viewStencilBounds=null,viewScale=1,viewStencilBuilds=0;
if(meadowView){
 const D=Math.max(1,Math.round(Math.min(meadow.naturalWidth/836,meadow.naturalHeight/471)));viewScale=D;
 viewLayer=make(viewBox[2]*D,viewBox[3]*D);viewLayer.id='meadow-pool-ripples';viewLayer.setAttribute('aria-hidden','true');
 Object.assign(viewLayer.style,{left:(viewBox[0]/8.36)+'%',top:(viewBox[1]/4.71)+'%',width:(viewBox[2]/8.36)+'%',height:(viewBox[3]/4.71)+'%',pointerEvents:'none',visibility:'hidden'});
 c.before(viewLayer);viewQ=viewLayer.getContext('2d');
}
let viewPresentation=null, viewPresentations=0,poolTapLook=null,poolTapVisited=false;
let meadowCall=null,meadowCallButton=null,meadowCallWalk=false,meadowCallAccepted=0,meadowCallPaints=0;
if(meadowView&&observationDock){
 const b=meadowCallButton=document.createElement('button');b.id='meadow-call-cat';b.type='button';b.hidden=true;
 b.textContent='呼喚貓咪';b.setAttribute('aria-describedby','meadow-view-caption');
 b.setAttribute('aria-label','呼喚貓咪');

 Object.assign(b.style,{minHeight:'44px',minWidth:'120px',padding:'0 11px',border:'1px solid #ab9771',borderRadius:'7px',
  color:'#fff6df',background:'#304239',font:'inherit',pointerEvents:'auto'});
 observationDock.append(b);
 b.addEventListener('click',()=>{
  if(M!==1||moving||seating||rejoin||viewPresentation==='closed'||!viewPresentation||meadowCall)return;
  stopPoolTapLook();watchCompanion=null;poolReturn=null;
  // The player called the cat; relinquish the passive weather gaze first.
  if(rainLook)endRainLook(true);
  const route=getPath(),root=catPoint(route,catD),hero=route.at(d),origin=catD;
  const dir=Math.sign(d-catD)||1;
  let target=origin,bankBlocked=false,bankPartial=false;
  // Stay on the already walkable route, on the same side of the
  // player. Sample the dry apron before accepting a short approach.
  for(let i=4;!quiet&&i<=48;i+=4){
   const v=origin+dir*i;
   if(v<0||v>route.end||Math.sign(d-v)!==dir)break;
   const to=catPoint(route,v);
   if(!dry(to)){bankBlocked=target===origin&&Math.hypot(root[0]-hero[0],root[1]-hero[1])>=32;bankPartial=target!==origin;break;}
   if(Math.hypot(to[0]-hero[0],to[1]-hero[1])<32)break;
   target=v;
  }
  const toward=face(root,hero),first=catHeading;
  const stillFacing=target===origin&&first===toward;
  meadowCall={route,origin,target,toward,first,stillFacing,bankBlocked,bankPartial,until:districtNow()+(quiet?0:82)};
  meadowCallAccepted++;
  if(quiet){
   catHeading=toward;
   if(poolCatNotice){poolCatNotice.textContent='橘白貓留在原地看著你。';poolCatNotice.hidden=false;poolCatUntil=districtNow()+2000;}
   finishMeadowCall();
   if(toward!==first){draw();meadowCallPaints++;}
   return;
  }
  b.textContent=target===origin||first===toward?'牠聽見了':'正在轉頭';b.setAttribute('aria-disabled','true');
  if(poolCatNotice){
   poolCatNotice.textContent=bankBlocked?'岸邊走不過去，橘白貓留在原地。':target===origin?(first===toward?'橘白貓就在附近，已經看著你。':'橘白貓就在附近，轉過來看你。'):'橘白貓先看你，再沿岸邊靠過來。';
   poolCatNotice.hidden=false;poolCatUntil=districtNow()+2500;
  }
  // The status is DOM text; the first changed pose is painted by tickMeadowCall.
 });
}
function finishMeadowCall(){
 if(!meadowCall)return;
 meadowCall=null;meadowCallWalk=false;
 meadowCallButton.textContent='呼喚貓咪';meadowCallButton.removeAttribute('aria-disabled');
}
function tickMeadowCall(t,delta){
 const call=meadowCall;if(!call)return;
 if(M!==1||moving||seating||rejoin||call.route!==getPath()||document.hidden){finishMeadowCall();return;}
 if(quiet&&call.target!==catD){
  // If reduced motion is enabled while the cat is already walking to
  // the observer, keep its actual root and acknowledge from there.
  catHeading=face(catPoint(getPath(),catD),getPath().at(d));
  finishMeadowCall();
  if(poolCatNotice){poolCatNotice.textContent='橘白貓停在原地看向你。';poolCatNotice.hidden=false;poolCatUntil=t+2000;}
  draw();meadowCallPaints++;return;
 }
 if(t<call.until&&!quiet)return;
 if(!call.turned){
  const turn=(call.toward-catHeading+8)%8;
  if(turn){
   catHeading=quiet?call.toward:(catHeading+(turn>4?7:1))%8;
   draw();meadowCallPaints++;
   if(!quiet){call.until=t+76;return;}
  }
  call.turned=true;
 }
 const left=call.target-catD;
 if(Math.abs(left)<.001){
  if(!call.arrived){
   // Plant all four paws first. Use the existing full standing cel to
   // face the person rather than keep the heading of the last stride.
   call.arrived=true;call.until=t+(quiet?0:164);meadowCallWalk=false;
   catHeading=face(catPoint(getPath(),catD),getPath().at(d));
   // In-place acknowledgement keeps the stance. The cat can look
   // back to the pond without starting a new walk or changing roots.
   const pondHeading=face(catPoint(getPath(),catD),viewWater);
   if(!quiet&&!drizzle&&call.origin===call.target&&call.first===pondHeading&&catHeading!==pondHeading){
    poolTapLook={cat:catD,hero:d,from:pondHeading,to:catHeading,until:t+1280,fromCall:true};
   }
   if(poolCatNotice){poolCatNotice.textContent=call.bankBlocked?'岸邊走不過去，橘白貓留在原地。':call.bankPartial?'橘白貓走了一段，在岸邊停下來看你。':call.stillFacing?'橘白貓就在附近，已經看著你。':call.origin===call.target?'橘白貓原地看向你。':'橘白貓走到你附近，停下來看你。';poolCatUntil=t+2000;}
   if(call.origin!==call.target)meadowCallButton.textContent=call.bankPartial?'停在岸邊':'貓咪到了';
   if(!call.stillFacing){draw();meadowCallPaints++;}
   if(!quiet)return;
  }
  finishMeadowCall();return;
 }
 const route=call.route,before=catPoint(route,catD);
 const step=Math.min(Math.abs(left),delta*.22);
 if(step<.001)return;
 const next=catPoint(route,catD+Math.sign(left)*step);
 if(!dry(next)){
  catHeading=face(before,route.at(d));
  finishMeadowCall();
  if(poolCatNotice){poolCatNotice.textContent='前面走不過去，橘白貓停在岸邊看著你。';poolCatNotice.hidden=false;poolCatUntil=t+1800;}
  draw();return;
 }
 catD+=Math.sign(left)*step;catTravel+=Math.hypot(next[0]-before[0],next[1]-before[1]);
 catHeading=face(before,next);
 meadowCallWalk=!quiet;
 if(meadowCallButton.textContent!=='正在靠近'){
  meadowCallButton.textContent='正在靠近';
  if(poolCatNotice){poolCatNotice.textContent='橘白貓正沿著岸邊走過來。';poolCatUntil=t+2000;}
 }
 draw();meadowCallPaints++;
}

function presentMeadow(chosen){
 if(chosen===viewPresentation)return;
 viewPresentation=chosen;viewPresentations++;
 const row=document.querySelector('#meadow-observation-row');if(row)row.hidden=false;
 if(meadowCallButton)meadowCallButton.hidden=chosen==='closed';
 if(chosen==='closed'){if(poolCatNotice)poolCatNotice.hidden=true;viewCaption.hidden=true;viewLayer.style.visibility='hidden';return;}
 viewCaption.textContent=chosen==='ripples'?'在岸邊歇一下，看水紋慢慢散開。':
   chosen==='quiet'?'在岸邊歇一下，和貓一起看水。':observationDock?'水面靜下來了。可結束觀景，或直接點步道。':'水面靜下來了，想離開時再點步道。';
 viewLayer.style.visibility=chosen==='ripples'?'visible':'hidden';
 viewCaption.hidden=false;
}
if(observationDock&&viewSign){
 // A held Enter may generate repeated native clicks. It is one intent,
 // Don't toggle the pond route, extend a glance, or reissue a return on auto-repeat.
 observationDock.addEventListener('keydown',e=>{
  if(e.repeat&&e.key==='Enter'&&(e.target===viewSign||e.target===benchControl||e.target===signEl||e.target===meadowCallButton))e.preventDefault();
 },true);
 observationDock.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||M!==1||seating||(e.target!==viewSign&&e.target!==meadowCallButton))return;
  const approaching=e.target===viewSign&&viewSign.hasAttribute('aria-busy')&&
    isMeadowApproach();
  if(!approaching&&(moving||viewPresentation==='closed'||!viewPresentation))return;
  e.preventDefault();e.stopPropagation();
  if(!approaching||!stopMeadowApproach())clearMeadowView();
  viewSign.focus({preventScroll:true});
 });
}
function isMeadowApproach(){return moving?.action==='meadowView'||moving?.action==='oakViaFork'&&oakNext?.action==='meadowView';}
function stopMeadowApproach(){
 if(!viewSign?.hasAttribute('aria-busy')||!isMeadowApproach())return false;
 moving=null;oakNext=null;prevTap=null;clearMeadowView();draw();return true;
}
function resetMeadowSign(){
 if(!viewSign)return;
 viewSign.style.left=(viewPoint[0]/16.72)+'%';viewSign.style.top=(viewPoint[1]/9.42)+'%';
 const label=observationDock?'看池水':'看池水 ↓';
 if(viewSign.textContent!==label)viewSign.textContent=label;
 if(viewSign.hasAttribute('aria-busy'))viewSign.removeAttribute('aria-busy');
 if(viewSign.getAttribute('aria-pressed')!=='false')viewSign.setAttribute('aria-pressed','false');
}
function clearMeadowView(leaving=false){
 if(!viewLayer)return;const stand=meadowCallWalk&&!moving&&M===1,paintCount=drawTicks;finishMeadowCall();resetMeadowSign();
 watchCompanion=null;stopPoolTapLook(true);poolTapVisited=false;settlePoolCat();
 if(viewPresentation!=='closed'&&rainLook?.kind==='runoff'&&rainLook.reply&&!rainLook.reply.faced)endRainLook(true);
 presentMeadow('closed');viewSign.hidden=false;
 if(viewFrame>=0)clearMeadowRipple(viewQ);
 viewFrame=-1;viewBegin=null;
 if(stand&&drawTicks===paintCount)draw();
}
// Only the small water tile is cached; populate it when a frame is first
// requested so opening the scene and leaving before arrival cost nothing.
const meadowRippleTiles=new Map(),meadowRippleBudget=384*1024;let meadowRippleBuilds=0,meadowRippleHits=0,meadowRippleReadPixels=0,meadowScratch=null,meadowScratchBuilds=0;
function ensureMeadowViewStencil(){
 if(!viewStencil){
  const {q,scale}=nativeMaterial(meadow,viewBox);
  viewStencil=pierWaterMatte(q,scale,viewBox,b=>{viewStencilBounds=b;});viewStencilBuilds++;
 }
 return viewStencil;
}
function meadowRippleInk(q,k,fullMask=false){
 let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
 q.lineCap='round';
 const mark=(x,y,a,h)=>{l=Math.min(l,Math.floor(x-a));t=Math.min(t,Math.floor(y-h));r=Math.max(r,Math.ceil(x+a));b=Math.max(b,Math.ceil(y+h));};
 for(let j=0;j<3;j++){
  const u=(k-j*9)/35;if(u<=0||u>=1)continue;
  const strength=Math.sin(Math.PI*u)*(1-u*.5),rad=3+31*u;
  const x=31+j*5+u*5,y=30-j*5+u*1.5;
  mark(x,y,rad+2,rad*.26+3);
  q.beginPath();q.ellipse(x,y+.9,rad,1+rad*.24,-.08,.15,2.92);
  q.lineWidth=1.35;q.strokeStyle='rgba(26,64,59,'+(strength*.48)+')';q.stroke();
  const glint=q.createLinearGradient(x-rad,y,x+rad,y);
  glint.addColorStop(0,'rgba(223,241,205,'+(strength*.16)+')');
  glint.addColorStop(.38,'rgba(244,235,191,'+(strength*.75)+')');
  glint.addColorStop(.66,'rgba(214,235,213,'+(strength*.53)+')');
  glint.addColorStop(1,'rgba(216,236,211,'+(strength*.08)+')');
  // Give the near crest two broken reflections instead of a rigid continuous line.
  const rycrest=1+rad*.24;
  q.lineWidth=1.12;q.strokeStyle=glint;
  q.beginPath();q.ellipse(x,y,rad,rycrest,-.08,3.32,4.65+u*.18);q.stroke();
  q.beginPath();q.ellipse(x,y,rad,rycrest,-.08,4.95+u*.13,6.09);q.stroke();
  // A fine broken reflected shoulder fades before it reaches the bank.
  if(u>.23&&u<.79){
   const a=Math.sin(Math.PI*(u-.23)/.56)*strength;
   const shoulder=q.createLinearGradient(x-rad*.66,y,x+rad*.88,y);
   shoulder.addColorStop(0,'rgba(232,218,173,0)');
   shoulder.addColorStop(.49,'rgba(234,217,161,'+(.62*a)+')');
   shoulder.addColorStop(1,'rgba(232,218,173,0)');
   q.beginPath();q.ellipse(x+1,y+2.65,rad*.72,rycrest*.77,-.08,.36,1.46);
   q.lineWidth=1.32;q.strokeStyle=shoulder;q.stroke();
   mark(x+1,y+2.65,rad*.72+2,rycrest*.77+2);
  }
  // A few shallow amber points brighten the underside of the reflected
  // crest. The same stencil keeps them out of the stone and reeds.
  if(u>.30&&u<.72){
   const a=Math.sin(Math.PI*(u-.30)/.42)*strength,fx=x-rad*.44,fy=y+5.5;
   q.fillStyle='rgba(249,224,172,'+(.78*a)+')';
   for(let i=0;i<3;i++){q.beginPath();q.ellipse(fx+i*3.1,fy-i*.64,.95+i*.16,.46,-.1,0,Math.PI*2);q.fill();}
   mark(fx+3.1,fy-.64,6,3);
  }
  if(u>.16&&u<.87){
   const v=Math.sin(Math.PI*(u-.16)/.71)*strength;
   const a=x+3,b=y+4,rx=rad*.92,ry=rycrest*.88;
   const shade=q.createLinearGradient(a-rx,b,a+rx,b);
   shade.addColorStop(0,'rgba(29,68,57,0)');
   shade.addColorStop(.55,'rgba(28,78,65,'+(.76*v)+')');
   shade.addColorStop(1,'rgba(29,68,57,0)');
   q.strokeStyle=shade;q.lineWidth=1.55;
   q.beginPath();q.ellipse(a,b,rx,ry,-.08,.17,2.74);q.stroke();
   mark(a,b,rx+2,ry+2);
  }
  // A fine, warmer crest catches the light briefly on the open-water side only.
  const skim=Math.sin(Math.PI*u)*Math.sin(Math.PI*u);
  q.beginPath();q.ellipse(x+rad*.12,y-.17,rad*.84,rycrest*.82,-.08,3.91,4.65);
  q.lineWidth=.72;q.strokeStyle='rgba(250,232,179,'+(.77*skim)+')';q.stroke();
  // Short fragments in the reflection lag behind the crest rather than
  // tracing another full ring. Both use the same water-only stencil.
  if(u>.14&&u<.86){
   const reflected=Math.sin(Math.PI*(u-.14)/.72),rx=x-rad*.57+3,ry=y+4+u*4;
   q.strokeStyle='rgba(245,221,157,'+(.76*reflected)+')';q.lineWidth=1.25;
   for(let i=0;i<3;i++){const a=rx+i*(3.5+u),b=ry+(i%2)*1.6;
    q.beginPath();q.moveTo(a,b);q.lineTo(a+2.1+2.3*reflected,b-.55);q.stroke();}
   mark(rx+5,ry+1,10,4);
   // A second faint reflection is broken by the same water matte;
   // it travels shallower than the actual expanding crest.
   const far=rx+rad*.61,level=ry+3.4;
   // Warm light catches the water under the glint; taper each broken
   // segment at both ends rather than drawing uniform white dashes.
   q.lineWidth=1.02;
   for(let i=0;i<2;i++){const a=far+i*(4.4+u),b=level-i*1.45,len=2.8+3*reflected;
    const glow=q.createLinearGradient(a-1,b,a+len+1,b);
    glow.addColorStop(0,'rgba(203,221,191,0)');
    glow.addColorStop(.40,'rgba(239,224,177,'+(.62*reflected)+')');
    glow.addColorStop(1,'rgba(203,221,191,0)');
    q.strokeStyle=glow;q.beginPath();q.moveTo(a,b);q.lineTo(a+len,b-.3);q.stroke();}
   mark(far+6,level,8,4);
   // Two soft blue-green seams trail the crest. The native water matte
   // keeps the dim reflection off the pier and reeds.
   q.lineWidth=.95;
   for(let i=0;i<2;i++){
    const a=far+2+i*6,b=level+3-i*1.3,len=3.1+3*reflected;
    const dark=q.createLinearGradient(a-1,b,a+len+1,b);
    dark.addColorStop(0,'rgba(26,79,74,0)');
    dark.addColorStop(.53,'rgba(29,73,68,'+(.65*reflected)+')');
    dark.addColorStop(1,'rgba(26,79,74,0)');
    q.strokeStyle=dark;q.beginPath();q.moveTo(a,b);q.lineTo(a+len,b+.55);q.stroke();
   }
   mark(far+6,level+3,10,4);
   // A shallow reflected band travels behind the nearest crest and
   // scatters across the source water, without tracing another ring.
   const cx=x+rad*.12,cy=y+5.1+u*5;
   const band=q.createLinearGradient(cx-rad*.42,cy,cx+rad*.49,cy);
   band.addColorStop(0,'rgba(245,194,118,0)');
   band.addColorStop(.45,'rgba(249,215,150,'+(.40*reflected)+')');
   band.addColorStop(1,'rgba(198,231,196,0)');
   q.strokeStyle=band;q.lineWidth=1.16;
   for(const [lo,hi] of [[.18,.81],[1.03,1.61],[1.88,2.52]]){
    q.beginPath();q.ellipse(cx,cy,rad*.49,2.1+u*.95,-.12,lo,hi);q.stroke();
   }
   mark(cx,cy,rad*.49+3,6);

  }
 }
 if(l!==Infinity){
  const sheet=ensureMeadowViewStencil(),D=viewScale,W=viewBox[2],H=viewBox[3];
  const [ml,mt,mr,mb]=viewStencilBounds??[0,0,W*D,H*D];
  const left=Math.max(0,l,Math.floor(ml/D)),top=Math.max(0,t,Math.floor(mt/D));
  const w=Math.min(W,r,Math.ceil(mr/D))-left,h=Math.min(H,b,Math.ceil(mb/D))-top;
  q.globalCompositeOperation='destination-in';
  if(fullMask)q.drawImage(sheet,0,0,W,H);
  else if(w>0&&h>0)q.drawImage(sheet,left*D,top*D,w*D,h*D,left,top,w,h);
 }
 q.globalCompositeOperation='source-over';
 return [l,t,r,b];
}
let meadowScratchPrior=null,meadowScratchCleared=0,meadowRippleBytes=0;
const meadowTileBytes=t=>t.c?t.c.width*t.c.height*4:0;
function meadowRippleTile(k){
 let tile=meadowRippleTiles.get(k);
 if(tile){meadowRippleHits++;return tile;}
 const D=viewScale,W=viewLayer.width,H=viewLayer.height;
 if(!meadowScratch){meadowScratch=make(W,H).getContext('2d',{willReadFrequently:true});meadowScratchBuilds++;}
 const g=meadowScratch,full=g.canvas;
 if(meadowScratchPrior){const {x,y,c}=meadowScratchPrior;g.clearRect(x,y,c.width,c.height);meadowScratchCleared+=c.width*c.height;}
 g.save();g.scale(D,D);const [ax,ay,bx,by]=meadowRippleInk(g,k).map(v=>v*D);g.restore();let l=W,t=H,r=0,b=0;
 const [ml,mt,mr,mb]=viewStencilBounds??[0,0,W,H];
 const x0=Math.max(ml,ax),y0=Math.max(mt,ay),cw=Math.min(mr,bx)-x0,ch=Math.min(mb,by)-y0;
 if(cw>0&&ch>0){
  const data=g.getImageData(x0,y0,cw,ch).data;meadowRippleReadPixels+=cw*ch;
  // Find the first and last painted pixel per row, without processing
  // the entire interior alpha span a second time.
  for(let y=0;y<ch;y++){
   let first=0,last=cw-1,offset=y*cw*4+3;
   while(first<cw&&!data[offset+first*4])first++;
   if(first===cw)continue;
   while(last>first&&!data[offset+last*4])last--;
   l=Math.min(l,first+x0);t=Math.min(t,y+y0);r=Math.max(r,last+x0+1);b=Math.max(b,y+y0+1);
  }
 }
 if(r<=l||b<=t)tile={blank:true};
 else{const c=make(r-l,b-t);c.getContext('2d').drawImage(full,l,t,r-l,b-t,0,0,r-l,b-t);tile={c,x:l,y:t};}
 meadowScratchPrior=tile.c?tile:null;meadowRippleBuilds++;
 // A replay always starts at phase zero. Admit tiles once under the
 // fixed pixel budget; tail phases must not evict the replay prefix.
 const bytes=meadowTileBytes(tile);
 if(meadowRippleBytes+bytes<=meadowRippleBudget){
  meadowRippleTiles.set(k,tile);meadowRippleBytes+=bytes;
 }
 return tile;
}
const lastMeadowTile=new WeakMap();
function clearMeadowRipple(q){const a=lastMeadowTile.get(q);if(a?.c)q.clearRect(a.x,a.y,a.c.width,a.c.height);lastMeadowTile.delete(q);}
function drawMeadowRipple(q,tile){clearMeadowRipple(q);if(!tile.blank){q.drawImage(tile.c,tile.x,tile.y);lastMeadowTile.set(q,tile);}}
const poolCatAlpha=new WeakMap(),southHeroAlpha=new WeakMap();let southWalkingCat=null,southStandingCat=null,southRejoinCat=null,southHeroStamp=null,southWalkTapCount=0,southCatBehindHero=true;
function southHeroCovers(at){
 const h=southHeroStamp;if(!h)return false;
 const [sx,sy,w,v]=h.cel.rect,x=Math.floor((at[0]/2-h.left)/h.scale),y=Math.floor((at[1]/2-h.top)/h.scale);
 if(x<0||x>=w||y<0||y>=v)return false;
 let a=southHeroAlpha.get(h.cel);
 if(!a){const q=make(w,v).getContext('2d',{willReadFrequently:true});q.drawImage(h.sheet,sx,sy,w,v,0,0,w,v);
  const rgba=q.getImageData(0,0,w,v).data;a=Uint8Array.from({length:w*v},(_,i)=>rgba[i*4+3]);southHeroAlpha.set(h.cel,a);}
 return a[y*w+x]>=136;
}
function poolCatTap(at,report=true){
 const walk=!!moving&&southWalkingCat;
 const waiting=!moving&&viewCaption?.hidden!==false&&southStandingCat;
 const called=!moving&&meadowCall&&viewCaption?.hidden===false&&southStandingCat;
 const joining=!!rejoin&&southRejoinCat;
 if(M!==1||!poolCatNotice||(!walk&&!waiting&&!joining&&!called&&(!poolCatStamp||viewCaption?.hidden!==false||moving))||seating)return false;
 const {cel,scale,x,y}=joining||walk||waiting||called||poolCatStamp,{rect:[sx,sy,w,h],foot}=cel;
 const u=Math.floor((at[0]/2-x+foot*scale)/scale),v=Math.floor((at[1]/2-y+h*scale)/scale);
 if(u<0||v<0||u>=w||v>=h)return false;
 const [hx,hy]=getPath().at(d).map(v=>v*.5);
 if(southCatBehindHero&&Math.abs(at[0]/2-hx)<=28&&at[1]/2>=hy-65&&at[1]/2<=hy+3&&(!southHeroStamp||southHeroCovers(at)))return false;
 let patch=poolCatAlpha.get(cel);
 if(!patch){const q=make(w,h).getContext('2d',{willReadFrequently:true});q.drawImage(cat,sx,sy,w,h,0,0,w,h);
  const data=q.getImageData(0,0,w,h).data;let l=w,t=h,r=0,b=0;
  for(let y=0;y<h;y++){
   const o=y*w*4;let left=0,right=w-1;
   while(left<w&&data[o+left*4+3]<164)left++;
   if(left===w)continue;
   while(right>left&&data[o+right*4+3]<164)right--;
   l=Math.min(l,left);t=Math.min(t,y);r=Math.max(r,right+1);b=y+1;
  }
  const W=Math.max(0,r-l),H=Math.max(0,b-t),hit=new Uint8Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)hit[y*W+x]=data[((t+y)*w+l+x)*4+3];
  patch={l,t,W,H,hit};poolCatAlpha.set(cel,patch);}
 const dx=u-patch.l,dy=v-patch.t;
 if(dx<0||dy<0||dx>=patch.W||dy>=patch.H||patch.hit[dy*patch.W+dx]<164)return false;
 if(report&&called){showMeadowCalledCatNotice();return true;}
 if(report){showPoolCatNotice(!!walk,!!waiting,!!joining);if(walk)southWalkTapCount++;}return true;
}
function showMeadowCalledCatNotice(){
 arrivalTurn=null;
 poolCatUntil=districtNow()+2100;poolCatHits++;
 const call=meadowCall,planted=call&&call.origin===call.target;
 poolCatNotice.textContent=planted?(call.stillFacing?'橘白貓就在附近，已經看著你。':call.arrived?'橘白貓原地看向你。':'橘白貓聽見了，正轉過頭。'):
   call?.arrived?'橘白貓停在你身邊，抬頭看你。':!call?.turned?'橘白貓先轉向你，再沿岸邊靠過來。':'橘白貓正沿著岸邊走過來。';
 poolCatNotice.hidden=false;
}
const lowerRainCatLabel='橘白貓正看著小徑上的積水。';
const lowWetFacingLabel='橘白貓在積水旁看著你，沒有走開。';
const lowerRainTurnLabel='橘白貓從積水轉過來看你。';
const runoffCatLabel='橘白貓正在看木棧道滴進池水的雨滴。';
const runoffFacingLabel='橘白貓已經面向你，還留在木棧道旁。';
const runoffTurnLabel='橘白貓從木棧道的滴水轉過來看你。';
const recentlyDryCatLabel='雨停了，橘白貓還留在原地看水。';
const recentlyDryFacingLabel='雨停了，橘白貓還留在原地看著你。';
const recentlyDryPathLabel='雨停了，橘白貓還看著小徑上的積水。';
function showPoolCatNotice(walk=false,waiting=false,joining=false){
 if(!walk&&!joining){arrivalTurn=null;if(watchCompanion){poolReturn=null;watchCompanion=null;}} // a confirmed touch supersedes an uncompleted optional gaze
 const now=districtNow();
 if(quiet&&!walk&&!waiting&&!joining&&viewPresentation!=='closed'&&!poolCatNotice.hidden&&
    poolCatNotice.textContent==='橘白貓停在原地看向你。'&&catHeading===face(catPoint(getPath(),catD),getPath().at(d))){
  poolCatHits++;return;
 }
 poolCatUntil=now+2400;poolCatHits++;
 let label=joining?'橘白貓正走回步道。':walk?'橘白貓沿著步道跟上。':waiting?'橘白貓停在步道旁等你。':'橘白貓在池畔陪你看水。';
 if(quiet&&(southRain&&drizzle||waiting&&viewPresentation==='closed'||viewPresentation==='still'||viewPresentation==='quiet'||viewPresentation==='ripples')&&!walk&&!joining&&!seating){
  const a=catPoint(getPath(),catD),b=getPath().at(d);
  if(catHeading===face(a,b)&&Math.hypot(a[0]-b[0],a[1]-b[1])<=180){
   poolCatNotice.textContent=waiting&&viewPresentation==='closed'?'橘白貓在步道旁看著你。':'橘白貓已經面向你，還留在原地。';poolCatNotice.hidden=false;return;
  }
 }
 if(!walk&&!joining&&!quiet&&!drizzle&&dryCatAt!==null&&['runoff','lowWet'].includes(rainLook?.kind)&&rainLook.station===catD&&catHeading===rainLook.aim){
  const a=catPoint(getPath(),catD),b=getPath().at(d),watchingPlayer=catHeading===face(a,b)&&Math.hypot(a[0]-b[0],a[1]-b[1])<=180;
  poolCatNotice.textContent=watchingPlayer?recentlyDryFacingLabel:rainLook.kind==='lowWet'?recentlyDryPathLabel:recentlyDryCatLabel;poolCatNotice.hidden=false;poolCatUntil=Math.min(now+720,dryCatAt);return;
 }
 if(waiting&&!walk&&!joining&&!quiet&&!drizzle&&southRoute===oakRoad&&oakCatLook?.ack&&oakCatLook.station===catD&&
    catHeading===oakCatLook.goal&&['橘白貓從樹下的光轉過來看你。','橘白貓已經看著你，仍待在樹下。'].includes(poolCatNotice.textContent)){
  poolCatNotice.hidden=false;poolCatUntil=oakCatLook.returnAt;return;
 }
 if(waiting&&!walk&&!joining&&!quiet&&!drizzle&&southRoute===oakRoad&&oakCatLook?.returnAt!==undefined&&oakCatLook.station===catD&&
    catHeading===oakCatLook.goal&&!oakCatLook.ack){
  const to=face(catPoint(getPath(),catD),getPath().at(d));
  if(to!==catHeading){
   oakCatLook.ack=true;oakCatLook.goal=to;oakCatLook.scanAt=0;
   oakCatLook.returnAt=Math.min(oakCatLook.returnAt,now+670);
   catHeading=to;label='橘白貓從樹下的光轉過來看你。';draw();
  }else{
   oakCatLook.ack=true;oakCatLook.scanAt=0;
   oakCatLook.returnAt=Math.min(oakCatLook.returnAt,now+780);
   label='橘白貓已經看著你，仍待在樹下。';
  }
 }
 // A direct tap on nearby fur takes over a discretionary butterfly gaze.
 // Keep the original direction to return to after the short response.
 if(waiting&&!walk&&!joining&&!quiet&&!drizzle&&!seating&&!poolTapLook&&!oakCatLook&&!poolReturn&&!watchCompanion&&flResume){
  const a=catPoint(getPath(),catD),b=getPath().at(d),aim=face(a,b);
  if(Math.hypot(a[0]-b[0],a[1]-b[1])<=200){
   const from=flResume.heading;flResume=null;
   label='橘白貓離開蝴蝶的方向，轉過頭看你。';
   poolTapLook={cat:catD,hero:d,from,to:aim,until:now+1350,start:now,notice:label,butterfly:true,current:catHeading,next:now+80};

  }
 }
 if(waiting&&!walk&&!joining&&!quiet&&!drizzle&&!seating&&poolTapLook?.notice&&
    poolTapLook.cat===catD&&poolTapLook.hero===d&&(catHeading===poolTapLook.to||poolTapLook.butterfly&&catHeading===poolTapLook.current)){
  // An intentional second tap keeps the acknowledgement briefly, without restarting the pose.
  poolTapLook.until=Math.min(poolTapLook.start+2600,Math.max(poolTapLook.until,now+950));
  label=poolTapLook.notice;
 }
 if(waiting&&!walk&&!joining&&!quiet&&!drizzle&&!seating&&!poolTapLook&&!oakCatLook&&!flResume&&!poolReturn&&!watchCompanion){
  const a=catPoint(getPath(),catD),b=getPath().at(d),aim=face(a,b);
  if(aim!==catHeading&&Math.hypot(a[0]-b[0],a[1]-b[1])<=200){
   label='橘白貓停在步道旁，轉過頭看你。';
   poolTapLook={cat:catD,hero:d,from:catHeading,to:aim,until:now+1350,start:now,notice:label};
   catHeading=aim;draw();
  }
 }
 if(!walk&&!joining&&drizzle&&rainLook?.kind==='lowWet'&&rainLook.station===catD&&rainLook.aim===catHeading){
  label=lowerRainCatLabel;
  const [x,y]=catPoint(getPath(),catD),[hx,hy]=getPath().at(d),look=rainLook;
  const toward=face([x,y],[hx,hy]);
  if(!quiet&&!look.reply&&toward!==catHeading&&Math.hypot(hx-x,hy-y)<=180){
   look.reply={toward,at:now+76};look.tapped=true;look.end=Math.max(look.end,sceneClock(now)-rainOrigin+1290);
  }else if(look.reply?.faced)label=lowerRainTurnLabel;
  else if(!quiet&&toward===catHeading&&Math.hypot(hx-x,hy-y)<=180){look.tapped=true;label=lowWetFacingLabel;}
 }else if(!walk&&!joining&&drizzle&&rainLook?.kind==='runoff'&&
    rainLook.station===catD&&rainLook.aim===catHeading){
  label=runoffCatLabel;
  const [x,y]=catPoint(getPath(),catD),[hx,hy]=getPath().at(d),look=rainLook,toward=face([x,y],[hx,hy]);
  if(!quiet&&!look.reply&&toward!==catHeading&&Math.hypot(hx-x,hy-y)<=180){
   look.reply={toward,at:now+76};look.tapped=true;look.end=Math.max(look.end,sceneClock(now)-rainOrigin+1290);
  }else if(look.reply?.faced)label=runoffTurnLabel;
  else if(!quiet&&toward===catHeading&&Math.hypot(hx-x,hy-y)<=180){
   look.tapped=true;label=runoffFacingLabel;
  }
  else if(!look.tapped){look.tapped=true;look.end=Math.max(look.end+600,sceneClock(now)-rainOrigin+1100);}
 }else if(!walk&&!joining&&drizzle&&rainLook?.kind!=='runoff'&&
    rainLook?.station===catD&&rainLook.aim===catHeading){
  label='橘白貓停在岸上，朝雨落的地方看。';
  if(!quiet&&!rainLook.tapped){rainLook.tapped=true;rainLook.end=Math.max(rainLook.end,sceneClock(now)-rainOrigin+920);}
 }
 if(!walk&&!waiting&&!joining&&!quiet&&!drizzle&&viewPresentation==='still'&&poolTapLook?.atStill&&
    poolTapLook.cat===catD&&poolTapLook.hero===d&&poolTapLook.current===catHeading){
  if(poolTapLook.returning){
   poolTapLook.returning=false;poolTapLook.to=face(catPoint(getPath(),catD),getPath().at(d));
   poolTapLook.next=now+80;poolTapLook.until=now+1450;
  }
  label=poolTapLook.notice;poolCatUntil=poolTapLook.until;
 }else if(!walk&&!waiting&&!joining&&!quiet&&!drizzle&&viewPresentation==='still'&&!poolTapVisited){
  poolTapVisited=true;
  const toward=face(catPoint(getPath(),catD),getPath().at(d));
  if(toward!==catHeading){
   label='橘白貓從水面轉過來看你。';
   poolTapLook={cat:catD,hero:d,from:catHeading,to:toward,current:catHeading,next:now+90,until:now+2720,atStill:true,notice:label};
   poolCatUntil=poolTapLook.until;
  }else label='橘白貓已經看著你，仍留在池邊。';
 }else if(!walk&&!waiting&&!joining&&!quiet&&!drizzle&&viewPresentation==='still'&&poolTapVisited&&!poolTapLook&&
    catHeading===face(catPoint(getPath(),catD),getPath().at(d))){
  label='橘白貓已經看著你，仍留在池邊。';
 }
 poolCatNotice.textContent=label;poolCatNotice.hidden=false;
}
function stopPoolTapLook(keepCurrent=false){
 const look=poolTapLook;poolTapLook=null;
 // A motion preference change cancels a discretionary turn without
 // spending the next interaction once optional motion is enabled again.
 if(keepCurrent&&look?.atStill)poolTapVisited=false;
 if(look&&M===1&&!moving&&!seating&&catD===look.cat&&d===look.hero&&(catHeading===look.to||(look.butterfly||look.atStill)&&catHeading===look.current)){
  if(!keepCurrent)catHeading=look.from;
  if((look.fromCall&&poolCatNotice?.textContent==='橘白貓原地看向你。')||
     (look.notice&&poolCatNotice?.textContent===look.notice)){
   poolCatNotice.hidden=true;poolCatUntil=0;
  }
  draw();
 }
}
function settlePoolCat(){
 const r=poolReturn;poolReturn=null;
 if(!r||M!==1||moving||seating||catD!==r.cat||catHeading!==r.look)return;
 catHeading=r.from;poolSettles++;draw();
}
function tickMeadowView(t){
 if(poolTapLook&&(moving||M!==1||quiet||drizzle||catD!==poolTapLook.cat||d!==poolTapLook.hero||seating))stopPoolTapLook(quiet);
 if(poolTapLook&&t>=poolTapLook.until){
  const look=poolTapLook;
  if(look.atStill&&!look.returning&&look.current===catHeading&&catHeading!==look.from){
   look.returning=true;look.to=look.from;look.next=t+120;look.until=t+585;
   if(poolCatNotice?.textContent===look.notice){poolCatNotice.hidden=true;poolCatUntil=0;}
  }else stopPoolTapLook();
 }
 const g=poolTapLook;
 if((g?.butterfly||g?.atStill)&&g.current===catHeading&&catHeading!==g.to&&t>=g.next){
  const gap=(g.to-catHeading+8)%8;
  g.current=catHeading=(catHeading+(gap<=4?1:7))%8;
  g.next=t+80;draw();if(g.returning&&catHeading===g.to){poolTapLook=null;if(g.atStill)poolTapVisited=false;}
 }
 if(poolCatNotice&&!poolCatNotice.hidden&&t>=poolCatUntil)poolCatNotice.hidden=true;
 if(watchCompanion){
  if(M!==1||moving||viewCaption.hidden||catD!==watchCompanion.cat||seating)watchCompanion=null;
  else if(quiet)watchCompanion=null;
  else if(viewFrame>=7&&t>=(watchCompanion.next??0)){
   const aim=watchCompanion;
   if(aim.current!==undefined&&aim.current!==catHeading)watchCompanion=null;
   else if(aim.head===catHeading)watchCompanion=null;
   else {
    const first=aim.current===undefined,from=catHeading,gap=(aim.head-from+8)%8;
    aim.current=catHeading=(from+(gap<=4?1:7))%8;aim.next=t+95;
    if(first){poolReturn={cat:catD,from,look:catHeading};lastPoolLook=storyStamp("poolLook",t);viewTurns++;}
    else if(poolReturn?.cat===catD)poolReturn.look=catHeading;
    if(catHeading===aim.head)watchCompanion=null;
    draw();
   }
  }
 }
 if(viewBegin===null)return;
 if(M!==1||moving){clearMeadowView();return;}
 presentMeadow(quiet?'quiet':'ripples');
 if(quiet)return;
 const k=Math.floor((sceneClock(t)-viewBegin)/58);
 if(k>=38&&poolReturn)settlePoolCat();
 if(k>=55){clearMeadowRipple(viewQ);presentMeadow('still');viewFrame=-1;viewBegin=null;return;}
 if(k===viewFrame)return;
 viewFrame=k;viewPaints++;
 drawMeadowRipple(viewQ,meadowRippleTile(k));
}
window.meadowPoolProof=()=>({k:viewFrame,paints:viewPaints,views:viewArrivals,turns:viewTurns,settles:poolSettles,catHeading,hero:getPath().at(d),cat:catPoint(getPath(),catD),visible:viewLayer?.style.visibility==='visible',mask:[...viewBox],quiet,presentation:viewPresentation,presentations:viewPresentations});

const cutouts=excluded, field=(phase,dest=make(W,H),pier=true)=>{
 const q=dest.getContext('2d');q.clearRect(0,0,W,H);
 for(let i=0;i<361;i++){
  const y=4+(i*73%423),x=4+(i*113%291),v=y/H,w=(1.4+(i*59%22))*Math.max(.43,.43+v*.73);
  const a=(.5+.5*Math.sin(phase+i*1.47+v*4.7))**2,sway=3.8*Math.sin(phase+i*.49+y*.03);
  const fade=Math.min(1,Math.max(0,(w-1)/3)),warm=i%9<2,shade=i%9===5;
  q.strokeStyle='rgba('+(shade?'8,45,53':warm?'249,214,113':'160,225,221')+','+(a*fade*(shade?.25:warm?.58:.5))+')';
  q.lineWidth=.6+v*.72+(i%4)*.14;
  q.beginPath();q.moveTo(x+sway,y);q.quadraticCurveTo(x+sway+w*.57,y-.8-v,x+sway+w,y+.35);q.stroke();
 }

 // Wake from water meeting the two actually submerged timber supports.
 // Each broken arc grows and fades with the existing cached water phase.
 if(pier) for(const [wx,wy,offset] of (pierOn?[[278,583,.49],[184,552,.11]]:[[278,583,.49]])){
  const [x,y]=toLocal([wx,wy]);
  for(let k=0;k<2;k++){
   const u=((phase/(Math.PI*2)+offset+k*.41)%1+1)%1;
   const r=3+u*23,a=Math.sin(Math.PI*u)**1.7*(1-u*.54);
   q.beginPath();q.ellipse(x-.8-u*.6,y+u*2.2,r,1.6+r*.23,-.05,.02,Math.PI*.94);q.lineWidth=.75;
   q.strokeStyle='rgba(137,193,189,'+a*.49+')';q.stroke();
   q.beginPath();q.ellipse(x-.6,y+.65+u*2.2,r+1.3,2+r*.24,-.05,.05,Math.PI*.82);q.lineWidth=.64;
   q.strokeStyle='rgba(9,50,57,'+a*.31+')';q.stroke();
  }
 }
 q.globalCompositeOperation='destination-in';q.drawImage(m,0,0);q.globalCompositeOperation='source-over';return dest;
};
const N=20,phases=Array.from({length:N},(_,i)=>i*Math.PI*2/N),cacheWater=track('meadowWater',()=>needSouth?phases.map(x=>field(x)):[]),raw=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
const westMatte=track('ravineMatte',()=>needWest?buildWestMatte():null);
const {solid,westMask,preciseMask,pix,outmask}=westMatte??{};
window.westMatteProof=()=>({constructed:!!westMatte,pixels:westMatte?.pix.length??0,ms:initTimes.ravineMatte});
function buildWestMatte(){
const solid=placed(wholeBridge), westMask=C1();
function C1(){const p=make(416,234).getContext('2d'), ph=new Path2D();
 [[142,71],[172,70],[164,92],[177,108],[189,120],[192,143],[205,163],[218,181],[222,216],[210,218],[124,218],[121,207],[120,180],[126,161],[124,143],[125,117],[119,95],[128,82]].forEach(([x,y],i)=>i?ph.lineTo(x,y):ph.moveTo(x,y));ph.closePath();p.fillStyle="#fff";p.fill(ph);
 p.globalCompositeOperation='destination-out';p.drawImage(solid,0,0);
 // Keep painted lily pads separate from moving water highlights.
 for(const [x,y,w,h] of [[151,173,20,13],[166,209,18,11],[145,211,15,10],[144,83,12,6]]){p.beginPath();p.ellipse(x,y,w,h,0,0,7);p.fill();}
 return p.canvas;
}

// Peel only clearly warm land silhouettes at the edge of the water matte.
// Treat yellow reflections in the interior as water, not as vegetation.
const preciseMask=make(416,234),pm=preciseMask.getContext('2d'),maskData=raw(westMask),color=make(416,234);
color.getContext('2d').drawImage(west,0,0,416,234);
const pix=raw(color),outmask=new ImageData(Uint8ClampedArray.from(maskData),416,234);
const edgeColor=(r,g,b)=>Math.min(r-b-11,g-b-19);
const nearOffsets=new Int32Array(32);
for(let k=1;k<=4;k++)nearOffsets.set([k,-k,416*k,-416*k,417*k,415*k,-415*k,-417*k].map(i=>i*4),(k-1)*8);
const edgeFade=[0,1,.9,.75,.48];
for(let y=4;y<230;y++)for(let x=4;x<412;x++){
 const i=(y*416+x)*4;if(!maskData[i+3])continue;
 let distance=5;
 for(let k=1;k<=4;k++){
  for(let j=0;j<8;j++)if(maskData[i+nearOffsets[(k-1)*8+j]+3]<96){distance=k;break;}
  if(distance===k)break;
 }
 const warm=edgeColor(pix[i],pix[i+1],pix[i+2]);
 if(distance>4||warm<=0)continue;
 const protection=Math.max(0,Math.min(1,warm/24))*edgeFade[distance];
 outmask.data[i+3]=Math.round(maskData[i+3]*(1-protection));
}
pm.putImageData(outmask,0,0);

return {solid,westMask,preciseMask,pix,outmask};
}
const eastCreekLip=new Path2D();
[[190,116],[196,116],[198,119],[197,122],[194,123],[190,122]].forEach(([x,y],i)=>i?eastCreekLip.lineTo(x,y):eastCreekLip.moveTo(x,y));eastCreekLip.closePath();
const hitMat=needWest?make(416,234).getContext('2d'):null;
// Reuse the already decoded water matte. The exact deck alpha is
// checked first so finger targets on the bridge remain walkable.
function creekWater([x,y]){
 if(!westMatte||x<0||y<0||x>=416||y>=234||alpha(x,y)>100)return false;
 const index=(Math.floor(y)*416+Math.floor(x))*4+3;
 return outmask.data[index]>=200||hitMat.isPointInPath(eastCreekLip,x,y);
}
const oldBankPass=([x,y])=>x<=109||x>=190||alpha(x,y)>100;
window.probeCreekPicks=()=>{
 if(!westMatte)return {candidates:[],dry:0,deck:0,routeWater:0};
 const candidates=[];let routeWater=0,dry=0,deck=0;
 for(let y=102;y<=154;y++)for(let x=96;x<=221;x++){
  const wp=[x+.5,y+.5],near=project(paths[2].pts,toWorld(wp));
  if(near.error<36&&oldBankPass(wp)&&creekWater(wp))candidates.push({wp,near:near.error,p:Array.from(pix.slice((y*416+x)*4,(y*416+x)*4+3))});
  if(near.error<36&&oldBankPass(wp)&&!creekWater(wp)){if(alpha(...wp)>100)deck++;else dry++;}
 }
 for(let i=0;i<paths[2].end;i+=1)routeWater+=Number(creekWater(toWest(paths[2].at(i))));
 candidates.sort((a,b)=>a.near-b.near);
 return {candidates,dry,deck,routeWater};
};
const bridgeReflection=Object.create(null);
const reflect=(q,i,mode=soft?'soft':'new')=>{
 const key=mode+':'+i;let rows=bridgeReflection[key];
 if(!rows){
  const t=(i+(mode==='new'?3:0))*2*Math.PI/14;
  rows=bridgeReflection[key]=Array.from({length:28},(_,j)=>[
   133-Math.floor(j*.83),136+j,1.7*Math.sin(t+j*.49)+.5*Math.sin(2*t+j*.18),
   mode==='soft'?(.44*(1-j/32)**1.6)*(.43+.57*(.5+.5*Math.sin(t*.97+j*1.34))**2):(.69*(1-j/32)**1.72)*(.35+.65*(.5+.5*Math.sin(t+j*1.34))**2)
  ]);
 }
 q.save();
 for(const [srcY,dy,sway,gain] of rows){q.globalAlpha=gain;q.drawImage(solid,115,srcY,83,1,116+sway,dy,82,1.15);}
 q.restore();
};
// A local occlusion pocket under the stone arch. Masked separately from
// reflections, it never repaints the bridge, its banks or the path.
const archShadeRect=[114,124,88,25];
function archShadeStamp(){
 const [x,y,w,h]=archShadeRect,c=make(w,h),q=c.getContext('2d');
 q.translate(-x,-y);
 // Strongest at the two masonry supports, with softer shade in the opening.
 for(const [x,y,w,h,a] of [[151,131,36,8,.17],[119,132,14,7,.46],[185,135,16,8,.45],[156,126,26,4,.30]]){
  q.save();q.translate(x,y);q.scale(w,h);
  const ink=q.createRadialGradient(0,0,0,0,0,1);
  ink.addColorStop(0,'rgba(15,37,33,'+a+')');ink.addColorStop(.55,'rgba(19,40,37,'+(a*.5)+')');ink.addColorStop(1,'rgba(19,40,37,0)');
  q.fillStyle=ink;q.fillRect(-1,-1,2,2);q.restore();
 }
 q.globalCompositeOperation='destination-in';q.drawImage(preciseMask,0,0);
 return c;
}
const archShade=needWest?archShadeStamp():null;
// Downstream ribbons divide around the rooted water plants. Screen-space
// anchors are from this scene's native plan; the water matte excludes land.
function paintWestEddies(q,i){
 const phase=i/14;
 for(const [x,y,rx,ry,offset] of [[151,162,13,8,0],[174,182,15,11,.38],[150,205,13,9,.71]]){
  for(let ring=0;ring<3;ring++){
   const t=(phase+ring/3+offset)%1, a=.49*Math.sin(Math.PI*t)**2;
   const v=y+ry*(.25+t);
   q.beginPath();q.moveTo(x-rx*(.4+t*.3),v-ry*.52);
   q.bezierCurveTo(x-rx*.82,v+ry*.22,x+rx*.20,v+ry*.50,x+rx*(.40+t*.4),v+ry*.31);
   q.lineWidth=.62;q.strokeStyle='rgba(193,226,192,'+a+')';q.stroke();
  }
 }
}
function makeArchCurrentPath(){
 const p=new Path2D();p.moveTo(-1,-.33);p.bezierCurveTo(-.50,-.8,.27,-.28,.76,.38);
 p.moveTo(-.75,-.16);p.bezierCurveTo(-.28,-.39,.18,.12,.54,.55);
 return p;
}
const archCurrentPath=needWest?makeArchCurrentPath():null;
function paintArchCurrent(q,index,fresh=false){
 if(!archCurrentPath)return;
 const p=fresh?makeArchCurrentPath():archCurrentPath;
 q.save();
 for(let j=0;j<7;j++){
  const u=(index/14+j*.238)%1,k=j%2?-1:1;
  const x=157+k*(5+23*u)+5*u*u,y=127+j%3*2+29*u;
  const strength=Math.sin(Math.PI*u)**2;
  q.save();q.translate(x,y);q.rotate((j%2?1.68:.99)+(j%3-1)*.28);q.scale(3.7+4.9*u,2+1.1*u);
  q.strokeStyle=j%3===0?'#f5dc9d':'#a9e2d1';q.globalAlpha=.40*strength;q.lineCap='round';q.lineWidth=.22;
  q.stroke(p);q.restore();
 }
 q.restore();
}
const westField=(i,refined=true,reflected=!noReflect)=>{


 const c=make(416,234),q=c.getContext('2d');
 if(reflected)reflect(q,i,typeof reflected==='string'?reflected:undefined);
 for(let j=0;j<97;j++){
  const u=(i/14+j*.173)%1, lower=(j*29)%135>=65;
  const drift=Math.sin((i/14)*2*Math.PI+j*.73),front=downstream&&lower?(j*29)%135+(u-.5)*16:((i/14)*18+j*29)%135,y=80+front;
  const x=119+((j*37)%96)+(y>153?6:0),w=2+(j*71)%17;
  const light=downstream&&lower?Math.sin(Math.PI*u)**2*.43:Math.pow(.5+.5*drift,2)*.38;
  q.strokeStyle=j%6===0?'rgba(252,228,149,'+light+')':'rgba(182,228,230,'+light+')';q.lineWidth=j%2?1:.7;
  q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+w*.49,y-1.3,x+w,y);q.stroke();
 }
 if(window.__districtRequest?.id==='west'){
  paintWestEddies(q,i);paintArchCurrent(q,i);
  for(let lane=0;lane<4;lane++){
   const u=(i/14+lane*.23)%1;
   // Converge toward the arch instead of floating parallel bars.
   const x=157+((lane-1.5)*7)*(1-.60*u)+1.5*Math.sin(u*Math.PI),y=77+u*17;
   const w=4+(1-u)*5,lum=Math.sin(Math.PI*u)**2;
   q.strokeStyle='rgba(205,226,174,'+(.29*lum)+')';
   q.lineWidth=.71;q.lineCap='round';q.beginPath();q.moveTo(x-w/2,y-.7);
   q.bezierCurveTo(x-w*.26,y-.6,x+w*.23,y+1.2,x+w/2,y+1.65);q.stroke();
   q.strokeStyle='rgba(218,236,194,'+(.23*lum)+')';q.lineWidth=.62;q.beginPath();q.moveTo(x-1.2,y+.1);q.lineTo(x+.9,y+.55);q.stroke();
  }
  // The stone opening narrows the flow, then the streaks widen downstream.
  // The same water matte keeps them off the arch and masonry.
  for(let lane=0;lane<3;lane++){
   const u=(i/14+lane*.29)%1,x=141+lane*9+u*(lane-1)*2,y=130+u*27+lane*2,span=6+u*11;
   const a=.39*Math.sin(Math.PI*u)**2;
   q.lineCap='round';q.lineWidth=.72;q.strokeStyle='rgba(175,220,202,'+a+')';
   q.beginPath();q.moveTo(x-span/2,y);q.bezierCurveTo(x-1,y+1.4,x+1,y-.55,x+span/2,y+.55);q.stroke();
  }
 }
 q.globalCompositeOperation='destination-in';q.drawImage(refined?preciseMask:westMask,0,0);
 if(archShade){q.globalCompositeOperation='source-over';q.drawImage(archShade,...archShadeRect.slice(0,2));}return c;
};
const westPhase=track('ravineWater',()=>needWest?Array.from({length:14},(_,i)=>westField(i)):[]);

const westBox=[230,141,224,303], creek=document.querySelector('#creek'),cg=creek.getContext('2d');
const deferredAudit=!!window.__districtRequest?.deferCropAudit;
const creekStats={area:0,old:0,delta:deferredAudit?null:0,sequences:[]};
function baseCompare(full,trimmed,x,y){
 const test=make(full.width,full.height);test.getContext('2d').drawImage(trimmed,x,y);
 // Compare displayed composite, not unpremultiplied transparent RGB.
 const merged=base=>{const q=make(full.width,full.height).getContext('2d');q.drawImage(getBase(2),-westBox[0],-westBox[1]);q.drawImage(base,0,0);return raw(q.canvas);};
 const a=merged(full),b=merged(test);let diff=0;for(let n=0;n<a.length;n++)diff+=a[n]!==b[n];return diff;
}
const creekFrames=track('ravineCrop',()=>westPhase.map(v=>{
 const k=make(westBox[2],westBox[3]),z=k.getContext('2d');z.drawImage(v,-westBox[0],-westBox[1],836,471);
 const bytes=raw(k);let x0=k.width,y0=k.height,x1=-1,y1=-1;
 // The first and last nontransparent pixel delimit each row;
 // the fully transparent interior need not be scanned twice.
 for(let y=0;y<k.height;y++){
  const offset=y*k.width*4;let l=0,r=k.width-1;
  while(l<k.width&&!bytes[offset+l*4+3])l++;
  if(l===k.width)continue;
  while(r>l&&!bytes[offset+r*4+3])r--;
  x0=Math.min(x0,l);x1=Math.max(x1,r);y0=Math.min(y0,y);y1=y;
 }
 if(x1<0)throw Error('empty water phase');
 const w=x1-x0+1,h=y1-y0+1,c=make(w,h);c.getContext('2d').drawImage(k,x0,y0,w,h,0,0,w,h);
 if(!deferredAudit)creekStats.delta+=baseCompare(k,c,x0,y0);
 creekStats.area+=w*h;creekStats.old+=k.width*k.height;creekStats.sequences.push([x0,y0,w,h]);
 return cropOn?{c,x:x0,y:y0}:{c:k,x:0,y:0};
}));
function placeCreek(q,i,x=0,y=0){const f=creekFrames[i];q.drawImage(f.c,x+f.x,y+f.y);}
window.creekStats=()=>creekStats;
window.auditWestCrop=()=>westPhase.map((v,i)=>{
 const k=make(...westBox.slice(2));k.getContext('2d').drawImage(v,-westBox[0],-westBox[1],836,471);
 const f=creekFrames[i];return baseCompare(k,f.c,f.x,f.y);
});

let westUpdates=0,westIdle=0,creekIndex=-1,creekKey=-1;
const creekSamples=[];
const DIAGNOSTIC_LIMIT=256,DIAGNOSTIC_BATCH=64;
function rememberLayerSample(samples,value){
 if(samples.length>=DIAGNOSTIC_LIMIT)samples.splice(0,DIAGNOSTIC_BATCH);
 samples.push(value);
}
function paintCreekDirect(q,i,u,clear=true){
 if(clear)q.clearRect(0,0,...westBox.slice(2));
 if(u===0){placeCreek(q,i);return;}
 q.save();
 q.globalAlpha=1-u;placeCreek(q,i);
 q.globalCompositeOperation='lighter';q.globalAlpha=u;placeCreek(q,(i+1)%creekFrames.length);
 q.restore();
}
const westBlends=new Map();let westBlendHits=0,westBlendBuilds=0,westBlendBytes=0;
const westPhaseBounds=creekFrames.map((a,i)=>{
 const b=creekFrames[(i+1)%creekFrames.length],ar=a.x+a.c.width,ab=a.y+a.c.height;
 return [[a.x,a.y,ar,ab],[Math.min(a.x,b.x),Math.min(a.y,b.y),Math.max(ar,b.x+b.c.width),Math.max(ab,b.y+b.c.height)]];
});
let liveCreekRect=null,liveCreekClear=0;
function paintCreek(q,i,u){
 const rect=westPhaseBounds[i][u?1:0];
 const clear=q===cg&&window.__districtRequest;
 if(clear){
  if(liveCreekRect){const [x,y,right,bottom]=liveCreekRect,w=right-x,h=bottom-y;
   q.clearRect(x,y,w,h);liveCreekClear+=w*h;
  }
  liveCreekRect=rect;
 }
 if(!u||!westSmooth||!window.__districtRequest)return paintCreekDirect(q,i,u,!clear);
 const key=i*3+Math.round(u*3);
 let tile=westBlends.get(key);
 if(!tile){
  const [x,y,r,b]=rect,w=r-x,h=b-y;
  if(w*h*4+westBlendBytes>4*1024*1024)return paintCreekDirect(q,i,u,!clear);
  const v=make(w,h),draw=v.getContext('2d');draw.globalAlpha=1-u;placeCreek(draw,i,-x,-y);
  draw.globalCompositeOperation='lighter';draw.globalAlpha=u;placeCreek(draw,(i+1)%creekFrames.length,-x,-y);
  tile={x,y,v};westBlends.set(key,tile);westBlendBuilds++;westBlendBytes+=w*h*4;
 }else westBlendHits++;
 if(!clear)q.clearRect(0,0,...westBox.slice(2));q.drawImage(tile.v,tile.x,tile.y);
}
window.westBlendProof=()=>({hits:westBlendHits,tiles:westBlendBuilds,bytes:westBlendBytes});
window.creekTransition=()=>{
 const rects=creekFrames.map(({c,x,y})=>[x,y,c.width,c.height]);
 const proof=[];
 const f=(phase,step,sm)=>{const p=make(...westBox.slice(2)),q=p.getContext('2d');paintCreek(q,step===3?(phase+1)%14:phase,sm&&step<3?step/3:0);
 const a=make(836,471),aQ=a.getContext('2d');aQ.drawImage(getBase(2),0,0);aQ.drawImage(p,...westBox.slice(0,2));return a;};
 const change=(a,b)=>{const x=raw(a),y=raw(b);let total=0,n=0,outside=0;for(let z=0;z<x.length;z+=4){const d=Math.abs(x[z]-y[z])+Math.abs(x[z+1]-y[z+1])+Math.abs(x[z+2]-y[z+2]);if(d){total+=d;n++;const X=z/4%836,Y=Math.floor(z/4/836);if(X<230||X>=454||Y<141||Y>=444)outside++;}}return {total,n,outside};};
 let chosen=0;
 for(let i=0;i<14;i++){
  const old=[0,1,2,3].map(k=>f(i,k,false)),cur=[0,1,2,3].map(k=>f(i,k,true));
  const prior=old.slice(1).map((a,j)=>change(a,old[j])),steps=cur.slice(1).map((a,j)=>change(a,cur[j]));
  const ends=[change(old[0],cur[0]),change(old[3],cur[3])];proof.push({i,prior,steps,ends});
  if(prior[2].total>proof[chosen].prior[2].total)chosen=i;
 }
 return {proof,chosen,shots:[f(chosen,0,false),f(chosen,1,true),f(chosen,2,true),f(chosen,3,false)].map(c=>c.toDataURL())};
};

const motionPreference=matchMedia('(prefers-reduced-motion: reduce)'), motionFlips=[];
let quiet=motionPreference.matches,visualTime=0,visualOffset=0,needsResume=false;
const resumeLog=[],resumeShots={};let awaitingResume=false;
function sceneClock(t){
 if(oldClock)return t;
 if(quiet)return visualTime;
 if(needsResume){visualOffset=t-visualTime;needsResume=false;}
 visualTime=t-visualOffset;
 return visualTime;
}
motionPreference.addEventListener('change',e=>{quiet=e.matches;
 if(!quiet){needsResume=true;awaitingResume=true;}
 else settleWeatherTransitions();
 motionFlips.push({at:performance.now(),quiet,M,phaseId,creekIndex});});
const bgLayer=document.querySelector('#bg'), bl=bgLayer.getContext('2d'), waterEl=document.querySelector('#water'), wg=waterEl.getContext('2d');
// One soft reflection under the water-side lip of the platform. Use
// the same proven colour-and-shape water matte; foliage and wood stay out.
const pierShadowBox=[62,190,71,82];
let pierShadow=null,pierPaintBox=pierShadowBox,pierBackingScale=1,pierBuilds=0;
function pierWaterMatte(src,scale,box=pierShadowBox,bounds=null){
 const [x,y,w,h]=box,W=w*scale,H=h*scale;
 const clip=make(W,H).getContext('2d',{willReadFrequently:true});
 clip.scale(scale,scale);clip.translate(-x,38-y);clip.fillStyle='white';clip.fill(water);
 clip.globalCompositeOperation='destination-out';for(const [cx,cy,rx,ry] of excluded){clip.beginPath();clip.ellipse(cx,cy,rx,ry,0,0,7);clip.fill();}
 const alpha=clip.getImageData(0,0,W,H),data=src.getImageData(0,0,W,H).data;
 for(let i=0;i<data.length;i+=4){const r=data[i],g=data[i+1],b=data[i+2];
  const pigment=Math.min(1,Math.max(0,(Math.min(g,b)-r-3)/23))*Math.min(1,Math.max(0,(b-r-4)/16));
  alpha.data[i+3]=Math.round(alpha.data[i+3]*pigment);
 }
 if(bounds){
  let l=W,t=H,r=0,b=0; const a=alpha.data;
  for(let i=3;i<a.length;i+=4)if(a[i]){const x=(i>>2)%W,y=Math.floor((i>>2)/W);l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1);}
  bounds([l,t,r,b]);
 }
 clip.putImageData(alpha,0,0);return clip.canvas;
}
function makePierShadow(trim=true){
 const [x,y,w,h]=pierShadowBox,{q:src,scale:D}=nativeMaterial(meadow,pierShadowBox);
 const W=w*D,H=h*D,ink=make(W,H),q=ink.getContext('2d',{willReadFrequently:true});
 q.scale(D,D);
 // Reflected light grazes the outer water on the oblique side of
 // the timber, fading out toward open water instead of tinting the pool.
 for(const [x,y,rx,ry,op] of [[36,46,24,5,.37],[51,58,27,6,.31],[59,71,17,6,.26],[17,34,15,3.6,.27]]){
  q.save();q.translate(x,y);q.rotate(-.42);q.scale(rx,ry);
  const g=q.createRadialGradient(-.12,0,0,0,0,1);
  g.addColorStop(0,'rgba(128,177,164,'+op+')');g.addColorStop(.55,'rgba(110,158,141,'+(op*.59)+')');
  g.addColorStop(1,'rgba(98,133,118,0)');q.fillStyle=g;q.fillRect(-1,-1,2,2);q.restore();
 }
 for(const [a,b,rx,ry,f] of [[29,42,24,12,.24],[41,54,32,14,.31],[30,64,21,16,.24],[30,74,7,10,.37],[69,76,12,6,.28],[55,64,22,7,.25],[41,51,20,3.6,.33],[61,65,13,3.2,.29]]){
  q.save();q.translate(a,b);q.rotate(-.45);q.scale(rx,ry);
  const grad=q.createRadialGradient(0,0,0,0,0,1);
  grad.addColorStop(0,'rgba(22,39,32,'+f+')');grad.addColorStop(.54,'rgba(26,46,41,'+f*.62+')');grad.addColorStop(1,'rgba(26,46,41,0)');
  q.fillStyle=grad;q.fillRect(-1,-1,2,2);q.restore();
 }
 q.setTransform(1,0,0,1,0,0);
 let span;const matte=pierWaterMatte(src,D,pierShadowBox,b=>{span=b;});
 q.globalCompositeOperation='destination-in';q.drawImage(matte,0,0);q.globalCompositeOperation='source-over';
 const left=trim?Math.max(0,span[0]):0,right=trim?Math.min(W,span[2]):W;
 const top=trim?Math.max(Math.floor(22*D),span[1]):0,bottom=trim?Math.min(H,span[3]):H;
 if(right<=left||bottom<=top)return {ink,box:pierShadowBox,scale:D,matte};
 const stride=right-left,patch=q.getImageData(left,top,stride,bottom-top),data=patch.data;
 let l=W,r=-1,t=H,b=-1;
 const rowEdge=trim?Float64Array.from({length:W+H-1},(_,k)=>.58+.42*Math.sin(k*.066)**2):null;
 const alphaEdge=trim?Float64Array.from({length:84},(_,a)=>Math.sin(a*Math.PI/84)**2):null;
 for(let j=top;j<bottom;j++)for(let i=left;i<right;i++){
  const k=4*((j-top)*stride+i-left),a=data[k+3];if(!a)continue;
  // Cooler reflected water at the soft outer edge; keep the darkest area
  // under the platform and only touch existing water-side alpha.
  if(a<84){
   const edge=(alphaEdge?.[a]??Math.sin(a*Math.PI/84)**2)*(rowEdge?.[i+j]??(.58+.42*Math.sin((i+j)*.066)**2));
   data[k]=Math.min(255,data[k]+Math.round(34*edge));
   data[k+1]=Math.min(255,data[k+1]+Math.round(41*edge));
   data[k+2]=Math.min(255,data[k+2]+Math.round(47*edge));
  }
  l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);b=Math.max(b,j);
 }
 q.putImageData(patch,left,top);
 if(!trim)return {ink,box:pierShadowBox,scale:D,matte};
 if(r<l)return {ink,box:pierShadowBox,scale:D};
 const cw=r-l+1,ch=b-t+1,tile=make(cw,ch);
 tile.getContext('2d').drawImage(ink,l,t,cw,ch,0,0,cw,ch);
 return {ink:tile,box:[x+l/D,y+t/D,cw/D,ch/D],scale:D};
}
if(needSouth){
 const {ink,box,scale}=makePierShadow();
 pierShadow=ink;pierPaintBox=box;pierBackingScale=scale;pierBuilds++;
 const [x,y,w,h]=box;ink.id='south-platform-water-shadow';ink.setAttribute('aria-hidden','true');
 Object.assign(ink.style,{left:x/8.36+'%',top:y/4.71+'%',width:w/8.36+'%',height:h/4.71+'%',pointerEvents:'none',visibility:'hidden'});
 waterEl.after(ink);
}
window.pierShade809=()=>{
 if(!pierShadow)return null;
 const [x,y,w,h]=pierShadowBox,D=pierBackingScale,W=w*D,H=h*D;
 const q=make(W,H).getContext('2d'),orig=makePierShadow(false),px=pierPaintBox;
 q.drawImage(pierShadow,(px[0]-x)*D,(px[1]-y)*D);
 const data=raw(q.canvas),before=raw(orig.ink),matte=raw(orig.matte);
 let changed=0,spill=0,diff=0;
 for(let i=0;i<data.length;i++){diff+=data[i]!==before[i];if(i%4===3&&data[i]){changed++;spill+=matte[i]===0;}}
 return {x,y,w,h,changed,spill,diff,D,pierBuilds,tile:[pierShadow.width,pierShadow.height],whole:[W,H]};
};

const wantNativeMeadow=!!window.__districtRequest?.wideMeadow&&window.__districtRequest?.id==='south',nativeLayers=[];
let meadowNative=false,nativeSwitches=0,watchCompanion=null,actorBacking=1, fallbackPlate=-1,fallbackCopies=0;
if(wantNativeMeadow){
 const a=meadow;Object.assign(a,{id:'meadow-native-plate',alt:''});
 Object.assign(a.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',display:'none'});
 bgLayer.after(a);nativeLayers.push(a);
 if(padsOn){
  const b=padBase;
  Object.assign(b.style,{position:'absolute',left:(26/8.36)+'%',top:(385/4.71)+'%',width:(b.naturalWidth/16.72)+'%',height:(b.naturalHeight/9.42)+'%',pointerEvents:'none',display:'none'});
  a.after(b);nativeLayers.push(b);
 }
 if(lowRoadStone){
  Object.assign(lowRoadStone.style,{left:494/8.36+'%',top:409/4.71+'%',width:75/8.36+'%',height:48/4.71+'%',pointerEvents:'none',display:'none'});
  lowRoadStone.setAttribute('aria-hidden','true');nativeLayers.at(-1).after(lowRoadStone);nativeLayers.push(lowRoadStone);
 }
 if(reedShoreInk){
  Object.assign(reedShoreInk.style,{left:119/8.36+'%',top:123/4.71+'%',width:71/8.36+'%',height:34/4.71+'%',pointerEvents:'none',display:'none'});
  reedShoreInk.setAttribute('aria-hidden','true');nativeLayers.at(-1).after(reedShoreInk);nativeLayers.push(reedShoreInk);
 }
 if(meadowFlowerGround){
  Object.assign(meadowFlowerGround.style,{left:447/8.36+'%',top:224/4.71+'%',width:73/8.36+'%',height:39/4.71+'%',pointerEvents:'none',display:'none'});
  meadowFlowerGround.setAttribute('aria-hidden','true');nativeLayers.at(-1).after(meadowFlowerGround);nativeLayers.push(meadowFlowerGround);
 }
 if(deckWood){
  const [x,y,w,h]=deckWoodBox;
  deckWood.id='meadow-native-bench-contact';deckWood.setAttribute('aria-hidden','true');
  Object.assign(deckWood.style,{left:x/8.36+'%',top:y/4.71+'%',width:w/8.36+'%',height:h/4.71+'%',pointerEvents:'none',display:'none'});
  nativeLayers.at(-1).after(deckWood);nativeLayers.push(deckWood);
 }


 if(meadowBenchInk){
  const [x,y,w,h]=meadowBenchBox;Object.assign(meadowBenchInk.style,{left:x/8.36+'%',top:y/4.71+'%',width:w/8.36+'%',height:h/4.71+'%',pointerEvents:'none',display:'none'});
  meadowBenchInk.setAttribute('aria-hidden','true');nativeLayers.at(-1).after(meadowBenchInk);nativeLayers.push(meadowBenchInk);
 }

}
function ensureFallbackPlate(){
 if(meadowNative||fallbackPlate===M)return;
 bl.drawImage(getBase(M),0,0);fallbackPlate=M;fallbackCopies++;
}
function updateNativeMeadow(){
 if(!wantNativeMeadow&&window.__districtRequest?.id!=='west')return;
 const w=bgLayer.getBoundingClientRect().width;
 // The browser resamples the already decoded native plate once to
 // the display. Do not first bake it into a half-size canvas on phones.
 // Size the actor backing against actual display pixels, rounded into
 // quarter-scale buckets, without an 836→1672 jump on compact displays.
 const next=wantNativeMeadow&&M===1&&meadow.naturalWidth>=1672&&meadow.naturalHeight>=941;
 const density=window.__districtRequest?.wideActors&&(M===1||M===2)?
  Math.max(1,Math.min(2,Math.ceil(w*(devicePixelRatio||1)/836*4)/4)):1;
 const changed=next!==meadowNative,actorChanged=density!==actorBacking;
 if(!changed&&!actorChanged)return false;
 if(changed){
  meadowNative=next;nativeSwitches++;
  for(const el of nativeLayers)el.style.display=next?'block':'none';
  bgLayer.style.visibility=next?'hidden':'visible';
  if(!next)ensureFallbackPlate();
 }
 if(actorChanged){
  actorBacking=density;c.width=Math.ceil(836*actorBacking);c.height=Math.ceil(471*actorBacking);
  g.setTransform(c.width/836,0,0,c.height/471,0,0);lastActorBox=null;
 }
 return true;
}
if((wantNativeMeadow||window.__districtRequest?.id==='west')&&globalThis.ResizeObserver){
 const rw=new ResizeObserver(()=>{if(updateNativeMeadow())draw();});rw.observe(bgLayer);
}
window.meadowNativeProof=()=>({native:meadowNative,switches:nativeSwitches,bg:[bgLayer.width,bgLayer.height],art:[meadow.naturalWidth,meadow.naturalHeight],sameAsset:nativeLayers[0]===meadow,actors:[c.width,c.height],density:actorBacking,layerCount:nativeLayers.length,fallbackCopies,hasBenchContact:!!document.querySelector('#meadow-native-bench-contact')});

const grassBox=[177,143,57,39],reedScale=3,reedCount=needSouth?24:0,reed=make(grassBox[2]*reedScale,grassBox[3]*reedScale);reed.id='meadow-reed';
Object.assign(reed.style,{left:(grassBox[0]/836*100)+'%',top:(grassBox[1]/471*100)+'%',width:(grassBox[2]/836*100)+'%',height:(grassBox[3]/471*100)+'%',pointerEvents:'none'});
c.before(reed);const rg=reed.getContext('2d');
const w=42,h=32,lo=7,top=2,source=needSouth?make(w*reedScale,h*reedScale):null;
if(source)source.getContext('2d').drawImage(reedArt,37,63,1278,916,0,0,source.width,source.height);
const reedFrames=new Array(reedCount);
function reedArtAt(k){
 if(k<0||k>=reedCount)return null;
 return reedFrames[k]??=(()=>{
  const z=make(grassBox[2]*reedScale,grassBox[3]*reedScale),g=z.getContext('2d'),phase=k/24*2*Math.PI;
  g.setTransform(reedScale,0,0,reedScale,0,0);
  // Identical fence clip in world space; leaf pixels live at native output density.
  g.beginPath();g.moveTo(0,0);g.lineTo(57,0);g.lineTo(57,26);g.lineTo(23,34);g.lineTo(0,38);g.closePath();g.clip();
  g.fillStyle='rgba(48,40,16,.23)';g.beginPath();g.ellipse(lo+w*.51,top+h-1,8.4,1.8,-.03,0,Math.PI*2);g.fill();
  for(let y=0;y<h*reedScale;y++){
   const yy=y/reedScale,t=Math.max(0,(h-yy-1)/(h-1));
   const bend=(t<.15?0:((t-.15)/.85)**1.85)*(5.9*Math.sin(phase-.7+t*.68)+1.24*t*Math.sin(2*phase+t*.95));
   g.drawImage(source,0,y,source.width,1,lo+bend,top+yy,w,1/reedScale);
  }
  return z;
 })();
}
const castBox=[145,196,65,38],castEnabled=needSouth&&!!window.__districtRequest?.deckShade;
const castD=2,cast=castEnabled?make(65*castD,38*castD):null,castQ=cast?.getContext('2d');
let castPaints=0,castBuildCanvases=0,viewedCat=null,deckLookTurns=0,deckReady=null,deckReturn=null,deckReturns=0;
if(cast){
 cast.id='meadow-deck-reed-shadow';cast.setAttribute('aria-hidden','true');c.before(cast);
 Object.assign(cast.style,{left:(145/836*100)+'%',top:(196/471*100)+'%',width:(65/836*100)+'%',height:(38/471*100)+'%',pointerEvents:'none'});
}
function projectReedCast(frame,stamp,gaps=make(65*castD,38*castD)){
 const D=castD,out=make(65*D,38*D),q=out.getContext('2d'),k=stamp.getContext('2d');
 q.scale(D,D);
 k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.clearRect(0,0,65*D,38*D);
 k.setTransform(.67*D,-.15*D,.34*D,-.43*D,7*D,27*D);k.drawImage(frame,0,0,grassBox[2],grassBox[3]);
 k.setTransform(D,0,0,D,0,0);k.globalCompositeOperation='source-in';k.fillStyle='rgba(46,35,20,.62)';k.fillRect(0,0,65,38);
 q.beginPath();q.moveTo(4,15);q.lineTo(42,3);q.lineTo(53,13);q.lineTo(25,28);q.lineTo(6,31);q.closePath();q.clip();
 // Warm openings between the same projected moving reeds. Reuse
 // their silhouette, rather than scattering unrelated light spots.
 const v=gaps.getContext('2d');v.setTransform(D,0,0,D,0,0);v.globalCompositeOperation='source-over';v.clearRect(0,0,65,38);
 const warm=v.createRadialGradient(27,16,1,27,16,22);
 warm.addColorStop(0,'rgba(250,219,161,.34)');warm.addColorStop(.33,'rgba(249,215,145,.24)');warm.addColorStop(.68,'rgba(250,219,158,.10)');warm.addColorStop(1,'rgba(250,219,154,0)');
 v.fillStyle=warm;v.fillRect(0,0,65,38);v.globalCompositeOperation='destination-out';v.drawImage(stamp,0,0,65,38);
 q.filter='blur('+1.1*D+'px)';q.drawImage(gaps,0,0,65,38);
 q.globalAlpha=.65;q.filter='blur('+0.65*D+'px)';q.drawImage(stamp,0,0,65,38);
 q.globalAlpha=.19;q.filter='none';q.drawImage(stamp,0,0,65,38);
 return out;
}
const castFrames=castEnabled?new Array(reedFrames.length):[];
let castStamp=null,castGaps=null,castPrev=null,castReadPixels=0;const castRects=[];
function castTile(i){
 if(!castEnabled)return null;
 if(castFrames[i])return castFrames[i];
 if(!castStamp){castStamp=make(65*castD,38*castD);castGaps=make(65*castD,38*castD);castBuildCanvases+=2;}
 const layer=projectReedCast(reedArtAt(i),castStamp,castGaps),{width:w,height:h}=layer;
 const y0=2*castD,y1=32*castD;
 const x0=3*castD,x1=55*castD,W=x1-x0;
 const d=layer.getContext('2d').getImageData(x0,y0,W,y1-y0).data;castReadPixels+=W*(y1-y0);
 let l=w,t=h,r=0,b=0;
 for(let j=y0;j<y1;j++)for(let x=x0;x<x1;x++)if(d[((j-y0)*W+x-x0)*4+3]){l=Math.min(l,x);t=Math.min(t,j);r=Math.max(r,x+1);b=Math.max(b,j+1);}
 castRects[i]=r>l&&b>t?[l,t,r-l,b-t]:null;
 castBuildCanvases++;return castFrames[i]=layer;
}
function watchBenchCat(t){
 if(!(benchSupport||castEnabled)||M!==1||moving||seating?.stage!=='seated'){
  deckReady=null;deckReturn=null;return;
 }
 if(deckReturn){
  const v=deckReturn;
  if(v.seat!==seating||heading!==v.facing||v.hero!==d)deckReturn=null;
  else if(quiet||t>=v.done){
   heading=v.from;deckReturn=null;deckReturns++;if(benchWatch&&!benchWatch.hidden)syncBenchWatchCaption();draw();
  }
 }
 if(quiet||viewedCat===seating){deckReady=null;return;}
 if(deckReady===null){deckReady=t;return;}
 if(t-deckReady<1150)return;
 viewedCat=seating;beginBenchLook(t);
}
function beginBenchLook(t){
 if(quiet||M!==1||moving||seating?.stage!=='seated')return;
 if(deckReturn){
  deckReturn.done=Math.min(deckReturn.start+3300,t+2450);return;
 }
 const f=face(getPath().at(d),seating.xy);
 if(f!==heading){deckReturn={from:heading,facing:f,seat:seating,hero:d,start:t,done:t+2450};heading=f;deckLookTurns++;draw();}
}
window.deckShadeProof=()=>({paints:castPaints,build:castBuildCanvases,phase:reedFrame,quiet,lookTurns:deckLookTurns,hero:getPath().at(d),cat:seating?.xy??catPoint(getPath(),catD),heading,drawTicks,stage:seating?.stage});
window.deckShadeCompare=()=>{if(!cast)return null;const saved=cast.hidden,actual=compose(6,false);cast.hidden=true;const without=compose(6,false);cast.hidden=saved;
 const a=raw(actual),b=raw(without),p=raw(castTile(5)),q=raw(projectReedCast(reedArtAt(5),make(65*castD,38*castD)));
 let changed=0,outside=0,brighter=0,compare=0;for(let i=0;i<a.length;i+=4){
  if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
  changed++;const x=i/4%836,y=Math.floor(i/4/836);if(x<145||x>=210||y<196||y>=234)outside++;
  if(a[i]+a[i+1]+a[i+2]>b[i]+b[i+1]+b[i+2])brighter++;
 }for(let i=0;i<p.length;i++)compare+=p[i]!==q[i];return {changed,outside,brighter,compare};};
const reedTiles=new Array(reedCount);
function reedInkAt(index){
 if(index<0||index>=reedCount)return null;
 if(reedTiles[index]!==undefined)return reedTiles[index];
 const full=reedArtAt(index),w=full.width,h=full.height,a=full.getContext('2d').getImageData(0,0,w,h).data;
 let l=w,t=h,r=0,b=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(a[(y*w+x)*4+3]){l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1);}
 // Keep the exact native frame, and clip drawImage; no second pixel copy.
 return reedTiles[index]=r<=l||b<=t?null:{full,l,t,w:r-l,h:b-t};
}
function paintReedTile(q,index,previous){
 const last=previous<0?null:reedInkAt(previous),next=reedInkAt(index);
 if(previous<0)q.clearRect(0,0,reed.width,reed.height);
 else if(last)q.clearRect(last.l,last.t,last.w,last.h);
 if(next)q.drawImage(next.full,next.l,next.t,next.w,next.h,next.l,next.t,next.w,next.h);
}
let reedFrame=-1,reedUpdates=0;const reedCost=[];
function foliageAt(ms){
 if(M!==1||quiet&&reedFrame>=0)return;
 const index=quiet?0:Math.floor(sceneClock(ms)/148)%reedFrames.length;
 if(index===reedFrame)return;
 const t=performance.now();paintReedTile(rg,index,reedFrame);if(castQ){const ink=castTile(index),next=castRects[index];if(castPrev)castQ.clearRect(...castPrev);if(next)castQ.drawImage(ink,...next,...next);castPrev=next;castPaints++;}rememberLayerSample(reedCost,performance.now()-t);
 reedFrame=index;reedUpdates++;
}

// Keep the native bank silhouette; shimmer only on its own lit upper blades.
const sedgeBox=[407,280,52,40],sedge=make(52,40);sedge.id='west-sedge';sedge.hidden=true;c.before(sedge);
Object.assign(sedge.style,{left:(407/836*100)+'%',top:(280/471*100)+'%',width:(52/836*100)+'%',height:(40/471*100)+'%',pointerEvents:'none'});
const sedgeDirty=[];
const sedgeFrames=needWest&&sedgeOn?(()=>{
 const w=52,h=28,mask=make(w,h),q=mask.getContext('2d',{willReadFrequently:true});
 q.drawImage(west,-407,-280,836,471);
 const src=q.getImageData(0,0,w,h).data,blades=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const j=4*(y*w+x),r=src[j],g=src[j+1],b=src[j+2];
  const within=1-((x-23)/21)**2-((y-13)/18)**2;
  if(within<=0||g<115||g-r<5||g-b<36||b>100)continue;
  blades.push({j,x,y,r,g,b,gain:within*(1-y/h)});
 }
 return Array.from({length:14},(_,k)=>{
  const frame=make(w,h),f=frame.getContext('2d'),data=f.createImageData(w,h);
  let l=w,t=h,right=-1,bottom=-1;
  for(const {j,x,y,r,g,b,gain} of blades){
   // Near-facing upper blades take warm light; the deeper blades stay green.
   // Keep the artwork's blade shapes and root fixed in every wind phase.
   const sun=Math.max(0,(r+b*.20-92)/42),edge=Math.min(1,sun);
   const wave=Math.sin(k*Math.PI*2/14-x*.095-y*.045);
   const L=Math.round(gain*(edge*(27+16*wave)+(1-edge)*(4+8*wave)));
   if(L===0)continue;
   data.data.set([r+Math.round(L*(.62+edge*.58)),g+L,b+Math.round(L*(.24+edge*.36)),255],j);
   l=Math.min(l,x);t=Math.min(t,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
  }
  sedgeDirty.push(right<l?null:[l,t,right-l+1,bottom-t+1]);
  f.putImageData(data,0,0);return frame;
 });
})():[],sg=sedge.getContext('2d');
function paintSedge(q,k,x=0,y=0){if(sedgeFrames[k])q.drawImage(sedgeFrames[k],x,y);}
function updateSedge(q,from,to){
 const prev=sedgeDirty[from],now=sedgeDirty[to];
 if(prev)q.clearRect(...prev);
 if(now)q.drawImage(sedgeFrames[to],...now,...now);
}
const sedgeGround=needWest&&sedgeOn?(()=>{
 const box=[405,299,58,31],density=3,[X,Y,w,h]=box;
 const ink=make(w*density,h*density),q=ink.getContext('2d');
 // The old plate is only a terrain classifier. Generate the shadow
 // itself from continuous world coordinates, not resampled RGB.
 const terrain=make(w,h).getContext('2d',{willReadFrequently:true});
 terrain.drawImage(west,-X,-Y,836,471);
 const src=terrain.getImageData(0,0,w,h).data;
 const img=q.createImageData(ink.width,ink.height);
 const good=new Uint8Array(w*h);
 for(let j=0;j<good.length;j++){const r=src[j*4],g=src[j*4+1],b=src[j*4+2];good[j]=g-r<24&&g>b;}
 for(let y=0;y<ink.height;y++)for(let x=0;x<ink.width;x++){
  const gx=X+x/density,gy=Y+y/density,j=(y*ink.width+x)*4;
  if(!good[Math.floor(y/density)*w+Math.floor(x/density)]||outmask.data[((gy>>1)*416+(gx>>1))*4+3]>0)continue;
  const d=Math.min(((gx-425)/18)**2+((gy-315-.13*(gx-425))/5.2)**2,((gx-441)/16)**2+((gy-319-.18*(gx-441))/5.1)**2);
  if(d>=1)continue;
  img.data.set([45,35,22,Math.round((1-d)**2*90)],j);
 }
 q.putImageData(img,0,0);
 ink.id='west-sedge-ground';ink.setAttribute('aria-hidden','true');
 Object.assign(ink.style,{left:(box[0]/836*100)+'%',top:(box[1]/471*100)+'%',width:(box[2]/836*100)+'%',height:(box[3]/471*100)+'%',pointerEvents:'none'});
 sedge.before(ink);return {box,ink};
})():null;
window.westStill=()=>compose(6).toDataURL();window.southStill=()=>compose(6).toDataURL();
window.sedgeProof=()=>{
 if(!sedgeFrames.length)return {inactive:true};
 const diff=raw(sedgeFrames[3]),other=raw(sedgeFrames[10]);let upper=0;
 for(let i=0;i<diff.length;i+=4)if([0,1,2,3].some(k=>diff[i+k]!==other[i+k]))upper++;
 return {upper,root:0,box:sedgeBox,tapRoot:[433/836*416,316/471*234],framePixels:sedgeFrames.reduce((n,f)=>n+f.width*f.height,0)};
};
let baseId=-1,phaseId=-1,baseDraws=0,waterUpdates=0,waterIdle=0, waterSlice=-1;
const waterCost=[],samplesWater=[];
const waterBands=(needSouth?[0,Math.floor(H/3),Math.floor(H*2/3),H].slice(0,3).map((lo,i)=>{
 const hi=[Math.floor(H/3),Math.floor(H*2/3),H][i];
 let xmin=W,xmax=-1;
 for(let y=lo;y<hi;y++){
  const p=y*W*4+3;let l=0,r=W-1;
  while(l<W&&!mask.data[p+l*4])l++;
  if(l===W)continue;
  while(r>l&&!mask.data[p+r*4])r--;
  xmin=Math.min(xmin,l);xmax=Math.max(xmax,r);
 }
 return [xmin,lo,xmax-xmin+1,hi-lo];
}).filter(p=>p[2]>0):[]);
const waterClip=new Path2D();
for(const b of waterBands)waterClip.rect(...b);
const waterLeft=Math.min(W,...waterBands.map(([x])=>x));
const waterWidth=Math.max(0,...waterBands.map(([x,,w])=>x+w))-waterLeft;
const putWater=(q,f,trim)=>{
 if(trim&&waterWidth>0)q.drawImage(f,waterLeft,0,waterWidth,H,waterLeft,0,waterWidth,H);
 else q.drawImage(f,0,0);
};

function blendWater(q,i,u,trim=true){
 q.save();
 if(trim){q.clip(waterClip);}
 q.clearRect(0,0,BB[2],BB[3]);
 if(u===0){putWater(q,cacheWater[i],trim);}
 else{q.globalAlpha=1-u;putWater(q,cacheWater[i],trim);q.globalAlpha=u;q.globalCompositeOperation='lighter';putWater(q,cacheWater[(i+1)%N],trim);}
 q.restore();
}

const plantBox=[389,351,58,49],flowerScale=needSouth?3:1,plant=make(58*flowerScale,49*flowerScale),plantQ=plant.getContext('2d');
plant.id='meadow-daisies';plant.hidden=true;
const [bx,by,bw,bh]=plantBox;
Object.assign(plant.style,{left:(bx/836*100)+'%',top:(by/471*100)+'%',width:(bw/836*100)+'%',height:(bh/471*100)+'%',pointerEvents:'none'});
document.querySelector('#stage').insertBefore(plant,c);
plantQ.scale(flowerScale,flowerScale);
// Two grounded clumps: short contact at the stems, soft falloff away from them.
for(const [x,y,w,depth] of [[18,37,9,.32],[32,39,12,.28],[40,39,7,.29]]){
 plantQ.save();plantQ.translate(x,y);plantQ.scale(1,depth);
 const ink=plantQ.createRadialGradient(0,0,0,0,0,w);
 ink.addColorStop(0,'rgba(34,48,21,.58)');ink.addColorStop(.36,'rgba(40,48,25,.32)');ink.addColorStop(.71,'rgba(42,50,27,.105)');ink.addColorStop(1,'rgba(42,36,19,0)');
 plantQ.fillStyle=ink;plantQ.fillRect(-w,-w,2*w,2*w);plantQ.restore();
}
// Short, irregular leaf shadows at the base help the stems meet
// the grass rather than float above a smooth oval.
for(const [x,y,w,h,a] of [[19,38,7,2.1,.38],[26,40,9,2.4,.31],[36,39,8,2.1,.30],[42,40,5,1.8,.33]]){
 plantQ.save();plantQ.translate(x,y);plantQ.scale(w,h);
 const ink=plantQ.createRadialGradient(0,0,0,0,0,1);
 ink.addColorStop(0,'rgba(35,45,22,'+a+')');ink.addColorStop(1,'rgba(35,45,22,0)');
 plantQ.fillStyle=ink;plantQ.fillRect(-1,-1,2,2);plantQ.restore();
}
// Stretch the darkest leaf contacts along the bank light, not across
// the flowers. The native grass modulation below keeps individual blades.
if(needSouth)for(const [x,y,w,h,a,r] of [[18,38,10,2.3,.27,-.23],[29,40,10,2.0,.27,-.26],[38,40,8,1.65,.26,-.31],[47,41,7,1.33,.17,-.18]]){
 plantQ.save();plantQ.translate(x+4,y);plantQ.rotate(r);plantQ.scale(w,h);
 const ink=plantQ.createRadialGradient(-.25,0,0,0,0,1);
 ink.addColorStop(0,'rgba(46,49,26,'+a+')');ink.addColorStop(.42,'rgba(48,52,28,'+a*.63+')');
 ink.addColorStop(1,'rgba(46,49,26,0)');
 plantQ.fillStyle=ink;plantQ.fillRect(-1,-1,2,2);plantQ.restore();
}
const fw=bw*flowerScale,fh=bh*flowerScale;
let flowerGroundVisits=0,flowerSourceReads=0;
if(needSouth){
 // Use the existing turf's native pixels to break up contact shadows
 // where the stems meet the ground, never repaint petals or the trail.
 const {canvas:floor,q,scale}=nativeMaterial(meadow,plantBox);
 const sy=Math.max(0,30*scale-1),ey=Math.min(floor.height,46*scale);
 const f=q.getImageData(0,sy,floor.width,ey-sy).data;flowerSourceReads=floor.width*(ey-sy);
 const ink=plantQ.getImageData(0,0,fw,fh),out=ink.data;
 const lum=i=>f[i]*.2126+f[i+1]*.7152+f[i+2]*.0722;
 const gy0=30*flowerScale,gy1=46*flowerScale;
 const sampleX=Int32Array.from({length:fw},(_,i)=>Math.min(floor.width-1,Math.floor(i*scale/flowerScale))*4);
 for(let j=gy0;j<gy1;j++){const row=4*(Math.min(floor.height-1,Math.floor(j*scale/flowerScale))-sy)*floor.width;for(let i=0;i<fw;i++){
  flowerGroundVisits++;
  const k=(j*fw+i)*4+3;if(!out[k])continue;
  const m=row+sampleX[i];
  const L=lum(m),adj=lum(Math.max(0,m-4*floor.width));
  const relief=Math.max(.58,Math.min(1.16,1.24-L/339-(L-adj)*.009));
  out[k]=Math.round(out[k]*relief);
 }}
 plantQ.putImageData(ink,0,0);
}
const flowerGround=needSouth?make(fw,fh):null;flowerGround?.getContext('2d').drawImage(plant,0,0);
const sw=39*flowerScale,sh=36*flowerScale,flowerArt=needSouth?make(sw,sh):null,fq=flowerArt?.getContext('2d');
if(fq){fq.globalAlpha=.95;fq.drawImage(daisies,286,166,815,702,0,0,sw,sh);}
const flowerN=18,flowerBandTop=7,flowerBandHeight=29;
const flowerFrames=new Array(needSouth?flowerN:0),flowerBandOffsets=[];
const flowerPaintSpan=new WeakMap();
function drawFlowerIndex(q,i,shift){
 const t=i/flowerN*2*Math.PI;
 for(let y=0;y<sh;y++){
  const w=Math.max(0,(29-y/flowerScale)/29);
  const off=w*w*(2.98*Math.sin(t+.55*w)+.64*Math.sin(2*t-.30+2*(1-w)));
  q.drawImage(flowerArt,0,y,sw,1,(8+off)*flowerScale,7*flowerScale+y-shift,sw,1);
 }
}
function flowerBandAt(i){
 if(flowerFrames[i])return flowerFrames[i];
 const D=flowerScale,a=make(fw,flowerBandHeight*D),q=a.getContext('2d'),shift=flowerBandTop*D;
 q.drawImage(flowerGround,0,-shift);drawFlowerIndex(q,i,shift);
 const data=raw(a);let l=fw,r=0;
 for(let y=0;y<a.height;y++)for(let x=0;x<fw;x++)if(data[(y*fw+x)*4+3]){l=Math.min(l,x);r=Math.max(r,x+1);}
 l=Math.floor(l/D)*D;r=Math.ceil(r/D)*D;
 if(r<=l){l=0;r=D;}
 const f=make(r-l,a.height);f.getContext('2d').drawImage(a,-l,0);
 flowerBandOffsets[i]=l/D;
 return flowerFrames[i]=f;
}
function flowerArtAt(i){
 // Whole-plate reference for explicit diagnostics, not stored across phases.
 const a=make(fw,fh),q=a.getContext('2d');q.drawImage(flowerGround,0,0);drawFlowerIndex(q,i,0);return a;
}
if(flowerArt)plantQ.drawImage(flowerArt,8,7,39,36);
const flowerStatic=needSouth?make(fw,fh):null;flowerStatic?.getContext('2d').drawImage(plant,0,0);
function paintFlowerPhase(q,phase){
 const frame=flowerBandAt(phase),x=flowerBandOffsets[phase],w=frame.width/flowerScale;
 const [previous,span]=flowerPaintSpan.get(q)||[0,bw];
 q.clearRect(previous,flowerBandTop,span,flowerBandHeight);
 q.drawImage(frame,x,flowerBandTop,w,flowerBandHeight);
 flowerPaintSpan.set(q,[x,w]);
}
let flowerFrame=-1,flowerPresents=0;
function daisyAt(t){
 if(!windDaisies||M!==1||plant.hidden)return;
 const phase=quiet?(flowerFrame<0?0:flowerFrame):Math.floor(sceneClock(t)/134)%flowerN;
 if(phase===flowerFrame)return;
 flowerFrame=phase;paintFlowerPhase(plantQ,phase);flowerPresents++;
}
window.flowerMotionProof=()=>{
 const paint=(a)=>{const full=make(836,471),q=full.getContext('2d');q.drawImage(getBase(1),0,0);q.drawImage(a,bx,by,bw,bh);return full;};
 const phases=[flowerStatic,flowerArtAt(3),flowerArtAt(11)], imgs=phases.map(paint), rawR=imgs.map(raw);let inside=0,root=0,outside=0;
 for(let i=0;i<rawR[1].length;i+=4){if([0,1,2,3].every(k=>rawR[1][i+k]===rawR[2][i+k]))continue;
  const x=(i/4)%836,y=Math.floor(i/4/836);
  if(x<bx||y<by||x>=bx+bw||y>=by+bh)outside++;else if(y>=by+36)root++;else inside++;
 }
 return {inside,root,outside,shots:imgs.map(a=>a.toDataURL())};
};

const padBox=[64,392,87,74],padDensity=2,padLayer=make(87*padDensity,74*padDensity),pq=padLayer.getContext('2d');
pq.scale(padDensity,padDensity);padLayer.id='floating-pads';padLayer.hidden=true;c.before(padLayer);
Object.assign(padLayer.style,{left:(64/836*100)+'%',top:(392/471*100)+'%',width:(87/836*100)+'%',height:(74/471*100)+'%',pointerEvents:'none'});
const padArt=[{x:222,y:806,s:[212,805],p:pad0,sh:shadow0,tx:6.8,ty:5.6,phase:0,ax:4,ay:2},{x:156,y:874,s:[152,876],p:pad1,sh:shadow1,tx:8.9,ty:7.4,phase:2.1,ax:5,ay:2}];
let padKey='',padCount=0,padSampleTime=null;
function padShifts(time,live,into=[[0,0,0],[0,0,0]]){
 for(let j=0;j<padArt.length;j++){
  const s=padArt[j],out=into[j];
  out[0]=Math.round(s.ax*Math.sin(time*2*Math.PI/s.tx+s.phase));
  out[1]=Math.round(s.ay*Math.sin(time*2*Math.PI/s.ty+s.phase));
  out[2]=live?Math.round((j?9:7)*Math.sin(time*2*Math.PI/(j?9.3:7.9)+s.phase+.34)):0;
 }
 return into;
}
const livePadShifts=[[0,0,0],[0,0,0]],lastPadShifts=new Int8Array(6);
function unchangedPadShifts(shifts){
 for(let i=0;i<6;i++)if(shifts[(i/3)|0][i%3]!==lastPadShifts[i])return false;
 return true;
}
function storePadShifts(shifts){for(let i=0;i<6;i++)lastPadShifts[i]=shifts[(i/3)|0][i%3];}
const padDirty=new WeakMap();
function paintPads(ctx,shifts,live,fullClear=false,only=null){
 const prev=padDirty.get(ctx);
 if(fullClear)ctx.clearRect(0,0,87,74);
 else if(prev&&!only)ctx.clearRect(prev.l,prev.t,prev.r-prev.l,prev.b-prev.t);
 const box=prev??{l:0,t:0,r:0,b:0};box.l=87;box.t=74;box.r=box.b=0;padDirty.set(ctx,box);
 for(const [j,s] of padArt.entries()){
  if(only&&!only.includes(j))continue;
  const [x,y,angle]=shifts[j],cx=(s.x+x)/2-64+s.p.width/4,cy=(s.y+y)/2-392+s.p.height/4;
  const w=s.p.width/4,h=s.p.height/4,a=angle*Math.PI/180;
  const px=live?Math.abs(w*Math.cos(a))+Math.abs(h*Math.sin(a)):w,py=live?Math.abs(h*Math.cos(a))+Math.abs(w*Math.sin(a)):h;
  const sx=(s.s[0]+x)/2-64,sy=(s.s[1]+y)/2-392;
  // Conservative 2 px antialias margin; include contact shadow and open arcs.
  box.l=Math.max(0,Math.min(box.l,Math.floor(Math.min(cx-px,sx,live?cx-26:cx)-2)));
  box.t=Math.max(0,Math.min(box.t,Math.floor(Math.min(cy-py,sy,live?cy-8:cy)-2)));
  box.r=Math.min(87,Math.max(box.r,Math.ceil(Math.max(cx+px,sx+s.sh.width/2,live?cx+19:cx)+2)));
  box.b=Math.min(74,Math.max(box.b,Math.ceil(Math.max(cy+py,sy+s.sh.height/2+1.2,live?cy+10:cy)+2)));
  if(live){
   const phase=(angle+(j?9:7))/(j?18:14);
   // Open, thin water arcs sit behind the leaf, not on the bank or above the plant.
   const clip=padWakeBounds();
   ctx.save();if(clip)ctx.clip(clip);ctx.lineWidth=.85;
   ctx.strokeStyle='rgba(224,228,169,'+(.19+.20*phase)+')';
   ctx.beginPath();ctx.ellipse(cx-4,cy+1.6,15+phase*2,4.8,0,.35,2.43);ctx.stroke();
   ctx.strokeStyle='rgba(128,199,183,'+(.14+.12*phase)+')';
   ctx.beginPath();ctx.ellipse(cx-4,cy+2.7,19+phase*2,6.2,0,.22,2.37);ctx.stroke();
   ctx.restore();
   // Very short reflected fragments follow the leaf. Sample the authored
   // pool before adding light; rocks and reeds never receive these marks.
   if(clip){
    ctx.save();ctx.clip(clip);
    ctx.lineWidth=.8;ctx.lineCap='round';
    const flow=Math.sin(phase*Math.PI);
    for(const [dx,dy,len] of [[-12,4.9,3.9],[-6,6.2,5.0],[3,7.2,3.2]]){
     const a=cx+dx-flow*1.2,b=cy+dy;
     const g=ctx.createLinearGradient(a,b,a+len,b);
     g.addColorStop(0,'rgba(225,238,200,0)');
     g.addColorStop(.44,'rgba(239,227,168,'+(.48+.14*flow)+')');
     g.addColorStop(1,'rgba(181,219,204,0)');
     ctx.strokeStyle=g;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a+len,b-.4);ctx.stroke();
    }
    ctx.restore();
   }
   // Water stays level. Only the leaf rolls; its soft contact lies on the water plane.
   ctx.save();
   ctx.globalAlpha=.72;ctx.drawImage(s.sh,(s.s[0]+x)/2-64,(s.s[1]+y)/2-392+1.2,s.sh.width/2,s.sh.height*.42);ctx.globalAlpha=1;
   ctx.translate(cx,cy);ctx.rotate(angle*Math.PI/180);
   ctx.drawImage(s.p,-s.p.width/4,-s.p.height/4,s.p.width/2,s.p.height/2);ctx.restore();
  }else{
   ctx.drawImage(s.sh,(s.s[0]+x)/2-64,(s.s[1]+y)/2-392,s.sh.width/2,s.sh.height/2);
   ctx.drawImage(s.p,(s.x+x)/2-64,(s.y+y)/2-392,s.p.width/2,s.p.height/2);
  }
 }
}
let padWakeClip=null,padMatteRects=0;
function padWakeBounds(){
 if(padWakeClip)return padWakeClip;
 const {q,scale:D}=nativeMaterial(meadow,padBox),native=pierWaterMatte(q,D,padBox);
 const bits=raw(native),clip=new Path2D();let current=new Map();padMatteRects=0;
 const emit=z=>{clip.rect(z.x/D,z.y/D,z.w/D,z.h/D);padMatteRects++;};
 for(let j=0;j<native.height;j++){
  const next=new Map();
  for(let i=0;i<native.width;){
   if(bits[(j*native.width+i)*4+3]!==255){i++;continue;}
   const left=i++;while(i<native.width&&bits[(j*native.width+i)*4+3]===255)i++;
   const k=left*native.width+i-left,z=current.get(k);
   if(z){z.h++;current.delete(k);next.set(k,z);}
   else next.set(k,{x:left,y:j,w:i-left,h:1});
  }
  for(const z of current.values())emit(z);
  current=next;
 }
 for(const z of current.values())emit(z);
 return padWakeClip=clip;
}
const padRegions=new WeakMap();let padDrawUnits=0,padDirtyPixels=0;
function paintPadDeltas(q,shifts,live){
 // The authored pads occupy disjoint strips at all quantized offsets.
 // Use the shared full renderer whenever the strips cannot be isolated.
 const bands=[[0,0,87,33],[0,33,87,41]],prev=padRegions.get(q);
 const next=shifts.map(a=>a.join(','));
 const safe=padArt.every((s,j)=>{
  const [x,y,ang]=shifts[j],cy=(s.y+y)/2-392+s.p.height/4,ry=Math.abs(s.p.width*Math.sin(ang*Math.PI/180))+s.p.height;
  const sy=(s.s[1]+y)/2-392;
  const top=Math.min(cy-ry/4-1,cy-8,sy-1),bottom=Math.max(cy+ry/4+1,cy+10,sy+s.sh.height/2+2);
  return top>=bands[j][1]&&bottom<=bands[j][1]+bands[j][3];
 });
 if(!safe||!prev||!prev.safe){
  paintPads(q,shifts,live,true);padDrawUnits+=2;padDirtyPixels+=87*74;
 }else for(let j=0;j<2;j++)if(next[j]!==prev.next[j]){
  q.clearRect(...bands[j]);paintPads(q,shifts,live,false,[j]);padDrawUnits++;padDirtyPixels+=bands[j][2]*bands[j][3];
 }
 padRegions.set(q,{safe,next});
}
function padAt(t){
 if(M!==1||!padsOn)return;
 const time=sceneClock(t)/1000;
 if(padKey&&time===padSampleTime)return;
 padSampleTime=time;
 const shifts=padShifts(time,padTurn,livePadShifts);
 if(padKey&&unchangedPadShifts(shifts))return;
 storePadShifts(shifts);padKey=shifts.join(',');padCount++;
 paintPadDeltas(pq,shifts,padTurn);
}
window.padTurnProof=()=>{
 const frames=[],proof=[];
 for(const t of [0,1.25,2.05,3.5,4.9,5.8,6.8,8.15]){
  const v=[false,true].map(live=>{const f=make(836,471),q=f.getContext('2d'),l=make(87,74);
   paintPads(l.getContext('2d'),padShifts(t,live),live);q.drawImage(getBase(1),0,0);q.drawImage(cacheWater[6],0,38);q.drawImage(l,...padBox.slice(0,2));return f;});
  const [pre,after]=v.map(raw);let count=0,spill=0;
  for(let i=0;i<pre.length;i+=4){if([0,1,2,3].every(k=>pre[i+k]===after[i+k]))continue;
   const x=i/4%836,y=Math.floor(i/4/836);count++;
   if(!mq.isPointInPath(water,x+.5,y+.5-38))spill++;
  }
  proof.push({t,count,spill,sh:padShifts(t,true)});
  if(t===2.05||t===5.8)frames.push(...v.map(x=>x.toDataURL()));
 }
 return {frames,proof};
};
const dappleBox=[568,183,268,109],dappleScale=2,dapple=make(268*dappleScale,109*dappleScale),dappleCtx=dapple.getContext('2d'),dappleClip=new Path2D();
const shadowShape=[[10,41],[45,30],[68,34],[111,20],[146,16],[174,6],[244,3],[268,5],[268,50],[243,73],[208,79],[170,90],[130,95],[95,105],[65,107],[44,91],[23,76],[0,51]];
shadowShape.forEach(([x,y],i)=>i?dappleClip.lineTo(x,y):dappleClip.moveTo(x,y));dappleClip.closePath();
Object.assign(dapple.style,{left:(568/836*100)+'%',top:(183/471*100)+'%',width:(268/836*100)+'%',height:(109/471*100)+'%',pointerEvents:'none',visibility:'hidden'});
c.before(dapple);
// Keep the authored leaf silhouette at source size until projecting
// the individual softened shadow onto a native-density stamp.
let leafMask=null,leafSourceSize=null;
if(dappleOn&&needSouth){
 try{
  const {source,alphaBox}=await import('./target-batch-01-oak-leaf-registered.js');
  const im=new Image();im.src=source;await im.decode();
  const [iw,ih,x,y,r,b]=alphaBox,w=r-x,h=b-y;
  if(im.naturalWidth!==iw||im.naturalHeight!==ih||w<=0||h<=0||w>iw||h>ih)throw Error('invalid oak leaf bounds');
  leafSourceSize=[iw,ih];leafMask=make(w,h);
  const lmc=leafMask.getContext('2d');lmc.drawImage(im,x,y,w,h,0,0,w,h);
  lmc.globalCompositeOperation='source-in';lmc.fillStyle='#24372f';lmc.fillRect(0,0,w,h);
 }catch{/* Keep the canopy penumbra and open light without upscaling a preview. */}
}
const crowns=[[31,58,21,12,.44],[62,49,31,15,.52],[84,70,31,16,.62],[116,36,23,11,.56],[131,56,33,14,.73],[159,35,33,15,.74],[169,71,43,20,.75],[202,57,37,18,.84],[233,40,27,15,.85],[250,22,21,10,.68],[118,81,26,12,.52],[68,88,24,12,.48]];
const dappleGlow=dappleOn&&needSouth?(()=>{
 const stamp=make(40*dappleScale,40*dappleScale),q=stamp.getContext('2d');q.scale(dappleScale,dappleScale);const s=q.createRadialGradient(20,20,2,20,20,19);
 s.addColorStop(0,'rgba(255,219,122,1)');s.addColorStop(.52,'rgba(255,224,132,.38)');s.addColorStop(1,'rgba(255,224,132,0)');
 q.fillStyle=s;q.fillRect(0,0,40,40);return stamp;
})():null;
const dappleGround=dappleGlow?(()=>{
 const {q,scale}=nativeMaterial(meadow,dappleBox);const w=q.canvas.width,h=q.canvas.height;
 const src=q.getImageData(0,0,w,h),out=q.createImageData(w,h);
 for(let j=0;j<src.data.length;j+=4){
  const r=src.data[j],g=src.data[j+1],b=src.data[j+2];
  // Avoid tinting gray rocks and brown roots. Fade along grass blades
  // rather than giving the moving light the border of a broad polygon.
  const a=Math.max(0,Math.min(1,(g-r+3)/20,(g-b-10)/36));
  out.data[j+3]=Math.round(a*(2-a)*255);
 }
 q.putImageData(out,0,0);return q.canvas;
})():null;
// Rasterize the soft leaf once per size. Rotation and position remain per leaf.
const dappleLeafInk=dappleOn&&needSouth?Array.from({length:17},(_,i)=>{
 const k=.7+i/20,q=make(36*dappleScale,24*dappleScale).getContext('2d');q.scale(dappleScale,dappleScale);
 q.filter='blur('+1.08*dappleScale+'px)';if(leafMask)q.drawImage(leafMask,18-8*k,12-4*k,16*k,8*k);return q.canvas;
}):[];
// A soft canopy penumbra behind individual leaf edges. Samples stay on
// the original ground mask; don't repurpose a path or color as a collider.
const canopyPenumbra=dappleOn&&needSouth?(()=>{
 const a=make(80*dappleScale,50*dappleScale),q=a.getContext('2d');q.scale(dappleScale,dappleScale);q.translate(40,25);q.scale(38,23);
 const g=q.createRadialGradient(.09,-.11,0,.09,-.11,.95);
 g.addColorStop(0,'rgba(29,50,36,.37)');g.addColorStop(.55,'rgba(31,51,37,.21)');
 g.addColorStop(1,'rgba(37,51,38,0)');q.fillStyle=g;q.fillRect(-1,-1,2,2);
 return a;
})():null;
let dappleSunScratch=null,dappleSunBuilds=0;
const dappleLeafRecords=new Float64Array(crowns.length*9*4);
function makeDapple(phase,fresh=false){
 const v=make(dapple.width,dapple.height),q=v.getContext('2d');
 q.scale(dappleScale,dappleScale);q.clip(dappleClip);
 const sun=dappleGlow?((!fresh&&dappleSunScratch)||make(v.width,v.height)):null;
 const f=sun?.getContext('2d');const leaves=fresh?[]:null;let leafCursor=0;
 if(f){dappleSunBuilds++;if(!fresh){if(dappleSunScratch)dappleSunBuilds--;else dappleSunScratch=sun;}
  f.setTransform(1,0,0,1,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.clearRect(0,0,v.width,v.height);f.scale(dappleScale,dappleScale);}
 if(canopyPenumbra)for(let i=0;i<crowns.length;i++){
  const [x,y,w,h,weight]=crowns[i],twist=Math.sin(phase+i*.23),breathe=.89+.11*Math.sin(phase+.2*i);
  // A close, defined shadow under the crown opens into a softer edge
  // as it stretches away from the trunk. Both use the same ground matte.
  const near=Math.max(0,1-Math.hypot((x-58)/117,(y-49)/60));
  q.globalAlpha=(.34+.24*near)*weight;
  q.drawImage(canopyPenumbra,x-w*1.50+twist*4,y-h*1.45,w*3.0,h*2.9*breathe);
  if(near>.16){
   q.globalAlpha=.24*near*weight;
   q.drawImage(canopyPenumbra,x-w*.95+twist*1.3,y-h*.85,w*1.9,h*1.7);
   // Farther into the grass, the same crown breaks into softer lobes.
   q.globalAlpha=.16*near*weight;
   q.drawImage(canopyPenumbra,x-w*.62+twist*2,y-h*.20,w*2.06,h*1.13);
  }
 }
 q.globalAlpha=1;
 for(let i=0;i<crowns.length;i++){
  const [x,y,w,h,weight]=crowns[i],twist=Math.sin(phase+.31*i),slow=Math.sin(phase+1.2+.24*i);
  for(let j=0;j<9;j++){
   const angle=(j*2.39996),span=Math.sqrt(j/9),a=x+Math.cos(angle)*w*span+twist*(1.5+j*.43),b=y+Math.sin(angle)*h*span+slow*(.7+j*.18);
   const k=(i*7+j*11)%17;
   q.save();q.translate(a,b);q.rotate(.35*(j%5)-.7+.15*twist);q.globalAlpha=(.27+.08*slow)*weight*(j===0?.85:1);
   q.drawImage(dappleLeafInk[k],-18,-12,36,24);q.restore();if(f){const r=.35*(j%5)-.7+.15*twist;if(leaves)leaves.push([a,b,r,k]);else{dappleLeafRecords[leafCursor++]=a;dappleLeafRecords[leafCursor++]=b;dappleLeafRecords[leafCursor++]=r;dappleLeafRecords[leafCursor++]=k;}}
  }
  const glow=Math.max(.09,.40+.18*Math.sin(phase+.44*i));
  if(f){f.save();f.translate(x+8+7*twist,y-3+3*slow);f.rotate(-.39);f.scale(1.35,.53);
   f.globalAlpha=glow*weight*.92;f.drawImage(dappleGlow,-20,-20,40,40);f.restore();
   // The same crown gap breaks into a short, thinner ray on the
   // grass farther from the trunk, never a separately drifting blob.
   if(i===5||i===7||i===8||i===9){
    f.save();f.translate(x+24+7*twist,y+4+3*slow);f.rotate(-.46);f.scale(.94,.28);
    f.globalAlpha=glow*weight*.76;f.drawImage(dappleGlow,-20,-20,40,40);f.restore();
   }
  }
 }
 if(f){
  f.globalCompositeOperation='destination-out';f.globalAlpha=.79;
  const erase=(a,b,r,k)=>{f.save();f.translate(a,b);f.rotate(r);f.drawImage(dappleLeafInk[k],-18,-12,36,24);f.restore();};
  if(leaves)for(const [a,b,r,k] of leaves)erase(a,b,r,k);
  else for(let i=0;i<leafCursor;i+=4)erase(dappleLeafRecords[i],dappleLeafRecords[i+1],dappleLeafRecords[i+2],dappleLeafRecords[i+3]);
  q.drawImage(sun,0,0,...dappleBox.slice(2));
 }
 if(dappleGround){q.globalCompositeOperation='destination-in';q.drawImage(dappleGround,0,0,...dappleBox.slice(2));q.globalCompositeOperation='source-over';}
 return v;
}
const dapBuild=performance.now(),dappleFrames=new Map(),dappleCapacity=6,dappleBounds=Array(24).fill(null);
const hasDapple=dappleOn&&needSouth;
let dappleBuilds=0,dappleEvictions=0,dappleWarm=false,dappleBoundsReads=0,dappleScanVisits=0,dappleScanRows=null,dappleReadPixels=0;
function dappleMatteSpans(){
 if(!dappleGround)return null;
 if(dappleScanRows)return dappleScanRows;
 const a=raw(dappleGround),rows=[],w=dapple.width,h=dapple.height;
 const c=make(w,h).getContext('2d',{willReadFrequently:true});
 c.scale(dappleScale,dappleScale);c.fill(dappleClip);const b=raw(c.canvas);
 for(let y=0;y<h;y++){
  const at=y*w*4;let l=0,r=w;
  while(l<r&&!b[at+l*4+3])l++;
  while(r>l&&!b[at+(r-1)*4+3])r--;
  // Conservative two-native-pixel guard for clip vs fill antialias.
  if(l===r){rows.push([0,0]);continue;}
  l=Math.max(0,l-2);r=Math.min(w,r+2);
  while(l<r&&!a[at+l*4+3])l++;
  while(r>l&&!a[at+(r-1)*4+3])r--;
  rows.push([l,r]);
 }
 return dappleScanRows=rows;
}
function dappleFrame(i){
 if(!hasDapple||i<0||i>=24)return null;
 let f=dappleFrames.get(i);
 if(f){dappleFrames.delete(i);dappleFrames.set(i,f);return f;}
 const full=makeDapple(i*Math.PI*2/24);dappleBuilds++;
 if(!dappleBounds[i]){
  dappleBoundsReads++;let l=full.width,r=0,u=full.height,b=0;
  const spans=dappleMatteSpans(),first=spans?.findIndex(([a,b])=>b>a)??0;
  let from=first>=0?first:0,to=full.height;
  if(spans&&first>=0)while(to>from&&spans[to-1][0]===spans[to-1][1])to--;
  const a=full.getContext('2d').getImageData(0,from,full.width,to-from).data;
  dappleReadPixels+=full.width*(to-from);
  for(let y=from;y<to;y++){
   const [lo,hi]=spans?.[y]||[0,full.width],row=(y-from)*full.width*4;
   dappleScanVisits+=hi-lo;
   for(let x=lo;x<hi;x++)if(a[row+x*4+3]){l=Math.min(l,x);r=Math.max(r,x+1);u=Math.min(u,y);b=Math.max(b,y+1);}
  }
  dappleBounds[i]=[l,u,Math.max(0,r-l),Math.max(0,b-u)];
 }
 const box=dappleBounds[i];
 buildActorLight(i,full);
 if(box[2]<=0||box[3]<=0)return null;
 f=make(box[2],box[3]);f.getContext('2d').drawImage(full,...box,0,0,box[2],box[3]);
 if(dappleFrames.size>=dappleCapacity){dappleFrames.delete(dappleFrames.keys().next().value);dappleEvictions++;}
 dappleFrames.set(i,f);return f;
}
function warmDapple(next){
 if(dappleWarm||quiet||drizzle||dappleFrames.has(next)||typeof requestIdleCallback!=='function')return;
 dappleWarm=true;
 requestIdleCallback(deadline=>{
  dappleWarm=false;
  if(!document.hidden&&!quiet&&!drizzle&&M===1&&dap>=0&&(dap+1)%24===next&&deadline.timeRemaining()>3)
   dappleFrame(next);
 });
}
const dappleInit=performance.now()-dapBuild;let dap=-1,dapCount=0;
// A separate canopy-light pass. Never upload actor/world frames to the GPU.
const oakSunOpt=hasDapple&&!!window.__districtRequest?.oakSunGPU;
const oakSunBox=[50,17,187,77],oakSunScale=dappleScale;
let oakSunGpu=null,oakSunState='idle',oakSunPhase=-1,oakSunFrames=0,oakSunCosts=[],oakSunDead=false;
function oakPatch(phase,i){
 const k=phase*Math.PI/12;
 return [39+i*46+Math.sin(k+i*.79)*5,19+i*9+3*Math.cos(k+i*.68),(.49+.15*Math.sin(k+i*.96)),i];
}
function oakSunStrength(x,y,phase){
 let sum=0;
 for(let i=0;i<3;i++){
  const [xx,yy,a]=oakPatch(phase,i),t=(y-yy)/22;
  const w=(x-xx-(y-yy)*.74)/(7+2*i),z=w*w+t*t;
  const f=Math.max(0,1-z);sum+=f*f*a*.33;
 }
 return Math.min(.36,sum);
}
const oakMaskPatch=oakSunOpt?(()=>{
 const [x,y,w,h]=oakSunBox,D=oakSunScale,cv=make(w*D,h*D),q=cv.getContext('2d');
 q.scale(D,D);q.translate(-x,-y);q.clip(dappleClip);
 q.drawImage(dappleGround,0,0,...dappleBox.slice(2));return cv;
})():null;
const oakGroundAlpha=oakMaskPatch?raw(oakMaskPatch):null;
function oakBeamActor(x,y){
 if(!oakGroundAlpha||!oakSunGpu||oakSunPhase!==dap)return 0;
 const [l,t,w,h]=oakSunBox,D=oakSunScale;
 const px=Math.floor((x-dappleBox[0]-l)*D),py=Math.floor((y-dappleBox[1]-t)*D);
 if(px<0||px>=w*D||py<0||py>=h*D)return 0;
 const a=oakGroundAlpha[(py*w*D+px)*4+3]/255;
 return .40*a*oakSunStrength(x-dappleBox[0],y-dappleBox[1],dap);
}
function syncOakSunInk(node){
 if(!node)return;
 node.style.visibility=oakSunPhase<0?'hidden':dapple.style.visibility;
 node.style.transition=dapple.style.transition;
 node.style.opacity=dapple.style.opacity||'1';
}
async function prepOakSun(){
 if(!oakSunOpt||oakSunState!=='idle')return;
 oakSunState='pending';
 let gpu=null,ctx=null,canvas=null;
 const remove=()=>{try{ctx?.unconfigure();}catch{}canvas?.remove();try{gpu?.destroy();}catch{}};
 const fallback=()=>{
  if(oakSunState==='fallback'||oakSunDead)return;
  const wasVisible=oakSunPhase>=0&&!!oakSunGpu;
  oakSunState='fallback';oakSunPhase=-1;oakSunGpu=null;remove();
  if(wasVisible)refreshOakActors();
 };
 try{
  const ad=await navigator.gpu?.requestAdapter();if(!ad||ad.info?.isFallbackAdapter)throw Error('GPU unavailable');
  if(oakSunDead)return;gpu=await ad.requestDevice();if(oakSunDead){remove();return;}
  const [x,y,w,h]=oakSunBox,D=oakSunScale,W=w*D,H=h*D;
  canvas=make(W,H);canvas.id='south-oak-sun-gpu';canvas.setAttribute('aria-hidden','true');
  Object.assign(canvas.style,{left:(dappleBox[0]+x)/8.36+'%',top:(dappleBox[1]+y)/4.71+'%',width:w/8.36+'%',height:h/4.71+'%',pointerEvents:'none',visibility:'hidden'});
  ctx=canvas.getContext('webgpu');if(!ctx)throw Error('WebGPU canvas unavailable');
  const fmt=navigator.gpu.getPreferredCanvasFormat();
  ctx.configure({device:gpu,format:fmt,alphaMode:'premultiplied',usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC});
  const mask=gpu.createTexture({size:[W,H],format:'rgba8unorm',usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});
  gpu.queue.copyExternalImageToTexture({source:oakMaskPatch},{texture:mask},[W,H]);
  const uni=gpu.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
  const module=gpu.createShaderModule({code:[
   'struct Light { beams: array<vec4f,3>, }',
   '@group(0) @binding(0) var ink: texture_2d<f32>;',
   '@group(0) @binding(1) var<uniform> light: Light;',
   '@vertex fn vs(@builtin(vertex_index) n:u32)->@builtin(position) vec4f {return vec4f(array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[n],0,1);}',
   '@fragment fn fs(@builtin(position) pos:vec4f)->@location(0) vec4f {',
   ' let at=pos.xy/2.0+vec2f(50,17); let m=textureLoad(ink,vec2i(pos.xy),0).a; var a=0.0;',
   ' for(var i=0u;i<3u;i++){ let b=light.beams[i];let d=at-b.xy;',
   ' let v=vec2f((d.x-d.y*0.74)/(7.0+2.0*f32(i)),d.y/22.0);',
   ' let q=max(0.0,1.0-dot(v,v));a+=q*q*b.z*0.33; }',
   ' a=min(0.36,a)*m;return vec4f(vec3f(1.0,0.87,0.61)*a,a);}'
  ].join('\n')});
  const info=await module.getCompilationInfo();if(info.messages.some(m=>m.type==='error'))throw Error('Oak shader did not compile');
  if(oakSunDead){remove();return;}
  const pipe=await gpu.createRenderPipelineAsync({layout:'auto',vertex:{module,entryPoint:'vs'},fragment:{module,entryPoint:'fs',targets:[{format:fmt}]}});
  if(oakSunDead){remove();return;}
  const bind=gpu.createBindGroup({layout:pipe.getBindGroupLayout(0),entries:[{binding:0,resource:mask.createView()},{binding:1,resource:{buffer:uni}}]});
  oakSunGpu={gpu,ctx,canvas,uni,mask,pipe,bind,params:new Float32Array(12),remove,fallback,arch:ad.info?.architecture,W,H};
  dapple.after(canvas);oakSunState='ready';syncOakSunInk(canvas);gpu.lost.then(fallback);gpu.addEventListener('uncapturederror',fallback);
  if(M===1&&dap>=0&&!drizzle){paintOakSun(dap);refreshOakActors();}
 }catch{fallback();}
}
function paintOakSun(k,copy=null,forced=false){
 const a=oakSunGpu;if(!a||(!forced&&k===oakSunPhase))return;
 const t=performance.now();
 try{
  for(let i=0;i<3;i++)a.params.set(oakPatch(k,i),i*4);
  a.gpu.queue.writeBuffer(a.uni,0,a.params);
  const e=a.gpu.createCommandEncoder(),frame=a.ctx.getCurrentTexture(),r=e.beginRenderPass({colorAttachments:[{view:frame.createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:'clear',storeOp:'store'}]});
  r.setPipeline(a.pipe);r.setBindGroup(0,a.bind);r.draw(3);r.end();
  if(copy)e.copyTextureToBuffer({texture:frame},copy,[a.W,a.H]);
  a.gpu.queue.submit([e.finish()]);oakSunPhase=k;oakSunFrames++;
  rememberLayerSample(oakSunCosts,performance.now()-t);syncOakSunInk(a.canvas);
 }catch{a.fallback();}
}
if(oakSunOpt)addEventListener('pagehide',ev=>{
 if(ev.persisted)return;oakSunDead=true;const a=oakSunGpu;oakSunGpu=null;if(a)a.remove();
});
window.oakSunGPUProof=()=>({state:oakSunState,phase:oakSunPhase,frames:oakSunFrames,arch:oakSunGpu?.arch,costs:[...oakSunCosts]});
window.oakDappleProof=()=>{
 const i=dap;if(i<0||!dappleBounds[i])return null;
 const q=make(dapple.width,dapple.height).getContext('2d'),f=dappleFrame(i);
 if(f)q.drawImage(f,...dappleBounds[i].slice(0,2));
 const a=raw(q.canvas),b=raw(dapple);let mismatch=0;
 for(let j=0;j<a.length;j++)mismatch+=a[j]!==b[j];
 return {phase:i,mismatch,area:dappleBounds.filter(Boolean).map(q=>q[2]*q[3]),original:dapple.width*dapple.height,cache:dappleFrames.size,capacity:dappleCapacity,builds:dappleBuilds,evictions:dappleEvictions,boundsReads:dappleBoundsReads};
};

const actorLight=oakWalk&&!!window.__districtRequest?.oakActorLight;let mutedLight=false,standLightRefresh=0;
let lastLightPair=[1,1],actorLightReads=0;const lightCols=34,lightRows=14,localLight=Array(24).fill(null);
const lightSampler=actorLight?make(lightCols,lightRows).getContext('2d',{willReadFrequently:true}):null;
function buildActorLight(i,src){
 if(!lightSampler||localLight[i])return;
 const q=lightSampler;
 q.clearRect(0,0,lightCols,lightRows);q.drawImage(src,0,0,lightCols,lightRows);
 const a=raw(q.canvas),bins=new Float32Array(lightCols*lightRows);actorLightReads++;
 for(let n=0;n<bins.length;n++){const p=n*4,lum=.31*a[p]+.57*a[p+1]+.12*a[p+2];bins[n]=(lum-126)*a[p+3]/255;}
 localLight[i]=bins;
}
function oakGain(x,y){
 if(!actorLight||mutedLight||drizzle||M!==1||southRoute!==oakRoad||!localLight[dap])return 1;
 const gx=(x-dappleBox[0])*lightCols/dappleBox[2]-.5,gy=(y-dappleBox[1])*lightRows/dappleBox[3]-.5;
 const data=localLight[dap],ix=Math.floor(gx),iy=Math.floor(gy);
 const at=(u,v)=>u>=0&&v>=0&&u<lightCols&&v<lightRows?data[v*lightCols+u]:0;
 const u=gx-ix,v=gy-iy,blend=(j)=>at(ix,j)*(1-u)+at(ix+1,j)*u;
 const s=.25*(blend(iy)*(1-v)+blend(iy+1)*v)+.45*(blend(iy+2)*(1-v)+blend(iy+3)*v)+.30*(blend(iy+4)*(1-v)+blend(iy+5)*v);
 const z=Math.max(0,Math.min(1,(x-568)/52,(690-x)/42,(y-192)/30,(260-y)/30));
 const shade=z*z*(3-2*z), canopy=.72+.28*Math.sin(dap*Math.PI/12);
 const beam=oakBeamActor(x,y);
 return 1+Math.min(beam>0?.12:.10,Math.max(-.14,Math.round((s*.014-shade*.15*canopy+beam)*50)*.02));
}
function lightPair(){
 if(!actorLight||M!==1||southRoute!==oakRoad)return [1,1];
 return [oakGain(...getPath().at(d).map(v=>v*.5)),oakGain(...catPoint(getPath(),catD).map(v=>v*.5))];
}
window.actorLightProof=()=>({enabled:actorLight, flag:window.__districtRequest.oakActorLight, scene:M, isOak:southRoute===oakRoad, count:localLight.filter(Boolean).length, at:dap, direct:oakGain(615,219.5), gain:lightPair(),refresh:standLightRefresh,phaseSampleReads:actorLightReads,quiet,phase:dap,roots:atPair()});
window.actorLightCompare=()=>{
 if(!actorLight)return null;
 draw();const rgb=raw(c),newFrame=compose().toDataURL();
 mutedLight=true;draw();const base=raw(c),old=compose().toDataURL();
 mutedLight=false;draw();let color=0,alpha=0,outside=0,alphaMax=0,maskDelta=0;
 for(let i=0;i<rgb.length;i+=4){
  if(rgb[i+3]!==base[i+3]){alpha++;alphaMax=Math.max(alphaMax,Math.abs(rgb[i+3]-base[i+3]));}
  if((rgb[i+3]>0)!==(base[i+3]>0))maskDelta++;
  if(rgb[i]!==base[i]||rgb[i+1]!==base[i+1]||rgb[i+2]!==base[i+2]){color++;if(!base[i+3])outside++;}
 }
 return {color,alpha,outside,alphaMax,maskDelta,newFrame,old,gain:lightPair(),roots:atPair()};
};
const westGladeBox=[54,193,204,90],gladeScale=2,westGlade=needWest&&window.__districtRequest?.id==='west'?make(204*gladeScale,90*gladeScale):null;
const westGladeQ=westGlade?.getContext('2d');
if(westGlade){westGlade.id='west-glade-light';Object.assign(westGlade.style,{left:'6.45933%',top:'40.97665%',width:'24.40191%',height:'19.10828%',pointerEvents:'none',opacity:'1'});c.before(westGlade);}
const westPools=[[91,226,33,12],[105,235,29,11],[127,242,31,10],[151,251,39,14],[177,253,35,10],[192,252,20,7],[212,250,29,10],[238,249,19,8],[136,225,22,9],[169,234,24,8]];
// Compare all twelve phases against the same painted bank/water boundary.
const gladeCrops=[],gladeGains=[];
const gladeLand=westGlade?(()=>{
 const q=make(204,90).getContext('2d'),m=q.createImageData(204,90);
 for(let y=0;y<90;y++)for(let x=0;x<204;x++){
  const u=(x+54)>>1,v=(y+193)>>1,i=(v*416+u)*4,j=(y*204+x)*4;
  const wet=outmask.data[i+3]??0;
  const left=outmask.data[i-4+3]??0,right=outmask.data[i+4+3]??0;
  const up=outmask.data[i-1664+3]??0,down=outmask.data[i+1664+3]??0;
  // Feather solely toward dry land: never add light to the water.
  m.data[j+3]=Math.round((255-wet)*(1-.40*Math.max(left,right,up,down)/255));
 }
 q.putImageData(m,0,0);return q.canvas;
})():null;
const gladeCycles=westGlade?Array.from({length:12},(_,k)=>{
 const q=make(204*gladeScale,90*gladeScale).getContext('2d'),phase=k*Math.PI/6;
 q.scale(gladeScale,gladeScale);
 // West-bank canopy shade. Its placement is scenery-fixed; only the canopy phase drifts.
 const shade=[[32,34,52,24],[66,43,48,21],[140,32,63,20],[179,44,45,18]];
 for(let i=0;i<shade.length;i++){
  const [x,y,w,h]=shade[i],a=.28+.043*Math.sin(phase+i*.8);
  q.save();q.translate(x+2.4*Math.sin(phase+i*.65),y);q.rotate(.22);q.scale(1,h/w);
  const dark=q.createRadialGradient(0,0,w*.13,0,0,w);
  dark.addColorStop(0,'rgba(34,48,36,'+a+')');
  dark.addColorStop(.6,'rgba(43,56,42,'+(a*.54)+')');dark.addColorStop(1,'rgba(43,56,42,0)');
  q.fillStyle=dark;q.fillRect(-w,-w,w*2,w*2);q.restore();
 }
 for(let i=0;i<westPools.length;i++){
  const [x,y,w,h]=westPools[i],a=.38+.22*Math.sin(phase+i*.77);
  q.save();q.translate(x-westGladeBox[0]+2.1*Math.sin(phase+i),y-westGladeBox[1]);q.rotate(.18);q.scale(1,h/w);
  const v=q.createRadialGradient(0,0,w*.13,0,0,w);
  v.addColorStop(0,'rgba(255,230,168,'+(a*.53)+')');v.addColorStop(.49,'rgba(253,219,146,'+(a*.20)+')');v.addColorStop(.78,'rgba(249,204,124,'+(a*.035)+')');v.addColorStop(1,'rgba(249,204,124,0)');
  q.fillStyle=v;q.fillRect(-w,-w,w*2,w*2);q.restore();
 }
 q.globalCompositeOperation='destination-in';q.imageSmoothingEnabled=false;q.drawImage(gladeLand,0,0);q.globalCompositeOperation='source-over';
 const {width:W,height:H}=q.canvas,d=raw(q.canvas),sums=new Float32Array(51*23),gains=new Int8Array(51*23);
 let l=W,r=-1,t=H,b=-1;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=(y*W+x)*4,alpha=d[i+3];if(!alpha)continue;
  const luma=(d[i]*.21+d[i+1]*.72+d[i+2]*.07)/255;
  sums[Math.floor(y/(4*gladeScale))*51+Math.floor(x/(4*gladeScale))]+=(luma-.36)*(alpha/255);
  l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
 }
 for(let i=0;i<gains.length;i++)gains[i]=Math.max(-10,Math.min(10,Math.round(sums[i]/(16*gladeScale*gladeScale)*78)));
 gladeGains[k]=gains;
 if(r<l)return null;
 const crop=gladeCrops[k]=[l,t,r-l+1,b-t+1],f=make(crop[2],crop[3]);
 f.getContext('2d').drawImage(q.canvas,...crop,0,0,crop[2],crop[3]);
 return f;
}):[];
let gladeK=-1,gladePaints=0,gladeActorKey='';
function westGladeGain(x,y){
 if(M!==2||gladeK<0||drizzle)return 1;
 const tx=Math.floor(x-westGladeBox[0]),ty=Math.floor(y-westGladeBox[1]);
 if(tx<0||tx>=204||ty<0||ty>=90)return 1;
 return 1+(gladeGains[gladeK][(ty>>2)*51+(tx>>2)]??0)*.01;
}
function westGladeAt(t,refreshActor=true){
 if(!westGlade||M!==2||drizzle||quiet&&gladeK>=0)return;
 const k=Math.floor(sceneClock(t)/165)%gladeCycles.length;
 if(k===gladeK)return;
 const previous=gladeCrops[gladeK];if(previous)westGladeQ.clearRect(...previous);
 gladeK=k;gladePaints++;
 const crop=gladeCrops[k];if(crop)westGladeQ.drawImage(gladeCycles[k],crop[0],crop[1]);
 const key=[westActorPoint(d),westCatPoint(catD)].map(p=>westGladeGain(p[0]/2,p[1]/2)).join('|');
 if(key!==gladeActorKey){gladeActorKey=key;if(refreshActor&&!moving)draw();}
}
window.gladeProof=()=>({phase:gladeK,paints:gladePaints,frames:gladeCycles.length,roots:[westActorPoint(d),westCatPoint(catD)],gain:[westActorPoint(d),westCatPoint(catD)].map(p=>westGladeGain(p[0]/2,p[1]/2))});
window.gladeStill=k=>{const q=compose(6,false).getContext('2d');q.clearRect(0,0,836,471);q.drawImage(getBase(2),0,0);if(k>=0&&gladeCycles[k]){const [x,y,w,h]=gladeCrops[k];q.drawImage(gladeCycles[k],westGladeBox[0]+x/gladeScale,westGladeBox[1]+y/gladeScale,w/gladeScale,h/gladeScale);}return q.canvas.toDataURL();};
function tickOakCatLook(t){
 const q=oakCatLook;if(!q)return;
 if(M!==1||southRoute!==oakRoad||moving||seating||catD!==q.station||rainLook){oakCatLook=null;return;}
 if(q.returnAt!==undefined){
  if(!quiet&&q.scanAt&&t>=q.scanAt&&t<q.returnAt){
   q.scanAt=0;const next=face(catPoint(getPath(),catD),[1350,550]);
   if(catHeading===q.goal&&next!==q.goal&&next!==q.previous){q.goal=next;catHeading=next;draw();}
  }
  if(!quiet&&t<q.returnAt)return;
  oakCatLook=null;
  if(catHeading===q.goal){
   catHeading=q.previous;draw();
   if(q.ack&&['橘白貓從樹下的光轉過來看你。','橘白貓已經看著你，仍待在樹下。'].includes(poolCatNotice?.textContent)){
    poolCatNotice.hidden=true;poolCatUntil=0;
   }
  }
  return;
 }
 if(quiet){oakCatLook=null;return;}
 if(t<q.when)return;
 if(catHeading!==q.goal){
  q.previous=catHeading;q.returnAt=t+1900;q.scanAt=t+920;
  catHeading=q.goal;oakCatTurns++;lastOakCatLook=storyStamp('oakLight',t);draw();
 }else oakCatLook=null;
}
function refreshOakActors(){
 if(!actorLight||M!==1||moving||seating||southRoute!==oakRoad)return;
 const pair=lightPair();
 if(pair.some((v,j)=>lastLightPair[j]!==v)){standLightRefresh++;draw(pair);}
}
function returnSunnyDapple(t){
 // Rain may finish on the same frozen sun phase, including a GPU that
 // first became ready under cloud. Restore the layer and the actors
 // together without waiting for another phase or starting a new pose.
 if(!quiet||dap<0)dappleAt(t);
 if(dap>=0&&!drizzle){paintOakSun(dap);refreshOakActors();}
}
function dappleAt(t){
 if(!dappleOn||M!==1||drizzle||quiet&&dap>=0)return;
 const i=quiet?0:Math.floor(sceneClock(t)/170)%24;
 if(oakSunState==='idle')void prepOakSun();
 if(i===dap)return;
 const old=dap;dap=i;dapCount++;paintOakSun(i);
 const img=dappleFrame(i);if(!img)return;
 if(old>=0&&dappleBounds[old]?.[2]>0)dappleCtx.clearRect(...dappleBounds[old]);
 else dappleCtx.clearRect(0,0,dapple.width,dapple.height);
 const bounds=dappleBounds[i];if(bounds?.[2]>0&&bounds[3]>0)dappleCtx.drawImage(img,bounds[0],bounds[1]);
 warmDapple((i+1)%24);
 refreshOakActors();
}
const southFlutter=!!(window.__districtRequest?.id==='south'&&window.__districtRequest?.southFlutter);
const flutterBox=[450,221,103,64],flutterDensity=3,flutter=southFlutter?make(103*flutterDensity,64*flutterDensity):null;
const flCtx=flutter?.getContext('2d');let flKey=-2,flPose=null,flDraws=0,flTurn=0,lastFlutterTurn=-Infinity,flQuietSince=null,flSettled=false,flResume=null;
const flutterPerch=[38,14]; // Daisy in the approved meadow image, not the path.
const flutterRest=!!window.__districtRequest?.flutterRest;
if(flutter){
 flCtx.scale(flutterDensity,flutterDensity);
 Object.assign(flutter.style,{left:(100*flutterBox[0]/836)+'%',top:(100*flutterBox[1]/471)+'%',width:(100*flutterBox[2]/836)+'%',height:(100*flutterBox[3]/471)+'%',pointerEvents:'none'});
 c.before(flutter);
}
let flutterShelter=null,flutterLanding=null,flutterInk=null,flutterLayers={draws:0,w:0,h:0};
const flutterOrbit=[];
function flutterOrbitAt(k){
 return flutterOrbit[k]??=(()=>{
  const p=k*Math.PI/18,u=Math.sin(p);
  return {x:34+u*12,y:24+Math.sin(p*2)*5-u*4};
 })();
}
function paintFlutterPerch(amt){
 if(!flutterInk){
  const q=make(13*flutterDensity,7*flutterDensity);const g=q.getContext('2d');g.scale(flutterDensity,flutterDensity);g.translate(6.5,3.5);g.scale(6.5,3.5);
  const tone=g.createRadialGradient(0,0,0,0,0,1);
  tone.addColorStop(0,'rgba(69,48,27,.44)');tone.addColorStop(.59,'rgba(69,48,27,.21)');tone.addColorStop(1,'rgba(69,48,27,0)');
  g.fillStyle=tone;g.fillRect(-1,-1,2,2);flutterInk=q;
 }
 flCtx.save();flCtx.globalAlpha=amt;flCtx.drawImage(flutterInk,flutterPerch[0]-6.5,flutterPerch[1]+.5,13,7);flCtx.restore();
 flutterLayers.draws++;flutterLayers.w=13;flutterLayers.h=7;
}
let flutterClearArea=0;
function eraseFlutter(){
 if(!flPose)return;
 // Wing outlines are bounded by x ± 10, y ± 7 before the small
 // rotation. At any authored angle this fits inside ± 12 by ± 11.
 const lx=Number.isFinite(flPose.lift)?Math.ceil(10.7*flPose.lift*Math.abs(Math.cos(flPose.angle))+7.6*Math.abs(Math.sin(flPose.angle)))+1:12;
 const ly=Number.isFinite(flPose.lift)?Math.ceil(10.7*flPose.lift*Math.abs(Math.sin(flPose.angle))+7.6*Math.abs(Math.cos(flPose.angle)))+1:11;
 const x=Math.max(0,Math.floor(flPose.x)-lx),y=Math.max(0,Math.floor(flPose.y)-ly);
 const bx=flPose.ground?Math.min(x,flutterPerch[0]-7):x,by=flPose.ground?Math.min(y,flutterPerch[1]-1):y;
 const right=flPose.ground?Math.max(Math.ceil(flPose.x)+lx,flutterPerch[0]+8):Math.ceil(flPose.x)+lx;
 const bottom=flPose.ground?Math.max(Math.ceil(flPose.y)+ly,flutterPerch[1]+9):Math.ceil(flPose.y)+ly;
 const w=Math.min(right,103)-bx,h=Math.min(bottom,64)-by;
 flutterClearArea+=w*h;
 flCtx.clearRect(bx,by,w,h);
}
const foreFlutter=new Path2D('M 0 0 Q 1 -4 4 -6 Q 7 -7 9 -4 Q 10 -2 7 .3 Q 4 1.9 0 .9 Z');
const hindFlutter=new Path2D('M 0 .3 Q 3 -.2 6 1.5 Q 8 3 6 5.4 Q 4 7 2 5 Q 0 3.5 0 .3 Z');
function paintFlutter(x,y,angle,lift,opacity=1){
 if(flPose?.x===x&&flPose?.y===y){flPose.angle=angle;flPose.lift=lift;}
 flCtx.save();flCtx.globalAlpha=opacity;flCtx.translate(x,y);flCtx.rotate(angle);flCtx.scale(lift,1);
 for(const side of [-1,1]){
  flCtx.save();flCtx.scale(side,1);
  flCtx.fillStyle=side>0?'#905235':'#75422e';flCtx.fill(hindFlutter);
  flCtx.fillStyle=side>0?'#ce8b3e':'#bc743a';flCtx.fill(foreFlutter);
  flCtx.lineWidth=.46;flCtx.strokeStyle='#634032';flCtx.stroke(hindFlutter);flCtx.stroke(foreFlutter);
  flCtx.lineCap='round';flCtx.lineWidth=.55;flCtx.strokeStyle=side>0?'#f7c15e':'#e4a351';
  flCtx.beginPath();flCtx.moveTo(1.3,.1);flCtx.quadraticCurveTo(3,-2.5,6.8,-4.4);
  flCtx.moveTo(1.9,.7);flCtx.quadraticCurveTo(4.8,-.1,7.7,-1.9);flCtx.stroke();
  flCtx.fillStyle='#f8d796';flCtx.beginPath();
  flCtx.ellipse(6.1,-3.7,.9,.65,-.37,0,Math.PI*2);flCtx.fill();
  flCtx.fillStyle='#efb66b';flCtx.beginPath();flCtx.ellipse(4.7,3,.82,.64,.35,0,Math.PI*2);flCtx.fill();
  flCtx.strokeStyle='rgba(238,167,94,.72)';flCtx.lineWidth=.39;flCtx.beginPath();flCtx.moveTo(1.8,1.5);flCtx.quadraticCurveTo(3.2,2.5,5.9,4.1);flCtx.stroke();
  flCtx.restore();
 }
 flCtx.fillStyle='#493427';flCtx.beginPath();flCtx.ellipse(0,-.35,.66,2.5,0,0,Math.PI*2);flCtx.fill();
 flCtx.strokeStyle='#543d31';flCtx.lineWidth=.46;flCtx.lineCap='round';
 flCtx.beginPath();flCtx.moveTo(0,-2.7);flCtx.quadraticCurveTo(1.1,-4,2.1,-4.6);
 flCtx.moveTo(0,-2.7);flCtx.quadraticCurveTo(-1.1,-4,-2.1,-4.6);flCtx.stroke();
 flCtx.restore();
}
function shelterFlutter(t,near){
 if(!flutterShelter){
  flutterShelter={at:t,from:flPose&&near&&!quiet?{...flPose}:null,phase:-1,done:false};
  flQuietSince=null;flSettled=false;flutterLanding=null;
  const g=flResume;flResume=null;
  if(g&&!moving&&!seating&&!rainLook&&(g.pending||catHeading===g.gaze)){catHeading=g.heading;draw();}
 }
 const q=flutterShelter;if(q.done)return;
 const phase=quiet||!q.from||!near?8:Math.min(8,Math.floor((t-q.at)/56));
 if(phase===q.phase)return;
 q.phase=phase;
 eraseFlutter();flPose=null;flKey=-1;flDraws++;
 if(phase===8){q.done=true;return;}
 const u=phase/8,e=u*u*(3-2*u),x=q.from.x+(28-q.from.x)*e,y=q.from.y+(9-q.from.y)*e;
 flPose={x,y,k:-1};
 paintFlutter(x,y,-.28*e,.80-.40*e,(1-e)*(.98-.1*u));
}
function flutterAt(t){
 if(!flutter||M!==1)return;
 const hero=getPath().at(d),near=Math.hypot(hero[0]-1044,hero[1]-610)<235;
 if(drizzle){shelterFlutter(t,near);return;}
 if(flutterShelter){eraseFlutter();flPose=null;flKey=-2;flutterShelter=null;}
 const canLand=flutterRest&&near&&!quiet&&!moving&&southRoute===lower;
 if(!near){flQuietSince=null;flSettled=false;flutterLanding=null;}
 else if(canLand&&flQuietSince===null)flQuietSince=t;
 else if(!canLand&&!flSettled){flQuietSince=null;flutterLanding=null;}
 const age=flQuietSince===null?0:t-flQuietSince;
 if(age>=1650)flSettled=true;
 const settling=flutterRest&&age>=850&&!flSettled;
 if((settling||flSettled)&&!flutterLanding){
  const from=flutterOrbitAt(Math.floor(sceneClock(t)/84)%36);
  flutterLanding={x:flPose?.x??from.x,y:flPose?.y??from.y};
 }
 const k=!near?-1:quiet?0:flSettled?36:settling?37+Math.min(9,Math.floor((age-850)/84)):Math.floor(sceneClock(t)/84)%36;
 if(flResume&&quiet&&!moving){
  if(flResume.pending||catHeading===flResume.gaze){catHeading=flResume.heading;draw();}
  flResume=null;
 }
 if(flResume&&moving)flResume=null;
 if(flResume?.pending&&!moving&&!quiet){
  const g=flResume,step=Math.floor((t-g.at)/94);
  const n=Math.min(g.span,step);
  const aim=(g.heading+g.step*n+8)%8;
  if(catHeading!==aim){catHeading=aim;draw();}
  if(n===g.span)g.pending=false;
 }
 if(flResume&&t>=flResume.until&&!moving){catHeading=flResume.heading;flResume=null;draw();}
 if(quiet&&near&&flPose)return;
 if(k!==flKey){
  flKey=k;flDraws++;
  eraseFlutter();
  flPose=null;
  if(k>=0){
   const phase=k>=37?Math.floor(sceneClock(t)/84)%36:k,p=phase*Math.PI/18;
   const settle=k===36?1:k>=37?Math.min(1,(k-37)/9):0;
   const {x:orbitX,y:orbitY}=(settling||flSettled)&&flutterLanding?flutterLanding:flutterOrbitAt(phase);
   const eased=settle*settle*(3-2*settle);
   const x=orbitX+(flutterPerch[0]-orbitX)*eased,y=orbitY+(flutterPerch[1]-orbitY)*eased;
   const lift=(.47+.53*Math.abs(Math.cos(p*5)))*(1-eased)+.44*eased;
   const ground=eased>=.73;flPose={x,y,k,ground};
   if(ground)paintFlutterPerch(Math.min(1,(eased-.68)/.32));
   paintFlutter(x,y,.18*Math.cos(p)*(1-eased)-.30*eased,lift);
  }
 }
 if(!quiet&&flPose&&!moving&&!seating&&southRoute===lower&&(!flutterRest||flSettled)&&t-lastFlutterTurn>=1800000){
  const here=catPoint(getPath(),catD),target=[2*(flutterBox[0]+flPose.x),2*(flutterBox[1]+flPose.y)];
  const heading=face(here,target);
  if(Math.hypot(here[0]-target[0],here[1]-target[1])<(flutterRest?155:120)&&heading!==catHeading){
   lastFlutterTurn=storyStamp("flutter",t);flTurn++;
   if(flutterRest){
    const d=(heading-catHeading+8)%8;
    flResume={heading:catHeading,gaze:heading,until:t+2550,at:t,step:d<=4?1:-1,span:Math.min(d,8-d),pending:true};
   }else{catHeading=heading;draw();}
  }
 }
}
const driftBox=[322,278,72,122],driftDensity=3;
const drift=window.__districtRequest?.id==='west'&&window.__districtRequest?.creekLeaf&&oakLeaf?make(...driftBox.slice(2).map(n=>n*driftDensity)):null;
const driftQ=drift?.getContext('2d');
if(driftQ)driftQ.scale(driftDensity,driftDensity);
const driftArt=drift?(()=>{// Tint directly at the original leaf's pixel size; only the final
 // scene render maps it to the authored 14 × 10 world footprint.
 const w=oakLeaf.naturalWidth,h=oakLeaf.naturalHeight;
 const q=make(w,h).getContext('2d');q.drawImage(oakLeaf,0,0);q.scale(w/14,h/10);q.globalCompositeOperation='source-atop';
 const g=q.createLinearGradient(0,1,13,8);g.addColorStop(0,'rgba(255,204,113,.58)');g.addColorStop(.55,'rgba(197,135,61,.20)');g.addColorStop(1,'rgba(57,51,25,.24)');
 q.fillStyle=g;q.fillRect(0,0,14,10);return q.canvas;})():null;
const driftClearPaths=[];
let driftCrop=null,driftClearArea=0,driftWake=null,driftWakeBuilds=0,driftWetPath=null;
function makeDriftWake(){
 const a=make(32*driftDensity,30*driftDensity),q=a.getContext('2d');q.scale(driftDensity,driftDensity);q.translate(16,4);
 const grad=q.createLinearGradient(0,0,0,23);
 grad.addColorStop(0,'rgba(252,230,171,.84)');grad.addColorStop(.31,'rgba(215,236,204,.66)');grad.addColorStop(.63,'rgba(153,207,192,.40)');grad.addColorStop(1,'rgba(153,207,192,0)');
 q.strokeStyle=grad;q.lineWidth=1.18;q.lineCap='round';
 for(const side of [-1,1]){
  q.beginPath();q.moveTo(side,0);q.quadraticCurveTo(side*4,5,side*10,13);q.quadraticCurveTo(side*13,16,side*14,22);q.stroke();
 }
 const film=q.createLinearGradient(0,0,0,20);
 film.addColorStop(0,'rgba(251,228,169,.72)');
 film.addColorStop(.48,'rgba(204,233,215,.55)');
 film.addColorStop(1,'rgba(163,219,219,0)');
 q.strokeStyle=film;q.lineWidth=1.15;q.beginPath();
 q.moveTo(-3,1.15);q.quadraticCurveTo(0,-.45,3,1.15);
 q.moveTo(-1,4);q.quadraticCurveTo(-4,8,-2,12);
 q.moveTo(1,10);q.quadraticCurveTo(3,14,1,19);q.stroke();
 return a;
}
// The drift has 34 authored time slots. Both the wake and its erase
// bounds share the same cached tangent and spread for each slot.
const driftPoses=[];
function driftPose(k){
 return driftPoses[k]??=(()=>{
  const u=k/33,angle=Math.atan((11*6.2*Math.cos(u*6.2)+6)/101);
  return {u,x:32+Math.sin(u*6.2)*11+6*u,y:8+101*u,angle,
   a:Math.cos(angle),b:Math.sin(angle),spread:.66+.10*Math.sin(k*.43),
   rotation:-.4+Math.sin(u*5)*.45};
 })();
}
function driftInkBoxes(x,y,k,wake){
 const v=Math.floor(y),u=Math.floor(x),out=[[u-9,v-9,19,19]];
 if(!wake)return out;
 const {a,b,spread:sx}=driftPose(k);
 for(const side of [-1,1])for(const [i,j,l,h] of [[-1,5,-1,12],[4,11,8,18],[9,15,14,23]]){
  const pts=[i,j].flatMap(px=>[l,h].map(py=>[x+side*px*sx*a-py*.82*b,y-1-side*px*sx*b-py*.82*a]));
  const X=Math.floor(Math.min(...pts.map(p=>p[0]))-1),Y=Math.floor(Math.min(...pts.map(p=>p[1]))-1);
  const W=Math.ceil(Math.max(...pts.map(p=>p[0]))+1)-X,H=Math.ceil(Math.max(...pts.map(p=>p[1]))+1)-Y;
  out.push([X,Y,W,H]);
 }
 return out;
}
function paintDriftWake(q,x,y,k,opacity){
 // Downstream travel points down; trail points behind it, up the creek.
 const [l,t,w,h]=driftBox,water=(i,j)=>outmask.data[(Math.floor((t+j)*234/471)*416+Math.floor((l+i)*416/836))*4+3]>=176;
 if(!water(Math.floor(x),Math.floor(y))||!water(Math.floor(x),Math.floor(y-10)))return false;
 if(!driftWake){driftWake=makeDriftWake();driftWakeBuilds++;}
 if(!driftWetPath){
  // Merge vertically adjacent equal runs; the clip covers exactly the
  // same native water pixels, independent of the wake's tangent.
  driftWetPath=new Path2D();
  let previous=new Map();
  for(let j=0;j<=h;j++){
   const active=new Map();
   if(j<h)for(let i=0;i<w;){
    if(!water(i,j)){i++;continue;}let k=i+1;while(k<w&&water(k,j))k++;
    const key=i*w+k,prior=previous.get(key);
    active.set(key,prior??[i,j,k-i]);i=k;
   }
   for(const [key,[x,y,width]] of previous)if(!active.has(key))driftWetPath.rect(x,y,width,j-y);
   previous=active;
  }
 }
 const {spread,angle}=driftPose(k);
 q.save();q.clip(driftWetPath);q.globalAlpha=opacity*.88;q.translate(x,y-1);q.rotate(-angle);q.scale(spread,-.82);q.drawImage(driftWake,-16,-4,32,30);q.restore();return true;
}
function clearDriftInk(){if(!driftCrop)return;driftQ.save();driftQ.clip(driftCrop);driftQ.clearRect(0,0,72,122);driftQ.restore();driftCrop=null;}
let driftStart=null,driftKey=-1,driftPaints=0,driftPos=null,driftGlance=null,driftTurns=0,driftTracks=0,lastDrift=-Infinity;
if(drift){
 drift.id='west-drift-leaf';drift.setAttribute('aria-hidden','true');
 Object.assign(drift.style,{left:(100*driftBox[0]/836)+'%',top:(100*driftBox[1]/471)+'%',width:(100*driftBox[2]/836)+'%',height:(100*driftBox[3]/471)+'%',pointerEvents:'none'});
 c.before(drift);
}
function stopDrift(repaint=true){
 driftStart=null;driftPos=null;
 if(driftKey>=0){clearDriftInk();driftPaints++;}
 driftKey=-1;
 if(driftGlance!==null){catHeading=driftGlance;driftGlance=null;if(repaint)draw();}
}
function updateDrift(t){
 if(driftStart===null||t<driftStart)return;
 if(quiet||M!==2||moving||westCaption?.hidden){stopDrift();return;}
 const k=Math.floor((t-driftStart)/80);
 if(k>=34){stopDrift();return;}
 if(k===driftKey)return;
 driftKey=k;driftPaints++;
 const {x,y,rotation}=driftPose(k);
 driftPos=[driftBox[0]+x,driftBox[1]+y];
 clearDriftInk();
 const opacity=Math.min(1,(k+1)/4,(34-k)/4),wake=paintDriftWake(driftQ,x,y,k,opacity);
 const slot=k*2+Number(wake);if(!driftClearPaths[slot]){const clip=new Path2D();for(const rect of driftInkBoxes(x,y,k,wake))clip.rect(...rect);driftClearPaths[slot]=clip;}driftCrop=driftClearPaths[slot];driftQ.save();
 driftQ.translate(x,y);driftQ.rotate(rotation);
 driftQ.globalAlpha=opacity;
 driftQ.drawImage(driftArt,-7,-5,14,10);driftQ.restore();
 if(k>=11&&k<23&&driftGlance===null&&!westRoutine&&!bridgeAlert&&leafRestFrame<0&&!rainLook){
  const toward=face(westCatPoint(catD),driftPos.map(x=>x*2));
  // Looking straight at the leaf is still a response. Repaint the
  // interaction target even when no visible heading change is needed.
  driftGlance=catHeading;
  if(toward!==catHeading){catHeading=toward;driftTurns++;}
  draw();
 }
 else if(k>=11&&k<23&&driftGlance!==null&&!westRoutine&&!bridgeAlert&&leafRestFrame<0&&!rainLook){
  const following=face(westCatPoint(catD),driftPos.map(p=>p*2));
  if(following!==catHeading){catHeading=following;driftTracks++;draw();}
 }
 if(k>=23&&driftGlance!==null){catHeading=driftGlance;driftGlance=null;draw();}
}
window.__creekLeafProof=()=>({on:!!drift,pos:driftPos,paints:driftPaints,turns:driftTurns,watching:driftGlance!==null,catHeading,hero:toWest(westActorPoint(d)),cat:toWest(westCatPoint(catD)),draws:drawTicks});
const shareRain=!!window.__districtRequest?.sharedWeather,southRain=shareRain&&window.__districtRequest?.id==='south';
const creekWeather=(window.__districtRequest?.id==='west'&&!!window.__districtRequest?.creekWeather)||southRain;
const mistCanvas=creekWeather?make(418,236):null,mistQ=mistCanvas?.getContext('2d');
let rainTone=null,rainToneBuilds=0,dryCatAt=null;
let rainToggle=null,drizzle=false,rainKey=-1,rainPaints=0,rainOrigin=0,rainReaction=false,rainGlances=0,rainImpacts=0;
let rainLook=null,rainReturns=0,rainCanopyStreaks=0,rainOpenStreaks=0,lastWeatherLook=-Infinity,weatherStarted=0,rainCarried=0,weatherReads=0,threads=null;
function rainRandom(n){n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);return((n^(n>>>16))>>>0)/4294967296;}
const makeThreads=()=>Array.from({length:88},(_,i)=>({x:12+396*rainRandom(i+120),y:51+182*rainRandom(i+890),shift:rainRandom(i+32),speed:710+rainRandom(i+319)*530,len:5+6*rainRandom(i+150),width:i%5===0?1.1:.68}));
// The mask describes screen-space foliage shelter only, not world collision.
function rainShelter(x,y){
 const sq=(a,b)=>a*a+b*b;
 const d=southRain?Math.min(sq((x-357)/104,(y-37)/73),sq((x-51)/64,(y-16)/38)):sq((x-54)/96,(y-14)/62);
 if(d>=1)return 0;if(d<=.49*.49)return 1;
 return 1-((Math.sqrt(d)-.49)/.51)**2;
}
const isWaterLanding=d=>{
 if(southRain){const x=Math.floor(d.x*836/418),y=Math.floor(d.y*471/236)-38;return x>=0&&x<W&&y>=0&&y<H&&mask.data[(y*W+x)*4+3]>222;}
 const x=d.x*416/418,y=d.y*234/236;
 return outmask.data[(Math.floor(y)*416+Math.floor(x))*4+3]>220&&alpha(x,y)<100;
};
const rainImpactStamps=[];
let rainStampBuilds=0;
function impactStamp(i){
 if(rainImpactStamps[i])return rainImpactStamps[i];
 const tile=make(15,11),q=tile.getContext('2d'),a=i/15;
 const radius=1+a*3,depth=.5+a*1.4;
 q.translate(7.5,5.5);q.lineCap='round';
 q.strokeStyle='rgba(214,237,234,'+(.50*(1-a))+')';q.lineWidth=.72;
 q.beginPath();q.ellipse(0,0,radius,depth,0,3.48,5.97);q.stroke();
 q.strokeStyle='rgba(135,190,191,'+(.27*(1-a))+')';q.lineWidth=.63;
 q.beginPath();q.ellipse(0,.33,radius,depth,0,.15,2.76);q.stroke();
 rainStampBuilds++;
 return rainImpactStamps[i]=tile;
}
function wetImpactAt(x,y){return isWaterLanding({x,y});}
// The deck drains from existing exposed edges into open water. These are
// separate from rain across the screen, the wet boards, and collision.
const runoffBox=[66,230,111,116];
const runoffCandidates=[[100,244,0],[118,253,7],[142,275,13]];
const runoffSources=southRain?runoffCandidates.flatMap(([x,y,offset])=>{
 for(let drop=29;drop<=61;drop+=2){
  const tx=x-(offset===0?8:6),ty=y+drop;
  if([[-1,0],[0,0],[1,0],[0,1]].every(([a,b])=>wetImpactAt((tx+a)/2,(ty+b)/2)))return [[x,y,tx,ty,offset]];
 }
 return [];
}):[];
// Derive the impact silhouette from the original Meadow raster at
// its source pixel pitch. The strike point itself remains the same.
let runoffClips=null,runoffMaskBuilds=0,runoffMaskDensity=0,runoffMaskReadPixels=0;
function ensureRunoffClips(){
 if(runoffClips)return runoffClips;
 const [l,t,w,h]=runoffBox;
 const {q,scale:D}=nativeMaterial(meadow,runoffBox);
 const matte=pierWaterMatte(q,D,runoffBox);
 const mask=matte.getContext('2d');
 runoffMaskBuilds++;runoffMaskDensity=D;
 runoffClips=runoffSources.map(([, ,x,y])=>{
  const x0=Math.max(0,(x-l-11)*D),x1=Math.min(w*D,(x-l+12)*D);
  const y0=Math.max(0,(y-t-6)*D),y1=Math.min(h*D,(y-t+7)*D),W=x1-x0;
  const p=new Path2D();if(W<=0||y1<=y0)return p;
  const data=mask.getImageData(x0,y0,W,y1-y0).data;
  runoffMaskReadPixels+=W*(y1-y0);
  for(let b=0;b<y1-y0;b++)for(let a=0;a<W;){
   if(data[(b*W+a)*4+3]<=222){a++;continue;}
   let next=a+1;while(next<W&&data[(b*W+next)*4+3]>222)next++;
   p.rect(l+(x0+a)/D,t+(y0+b)/D,(next-a)/D,1/D);a=next;
  }
  return p;
 });
 return runoffClips;
}
let runoff=null,runoffPhase=-1,runoffPaints=0,runoffDirty=0;
const runoffDensity=2,runoffTiles=new Map();
let runoffScratch=null,runoffScratchLast=null;
let runoffReferenceReads=0,runoffSliceReads=0;
function runoffTile(phase,full=false){
 if(!full&&runoffTiles.has(phase))return runoffTiles.get(phase);
 const [l,t,w,h]=runoffBox, marks=[];
 let L=l+w,T=t+h,R=l,B=t;
 const bound=(x,y,r,b)=>{L=Math.min(L,x);T=Math.min(T,y);R=Math.max(R,r);B=Math.max(B,b);};
 for(const [j,[x,y,tx,ty,offset]] of runoffSources.entries()){
  const k=(phase+offset)%24;
  if(k>0&&k<9){
   const f=k/8,xx=x+(tx-x)*f,yy=y+(ty-y)*f*f,y0=Math.max(y,yy-(4+4*f));
   marks.push({fall:true,x:xx,y:yy,y0,lo:xx-2,hi:xx+2.5,top:y0-2,bottom:yy+2});bound(xx-2,y0-2,xx+2.5,yy+2);
  }else if(k>=9&&k<17){
   const f=(k-9)/8,rx=1.2+6*f,ry=.60+2.3*f;
   marks.push({x:tx,y:ty,f,rx,ry,clip:ensureRunoffClips()[j],lo:tx-rx-2,hi:tx+rx+2,top:ty-ry-2,bottom:ty+ry+2});bound(tx-rx-2,ty-ry-2,tx+rx+2,ty+ry+2);
  }
 }
 if(!marks.length){runoffTiles.set(phase,null);return null;}
 const D=runoffDensity;
 const x0=Math.max(l*D,Math.floor(L*D)),y0=Math.max(t*D,Math.floor(T*D));
 const width=Math.min((l+w)*D,Math.ceil(R*D))-x0,height=Math.min((t+h)*D,Math.ceil(B*D))-y0;
 if(width<=0||height<=0){runoffTiles.set(phase,null);return null;}
 // Reuse one work surface aligned to the scene. Scan only the near
 // footprint; a stable transform keeps thin gradients pixel consistent.
 const tmp=runoffScratch??=make(w*D,h*D),q=tmp.getContext('2d',{willReadFrequently:true});
 if(runoffScratchLast){q.setTransform(1,0,0,1,0,0);q.clearRect(...runoffScratchLast);}
 const sx=x0-l*D,sy=y0-t*D;
 runoffScratchLast=[sx,sy,width,height];
 q.setTransform(D,0,0,D,-l*D,-t*D);
 for(const mark of marks){
  const {x,y}=mark;
  if(mark.fall){
   const line=q.createLinearGradient(x,y-8,x,y+1);
   line.addColorStop(0,'rgba(225,241,232,0)');line.addColorStop(.52,'rgba(167,208,198,.30)');line.addColorStop(1,'rgba(231,246,232,.71)');
   q.strokeStyle=line;q.lineWidth=1.35;q.lineCap='round';
   q.beginPath();q.moveTo(x+.55,mark.y0);q.quadraticCurveTo(x+.24,(mark.y0+y)/2,x,y);q.stroke();
   q.beginPath();q.ellipse(x,y-.5,.82,1.25,0,0,Math.PI*2);q.fillStyle='rgba(213,239,231,.62)';q.fill();
   q.beginPath();q.ellipse(x-.33,y-.82,.30,.68,-.24,0,Math.PI*2);q.fillStyle='rgba(255,249,218,.76)';q.fill();
  }else{
   q.save();q.clip(mark.clip);
   q.strokeStyle='rgba(26,70,65,'+(.72*(1-mark.f))+')';q.lineWidth=.88;
   q.beginPath();q.ellipse(x,y+.66,mark.rx*.96,mark.ry*.88,0,.22,2.88);q.stroke();
   q.strokeStyle='rgba(217,240,231,'+(.72*(1-mark.f))+')';q.lineWidth=.72;
   q.beginPath();q.ellipse(x,y,mark.rx,mark.ry,0,.3,2.65);q.stroke();
   q.strokeStyle='rgba(239,239,201,'+(.73*(1-mark.f))+')';q.lineWidth=.72;
   q.beginPath();q.ellipse(x,y-.35,mark.rx*.92,mark.ry*.91,0,3.18,5.75);q.stroke();
   if(mark.f>.20&&mark.f<.81){
    const g=q.createLinearGradient(x-mark.rx,y,x+mark.rx,y),fade=Math.sin((mark.f-.20)/.61*Math.PI)*(1-mark.f);
    g.addColorStop(0,'rgba(214,233,211,0)');
    g.addColorStop(.42,'rgba(234,219,167,'+(.85*fade)+')');
    g.addColorStop(1,'rgba(184,219,202,0)');
    q.strokeStyle=g;q.lineWidth=.88;
    q.beginPath();q.ellipse(x+.25,y+.4,mark.rx*.78,mark.ry*.56,-.1,3.35,5.04);q.stroke();
   }
   // A shallow drop pushes two dim creases outward under the bright lip.
   // The same native water stencil prevents any paint on the decking.
   if(mark.f>.13&&mark.f<.82){
    q.lineWidth=.64;q.strokeStyle='rgba(24,68,65,'+(.48*(1-mark.f))+')';
    for(const [lo,hi] of [[.27,.94],[1.25,2.34]]){
     q.beginPath();q.ellipse(x+.08,y+.71,mark.rx*.82,mark.ry*.68,-.14,lo,hi);q.stroke();
    }
   }
   if(mark.f<.69){
    const fade=Math.max(0,1-mark.f/.69);
    q.fillStyle='rgba(245,242,203,'+(fade*.47)+')';
    q.beginPath();q.ellipse(x-mark.rx*.64,y-mark.ry*.24,.59,.35,0,0,Math.PI*2);q.fill();
    q.fillStyle='rgba(187,225,211,'+(fade*.36)+')';
    q.beginPath();q.ellipse(x+mark.rx*.61,y+mark.ry*.22,.78,.33,0,0,Math.PI*2);q.fill();
   }
   q.restore();
  }
 }
 // Read alpha only in the disjoint mark slices; gaps between drops
 // never enter a CPU readback. Keep whole union as diagnostic reference.
 // Use the true horizontal support of the active marks. Keep overlapping
 // regions merged so translucent marks are transferred only once.
 const intervals=marks.map(m=>[Math.floor((m.lo-l)*D),Math.ceil((m.hi-l)*D)]).sort((a,b)=>a[0]-b[0]);
 const strips=[];
 for(const [x0,x1] of intervals){
  const last=strips.at(-1);
  if(last&&x0<=last[1]+2)last[1]=Math.max(last[1],x1);
  else strips.push([x0,x1]);
 }
 const out=[],bounds=full?null:marks.map(m=>[Math.floor((m.lo-l)*D),Math.ceil((m.hi-l)*D),Math.floor((m.top-t)*D),Math.ceil((m.bottom-t)*D)]);
 for(const [start,stop] of full?[[sx,sx+width]]:strips){
  const local=bounds?.filter(([a,b])=>a<stop&&b>start);
  const L=full?sx:Math.max(sx,start),R=full?sx+width:Math.min(sx+width,stop);
  const T=full?sy:Math.max(sy,Math.min(...local.map(a=>a[2]))),B=full?sy+height:Math.min(sy+height,Math.max(...local.map(a=>a[3])));
  const W=R-L,H=B-T;if(W<=0||H<=0)continue;
  if(full)runoffReferenceReads+=W*H;else runoffSliceReads+=W*H;
  const a=q.getImageData(L,T,W,H).data;
  let x=W,y=H,r=-1,b=-1;
  for(let v=0;v<H;v++)for(let u=0;u<W;u++)if(a[(v*W+u)*4+3]){x=Math.min(x,u);y=Math.min(y,v);r=Math.max(r,u);b=Math.max(b,v);}
  if(r<x)continue;
  const ink=make(r-x+1,b-y+1);ink.getContext('2d').drawImage(tmp,L+x,T+y,ink.width,ink.height,0,0,ink.width,ink.height);
  out.push({ink,x:L+x,y:T+y});
 }
 if(!full)runoffTiles.set(phase,out);
 return out;
}
function stopRunoff(){
 if(runoff){runoff.ink.style.visibility='hidden';
  for(const a of runoff.last??[])runoff.q.clearRect(a.x,a.y,a.ink.width,a.ink.height);
  runoff.last=null;
 }
 runoffPhase=-1;
}
function paintRunoff(k){
 if(!runoffSources.length||quiet||M!==1){if(runoffPhase>=0)stopRunoff();return;}
 const phase=((k%24)+24)%24;if(phase===runoffPhase)return;
 if(!runoff){
  const [x,y,w,h]=runoffBox,ink=make(w*runoffDensity,h*runoffDensity),q=ink.getContext('2d');
  ink.id='meadow-deck-runoff';ink.setAttribute('aria-hidden','true');
  Object.assign(ink.style,{left:x/8.36+'%',top:y/4.71+'%',width:w/8.36+'%',height:h/4.71+'%',pointerEvents:'none'});
  c.before(ink);runoff={ink,q,last:null};
 }
 const {ink,q,last}=runoff, tile=runoffTile(phase);
 for(const a of last??[]){q.clearRect(a.x,a.y,a.ink.width,a.ink.height);runoffDirty+=a.ink.width*a.ink.height;}
 for(const a of tile??[]){q.drawImage(a.ink,a.x,a.y);runoffDirty+=a.ink.width*a.ink.height;}
 runoff.last=tile;ink.style.visibility='visible';runoffPhase=phase;runoffPaints++;
}
function runoffForCat(root){
 if(runoffSources.length===0||viewCaption?.hidden!==false||southRoute!==paths[1]||root[1]<280||root[1]>560)return null;
 let best=null,limit=510*510;
 for(const [, ,x,y] of runoffSources){
  const dx=root[0]-x*2,dy=root[1]-y*2,len=dx*dx+dy*dy;
  if(len<limit||(!best&&len===limit)){best=[x*2,y*2];limit=len;}
 }
 return best;
}
function impactClip(drop){
 let all=true;const path=new Path2D(),x=Math.ceil(drop.x-6),y=Math.ceil(drop.y-4);
 for(let j=y;j<y+9;j++)for(let i=x;i<x+13;){
  if(!wetImpactAt(i+.5,j+.5)){all=false;i++;continue;}
  let k=i+1;while(k<x+13&&wetImpactAt(k+.5,j+.5))k++;
  path.rect(i,j,k-i,1);i=k;
 }
 return all?null:path;
}
function rainLookup(){
 if(threads)return;threads=makeThreads();
 for(let n=0;n<threads.length;n++){
  const drop=threads[n];drop.water=isWaterLanding(drop);weatherReads++;
  // One subset belongs behind the bridge; keep the others in front.
  // Intersect the fixed drop line with the authored deck alpha only once.
  if(southRain||n%3===0||drop.y<95)continue;
  for(let y=95;y<=Math.min(146,drop.y);y+=.75){
   const x=drop.x+(drop.y-y)*.13;
   if(x>=100&&x<=207&&alpha(x*416/418,y*234/236)>225){
    drop.bridgeCut=y;drop.water=false;break;
   }
  }
 }
 for(const d of threads)if(d.water)d.waterClip=impactClip(d);
}
function endRainLook(keepHeading=false){
 if(!rainLook)return;
 const {prev,aim,station,kind}=rainLook;rainLook=null;
 if(poolCatNotice?.textContent===recentlyDryFacingLabel||kind==='runoff'&&[runoffCatLabel,runoffTurnLabel,runoffFacingLabel,recentlyDryCatLabel].includes(poolCatNotice?.textContent)||poolCatNotice?.textContent==='橘白貓停在岸上，朝雨落的地方看。'||kind==='lowWet'&&[lowerRainCatLabel,lowerRainTurnLabel,lowWetFacingLabel,recentlyDryPathLabel].includes(poolCatNotice?.textContent)){
  poolCatNotice.hidden=true;poolCatUntil=0;
 }
 if(!keepHeading&&!moving&&!seating&&!westRoutine&&!bridgeAlert&&leafRestFrame<0&&catD===station&&catHeading===aim){
  if(catHeading!==prev){catHeading=prev;rainReturns++;draw();}
 }
}
if(mistCanvas){
 const stage=document.querySelector('#stage');
 mistCanvas.id='west-drizzle-layer';mistCanvas.hidden=true;mistCanvas.style.visibility='hidden';mistCanvas.setAttribute('aria-hidden','true');
 Object.assign(mistCanvas.style,{inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
 c.after(mistCanvas);
 rainToggle=document.createElement('button');rainToggle.id='test-creek-drizzle';rainToggle.type='button';rainToggle.textContent='微雨';rainToggle.setAttribute('aria-pressed','false');
 Object.assign(rainToggle.style,{position:'absolute',right:'8px',top:'8px',color:'#fff5e6',background:'#344249',border:'1px solid #afbcbe',borderRadius:'6px',font:'600 12px sans-serif',padding:'8px'});
 rainToggle.addEventListener('click',()=>setDistrictRain(!drizzle));
 stage.append(rainToggle);
}
function paintRainTone(){
 if(!rainTone){
  rainTone=make(209,118);rainTone.id='district-rain-tone';rainTone.setAttribute('aria-hidden','true');
  Object.assign(rainTone.style,{inset:'0',width:'100%',height:'100%',pointerEvents:'none',opacity:'0'});
  const g=rainTone.getContext('2d');
  const [x,y,w]=southRain?[62,91,108]:[100,82,83];
  const haze=g.createRadialGradient(x,y,0,x,y,w);
  haze.addColorStop(0,'rgba(43,85,103,.23)');haze.addColorStop(.5,'rgba(45,83,98,.13)');haze.addColorStop(1,'rgba(45,83,98,0)');
  g.fillStyle=haze;g.fillRect(0,0,209,118);c.before(rainTone);rainToneBuilds++;
 }
 rainTone.hidden=false;rainTone.style.visibility='visible';
 rainTone.style.transition=quiet||rainCarried>=620?'none':'opacity 520ms ease-in';
 rainTone.style.opacity='1';
}
function fadeRainTone(){
 if(!rainTone)return;
 rainTone.style.transition=quiet?'none':'opacity 620ms ease-out';
 rainTone.style.opacity='0';
}
// Wet wood is baked once as a small material layer, physically separate
// from moving drops and scenery. Fade as the surface dries.
const wetDeckBox=[116,199,161,65];
const wetDeckSurface=[[122,218],[218,199],[273,216],[267,228],[191,259],[157,244],[123,233]];
let wetDeck=null,wetDeckPaintBox=wetDeckBox,wetDeckBuilds=0,wetDeckScans=null;
const wetArchBox=[182,194,209,86];
let wetArch=null,wetArchDraws=0;
let rainApproachDefers=0,rainAim=null;
function paintWetArch(immediate=false){
 if(M!==2||southRain)return;
 if(!wetArch){
  const [x,y,w,h]=wetArchBox;wetArch=make(w,h);wetArch.id='west-wet-arch';
  wetArch.setAttribute('aria-hidden','true');
  Object.assign(wetArch.style,{left:x/8.36+'%',top:y/4.71+'%',width:w/8.36+'%',height:h/4.71+'%',pointerEvents:'none',opacity:'0'});
  const q=wetArch.getContext('2d');
  // Dew follows the existing stone relief, not a new drawn stripe.
  const src=make(w,h),q0=src.getContext('2d',{willReadFrequently:true});
  q0.drawImage(getBase(2),x,y,w,h,0,0,w,h);
  const rgb=q0.getImageData(0,0,w,h).data;
  q0.clearRect(0,0,w,h);q0.drawImage(getDeckMask(),x,y,w,h,0,0,w,h);
  const matte=q0.getImageData(0,0,w,h).data, out=q.createImageData(w,h);
  const bw=(j)=>(.2126*rgb[j]+.7152*rgb[j+1]+.0722*rgb[j+2]);
  for(let y=0;y<h;y++){
   const start=y*w*4;let a=0,b=w-1;
   while(a<w&&!matte[start+a*4+3])a++;
   if(a===w)continue;
   while(b>a&&!matte[start+b*4+3])b--;
   for(let j=start+a*4;j<=start+b*4;j+=4){
   const alpha=matte[j+3];if(!alpha)continue;
   const val=bw(j),above=j>=w*4?bw(j-w*4):val;
   const intensity=Math.max(0,Math.min(1,(val-82)/115));
   const rim=Math.max(0,Math.min(1,(val-above-3)/22))*intensity;
   const z=intensity*.45+rim*.55;
   out.data[j]=Math.round(20+142*z);out.data[j+1]=Math.round(32+144*z);out.data[j+2]=Math.round(36+133*z);
   out.data[j+3]=Math.round(alpha*(.39-.22*intensity+.11*rim));
  }
  }
  q.putImageData(out,0,0);
  c.before(wetArch);wetArchDraws++;
 }
 wetArch.style.transition=quiet||immediate?'none':'opacity 900ms ease-in-out';
 wetArch.style.opacity='1';
}
function dryWetArch(){
 if(!wetArch)return;
 wetArch.style.transition=quiet?'none':'opacity 1100ms ease-out';wetArch.style.opacity='0';
}
function westRainWatch(root,tRainFocus){
 const p=toWest(root),[x,y]=p;
 if(alpha(x,y)>140&&x>=105&&x<=191)return null;
 const target=x>196?toWorld([177,109]):toWorld([153,179]);
 // Aim at the nearest real drop on this side of the river, not at an
 // empty fixed coordinates. Keep the old side if nothing is nearby.
 let found=null,dist=104;
 for(const d of threads??[]){
  if(!d.water)continue;
  const u=(tRainFocus/d.speed+d.shift)%1;
  if(u<.83||u>=.975)continue;
  const xy=[d.x*4,d.y*942/236],gap=Math.hypot(xy[0]-target[0],xy[1]-target[1]);
  if(gap<dist){dist=gap;found=xy;}
 }
 return found??target;
}
window.wetArch810=()=>{
 if(!wetArch)return null;
 const [x,y,w,h]=wetArchBox,a=raw(wetArch);
 const b=getDeckMask().getContext('2d').getImageData(x,y,w,h).data;
 let paint=0,spill=0;
 for(let i=3;i<a.length;i+=4)if(a[i]){paint++;if(!b[i])spill++;}
 return {box:wetArchBox,draws:wetArchDraws,paint,spill,opacity:+getComputedStyle(wetArch).opacity,
  rainPaints,aim:rainAim,approachDefers:rainApproachDefers,look:rainLook};
};

function paintWetDeck(immediate=false){
 if(!southRain)return;
 if(!wetDeck){
  const [x,y,w,h]=wetDeckBox;
  const D=2, layer=make(w*D,h*D),q=layer.getContext('2d',{willReadFrequently:true});
  q.scale(D,D);q.translate(-x,-y);q.save();q.beginPath();
  wetDeckSurface.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();q.clip();
  const ink=q.createLinearGradient(118,215,244,252);ink.addColorStop(0,'rgba(54,43,34,.15)');ink.addColorStop(.45,'rgba(49,41,33,.33)');ink.addColorStop(1,'rgba(49,42,38,.14)');
  q.fillStyle=ink;q.fillRect(x,y,w,h);
  for(const [ax,ay,bx,by] of [[154,231,208,214],[172,239,224,221],[182,244,252,219],[198,248,245,231]]){
   const seam=q.createLinearGradient(ax,ay,bx,by);seam.addColorStop(0,'rgba(29,20,15,0)');seam.addColorStop(.45,'rgba(29,20,15,.26)');seam.addColorStop(1,'rgba(29,20,15,0)');
   q.beginPath();q.moveTo(ax,ay);q.lineTo(bx,by);q.strokeStyle=seam;q.lineWidth=1.25;q.stroke();
  }
  // Keep the wet board gloss below the actual bench silhouette.
  // The source-aligned front is shared with actor occlusion.
  q.restore();
  q.globalCompositeOperation='destination-out';q.drawImage(benchFront,203.5,191,68,38);
  q.globalCompositeOperation='source-over';
  // Intersect with the authored top face at the same native origin,
  // avoiding the clip backend's faint coverage beyond that silhouette.
  const topMask=make(layer.width,layer.height).getContext('2d',{willReadFrequently:true});
  topMask.scale(D,D);topMask.translate(-x,-y);topMask.beginPath();
  wetDeckSurface.forEach(([u,v],i)=>i?topMask.lineTo(u,v):topMask.moveTo(u,v));topMask.closePath();topMask.fill();
  const W=layer.width,H=layer.height;
  

  // The furthest vertices bound the only rows and columns with painted
  // material. Keep a two-native-pixel margin for coverage at the edge.
  const x0=Math.max(0,(122-x)*D-2),x1=Math.min(W,(273-x)*D+2);
  const y0=Math.max(0,(199-y)*D-2),y1=Math.min(H,(259-y)*D+2);
  const mw=x1-x0,mh=y1-y0;
  const pixels=q.getImageData(x0,y0,mw,mh),a=pixels.data;
  const m=topMask.getImageData(x0,y0,mw,mh).data;
  const nx=Math.max(0,x0-2),ny=Math.max(0,y0-2),nw=x1-nx,nh=y1-ny;
  // Use the unscaled source block directly before pixel arithmetic.
  const source=make(nw,nh).getContext('2d',{willReadFrequently:true});
  source.drawImage(meadow,x*D+nx,Math.round(y*meadow.naturalHeight/471)+ny,nw,nh,0,0,nw,nh);
  const native=source.getImageData(0,0,nw,nh).data;
  const ix=(u,v)=>4*((v-ny)*nw+u-nx);
  wetDeckScans=[nw*nh,mw*mh];
  let l=W,t=H,r=-1,b=-1;
  for(let v=y0;v<y1;v++)for(let u=x0;u<x1;u++){
   const k=4*((v-y0)*mw+u-x0),alpha=a[k+3],edge=m[k+3];
   if(!alpha||!edge){a[k+3]=0;continue;}
   const at=ix(u,v),red=native[at],green=native[at+1],blue=native[at+2];
   if(red>70&&red-green>=9&&green-blue>=7){
    const before=ix(Math.max(0,u-2),Math.max(0,v-2)),light=Math.min(1,Math.max(0,(red-82)/111));
    const raised=Math.min(1,Math.max(0,(red-native[before]-2)/18));
    const vx=x+u/D,vy=y+v/D,broken=.44+.56*Math.sin(vx*.055+vy*.18)**2;
    const boardAngle=.07*vx+.28*vy;
    const spec=.75+.25*Math.sin(boardAngle+.3)**2;
    const stripe=Math.max(0,1-Math.abs(vy-(241-.32*(vx-165)))/3.3);
    const gloss=Math.min(1,light*broken*spec*(.035+.965*raised)+stripe*light*(.12+.27*raised));
    a[k]=Math.round(a[k]*(1-gloss)+181*gloss);
    a[k+1]=Math.round(a[k+1]*(1-gloss)+204*gloss);
    a[k+2]=Math.round(a[k+2]*(1-gloss)+196*gloss);
    a[k+3]=Math.min(255,alpha+Math.round(edge*gloss*.19));
   }
   l=Math.min(l,u);t=Math.min(t,v);r=Math.max(r,u);b=Math.max(b,v);
  }
  if(r<l)return;
  q.putImageData(pixels,x0,y0,l-x0,t-y0,r-l+1,b-t+1);
  wetDeck=make(r-l+1,b-t+1);wetDeck.getContext('2d').drawImage(layer,l,t,wetDeck.width,wetDeck.height,0,0,wetDeck.width,wetDeck.height);
  wetDeckPaintBox=[x+l/D,y+t/D,wetDeck.width/D,wetDeck.height/D];
  const [left,top,width,height]=wetDeckPaintBox;
  wetDeck.id='meadow-wet-deck';wetDeck.setAttribute('aria-hidden','true');
  Object.assign(wetDeck.style,{left:left/8.36+'%',top:top/4.71+'%',width:width/8.36+'%',height:height/4.71+'%',pointerEvents:'none',opacity:'0'});
  c.before(wetDeck);wetDeckBuilds++;
 }
 wetDeck.style.transition=quiet||immediate?'none':'opacity 900ms ease-in-out';
 wetDeck.style.opacity='1';
}
const wetBankBox=[353,96,75,36];
const lowWetArea=[528,342,88,77],lowWetCue=[1150,754];let lowWet=null,lowWetBuilds=0;
function paintLowWet(immediate){
 if(!southRain)return;
 if(!lowWet){
  const [x,y]=lowWetArea,{canvas:layer,q,scale}=nativeMaterial(meadow,lowWetArea,false);
  const {width:w,height:h}=layer;
  const lx=Math.max(0,Math.floor((548-x)*scale)),rx=Math.min(w,Math.ceil((603-x)*scale));
  const ty=Math.max(0,Math.floor((351-y)*scale)),by=Math.min(h,Math.ceil((402-y)*scale)),sw=rx-lx;
  const source=make(sw,by-ty).getContext('2d',{willReadFrequently:true});
  source.drawImage(meadow,x*scale+lx,Math.round(y*meadow.naturalHeight/471)+ty,sw,by-ty,0,0,sw,by-ty);
  const src=source.getImageData(0,0,sw,by-ty).data,out=q.createImageData(sw,by-ty);
  let l=w,t=h,r=-1,b=-1;
  // The damp envelope has finite support (including the irregular rim).
  // Restrict native pixel work before calling the lower-road mask.
  const y0=Math.max(1,Math.floor((352-y)*scale)),y1=Math.min(h-1,Math.ceil((402-y)*scale));
  let scans=0;
  for(let j=y0;j<y1;j++){
   const py=y+j/scale,center=575+.18*(py-377);
   const rimSpan=20*Math.sqrt(Math.max(0,1.074-((py-377)/24)**2));
   const i0=Math.max(scale,Math.floor((center-rimSpan-x)*scale)),i1=Math.min(w-1,Math.ceil((center+rimSpan-x)*scale)+1);
   for(let i=i0;i<i1;i++){
    const px=x+i/scale,z=((j-ty)*sw+i-lx)*4;scans++;
    const u=(px-center)/20,v=(py-377)/24;
    const edge=1-u*u-v*v+.074*Math.sin(px*.43)*Math.cos(py*.24);
    if(edge<=0||!lowerRoadHit([2*(px+.5/scale),2*(py+.5/scale)]))continue;
    const f=4*((j-ty)*sw+i-lx),red=src[f],g=src[f+1],blue=src[f+2];
    if(red<100||red-g<10||g-blue<10)continue;
    const damp=Math.min(1,edge*1.45);
    const pocket=Math.max(0,1-((px-575-.30*(py-377))/10)**2-((py-377)/7)**2);
    const rim=Math.max(0,Math.min(1,(red-src[f-4*scale]-3)/28));
    // Pick out short reflections from actual gravel in the low spot,
    // keeping the muddy rim warm and preserving flowers and grass.
    const vertical=Math.max(0,Math.min(1,(red-src[f-4*sw]-3)/24));
    const broken=.70+.30*Math.sin(px*.81+py*.27)**2;
    const lens=Math.max(0,1-((px-572-.22*(py-376))/8)**2-((py-376)/5.5)**2);
    const fringe=Math.max(0,1-((px-582+.28*(py-384))/6.1)**2-((py-384)/4.6)**2);
    const skyFilm=Math.max(0,1-((px-565-.22*(py-374))/7.5)**2-((py-374)/5.8)**2);
    const skyGrain=skyFilm*(.38+.62*vertical)*Math.max(0,Math.min(1,(red-103)/63));
    const gleam=(pocket*(.15+.60*rim+.50*vertical)+lens*(.20+.23*vertical)+fringe*(.14+.25*rim)+.30*skyGrain)*broken;
    out.data[z]=Math.round(66+117*gleam);out.data[z+1]=Math.round(52+135*gleam);out.data[z+2]=Math.round(43+137*gleam);
    const a=out.data[z+3]=Math.round(damp*(74-34*Math.min(1,gleam)));
    if(a){l=Math.min(l,i);t=Math.min(t,j);r=Math.max(r,i);b=Math.max(b,j);}
   }
  }
  if(r<l)return;
  q.putImageData(out,lx,ty,l-lx,t-ty,r-l+1,b-t+1);
  const w1=r-l+1,h1=b-t+1,ink=make(w1,h1);
  ink.getContext('2d').drawImage(layer,l,t,w1,h1,0,0,w1,h1);
  const left=x+l/scale,top=y+t/scale,worldW=w1/scale,worldH=h1/scale;
  lowWet={ink,left,top,worldW,worldH,scale,scans};lowWetBuilds++;
  ink.setAttribute('aria-hidden','true');
  Object.assign(ink.style,{left:left/8.36+'%',top:top/4.71+'%',width:worldW/8.36+'%',height:worldH/4.71+'%',pointerEvents:'none',opacity:'0'});
  c.before(ink);
 }
 lowWet.ink.style.transition=quiet||immediate?'none':'opacity 900ms ease-in-out';
 lowWet.ink.style.opacity='1';
}
function southRainWatch(root){
 // If the cat is close enough on the lower trail, look at the damp patch
 // it can actually see; far away, retain the prior pond-side attention.
 if(lowWet&&southRoute===lower&&Math.hypot(root[0]-lowWetCue[0],root[1]-lowWetCue[1])<195)return lowWetCue;
 return Math.hypot(root[0]-536,root[1]-457)<214?[438,484]:[160,450];
}
let wetBank=null,wetBankPaintBox=wetBankBox,wetBankCompared=null,wetBankColorReads=null;
function paintWetBank(immediate,packed=true){
 if(!southRain)return;
 if(!wetBank){
  const [x,y,w,h]=wetBankBox;
  const {canvas:layer,q,scale:D}=nativeMaterial(meadow,wetBankBox);
  const W=layer.width,H=layer.height;
  const cut=make(W,H).getContext('2d',{willReadFrequently:true});
  cut.scale(D,D);cut.translate(-x,-y);
  // Exposed stone only; do not tint nearby moss, water or roots.
  const faces=[[[356,127],[365,117],[377,112],[386,115],[378,122],[374,128]],[[375,118],[383,110],[398,103],[407,105],[412,111],[397,119],[383,125]],[[402,111],[414,106],[424,109],[425,113],[415,117],[408,116]]];
  cut.beginPath();for(const pts of faces){pts.forEach(([a,b],i)=>i?cut.lineTo(a,b):cut.moveTo(a,b));cut.closePath();}cut.fill();
  // The closed stone polygons occupy only the lower band. A two pixel
  // native margin contains anti-aliasing outside their extrema.
  const row0=Math.max(0,(103-y)*D-2),row1=Math.min(H,(128-y)*D+2),rows=row1-row0;
  const x0=Math.max(0,(356-x)*D-2),x1=Math.min(W,(425-x)*D+2),bw=x1-x0;
  const mask=cut.getImageData(x0,row0,bw,rows).data,out=q.createImageData(bw,rows);
  const sy=Math.max(0,row0-1);
  const src=q.getImageData(x0,sy,bw,row1-sy).data;
  wetBankColorReads=[bw*(row1-sy),W*H];
  wetBankCompared=[bw*rows,W*H];
  const rawL=i=>.2126*src[i]+.7152*src[i+1]+.0722*src[i+2];
  const detail=packed?new Float64Array(src.length/4):null;
  // Share the same exact native luminance across three neighbour checks
  // but avoid repeated work; exact black can stay the sentinel.
  const yL=i=>{if(!detail)return rawL(i);const n=i/4,v=detail[n];if(v!==0)return v;return detail[n]=rawL(i);};
  let L=W,T=H,R=-1,B=-1;
  for(let j=row0;j<row1;j++)for(let i=x0;i<x1;i++){
   const k=4*((j-row0)*bw+i-x0),alpha=mask[k+3];if(!alpha)continue;
   const f=4*((j-sy)*bw+i-x0),red=src[f],g=src[f+1],blue=src[f+2],v=yL(f);
   if(g>red+3||blue>red+6||v<38)continue;
   const ridge=Math.max(0,Math.min(1,(v-yL(Math.max(0,f-4*bw))-2)/27));
   const light=Math.max(0,Math.min(1,(v-75)/107));
   const edge=Math.max(0,Math.min(1,(v-yL(Math.max((j-sy)*bw*4,f-8))-1)/30));
   const surface=Math.sin((x+i/D)*.37+(y+j/D)*.91)**2;
   // A broken reflected ribbon follows the raised wet rock, not the moss.
   const u=x+i/D,t=y+j/D,crest=Math.exp(-1*((t-(120-.26*(u-375)))/2.9)**2);
   const gleam=Math.min(1,light*(.09+.96*ridge+.19*edge)*(.69+.31*surface)+crest*(.32+.35*ridge)*light);
   const cover=.13*Math.max(0,1-Math.abs(t-119)/12)*(1-light);
   const reflect=Math.min(1,crest*(.38+.35*ridge)*light)*Math.max(0,1-Math.abs(u-396)/32);

   out.data[k]=Math.round(red*(.62+.33*gleam-cover)+80*gleam+17*reflect);
   out.data[k+1]=Math.round(g*(.65+.29*gleam-cover*.9)+83*gleam+32*reflect);
   out.data[k+2]=Math.round(blue*(.72+.27*gleam-cover*.77)+92*gleam+46*reflect);
   if(out.data[k+3]=Math.round(alpha*(.30+.38*gleam))){L=Math.min(L,i);T=Math.min(T,j);R=Math.max(R,i);B=Math.max(B,j);}
  }
  if(R<L)return;
  const cropW=R-L+1,cropH=B-T+1;
  wetBank=make(cropW,cropH);
  wetBank.getContext('2d').putImageData(out,x0-L,row0-T,L-x0,T-row0,cropW,cropH);
  const a=x+L/D,b=y+T/D;
  wetBankPaintBox=[a,b,cropW/D,cropH/D];
  wetBank.id='meadow-wet-stone';wetBank.setAttribute('aria-hidden','true');
  Object.assign(wetBank.style,{left:a/8.36+'%',top:b/4.71+'%',width:cropW/D/8.36+'%',height:cropH/D/4.71+'%',pointerEvents:'none',opacity:'0'});
  c.before(wetBank);
 }
 wetBank.style.transition=quiet||immediate?'none':'opacity 900ms ease-in-out';wetBank.style.opacity='1';
}
let wetBench=null,wetBenchBuilds=0;
function makeWetBench(crop=true){
 const [x,y]=meadowBenchBox,{canvas:wood,q,scale:D}=nativeMaterial(meadow,meadowBenchBox,!crop);
 const W=wood.width,H=wood.height;
 const top=new Path2D('M6 11L17 6L70 18L74 23L62 27L6 16Z');
 const lo=6*D,hi=27*D,ox=crop?6*D-2:0,oy=crop?lo-1:0;
 const Rw=(crop?74*D:W)-ox,Rh=(crop?hi:H)-oy;
 const out=q.createImageData(Rw,Rh);
 if(crop)q.drawImage(meadow,x*D+ox,Math.round(y*meadow.naturalHeight/471)+oy,Rw,Rh,ox,oy,Rw,Rh);
 const ref=q.getImageData(ox,oy,Rw,Rh).data;
 if(crop)q.clearRect(ox,oy,Rw,Rh);
 const anchors=meadowBenchInk.getContext('2d').getImageData(ox,oy,Rw,Rh).data;
 const offset=(i,j)=>4*((j-oy)*Rw+i-ox);
 let L=W,T=H,R=-1,B=-1;
 for(let j=lo;j<hi;j++)for(let i=crop?6*D:0;i<(crop?74*D:W);i++){
  const idx=offset(i,j),k=idx,mask=anchors[idx+3];if(!mask||!q.isPointInPath(top,(i+.5)/D,(j+.5)/D))continue;
  const v=ref[idx],u=ref[offset(i,j-1)],t=Math.max(0,Math.min(1,(v-114)/91));
  const ridge=Math.max(0,Math.min(1,(v-u-1.8)/24));
  const cross=Math.max(0,Math.min(1,(v-ref[offset(Math.max(0,i-2),j)]-3)/27));
  const streak=Math.max(0,1-Math.abs(j/D-(6.5+.21*i/D))/5);
  // Keep reflection on raised grain; a short, broken edge suggests damp
  // wood in front of the dry backrest without painting across the seam.
  const latch=Math.max(0,1-Math.abs(j/D-(13.7+.22*i/D))/4.1);
  const grain=.80*ridge+.28*cross;
  const gleam=Math.min(1,t*(.05+grain+.15*streak+.63*latch*(.26+.74*ridge)));
  out.data[k]=Math.round(58+169*gleam);out.data[k+1]=Math.round(40+172*gleam);out.data[k+2]=Math.round(29+163*gleam);
  if(out.data[k+3]=Math.round(Math.min(1,mask/96)*(82-17*gleam))){L=Math.min(L,i);T=Math.min(T,j);R=Math.max(R,i);B=Math.max(B,j);}
 }
 if(!crop){q.putImageData(out,0,0);return {ink:wood,box:meadowBenchBox,scan:[W*(hi-lo),W*H]};}
 if(R<L)return null;
 q.putImageData(out,ox,oy,L-ox,T-oy,R-L+1,B-T+1);
 const w=R-L+1,h=B-T+1,ink=make(w,h);ink.getContext('2d').drawImage(wood,L,T,w,h,0,0,w,h);
 return {ink,box:[x+L/D,y+T/D,w/D,h/D],scan:[(74-6)*D*(hi-lo),Rw*Rh]};
}
function paintWetBench(immediate){
 if(!southRain||!meadowBenchInk)return;
 if(!wetBench){
  wetBench=makeWetBench();if(!wetBench)return;
  const {ink,box:[x,y,w,h]}=wetBench;wetBenchBuilds++;
  ink.id='meadow-wet-bench';ink.setAttribute('aria-hidden','true');
  Object.assign(ink.style,{left:x/8.36+'%',top:y/4.71+'%',width:w/8.36+'%',height:h/4.71+'%',pointerEvents:'none',opacity:'0'});c.before(ink);
 }
 wetBench.ink.style.transition=quiet||immediate?'none':'opacity 900ms ease-in-out';
 wetBench.ink.style.opacity='1';
}
function dryWetDeck(){
 if(wetBench){wetBench.ink.style.transition=quiet?'none':'opacity 1100ms ease-out';wetBench.ink.style.opacity='0';}
 if(lowWet){lowWet.ink.style.transition=quiet?'none':'opacity 1100ms ease-out';lowWet.ink.style.opacity='0';}
 if(wetBank){wetBank.style.transition=quiet?'none':'opacity 1100ms ease-out';wetBank.style.opacity='0';}
 if(!wetDeck)return;
 wetDeck.style.transition=quiet?'none':'opacity 1100ms ease-out';wetDeck.style.opacity='0';
}
function settleWeatherTransitions(){
 for(const band of [lowWet?.ink,wetDeck,wetBank,wetArch,rainTone,westGlade,dapple,wetBench?.ink])if(band)band.style.transition='none';
}
function setDistrictRain(on,origin=0,carried=0){
 if(!mistCanvas||drizzle===on)return;
 const now=districtNow();drizzle=on;rainKey=-1;rainOrigin=sceneClock(now);rainReaction=false;
 weatherStarted=on?(origin||performance.timeOrigin+now):0;rainCarried=on&&Number.isFinite(carried)?Math.max(0,carried):0;
 rainToggle.setAttribute('aria-pressed',String(on));rainToggle.textContent=on?'轉晴':'微雨';
 mistCanvas.hidden=!on;mistCanvas.style.visibility=on?'visible':'hidden';
 if(southRain){
  dapple.style.transition=quiet||rainCarried>=360?'none':'opacity 360ms ease-out';
  dapple.style.opacity=on?'0':'1';syncOakSunInk(oakSunGpu?.canvas);
  if(!on)returnSunnyDapple(now);
  if(on&&oakCatLook){
   const look=oakCatLook;oakCatLook=null;
   // Release the sunny gaze without moving the paws or interrupting a route.
   if(!moving&&!seating&&catD===look.station&&look.returnAt!==undefined&&catHeading===look.goal)catHeading=look.previous;
   if(look.ack&&['橘白貓從樹下的光轉過來看你。','橘白貓已經看著你，仍待在樹下。'].includes(poolCatNotice?.textContent)){
    poolCatNotice.hidden=true;poolCatUntil=0;
   }
  }
  if(!moving)draw();
 }

 if(westGlade){
  westGlade.style.transition=quiet?'none':'opacity 360ms linear';
  westGlade.style.opacity=on?'0':'1';
  gladeActorKey='';if(!moving)draw();
 }
 if(!on){
  dryWetArch();dryWetDeck();fadeRainTone();stopRunoff();
  if(southRain&&rainLook&&poolCatNotice&&!poolCatNotice.hidden&&
     [runoffCatLabel,runoffTurnLabel,runoffFacingLabel,lowerRainCatLabel,lowerRainTurnLabel,lowWetFacingLabel,'橘白貓停在岸上，朝雨落的地方看。'].includes(poolCatNotice.textContent)){
   poolCatNotice.hidden=true;poolCatUntil=0;
  }
  // Do not yank the stationary cat's head away as the last drop ends.
  // Active walking/pose changes and reduce-motion always take precedence.
  if(rainLook&&!quiet&&!moving&&!seating)dryCatAt=now+(southRain&&rainLook.tapped?490:270);
  else{dryCatAt=null;endRainLook(quiet);}
  if(rainInkBounds)mistQ.clearRect(...rainInkBounds);rainInkBounds=null;return;
 }
 if(southRain&&poolCatNotice&&!poolCatNotice.hidden&&
    [recentlyDryCatLabel,recentlyDryFacingLabel,recentlyDryPathLabel].includes(poolCatNotice.textContent)){
  poolCatNotice.hidden=true;poolCatUntil=0;
 }
 if(dryCatAt!==null){
  dryCatAt=null;
  const q=rainLook;
  if(q&&!quiet&&!moving&&!seating&&!westRoutine&&!bridgeAlert&&leafRestFrame<0&&catD===q.station&&catHeading===q.aim){
   // Continuation of the same glance: keep the feet and heading, not a second newly scheduled behaviour.
   q.end=q.reply?.faced?1250:780;rainReaction=true;
  }else endRainLook();
 }
 paintRainTone();paintWetBank(rainCarried>=900);paintLowWet(rainCarried>=900);paintWetDeck(rainCarried>=900);paintWetBench(rainCarried>=900);if(!southRain)paintWetArch(rainCarried>=900);rainLookup();updateDrizzle(now);
}
window.clearing811=()=>({tone:rainTone?.hidden?0:rainTone?+getComputedStyle(rainTone).opacity:0,builds:rainToneBuilds,dryCatAt,look:rainLook,carried:rainCarried});
window.__districtWestPhase=()=>M===2?visualTime:null;
window.__districtWeatherState=()=>({on:drizzle,started:weatherStarted,elapsed:drizzle?Math.max(0,rainCarried+visualTime-rainOrigin):0});
let rainInkBounds=null,rainClearAreas=[];
function updateDrizzle(t){
 if(!drizzle||M!==(southRain?1:2))return;
 const elapsed=sceneClock(t)-rainOrigin,k=quiet&&rainKey>=0?rainKey:Math.floor(Math.max(0,rainCarried+elapsed)/40);
 if(rainLook&&(moving||catD!==rainLook.station||catHeading!==rainLook.aim||seating||westRoutine||bridgeAlert||leafRestFrame>=0))endRainLook();
 if(rainLook&&(quiet||elapsed>=rainLook.end))endRainLook(quiet);
 const reply=rainLook?.reply;
 if(reply&&!reply.faced&&t>=reply.at){
  const gap=(reply.toward-catHeading+8)%8;
  if(gap){catHeading=(catHeading+(gap>4?7:1))%8;rainLook.aim=catHeading;reply.at=t+76;draw();}
  if(catHeading===reply.toward){
   reply.faced=true;
   // Count the final pause after eye contact, not from the start of the turn.
   rainLook.end=Math.max(rainLook.end,elapsed+2000);
   if(poolCatNotice?.textContent===lowerRainCatLabel)poolCatNotice.textContent=lowerRainTurnLabel;
   if(poolCatNotice?.textContent===runoffCatLabel)poolCatNotice.textContent=runoffTurnLabel;
  }
 }
 if(southRain)paintRunoff(k);
 if(!quiet&&!moving&&!meadowCall&&!rainReaction&&elapsed>=620&&t-lastWeatherLook>=1800000&&!seating&&!westRoutine&&!bridgeAlert&&leafRestFrame<0){
  const root=southRain?catPoint(getPath(),catD):westCatPoint(catD);
  const atPool=southRain&&viewCaption?.hidden===false;
  const poolDrip=atPool?runoffForCat(root):null;
  const goal=atPool?poolDrip:southRain?southRainWatch(root):westRainWatch(root,k*40);
  if(goal){
   rainReaction=true;const f=face(root,goal);
   if(catHeading!==f||poolDrip){
    const turn=catHeading!==f;
    rainAim=goal;lastWeatherLook=storyStamp("rainGlance",t);
    rainLook={prev:catHeading,aim:f,station:catD,end:elapsed+1600,kind:poolDrip?'runoff':goal===lowWetCue?'lowWet':null};
    if(turn){catHeading=f;rainGlances++;draw();}
   }
  }else if(!atPool&&rainKey!==k){rainApproachDefers++;}
 }
 if(k===rainKey||quiet&&rainKey>=0)return;
 rainKey=k;rainPaints++;rainImpacts=0;rainCanopyStreaks=0;rainOpenStreaks=0;
 const prior=rainInkBounds??[0,0,418,236];mistQ.clearRect(...prior);
 rememberLayerSample(rainClearAreas,prior[2]*prior[3]);
 let l=418,top=236,r=0,b=0,inkAlpha=1;
 const alphaFor=v=>{if(v!==inkAlpha){mistQ.globalAlpha=v;inkAlpha=v;}};
 const note=(x,y,xx,yy)=>{l=Math.min(l,x);top=Math.min(top,y);r=Math.max(r,xx);b=Math.max(b,yy);};
 const tm=k*40;
 for(const d of threads){
  const u=(tm/d.speed+d.shift)%1;
  if(u<.83){
   const y=-14+(d.y+14)*u/.83,top=y-d.len;
   if(d.bridgeCut!==undefined&&top>=d.bridgeCut)continue;
   const oldX=d.x+(d.y-y)*.13,highX=oldX+d.len*.13;
   const lower=Math.min(y,d.bridgeCut??Infinity),x=lower===y?oldX:oldX+(y-lower)*.13;
   const shelter=Math.min(rainShelter(x,lower),rainShelter(highX,top));
   if(shelter>.55)rainCanopyStreaks++;else rainOpenStreaks++;
   alphaFor(1-.86*shelter);
   mistQ.strokeStyle=d.width>1?'#d0e4eaaa':'#d4e8ee75';mistQ.lineWidth=d.width;
   note(x-2,top-2,highX+2,lower+2);
   mistQ.beginPath();mistQ.moveTo(highX,top);mistQ.lineTo(x,lower);mistQ.stroke();
  }else{
   const age=(u-.83)/.17;
   if(age<.85&&d.water){
    note(d.x-6,d.y-4,d.x+6,d.y+4);
    alphaFor(1);rainImpacts++;
    const ink=impactStamp(Math.min(14,Math.round(age*15)));
    if(d.waterClip){mistQ.save();mistQ.clip(d.waterClip);}
    mistQ.drawImage(ink,d.x-7.5,d.y-5.5);
    if(d.waterClip)mistQ.restore();
   }
  }
 }
 alphaFor(1);
 l=Math.max(0,Math.floor(l));top=Math.max(0,Math.floor(top));
 r=Math.min(418,Math.ceil(r));b=Math.min(236,Math.ceil(b));
 rainInkBounds=[l,top,Math.max(0,r-l),Math.max(0,b-top)];
}
const shoreRest=!!window.__districtRequest?.shoreRest&&window.__districtRequest?.id==='west';
const shoreBox=[248,264,118,54],shorePly=shoreRest?make(...shoreBox.slice(2)):null,shoreQ=shorePly?.getContext('2d');
let shoreSince=null,shoreKey=-1,shorePaints=0,shoreMask=null;
if(shorePly){
 const [x,y,w,h]=shoreBox;shorePly.id='west-shore-mist';
 Object.assign(shorePly.style,{left:(x/8.36)+'%',top:(y/4.71)+'%',width:(w/8.36)+'%',height:(h/4.71)+'%',pointerEvents:'none',visibility:'hidden'});
 c.before(shorePly);shoreMask=make(w,h);
 const p=shoreMask.getContext('2d'),d=p.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const a=Math.floor((x+i)*416/836),b=Math.floor((y+j)*234/471);
  const v=outmask.data[(b*416+a)*4+3];d.data[(j*w+i)*4+3]=alpha(a,b)<100?v:0;
 }
 p.putImageData(d,0,0);
}
function shoreScissor(phase){
 let l=118,t=54,r=0,b=0;
 for(let i=0;i<3;i++){
  const u=Math.max(0,Math.min(1,(phase-i*5)/35));if(!u||u===1)continue;
  const x=27+15*i+u*(17+i*2),y=14+8*i+u*3,k=34+i*4,h=k*(.12+.022*i)+3;
  l=Math.min(l,x-k);t=Math.min(t,y-h);
  r=Math.max(r,x+k);b=Math.max(b,y+h);
 }
 if(r<=l||b<=t)return null;
 const x=Math.max(0,Math.floor(l)-1),y=Math.max(0,Math.floor(t)-1);
 return [x,y,Math.min(118,Math.ceil(r)+1)-x,Math.min(54,Math.ceil(b)+1)-y];
}
const shoreGpuOpt=shoreRest&&!!window.__districtRequest?.shoreGPU;

let shoreGpuRead=null;
let shoreGpu=null,shoreGpuStatus='idle',shoreGpuFrames=0,shoreGpuFailures=0,shoreGpuCPU=0;
const shoreGpuCosts=[];
let shoreDisposed=false,shoreDisposeCount=0;
window.__disposeShoreGpu=()=>{
 if(shoreDisposed||!shoreGpuOpt)return;
 shoreDisposed=true;shoreGpuStatus='disposed';shoreDisposeCount++;
 const a=shoreGpu;shoreGpu=null;
 if(a){try{a.ctx.unconfigure();}finally{a.dev.destroy();a.node.remove();}}
 if(shoreGpuRead){const notify=shoreGpuRead;shoreGpuRead=null;notify(null);}
 return {count:shoreDisposeCount,state:shoreGpuStatus,frames:shoreGpuFrames,active:!!document.getElementById('west-shore-mist-gpu')};
};
addEventListener('pagehide',e=>{if(!e.persisted)window.__disposeShoreGpu();});
async function prepareShoreGpu(){
 if(!shoreGpuOpt||shoreGpuStatus!=='idle')return;
 shoreGpuStatus='pending';
 let node=null,dev=null;
 const fallback=()=>{
  if(shoreDisposed||shoreGpuStatus==='fallback')return;
  shoreGpuStatus='fallback';shoreGpuFailures++;if(node)node.remove();shoreGpu=null;shoreKey=-1;
  if(shoreSince!==null){shorePly.style.visibility='visible';shoreMist(districtNow());}
 };
 try{
  if(!navigator.gpu)throw Error('WebGPU unavailable');
  const ad=await navigator.gpu.requestAdapter();if(!ad||ad.info?.isFallbackAdapter)throw Error('GPU unavailable');
  if(shoreDisposed)return;dev=await ad.requestDevice();if(shoreDisposed){dev.destroy();return;}node=make(...shoreBox.slice(2));node.id='west-shore-mist-gpu';
  Object.assign(node.style,{left:shorePly.style.left,top:shorePly.style.top,width:shorePly.style.width,height:shorePly.style.height,visibility:'hidden',pointerEvents:'none'});shorePly.before(node);
  const ctx=node.getContext('webgpu');if(!ctx)throw Error('WebGPU canvas unavailable');
  const fmt=navigator.gpu.getPreferredCanvasFormat();
  ctx.configure({device:dev,format:fmt,alphaMode:'premultiplied',usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC});
  const tex=dev.createTexture({size:[118,54],format:'rgba8unorm',usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});
  dev.queue.copyExternalImageToTexture({source:shoreMask},{texture:tex},[118,54]);
  const uni=dev.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM});
  const code=[
   'struct Params { phase: f32, a: f32, b: f32, c: f32 }',
   '@group(0) @binding(0) var mask: texture_2d<f32>;',
   '@group(0) @binding(1) var<uniform> p: Params;',
   '@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{',
   ' return vec4f(array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i],0,1); }',
   '@fragment fn fs(@builtin(position) coord:vec4f)->@location(0) vec4f {',
   ' let m=textureLoad(mask,vec2i(coord.xy),0).a; var premul=vec4f(0);',
   ' for(var i=0.0;i<3.0;i+=1.0){ let u=clamp((p.phase-i*5)/35,0,1);',
   ' let d=vec2f(coord.x-(27+15*i+u*(17+i*2)),(coord.y-(14+8*i+u*3)-1.65*sin(coord.x*0.062+i*1.6+u*3.0))/(0.12+0.022*i));',
   ' let g=clamp(length(d)/(34+i*4),0,1);',
   ' let f=pow(max(0,sin(3.14159265*u)),1.5)*(0.34+0.033*i);',
   ' let a=f*select(0.65*(1-g)/0.47,1-g*0.35/0.53,g<0.53);',
   ' let colour=mix(vec3f(191,227,210),vec3f(195,221,214),g)/255;',
   ' premul=vec4f(colour*a,a)+premul*(1-a); } return premul*m; }'
  ].join('\n'),mod=dev.createShaderModule({code});
  const info=await mod.getCompilationInfo();if(shoreDisposed){dev.destroy();node.remove();return;}if(info.messages.some(x=>x.type==='error'))throw Error(info.messages.map(x=>x.message).join('; '));
  const pipe=await dev.createRenderPipelineAsync({layout:'auto',vertex:{module:mod,entryPoint:'vs'},fragment:{module:mod,entryPoint:'fs',targets:[{format:fmt}]}});
  if(shoreDisposed){dev.destroy();node.remove();return;}
  const bind=dev.createBindGroup({layout:pipe.getBindGroupLayout(0),entries:[{binding:0,resource:tex.createView()},{binding:1,resource:{buffer:uni}}]});
  const vals=new Float32Array(4);shoreGpu={node,ad,dev,ctx,pipe,bind,uni,vals,fallback};
  shoreGpuStatus='ready';shoreKey=-1;dev.lost.then(fallback);dev.addEventListener('uncapturederror',fallback);
 }catch(e){if(dev)dev.destroy();fallback();}
}
function paintShoreGpu(phase){
 const a=shoreGpu;if(!a)return false;
 try{
  const t=performance.now();a.vals[0]=phase;a.dev.queue.writeBuffer(a.uni,0,a.vals);
  const e=a.dev.createCommandEncoder(),frame=a.ctx.getCurrentTexture(),p=e.beginRenderPass({colorAttachments:[{view:frame.createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:'clear',storeOp:'store'}]});
  p.setPipeline(a.pipe);p.setBindGroup(0,a.bind);const box=shoreScissor(phase);if(box){p.setScissorRect(...box);p.draw(3);}p.end();
  const resolve=shoreGpuRead;let read=null;if(resolve){
   shoreGpuRead=null;read=a.dev.createBuffer({size:512*54,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});
   e.copyTextureToBuffer({texture:frame},{buffer:read,bytesPerRow:512},[118,54]);
  }
  a.dev.queue.submit([e.finish()]);
  if(read)read.mapAsync(GPUMapMode.READ).then(()=>{
   const u=new Uint8Array(read.getMappedRange()),m=shoreMask.getContext('2d').getImageData(0,0,118,54).data;let alpha=0,outside=0;
   for(let y=0;y<54;y++)for(let x=0;x<118;x++)if(u[y*512+4*x+3]){alpha++;if(!m[(y*118+x)*4+3])outside++;}
   read.unmap();read.destroy();resolve({alpha,outside,phase});
  },()=>{read.destroy();resolve(null);});
  shoreGpuFrames++;rememberLayerSample(shoreGpuCosts,performance.now()-t);a.node.style.visibility='visible';shorePly.style.visibility='hidden';return true;
 }catch{a.fallback();return false;}
}
window.shoreGpuProof=()=>({state:shoreGpuStatus,frames:shoreGpuFrames,fallback:shoreGpuFailures,cpu:shoreGpuCPU,adapter:shoreGpu?.ad.info?.architecture??null,costs:[...shoreGpuCosts]});
window.shoreGpuReadback=()=>new Promise(resolve=>{shoreGpuRead=resolve;setTimeout(()=>{if(shoreGpuRead===resolve){shoreGpuRead=null;resolve(null);}},1300);});
window.shoreGpuSimLoss=()=>shoreGpu?.dev.destroy();
function clearShoreMist(){
 if(!shorePly||shoreSince===null&&shoreKey<0&&shorePly.style.visibility==='hidden')return;
 const painted=shoreKey>=0;shoreSince=null;shoreKey=-1;shorePly.style.visibility='hidden';
 if(shoreGpu)shoreGpu.node.style.visibility='hidden';
 if(painted)shoreQ.clearRect(0,0,...shoreBox.slice(2));
}
function shoreMist(t){
 if(shoreSince===null)return;
 if(drizzle||moving||westCaption?.hidden||quiet||M!==2){clearShoreMist();return;}
 const phase=Math.floor((t-shoreSince)/112);
 if(phase>=49){clearShoreMist();return;}
 if(shoreKey===phase)return;shoreKey=phase;shorePaints++;
 if(paintShoreGpu(phase))return;shoreGpuCPU++;
 paintShoreCanvas(shoreQ,phase);
}
function paintShoreCanvas(q,phase){
 q.clearRect(0,0,118,54);
 for(let i=0;i<3;i++){
  const u=Math.max(0,Math.min(1,(phase-i*5)/35));
  if(!u||u===1)continue;
  const x=27+15*i+u*(17+i*2),y=14+8*i+u*3;
  q.save();q.translate(x,y+1.65*Math.sin(x*.062+i*1.6+u*3));q.scale(1,.12+.022*i);
  const k=34+i*4,f=(Math.sin(Math.PI*u))**1.5*(.34+.033*i);
  const gradient=q.createRadialGradient(0,0,2,0,0,k);
  gradient.addColorStop(0,'rgba(191,227,210,'+f+')');gradient.addColorStop(.53,'rgba(195,221,214,'+f*.65+')');gradient.addColorStop(1,'rgba(195,221,214,0)');
  q.fillStyle=gradient;q.fillRect(-k,-k,2*k,2*k);q.restore();
 }
 q.globalCompositeOperation='destination-in';q.drawImage(shoreMask,0,0);q.globalCompositeOperation='source-over';
}
let shoreCaptureSurface=null,shoreCapturePhase=-1,shoreCaptureBuilds=0;
function visibleShorePhase(){
 if(M!==2||shoreSince===null||quiet||drizzle||moving)return -1;
 const k=shoreKey;if(k<=0||k>=45)return -1;
 return shoreGpu?.node.style.visibility==='visible'||shorePly?.style.visibility==='visible'?k:-1;
}
function shoreForCapture(){
 if(shorePly?.style.visibility==='visible')return shorePly;
 const k=visibleShorePhase();
 if(k<0)return null;
 if(!shoreCaptureSurface)shoreCaptureSurface=make(...shoreBox.slice(2));
 if(k!==shoreCapturePhase){
  paintShoreCanvas(shoreCaptureSurface.getContext('2d'),k);
  shoreCapturePhase=k;shoreCaptureBuilds++;
 }
 return shoreCaptureSurface;
}
function candidateShoreWait(){
 if(!shoreRest||westCaption?.hidden)return false;
 const [x,y]=toWest(westCatPoint(catD)),water=outmask.data[(Math.floor(y)*416+Math.floor(x))*4+3]??255;
 return x>=227&&x<=252&&y>=125&&y<=147&&water<15&&alpha(x,y)<100;
}
window.shoreRestProof=()=>({mist:shorePly?.style.visibility==='visible',key:shoreKey,paints:shorePaints,leaf:leafRestFrame,phase:restLogic.phase(),near:candidateShoreWait(),hero:toWest(westActorPoint(d)),cat:toWest(westCatPoint(catD)),rect:shoreBox});
window.creekWeatherProof=()=>({on:drizzle,key:rainKey,paint:rainPaints,glances:rainGlances,returns:rainReturns,canopy:rainCanopyStreaks,open:rainOpenStreaks,hero:southRain?getPath().at(d):toWest(westActorPoint(d)),cat:southRain?catPoint(getPath(),catD):toWest(westCatPoint(catD)),catHeading,quiet,reads:weatherReads,impacts:rainImpacts,toneBuilds:rainToneBuilds,layer:mistCanvas?[mistCanvas.width,mistCanvas.height]:[]});
window.creekLandingAudit=()=>{
 let oldReads=0,eligible=0;const discrepancies=[];
 for(let k=0;k<125;k++)for(const d of threads??[]){
  const u=(40*k/d.speed+d.shift)%1;if(u<.83||(u-.83)/.17>=.85)continue;
  oldReads++;const old=isWaterLanding(d);if(old)eligible++;
  if(old!==d.water)discrepancies.push(k);
 }
 return {phases:125,oldReads,cacheBuild:threads?.length??0,frameMaskReads:0,eligible,discrepancies};
};
function stageBack(){
 if(baseId===M)return;
 if(quiet&&!(M===2&&Number.isFinite(window.__districtRequest?.westPhase)))visualTime=0;
 dap=-1;dapple.style.visibility=dappleOn&&M===1?'visible':'hidden';syncOakSunInk(oakSunGpu?.canvas);
 baseId=M;updateNativeMeadow();flowerFrame=-1;if(railOverlay)railOverlay.style.visibility=railStatic&&M===2?'visible':'hidden';if(railStatic&&M===2)prepareRail();padKey='';padLayer.hidden=M!==1||!padsOn;padLayer.style.visibility=padLayer.hidden?'hidden':'visible';plant.hidden=M!==1||baseline;plant.style.visibility=plant.hidden?"hidden":"visible";ensureFallbackPlate();baseDraws++;phaseId=-1;waterSlice=-1;reedFrame=-1;reed.hidden=M!==1;reed.style.visibility=M===1?'visible':'hidden';if(cast)cast.hidden=M!==1;
 lastActorBox=null;cg.clearRect(0,0,...westBox.slice(2));liveCreekRect=null;creekIndex=-1;creekKey=-1;creek.style.visibility=M===2?'visible':'hidden';sedge.hidden=M!==2||!sedgeOn;if(sedgeGround){sedgeGround.ink.hidden=sedge.hidden;sedgeGround.ink.style.visibility=sedge.hidden?'hidden':'visible';}sg.clearRect(0,0,52,40);
 wg.clearRect(0,0,BB[2],BB[3]);waterEl.hidden=M!==1;waterEl.style.visibility=M===1?'visible':'hidden';if(pierShadow)pierShadow.style.visibility=M===1?'visible':'hidden';
}
function waterAt(t){
 if(M===2){
  const steps=westSmooth?3:1;
  // On entry paint the saved phase even if reduced motion is already on.
  // After that one draw the reduced-motion layer stays completely still.
  const key=quiet&&creekKey>=0?creekKey:Math.floor(sceneClock(t)/(105/steps))%(creekFrames.length*steps);
  if(key===creekKey)return;
  const i=Math.floor(key/steps),before=creekIndex;
  creekKey=key;creekIndex=i;paintCreek(cg,i,(key%steps)/steps);
  if(sedgeOn&&before!==i)updateSedge(sg,before,i);
  westUpdates++;if(!moving)westIdle++;
  rememberLayerSample(creekSamples,{key,i,t});
  return;
 }
 if(M!==1)return;
 if(quiet&&waterSlice>=0)return;
 const idx=quiet?0:Math.floor(sceneClock(t)/29)%(N*5);if(idx===waterSlice)return;
 const started=performance.now();
 waterSlice=idx;phaseId=Math.floor(idx/5);
 blendWater(wg,phaseId,(idx%5)/5);
 rememberLayerSample(waterCost,performance.now()-started);
 rememberLayerSample(samplesWater,{idx,t,M,actors:drawTicks,base:baseDraws});
 waterUpdates++;
 if(!moving&&!seating)waterIdle++;
}
function compose(fixed=-1,actors=true){
 const v=make(836,471),q=v.getContext('2d');
 if(meadowNative&&M===1){
  q.drawImage(meadow,0,0,836,471);
  if(lowRoadStone)q.drawImage(lowRoadStone,494,409,75,48);
  if(reedShoreInk)q.drawImage(reedShoreInk,119,123,71,34);
  if(meadowFlowerGround)q.drawImage(meadowFlowerGround,447,224,73,39);
  if(padsOn)q.drawImage(padBase,26,385,padBase.naturalWidth/2,padBase.naturalHeight/2);
  if(deckWood)q.drawImage(deckWood,...deckWoodBox);
  if(meadowBenchInk)q.drawImage(meadowBenchInk,...meadowBenchBox);
 }else q.drawImage(bgLayer,0,0);

 const i=fixed>=0?fixed:phaseId;if(M===1&&i>=0)q.drawImage(fixed>=0?cacheWater[i]:waterEl,BB[0],BB[1]/2);
 if(M===1&&pierShadow)q.drawImage(pierShadow,...pierPaintBox);
 if(M===2){const j=fixed>=0?fixed:creekIndex;if(j>=0){if(fixed>=0)placeCreek(q,j,westBox[0],westBox[1]);else q.drawImage(creek,westBox[0],westBox[1]);if(sedgeGround)q.drawImage(sedgeGround.ink,...sedgeGround.box);if(sedgeOn)paintSedge(q,j,...sedgeBox.slice(0,2));}}
 if(M===1&&reedFrame>=0){q.drawImage(reedArtAt(reedFrame),...grassBox);if(cast&&!cast.hidden)q.drawImage(castTile(reedFrame),...castBox);}
 if(M===1&&!plant.hidden)q.drawImage(plant,...plantBox);if(M===1&&!padLayer.hidden)q.drawImage(padLayer,...padBox);
 if(M===1&&dap>=0){const a=+getComputedStyle(dapple).opacity;
  if(a>0){q.save();q.globalAlpha=a;q.drawImage(dapple,...dappleBox);q.restore();}
 }
 if(M===1&&flutter)q.drawImage(flutter,...flutterBox);
 if(M===2&&drift)q.drawImage(drift,...driftBox);
 if(M===2&&gladeK>=0&&westGlade){
  const opacity=+getComputedStyle(westGlade).opacity;
  if(opacity>0){q.save();q.globalAlpha=opacity;q.drawImage(westGlade,...westGladeBox);q.restore();}
 }
 if(rainTone&&!rainTone.hidden){
  const opacity=+getComputedStyle(rainTone).opacity;
  if(opacity>0){q.save();q.globalAlpha=opacity;q.drawImage(rainTone,0,0,836,471);q.restore();}
 }
 if(wetDeck){q.save();q.globalAlpha=Number(getComputedStyle(wetDeck).opacity);q.drawImage(wetDeck,...wetDeckPaintBox);q.restore();}
 if(M===1&&wetBench){const o=+getComputedStyle(wetBench.ink).opacity;if(o>0){q.save();q.globalAlpha=o;q.drawImage(wetBench.ink,...wetBench.box);q.restore();}}
 if(M===1&&drizzle&&runoff&&runoffPhase>=0)q.drawImage(runoff.ink,...runoffBox);
 if(M===1&&lowWet){
  const o=Number(getComputedStyle(lowWet.ink).opacity);if(o>0){q.save();q.globalAlpha=o;q.drawImage(lowWet.ink,lowWet.left,lowWet.top,lowWet.worldW,lowWet.worldH);q.restore();}
 }
 if(M===1&&wetBank){q.save();q.globalAlpha=Number(getComputedStyle(wetBank).opacity);q.drawImage(wetBank,...wetBankPaintBox);q.restore();}
 if(M===2&&wetArch){q.save();q.globalAlpha=Number(getComputedStyle(wetArch).opacity);q.drawImage(wetArch,...wetArchBox.slice(0,2));q.restore();}
 if(actors){const shore=M===2?shoreForCapture():null;if(shore)q.drawImage(shore,...shoreBox.slice(0,2));q.drawImage(c,0,0,836,471);if(liveStatic&&M===2)q.drawImage(westRailOverlay(),0,0);if((M===2||southRain)&&drizzle)q.drawImage(mistCanvas,0,0,836,471);}return v;
}
window.visual722=()=>{
 const phases=[0,4,9,13], imgs=phases.map(j=>{const b=make(836,471),g=b.getContext('2d');g.drawImage(getBase(2),0,0);placeCreek(g,j,...westBox.slice(0,2));g.drawImage(westRailCanvas(),0,0,836,471);return b;});
 return {pics:[...imgs.map(x=>x.toDataURL()),moments.listenAcross],proof:phases};
};
window.pierStill=(i)=>{const a=reedFrame,h=padLayer.hidden;reedFrame=0;padLayer.hidden=true;
 const v=compose(i,false).toDataURL();reedFrame=a;padLayer.hidden=h;return v;};
const groomClock=groom.reduce((a,r)=>[...a,a.at(-1)+r.holdMs],[0]);
const alertClock=alert.reduce((a,r)=>[...a,a.at(-1)+r.holdMs],[0]);
let bridgeAlert=null, alertReady=null, lastBridgeAlert=-Infinity;const alertLog=[];
function drawBridgeAlert(){
 const [x,y]=westCatPoint(catD).map(z=>z*.5),cel=alert[bridgeAlert.pose],{rect:[sx,sy,w,h],foot}=cel,sc=.43;
 if(downstream)bootGround(g,x,y,sc,true);else{g.fillStyle='#211b145d';g.beginPath();g.ellipse(x,y,5,2.1,0,0,7);g.fill();}
 const left=x-foot*sc,top=y-(cel.ground??h)*sc;
 westVisibleCat={cel,scale:sc,left,top,sheet:alertAtlas,mirror:false,kind:'listen'};
 const gain=westGladeGain(x,y);
 if(gain!==1){g.save();g.filter='brightness('+gain+')';}
 g.drawImage(alertAtlas,sx,sy,w,h,left,top,w*sc,h*sc);
 if(gain!==1)g.restore();
}
function clearBridgeAlert(t,reason){
 alertReady=null;
 if(!bridgeAlert)return;
 alertLog.push({type:'stop',reason,t,root:getPath().at(catD)});
 bridgeAlert=null;
}
function updateBridgeAlert(t){
 if(M!==2||quiet||moving||westRoutine){
  if(bridgeAlert){clearBridgeAlert(t,'mode');draw();}else if(quiet)alertReady=null;
  return;
 }
 const root=getPath().at(catD);
 if(bridgeAlert){
  const age=t-bridgeAlert.start;
  if(age>=alertClock.at(-1)){clearBridgeAlert(t,'finished');draw();return;}
  const pose=alertClock.findIndex((ms,k)=>k>0&&ms>age)-1;
  if(pose!==bridgeAlert.pose){
   bridgeAlert.pose=pose;draw();alertLog.push({type:'pose',pose,t,root});
   if(pose===4)take('listenNear');
   if(pose===8){take('listenAcross');window.alertFrame722=()=>true;}
  }
 }else if(alertReady!==null&&t>=alertReady&&t-lastBridgeAlert>=1800000){
  lastBridgeAlert=storyStamp("alert",t);alertReady=null;bridgeAlert={start:t,pose:0};
  alertLog.push({type:'start',t,root});draw();take('listenBegin');
 }
}

let westRoutine=null,lastWestWash=-Infinity;const westGroomEvents=[],westGroomSamples=[];
const westCatMasks=new WeakMap(),westHeroMasks=new WeakMap();let westHeroStamp=null,westVisibleCat=null,catNotice=null,westNoticeUntil=0,westCatReads=0,westCatTouches=0;
if(window.__districtRequest?.id==='west'&&observationDock){
 catNotice=document.createElement('div');catNotice.id='west-cat-notice';catNotice.hidden=true;catNotice.setAttribute('role','status');
 observationDock.append(catNotice);
}
// placed() rotates a 102 × 29 rectangle by .105 rad at (152,121).
// This conservative inset includes all antialiased rail pixels.
const westRailBounds=[96,96,112,48];
let westRailPick=null;
function westRailBlocks(at){
 westRailCanvas();
 const x=Math.floor(at[0]*railWest.width/1672),y=Math.floor(at[1]*railWest.height/942);
 const [l,t,w,h]=westRailBounds;
 if(x<l||y<t||x>=l+w||y>=t+h)return false;
 if(!westRailPick){const d=railWest.getContext('2d').getImageData(l,t,w,h).data;
  westRailPick=Uint8Array.from({length:w*h},(_,i)=>d[i*4+3]);
 }
 return westRailPick[(y-t)*w+x-l]>=96;
}
function westCatHit(at,stamp=westVisibleCat){
 if(!stamp||!catNotice||(stamp.kind==='walking'?!moving:!!moving))return false;
 if(stamp.kind==='walking'||stamp.kind==='idle'?false:stamp.kind==='rain'?!rainLook:stamp.kind==='leaf'?driftGlance===null:stamp.kind==='entry'?!entryPeek?.seen:stamp.kind==='listen'?!bridgeAlert:stamp.kind==='rest'?leafRestFrame<0:stamp.kind==='quiet'?westCaption?.hidden!==false:!westRoutine)return false;
 const {rect:[sx,sy,w,h]}=stamp.cel;
 const u=Math.floor((at[0]/2-stamp.left)/stamp.scale),v=Math.floor((at[1]/2-stamp.top)/stamp.scale);
 if(u<0||v<0||u>=w||v>=h)return false;
 const [hx,hy]=westActorPoint(d).map(z=>z*.5);
 if(Math.abs(at[0]/2-hx)<=29&&at[1]/2>=hy-65&&at[1]/2<=hy+3){
  const h=westHeroStamp;
  // Only the character's painted pixels obscure a cat behind them.
  // An empty corner of the old bounds must not intercept the cat.
  if(!h)return false;
  if(sortOn&&westBack()){
   const [sx,sy,w,v]=h.cel.rect,x=Math.floor((at[0]/2-h.left)/h.scale),y=Math.floor((at[1]/2-h.top)/h.scale);
   if(x>=0&&y>=0&&x<w&&y<v){
    let a=westHeroMasks.get(h.cel);
    if(!a){const z=make(w,v).getContext('2d',{willReadFrequently:true});z.drawImage(h.sheet,sx,sy,w,v,0,0,w,v);
     const rgba=z.getImageData(0,0,w,v).data;a=Uint8Array.from({length:w*v},(_,k)=>rgba[4*k+3]);westHeroMasks.set(h.cel,a);}
    if(a[y*w+x]>=136)return false;
   }
  }
 }
 let pixels=westCatMasks.get(stamp.cel);
 if(!pixels){
  const tile=make(w,h),q=tile.getContext('2d',{willReadFrequently:true});q.drawImage(stamp.sheet??groomAtlas,sx,sy,w,h,0,0,w,h);
  const rgba=q.getImageData(0,0,w,h).data;
  pixels=new Uint8Array(w*h);for(let i=0;i<pixels.length;i++)pixels[i]=rgba[4*i+3];
  westCatMasks.set(stamp.cel,pixels);westCatReads++;
 }
 if(pixels[v*w+(stamp.mirror===false?u:w-1-u)]<164)return false;
 if((stamp.kind==='listen'||stamp.kind==='entry'||stamp.kind==='rest'||stamp.kind==='quiet'||stamp.kind==='rain'||stamp.kind==='leaf'||stamp.kind==='walking'||stamp.kind==='idle')&&westRailBlocks(at))return false;
 return true;
}
function trackCatNotice(t){
 if(catNotice?.dataset.kind==='shore-blocked'){
  if(moving||westCaption?.hidden===false||t>=westNoticeUntil)catNotice.hidden=true;
  return; // guidance does not depend on the cat's pose clock
 }
 if(catNotice&&!catNotice.hidden&&((moving&&catNotice.dataset.kind!=='walking')||!moving&&!rainLook&&driftGlance===null&&!westRoutine&&!bridgeAlert&&!entryPeek?.seen&&leafRestFrame<0&&westCaption?.hidden!==false&&catNotice.dataset.kind!=='idle'||t>=westNoticeUntil)){
  catNotice.hidden=true;
 }
}
window.westCatTouchProof=()=>({hits:westCatTouches,reads:westCatReads,shown:catNotice?.hidden===false,pose:westRoutine?.pose??null,cat:westCatPoint(catD),hero:westActorPoint(d),moving:moving?.action??null});

const westWashInk=needWest?(()=>{const c=make(24,12),q=c.getContext('2d');
 q.translate(12,6);q.scale(8,3.2);
 const ink=q.createRadialGradient(0,0,0,0,0,1);ink.addColorStop(0,'rgba(34,25,15,.42)');ink.addColorStop(.56,'rgba(34,25,15,.23)');ink.addColorStop(1,'rgba(34,25,15,0)');
 q.fillStyle=ink;q.fillRect(-1,-1,2,2);return c;
})():null;
function drawWestGroom(){
 const base=westCatPoint(catD).map(z=>z*.5),{rect:[x,y,w,h],foot,ground}=groom[westRoutine.pose];
 const scale=.43;
 const cel=groom[westRoutine.pose];
 westVisibleCat={cel,scale,left:base[0]+(foot-w)*scale,top:base[1]-(ground??h)*scale};
 if(westWashInk)g.drawImage(westWashInk,base[0]-12,base[1]-6);
 g.save();g.translate(...base);g.scale(-1,1);g.drawImage(groomAtlas,x,y,w,h,-foot*scale,-(ground??h)*scale,w*scale,h*scale);g.restore();
}
const specs=[
 {label:'蓄力｜四腳留在平台',ground:[537,455],point:'hind',rot:0,t:0},
 {label:'蹬地｜前腳抬起，後腳離板',ground:[535,454],point:'hind',rot:0,t:130},
 {label:'騰空｜整隻貓收腳',ground:[510,386],point:'body',rot:0,t:238},
 {label:'前腳先碰椅面',ground:[483,403],point:'front',rot:0,t:383},
 {label:'後腳跟上｜整隻貓落座',ground:[494,406],point:'hind',rot:0,t:550}
];const S=.525;
for(let i=0;i<(needSouth?specs.length:0);i++){
 const q=specs[i],{w,h,arr}=rgba[i],a=make(w,h),t=a.getContext('2d'); t.putImageData(new ImageData(Uint8ClampedArray.from(arr),w,h),0,0);q.a=a;
 const data=t.getImageData(0,0,w,h).data;let xs=[],footY=-1;
 for(let y=Math.floor(h*.55);y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>160&&(q.point==='front'?x<w*.44:x>w*.53)){if(y>footY){xs=[];footY=y;}if(y===footY)xs.push(x);}
 if(q.point==='body')q.pivot=[w*.50,h*.67];else{if(!xs.length)throw Error('missing support alpha');q.pivot=[xs[Math.floor(xs.length/2)]+.5,footY+.5];}
}
const seatX=benchDoze?526:494,seatY=benchDoze?416:406;
const pos=[
 [0,537,455],[130,535,454],[174,528,430],[238,510,386],[301,501,380],[355,489,392],[383,483,403],[450,benchDoze?505:487,benchDoze?408:404],[550,seatX,seatY],[710,seatX,seatY]
];
function point(t){
 const i=Math.min(pos.length-2,Math.max(0,pos.findIndex((z,j)=>j&&z[0]>=t)-1));
 const [a,x,y]=pos[i],[b,u,v]=pos[i+1],k=Math.min(1,Math.max(0,(t-a)/(b-a)));return [x+(u-x)*k,y+(v-y)*k];
}

const benchSupport=!!window.__districtRequest?.benchSupport;const benchEntries=[];let benchSkip=0;
const takeoff=[537,455];let seating=null;const hops=[],lead=[],downs=[],depart=[];
function markBench(samples,entry){
 if(window.__districtRequest)rememberLayerSample(samples,entry);else samples.push(entry);
} const landPos=project(paths[1].pts,[553,472]).dist;
function beginBenchApproach(){
 const before=catPoint(getPath(),catD),legacy=paths[1].at(catD);
 const origin=(benchSupport?before:legacy).slice();
 seating={stage:'approach',xy:origin,travel:benchSupport?catTravel:0,frame:-1,facing:catHeading};
 benchEntries.push({before,origin,offset:Math.hypot(origin[0]-before[0],origin[1]-before[1])});
}
window.__benchSupportProof=()=>({stage:seating?.stage,entries:benchEntries,clear:{...clearWork},hops:hops.length,downs:downs.length,skipped:benchSkip});
const downPlan=[[0,seatX,seatY,0],[118,benchDoze?532:504,benchDoze?417:408,1],[224,benchDoze?539:522,benchDoze?425:419,2],[335,benchDoze?544:540,438,3],[463,550,467,4],[545,553,472,4]];
function descent(t){
 const k=Math.max(1,downPlan.findIndex((p,i)=>i&&p[0]>=t)),a=downPlan[k-1],b=downPlan[k],f=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));
 return {xy:[a[1]+f*(b[1]-a[1]),a[2]+f*(b[2]-a[2])],cel:f===1?b[3]:a[3]};
}
function shade(q,x,y,alpha,rx=6,ry=1.6){if(alpha<=0)return;q.fillStyle='rgba(40,25,12,'+alpha+')';q.beginPath();q.ellipse(x,y,rx,ry,0,0,7);q.fill();}
function contact(u,xy,old){
 const c=x=>Math.max(0,Math.min(1,x));
 if(old)return [[494,406,Math.max(0,.32*(1-u*2.4)),6,1.6],[553,472,.33*Math.max(0,(u-.58)/.42),6,1.6]];
 const x=xy[0],y=xy[1];
 const move=c((x-seatX)/(benchDoze?14:22)),bench=[x,seatY+7*move,.32*(1-c((x-seatX-1)/(benchDoze?15:25)))**1.7,6,1.6];
 const drop=c((y-seatY)/(472-seatY)),ground=[Math.max(529,x),472-7*(1-drop),.33*c((u-.4)/.6)**1.26,6+2.4*(1-drop),1.6+(1-drop)*.8];
 return [bench,ground];
}
function shadowAt(q,t,xy,old=false){for(const [x,y,alpha,rx,ry] of contact(t/545,xy,old))shade(q,x*.5,y*.5,alpha,rx,ry);}

const front=make(70,40);front.getContext('2d').drawImage(benchFront,.5,0,136/2,76/2);

const seatMatte=needSouth?make(136,76):null;seatMatte?.getContext('2d').drawImage(seatSprite,0,0,136,76);const seatAlpha=seatMatte?raw(seatMatte):null;
const seatFootprints=new Map();
function seatOffsets(radius){
 if(seatFootprints.has(radius))return seatFootprints.get(radius);
 const a=[];
 for(let u=-radius;u<=radius;u++)for(let v=-radius;v<=radius;v++)if(u*u+v*v<=radius*radius)a.push([u,v]);
 seatFootprints.set(radius,a);return a;
}
const atSeat=(x,y,pad=4)=>{
 if(!seatAlpha)return false;
 const sx=Math.floor(x-407),sy=Math.floor(y-382);
 if(sx<-pad||sx>=136+pad||sy<-pad||sy>=76+pad)return false;
 for(const [u,v] of seatOffsets(pad)){
  const a=sx+u,b=sy+v;
  if(a>=0&&b>=0&&a<136&&b<76&&seatAlpha[(b*136+a)*4+3]>=128)return true;
 }
 return false;
};
const oldTap=([x,y])=>Math.hypot(x-484,y-407)<30;
let benchAim=null,benchAimError=Infinity,benchAimProbes=0;
if(needSouth)for(let x=514;x<542;x++)for(let y=394;y<428;y++){
 const err=(x-527)**2+(y-416)**2;
 if(err>=benchAimError||oldTap([x,y]))continue;
 benchAimProbes++;
 if(atSeat(x,y,0)){benchAim=[x,y];benchAimError=err;}
}
window.seatTarget=()=>({right:benchAim?.slice(),old:!!benchAim&&oldTap(benchAim),actual:!!benchAim&&atSeat(...benchAim,0),support:atSeat(seatX,seatY,0)});
function benchEnRoute(){
 const a=moving?.action;
 return a==='benchDirect'||a==='benchViaFork'||a==='bench'||a==='oakViaFork'&&oakNext?.action==='benchDirect';
}

const benchCatInk=needSouth?(()=>{const b=make(40,16),q=b.getContext('2d');q.translate(20,8);q.scale(14,4.5);
 const ink=q.createRadialGradient(0,0,0,0,0,1);ink.addColorStop(0,'rgba(36,24,12,.54)');ink.addColorStop(.57,'rgba(43,27,13,.33)');ink.addColorStop(1,'rgba(43,27,13,0)');q.fillStyle=ink;q.fillRect(-1,-1,2,2);return b;
})():null;
function benchCatShade(g,x,y,land,rest){
 const w=rest?24:17+land*3;g.save();g.globalAlpha=.70+.24*land;g.drawImage(benchCatInk,x-w/2,y-4,w,8);g.restore();
}
let seatedCatStamp=null,benchWatch=null,benchControl=null,benchLabelText=null,benchControlLabel=null,benchWaypoint=null,benchWatchUntil=0,benchTouchHits=0,benchMaskReads=0;
const seatedInk=new WeakMap();let seatedScratch=null,seatedScratchContext=null,seatedScratchAlloc=0;
function benchAlphaBits(z){
 let q=seatedScratchContext;
 if(!q){
  seatedScratch=make(z.w,z.h);q=seatedScratch.getContext('2d',{willReadFrequently:true});seatedScratchContext=q;seatedScratchAlloc++;
 }else if(z.w>seatedScratch.width||z.h>seatedScratch.height){
  seatedScratch.width=Math.max(seatedScratch.width,z.w);seatedScratch.height=Math.max(seatedScratch.height,z.h);
 }
 q.clearRect(0,0,z.w,z.h);
 q.drawImage(z.img,z.sx,z.sy,z.w,z.h,0,0,z.w,z.h);
 const rgba=q.getImageData(0,0,z.w,z.h).data,bits=new Uint8Array(Math.ceil(z.w*z.h/8));
 for(let i=0;i<z.w*z.h;i++)if(rgba[4*i+3]>=172)bits[i>>3]|=1<<(i&7);
 return bits;
}
if(benchNotice&&observationDock){
 const button=benchControl=document.createElement('button');button.type='button';button.id='meadow-bench-control';button.textContent='走到長椅';
 button.style.display='inline-grid';button.style.placeItems='center';
 const reserve=document.createElement('span');reserve.textContent='貓咪準備跟上…';reserve.setAttribute('aria-hidden','true');
 reserve.style.cssText='grid-area:1/1;visibility:hidden;pointer-events:none';
 benchLabelText=document.createElement('span');benchLabelText.textContent=button.textContent;benchLabelText.style.gridArea='1/1';
 button.replaceChildren(reserve,benchLabelText);
 Object.assign(button.style,{pointerEvents:'auto',minHeight:'44px',color:'#fff5dc',background:'#3c4938',border:'1px solid #b0986d',borderRadius:'7px',padding:'0 12px',maxInlineSize:'100%',minInlineSize:'0',whiteSpace:'normal',overflowWrap:'anywhere',font:'inherit'});
 const row=document.createElement('div');row.id='meadow-observation-row';
 Object.assign(row.style,{display:'flex',gap:'2px 10px',alignItems:'center',justifyContent:'center',flexWrap:'wrap',maxWidth:'100%',width:'100%'});

 observationDock.prepend(row);
 if(viewSign){
  const slot=document.createElement('span'),reserve=document.createElement('span');
  Object.assign(slot.style,{display:'inline-grid',minInlineSize:'0',maxInlineSize:'100%',minBlockSize:'44px',pointerEvents:'none'});
  reserve.setAttribute('aria-hidden','true');reserve.textContent='取消前往池邊';
  reserve.style.cssText='grid-area:1/1;visibility:hidden;border:1px solid transparent;padding:5px 7px;white-space:normal;overflow-wrap:anywhere;min-width:0;font:inherit';
  Object.assign(viewSign.style,{gridArea:'1/1',minInlineSize:'0',whiteSpace:'normal',overflowWrap:'anywhere',font:'inherit',fontWeight:'600'});
  slot.append(reserve,viewSign);row.append(slot);
 }
 row.append(button,benchNotice);
 if(southDocked&&signEl){
  row.prepend(signEl);
  southReturnIdleShadow=signEl.style.boxShadow;
  southReturnStatus=document.createElement('div');southReturnStatus.id='meadow-return-status';
  southReturnStatus.setAttribute('role','status');
  Object.assign(southReturnStatus.style,{color:'#fff4dd',textAlign:'center',overflowWrap:'anywhere'});
  observationDock.append(southReturnStatus);
 }
 if(meadowCallButton)observationDock.append(meadowCallButton,poolCatNotice);
 button.addEventListener('click',e=>{
  if(M!==1)return;
  if(seating?.stage==='seated'){showSeatedCatNotice();return;}
  if(seating||benchEnRoute()||!benchAim)return;
  routeDistrictPoint(benchAim,e);
 });
 benchWatch=document.createElement('div');benchWatch.id='meadow-bench-watch';benchWatch.hidden=true;benchWatch.setAttribute('role','status');
 Object.assign(benchWatch.style,{boxSizing:'border-box',padding:'4px 9px',borderRadius:'6px',background:'#31362d',color:'#fff4dd',maxWidth:'100%',overflowWrap:'anywhere',textAlign:'center',pointerEvents:'none'});
 observationDock.append(benchWatch);
 benchWaypoint=document.createElement('div');benchWaypoint.id='meadow-bench-arrival';benchWaypoint.hidden=true;benchWaypoint.setAttribute('aria-hidden','true');
 const [bx,by]=paths[1].at(paths[1].end);
 Object.assign(benchWaypoint.style,{position:'absolute',left:bx/16.72+'%',top:by/9.42+'%',width:'22px',height:'10px',
  border:'1.5px solid #fff0bc',boxShadow:'0 0 0 1px #544427',background:'#b58c4733',borderRadius:'50%',transform:'translate(-50%,-50%)',
  pointerEvents:'none',zIndex:'8'});
 document.querySelector('#stage').append(benchWaypoint);
}
function seatedCatHit(at,report=false){
 const z=seatedCatStamp;
 if(M!==1||!benchWatch||!z||seating?.stage!=='seated'||moving)return false;
 const x=Math.floor((at[0]/2-z.x)/z.scale),y=Math.floor((at[1]/2-z.y)/z.scale);
 if(x<0||y<0||x>=z.w||y>=z.h)return false;
 let a=seatedInk.get(z.key);
 if(!a){
  a=benchAlphaBits(z);seatedInk.set(z.key,a);benchMaskReads++;
 }
 const i=y*z.w+x;
 if(!(a[i>>3]&(1<<(i&7)))||southHeroCovers(at))return false;
 if(report)showSeatedCatNotice();
 return true;
}
function syncBenchWatchCaption(){
 const caption=benchRestFrame===23?'橘白貓把頭靠低，閉著眼睛打盹。':deckReturn?.seat===seating?'橘白貓在長椅上休息，你轉過頭看牠。':'橘白貓在長椅上休息。';
 if(benchWatch.textContent!==caption)benchWatch.textContent=caption;
}
function showSeatedCatNotice(){
 const now=districtNow();
 benchWatch.hidden=false;benchWatchUntil=now+2750;benchTouchHits++;
 // A deliberate tap can produce the glance again later in the same visit.
 viewedCat=seating;deckReady=null;beginBenchLook(now);syncBenchWatchCaption();
 if(deckReturn&&deckReturn.seat===seating)benchWatchUntil=Math.min(benchWatchUntil,deckReturn.done);
}
window.benchTouch809=()=>({reads:benchMaskReads,hits:benchTouchHits,notice:benchWatch?.hidden===false,
  stage:seating?.stage??null,root:seating?.xy??null,hero:getPath().at(d),frame:benchRestFrame});
function hopDraw(){
 const st=seating,k=st.frame, p=st.xy.map(z=>z*.5),t=st.elapsed??0;
 if(st.stage==='down'){
  const [x,y]=p, u=t/545;
  shadowAt(g,t,st.xy);
  const {rect:[sx,sy,w,h],foot}=dismount[st.downCel];const sc=.47;
  g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(downAtlas,sx,sy,w,h,-foot*sc,-h*sc,w*sc,h*sc);g.restore();
 }else if(k>=0){
  const sh=(x,y,a,r)=>{g.fillStyle='rgba(33,28,16,'+a+')';g.beginPath();g.ellipse(x*.5,y*.5,r,1.5,0,0,7);g.fill();};
  const cap=n=>Math.max(0,Math.min(1,n));if(!benchSupport){sh(535,455,.27*(1-cap((t-130)/160)),7);sh(benchDoze?seatX:489,seatY,.31*cap((t-330)/220),6);}else{
   const lift=cap((t-132)/123),land=cap((t-383)/167),x=st.xy[0],y=st.xy[1];
   shade(g,(535-7*lift)*.5,(455-5*lift)*.5,.31*(1-lift),7+lift*2,1.75);
   if(t>=383){benchCatShade(g,x*.5,(y+1.5)*.5,land,benchRestFrame>=0);}
  }
  if(benchRestFrame>=0&&(st.stage==='seated'||st.stage==='departWait')){
   const {rect:[a,b,w,h],foot}=loafFrames[benchRestFrame],sc=.48;
   const x=p[0]-foot*sc,y=p[1]-h*sc;
  seatedCatStamp={key:loafFrames[benchRestFrame],img:loafAtlas,x,y,scale:sc,sx:a,sy:b,w,h};
  g.drawImage(loafAtlas,a,b,w,h,x,y,w*sc,h*sc);return;
  }
  const f=specs[k],x=p[0]-f.pivot[0]*S,y=p[1]-f.pivot[1]*S;
  if(st.stage==='seated')seatedCatStamp={key:f,img:f.a,x,y,scale:S,sx:0,sy:0,w:f.a.width,h:f.a.height};
  g.drawImage(f.a,x,y,f.a.width*S,f.a.height*S);
 }else {artDraw(g,1,catD,1,st.xy,st.travel,benchSupport?st.facing:6);}
}
let rejoin=null;const changes=[];
let steadyHero=true;const standSamples=[];
let dozePass=null,passBest=Infinity;const passProof=[];
function westActorPoint(x){
 const p=getPath().at(x);
 if(!detourOn||M!==2||!dozePass)return p;
 const r=Math.abs(x-dozePass.mid),z=Math.max(0,Math.min(1,(dozePass.span-r)/(dozePass.span-8))); 
 return [p[0],p[1]-34*z*z*(3-2*z)];
}
let useDeckContact=contactOn;const contactCounts={drawn:0,skipped:0},DWR=36,DHR=18;
const deckShadow=make(DWR,DHR),dq=deckShadow.getContext('2d');
let cachedDeckMask=null, deckMaskBuilds=0;
function getDeckMask(){
 if(cachedDeckMask)return cachedDeckMask;
 const dm=make(416,234),q=dm.getContext('2d'),mask=q.createImageData(416,234);
 for(let i=3;i<mask.data.length;i+=4)mask.data[i]=getTopPix()[i];
 q.putImageData(mask,0,0);
 cachedDeckMask=make(836,471);
 cachedDeckMask.getContext('2d').drawImage(dm,0,0,836,471);
 deckMaskBuilds++;
 return cachedDeckMask;
}
let catStrideActive=true;
const bridgeStamps=needWest&&contactOn?[false,true].map(cat=>{
 const stamp=make(72,36),g=stamp.getContext('2d');
 g.scale(2,2);g.translate(12,8);g.scale(1,.25);
 const shade=g.createRadialGradient(3,.9,0,3,.9,cat?10:13);
 shade.addColorStop(0,'rgba(39,27,13,.43)');shade.addColorStop(.56,'rgba(42,30,18,.31)');shade.addColorStop(1,'rgba(42,30,18,0)');
 g.fillStyle=shade;g.fillRect(-12,-14,31,28);
 g.scale(1,4);g.fillStyle=cat?'#23191350':'#23191359';g.beginPath();g.ellipse(0,0,cat?3.9:4.3,1.15,0,0,7);g.fill();
 return stamp;
}):[];
function bootGround(q,x,y,s,cat){
 if(M!==2||x<208||x>382||alpha(x*416/836,y*234/471)<105||!useDeckContact||!bridgeStamps.length){
  q.fillStyle='#211b145d';q.beginPath();q.ellipse(x,y,11*s,2.1,0,0,7);q.fill();return;
 }
 const ox=Math.floor(x)-12,oy=Math.floor(y)-8,u=x-ox,v=y-oy;
 dq.clearRect(0,0,DWR,DHR);
 dq.drawImage(bridgeStamps[Number(cat)],u-12,v-8,DWR,DHR);
 dq.globalCompositeOperation='destination-in';dq.drawImage(getDeckMask(),ox,oy,DWR,DHR,0,0,DWR,DHR);dq.globalCompositeOperation='source-over';
 q.drawImage(deckShadow,ox,oy);contactCounts.drawn++;
}
window.deckCmp=()=>{
 const [h,c]=atPair().map(p=>p.map(x=>x/2));const save=useDeckContact;useDeckContact=false;draw();const before=compose(6).toDataURL();
 useDeckContact=true;draw();const after=compose(6).toDataURL();useDeckContact=save;draw();
 return {before,after,h,c,counts:contactCounts};
};
function westCatPoint(dist){
 const route=getPath(),p=route.at(dist);
 if(westExitMark&&exitLane&&M===2&&moving?.action==='westTown'){
  const [x,y]=toWest(p),separation=Math.abs(dist-d);
  if(x>=216&&x<=280&&y>=126&&y<=145&&separation<49){
   const w=1-separation/49,edge=Math.min(1,(x-216)/8,(280-x)/10);
   const next=[p[0],p[1]+43*w*w*(3-2*w)*edge];
   if(!creekWater(toWest(next))){
    const gap=Math.hypot(...next.map((v,k)=>v-route.at(d)[k]));
    if(!exitLaneProof||gap<exitLaneProof.gap)exitLaneProof={gap,cat:toWest(next),hero:toWest(route.at(d))};
    return next;
   }
  }
 }
 if(!sideOn||M!==2)return p;
 const u=Math.min(1,Math.max(0,(dist-(route.end-155))/101));
 const y=toWest(p)[1],v=Math.min(1,Math.max(0,(y-162)/23));
 const margin=toWest(p)[0]<85?24*v*v*(3-2*v):0;
 return [p[0]+42*u*u*(3-2*u)+margin,p[1]];
}
function artDraw(q,i,dist,sc=1,override=null,travel=0,overrideFacing=6){
 const [x,y]=(override??(i===1&&M===1&&!seating?catPoint(getPath(),dist):M===2?(i===0?westActorPoint(dist):westCatPoint(dist)):getPath().at(dist))).map(v=>v*.5);
 const atStop=i===0&&moving&&Math.abs(moving.dest-dist)<.001, locomoting=i===1&&M===1&&meadowCallWalk||moving&&!(steadyHero&&atStop)&&!(i===1&&(M===1||M===2)&&!catStrideActive);
 const running=i===0&&locomoting&&moving?.pace==='run',atlas=running?run:sprites[i];
 const pose=override?Math.floor(travel/12)%5:locomoting?Math.floor((i===0?heroTravel:catTravel)/(running?24:16))%(running?9:5):0;
 const shown=override?overrideFacing:i===1?catHeading:heading;
 const ix=shown+pose*8, cel=atlas[ix]??atlas[shown];
 const {rect:[rx,ry,rw,rh],foot}=cel, s=(i===0?.40:.43)*sc;
 bootGround(q,x,y,s,i===1);
 const gain=M===2?westGladeGain(x,y):oakGain(x,y);
 if(gain!==1){q.save();q.filter='brightness('+gain+')';}
 q.drawImage(running?runAtlas:art(i),rx,ry,rw,rh,x-foot*s,y-rh*s,rw*s,rh*s);
 if(q===g&&M===1&&i===1&&override===rejoin?.xy)southRejoinCat={cel,scale:s,x,y};
 if(q===g&&M===1&&i===1&&!override&&!seating&&!rejoin){
  if(moving)southWalkingCat={cel,scale:s,x,y};else southStandingCat={cel,scale:s,x,y};
 }
 if(q===g&&M===1&&i===0&&!override)southHeroStamp={cel,scale:s,left:x-foot*s,top:y-rh*s,sheet:running?runAtlas:hero};
 if(q===g&&M===2&&i===0&&!override)westHeroStamp={cel,scale:s,left:x-foot*s,top:y-rh*s,sheet:running?runAtlas:hero};
 if(q===g&&M===2&&i===1&&moving&&!override)
  westVisibleCat={cel,scale:s,left:x-foot*s,top:y-rh*s,sheet:cat,mirror:false,kind:'walking'};
 if(gain!==1)q.restore();
}
const {createCatLoafIdle}=await import(loafModule);
const restLogic=createCatLoafIdle({wait:950,cooldown:1800000,fullBodyExtraHold:4800});
const benchRest=createCatLoafIdle({wait:1900,cooldown:1800000,rest:18300,fullBodyExtraHold:0,dozeHold:10800});
let benchRestFrame=-1;const benchRestLog=[];
function updateBenchRest(t){
 if(!benchDoze)return;
 const st=seating,can=M===1&&st&&(st.stage==='seated'||st.stage==='departWait')&&!quiet;
 const old=benchRestFrame;
 benchRestFrame=benchRest.sample(t,{hardReset:!can,seated:can&&st.stage==='seated'&&!moving&&(old>=0||t-lastLeafRest>=1800000),departing:can&&st.stage==='departWait',hasDoze:true,fullBodySequence:true});
 if(old!==benchRestFrame){
  if(old<0&&benchRestFrame>=0)lastLeafRest=storyStamp("rest",t);
  if(benchWatch&&!benchWatch.hidden&&st?.stage==='seated')syncBenchWatchCaption();
  benchRestLog.push({frame:benchRestFrame,t,stage:benchRest.phase(),root:st?.xy,hero:atPair()[0]});
  if(M===1)draw();
 }
}
window.benchRestProof=()=>({frame:benchRestFrame,phase:benchRest.phase(),log:benchRestLog,seat:seating});
let leafRestFrame=-1,lastLeafRest=-Infinity,restMirror=false,leafRestAtShore=false,leafRestWake=false;const restLog=[];
// Cache the soft contact patch independently of the whole-cat frames.
// Narrow at the grounded chest, with a slightly broader tail-side penumbra.
function buildShoreInk(){
 const sprite=make(32,12),q=sprite.getContext('2d');
 const ink=(cx,cy,sx,sy,strength)=>{
  q.save();q.translate(cx,cy);q.scale(sx,sy);
  const fill=q.createRadialGradient(0,0,0,0,0,1);
  fill.addColorStop(0,'rgba(43,31,17,'+strength+')');
  fill.addColorStop(.57,'rgba(43,31,17,'+(strength*.62)+')');
  fill.addColorStop(1,'rgba(43,31,17,0)');
  q.fillStyle=fill;q.fillRect(-1,-1,2,2);q.restore();
 };
 ink(17,6,14,4.4,.22);ink(13,5.5,8,2.7,.26);return sprite;
}
const shoreRestInk=needWest&&loafOn&&shoreRest?buildShoreInk():null;
const shoreContactWeight=[0,.12,.33,.60,.86,1,1,1,1,1,.92,.75,.52,.32,.22,.12,0,.83,.64,.46,.26,1,1,1];
function drawLeafRest(){
 const [x,y]=westCatPoint(catD).map(v=>v*.5),cel=loafFrames[leafRestFrame],{rect:[a,b,w,h],foot}=cel,scale=.55;
 westVisibleCat={cel,scale,left:x-(restMirror?w-foot:foot)*scale,top:y-h*scale,sheet:loafAtlas,mirror:restMirror,kind:'rest'};
 const contact=shoreRestInk?(shoreContactWeight[leafRestFrame]??1)*(leafRestAtShore?1:.72):0;
 if(contact<1)shade(g,x,y,.23*(1-contact),6,1.5);
 if(shoreRestInk&&contact>0){
  g.save();g.translate(x,y);g.scale(restMirror?-1:1,1);g.globalAlpha*=contact;
  g.drawImage(shoreRestInk,-15,-4,30,10);g.restore();
 }
 g.save();g.translate(x,y);g.scale(restMirror?-1:1,1);const gain=westGladeGain(x,y);if(gain!==1)g.filter='brightness('+gain+')';g.drawImage(loafAtlas,a,b,w,h,-foot*scale,-h*scale,w*scale,h*scale);g.restore();
}
function updateLeafRest(t){
 if(!loafOn)return;
 const permit=M===2&&!quiet&&!bridgeAlert&&!westRoutine&&!westIdleLook?.view;
 const grass=M===2&&!moving&&(()=>{const [x]=toWest(getPath().at(catD)),[wx,wy]=toWest(westCatPoint(catD));
 return candidateShoreWait()||(x>=268&&x<=350)||(farRest&&wx>=24&&wx<=70&&wy>=172&&wy<=221);})();
 const old=leafRestFrame;
 leafRestFrame=restLogic.sample(t,{seated:permit&&grass&&t-lastLeafRest>=1800000,departing:(!!moving||leafRestWake)&&old>=0,hardReset:!permit,hasDoze:true,fullBodySequence:true});
 if(old!==leafRestFrame){
  if(old<0&&leafRestFrame>=0){lastLeafRest=storyStamp("rest",t);restMirror=mirrorOn&&(catHeading===5||catHeading===6||catHeading===7);leafRestAtShore=!!shoreRestInk&&candidateShoreWait();}
  if(leafRestFrame<0){leafRestAtShore=false;leafRestWake=false;}
  restLog.push({t,old,frame:leafRestFrame,stage:restLogic.phase(),facing:catHeading,mirror:restMirror,root:westCatPoint(catD),hero:getPath().at(d),moving:!!moving});
  draw();if(leafRestFrame===23&&!moments.leafDoze)take('leafDoze');
 }
}
window.leafRestProof=()=>({frame:leafRestFrame,restLog,phase:restLogic.phase()});
const westPoses=[],southPoses=[];
function drawWestCat(){
 if(leafRestFrame>=0)drawLeafRest();else if(westRoutine)drawWestGroom();else if(bridgeAlert)drawBridgeAlert();
 else{
  artDraw(g,1,catD);
  if(!moving){
   const cel=sprites[1][catHeading],{rect:[,,w,h],foot}=cel,[x,y]=westCatPoint(catD).map(v=>v*.5),scale=.43;
   westVisibleCat={cel,scale,left:x-foot*scale,top:y-h*scale,sheet:cat,mirror:false,kind:rainLook?'rain':driftGlance!==null?'leaf':westCaption?.hidden===false?'quiet':entryPeek?.seen?'entry':'idle'};
  }
 }
}
function westBack(){return westCatPoint(catD)[1]<westActorPoint(d)[1]-.4;}
const fullArea=836*471, clearWork={surface:0,rect:0,draws:0}, checks=[];
let lastActorBox=null, diagnosticClear=false, benchDrawOn=benchOcclusion;
const westWashPadding=needWest?Math.max(...groom.flatMap(({rect:[x,y,w,h],foot,ground})=>[w+Math.abs(foot),h+Math.abs(ground??h)]))*.43+14:0;
const westActorPadding=needWest?Math.max(...[...sprites[0],...sprites[1],...run].flatMap(({rect:[x,y,w,h],foot})=>[w,h,foot]))*.43+14:0;
const westAlertPadding=needWest?Math.max(0,...alert.flatMap(({rect:[x,y,w,h],foot,ground})=>[w+Math.abs(foot),h+Math.abs(ground??h)]))*.43+14:0;
let viewHiddenForBench=false;
function draw(precomputedLight=null){
 seatedCatStamp=westHeroStamp=westVisibleCat=poolCatStamp=southWalkingCat=southStandingCat=southRejoinCat=southHeroStamp=null;southCatBehindHero=true;stageBack();
 if(benchControl){
  const headingHere=benchEnRoute();
  if(benchWaypoint.hidden===headingHere)benchWaypoint.hidden=!headingHere;
  const label=seating?.stage==='seated'?'看看貓咪':
    seating?.stage==='departWait'||seating?.stage==='down'?'貓咪準備跟上…':
    seating||headingHere?'往長椅走…':'走到長椅';
  if(label!==benchControlLabel){
   benchControlLabel=label;benchLabelText.textContent=label;
   benchControl.setAttribute('aria-disabled',String(label!=='走到長椅'&&label!=='看看貓咪'));
  }
 }
 // The pond button is inactive during a bench pose. Do not let its
 // overlaid label cover the perched cat on a narrow/just-resized view.
 if(viewSign){
  const benchToPond=!!(observationDock&&seating&&moving?.action==='meadowView');
  const hideForPose=!!seating&&(!observationDock||seating.stage!=='seated'&&!benchToPond);
  if(benchToPond){
   if(!viewSign.hasAttribute('aria-disabled')){
    viewSign.setAttribute('aria-disabled','true');viewSign.textContent='等貓落地…';
   }
  }else if(viewSign.hasAttribute('aria-disabled')){
   viewSign.removeAttribute('aria-disabled');
   if(isMeadowApproach()&&viewSign.hasAttribute('aria-busy'))viewSign.textContent='取消前往池邊';
  }
  if(hideForPose&&!viewSign.hidden){viewHiddenForBench=true;viewSign.hidden=true;}
  else if(!hideForPose&&viewHiddenForBench){viewHiddenForBench=false;if(viewCaption.hidden)viewSign.hidden=false;}
 }
if(actorLight)lastLightPair=precomputedLight??lightPair();
 const simple=M===1&&!seating&&(laterDirty||!downs.length), roots=simple?[getPath().at(d),rejoin?.xy??catPoint(getPath(),catD)].map(p=>p.map(v=>v*.5)):null;
 let box=null;
 if(simple){
  const [a,b]=roots;
  box=[Math.max(0,Math.floor(Math.min(a[0]-26,b[0]-18))),Math.max(0,Math.floor(Math.min(a[1]-67,b[1]-26))),Math.min(836,Math.ceil(Math.max(a[0]+45,b[0]+30))),Math.min(471,Math.ceil(Math.max(a[1],b[1])+6))];
 }
 if(M===2&&liveStatic){
  const [a,b]=[westActorPoint(d),westCatPoint(catD)].map(p=>p.map(v=>v*.5));
  // Bounds cover the maximum authored frame and foot offset, not a screen crop.
  const pad=Math.max(westActorPadding,westRoutine?westWashPadding:0,bridgeAlert?westAlertPadding:0);
  const rest=leafRestFrame<0?null:loafFrames[leafRestFrame];
  const w=rest?.rect[2]??0,h=rest?.rect[3]??0,foot=rest?(restMirror?w-rest.foot:rest.foot):0;
  const left=rest?Math.min(-16,-foot*.55-2):-pad,right=rest?Math.max(16,(w-foot)*.55+2):pad;
  const top=rest?Math.min(-6,-h*.55-2):-pad;
  box=[Math.max(0,Math.floor(Math.min(a[0]-pad,b[0]+left))),Math.max(0,Math.floor(Math.min(a[1]-pad,b[1]+top))),Math.min(836,Math.ceil(Math.max(a[0]+pad,b[0]+right))),Math.min(471,Math.ceil(Math.max(a[1],b[1])+8))];
 }
 if(benchSupport&&M===1&&seating){
  const a=getPath().at(d).map(v=>v*.5),b=seating.xy.map(v=>v*.5);
  box=[Math.max(0,Math.floor(Math.min(194,a[0]-62,b[0]-65))),Math.max(0,Math.floor(Math.min(183,a[1]-125,b[1]-95))),Math.min(836,Math.ceil(Math.max(283,a[0]+65,b[0]+65))),Math.min(471,Math.ceil(Math.max(245,a[1]+20,b[1]+20)))];
 }
 if(box&&lastActorBox&&!fullClear&&!diagnosticClear){
  const xx=Math.min(box[0],lastActorBox[0]),yy=Math.min(box[1],lastActorBox[1]),w=Math.max(box[2],lastActorBox[2])-xx,h=Math.max(box[3],lastActorBox[3])-yy;
  g.clearRect(xx,yy,w,h);clearWork.surface+=w*h;clearWork.rect++;
 }else{g.clearRect(0,0,836,471);if(M===1)clearWork.surface+=fullArea;}
 lastActorBox=box;if(M===1)clearWork.draws++;
 if(M===2){
  const back=westBack();
  if(back&&sortOn){drawWestCat();artDraw(g,0,d);}else{artDraw(g,0,d);drawWestCat();}
  if(!liveStatic)paintRail(g);
  if(back&&moving&&!westRoutine&&!bridgeAlert&&westPoses.length<1200)westPoses.push({d,catD,heroTravel,catTravel,heading,catHeading,moving});
 }else{
  const behindBench=M===1&&seating?.frame>=3;
  const stayBehind=behindBench&&benchDrawOn&&(seating.stage==='down'&&(seating.elapsed??0)<225);
  if(behindBench&&!stayBehind)g.drawImage(front,203,191);
  if(M===1&&seating){hopDraw();if(stayBehind)g.drawImage(front,203,191);artDraw(g,0,d);}
  else{
   const back=M===1&&(rejoin?.xy??catPoint(getPath(),catD))[1]<getPath().at(d)[1]-.4;
   const catDraw=()=>{if(M===1&&rejoin)artDraw(g,1,catD,1,rejoin.xy,rejoin.travel,catHeading);else artDraw(g,1,catD);
    if(M===1&&!moving&&!seating&&!rejoin&&!meadowCall&&viewCaption?.hidden===false){
     const [x,y]=catPoint(getPath(),catD).map(c=>c*.5);
     poolCatStamp={cel:sprites[1][catHeading],scale:.43,x,y};
    }
   };
   southCatBehindHero=!!(back&&southSort);
   if(southCatBehindHero){catDraw();artDraw(g,0,d);}else{artDraw(g,0,d);catDraw();}
   if(back&&moving&&!rejoin&&southPoses.length<1500)southPoses.push({d,catD,catOffset,heroTravel,catTravel,heading,catHeading,moving});
  }
 }
 drawTicks++;
}
window.westDepthProof=()=>{
 if(M!==1||seating||rejoin)return null;
 const image=[make(836,471),make(836,471)],ctx=image.map(x=>x.getContext('2d'));
 const still={d,catD,catOffset,heroTravel,catTravel,heading,catHeading,moving};
 const restore=z=>{d=z.d;catD=z.catD;catOffset=z.catOffset;heroTravel=z.heroTravel;catTravel=z.catTravel;heading=z.heading;catHeading=z.catHeading;moving=z.moving;};
 const bg=compose(6,false),scores=[];let best={count:0};
 for(const state of southPoses.filter((_,i)=>i%5===0)){
  restore(state);
  const [a,b]=[getPath().at(d),catPoint(getPath(),catD)].map(p=>p.map(x=>x/2));
  const left=Math.max(0,Math.floor(Math.min(a[0],b[0])-38)),top=Math.max(0,Math.floor(Math.min(a[1],b[1])-78));
  const w=Math.min(836-left,Math.ceil(Math.max(a[0],b[0])+38-left)),h=Math.min(471-top,Math.ceil(Math.max(a[1],b[1])+12-top));
  for(let k=0;k<2;k++){const q=ctx[k];q.clearRect(0,0,836,471);q.drawImage(bg,0,0);
   for(const i of (k===0?[0,1]:[1,0]))artDraw(q,i,i===0?d:catD);
  }
  const [x,y]=ctx.map(q=>q.getImageData(left,top,w,h).data);let count=0;
  for(let i=0;i<x.length;i+=4)if(Math.max(...[0,1,2].map(k=>Math.abs(x[i+k]-y[i+k])))>=8)count++;
  if(count>best.count){best={count,roots:[a,b],imgs:image.map(x=>x.toDataURL())};}
 }
 restore(still);return {...best,samples:southPoses.length};
};

function take(k){if(!window.__districtRequest)moments[k]=compose().toDataURL();}
const transfers=[],entryLayers=[];
function enter(name,dir,t){
 const paint=(label)=>{const canvas=compose(-1,false),p=atPair(),g=canvas.getContext('2d');
  artDraw(g,0,d);artDraw(g,1,catD);if(M===2)g.drawImage(westRailCanvas(),0,0,836,471);
  moments[label]=canvas.toDataURL();};
 const roots=atPair(),old=[heading,catHeading],route=getPath(),at=dist=>face(route.at(dist-dir*6),route.at(dist+dir*9));
 // Equivalent to the old transfer's first still image (draw before snapshot).
 stageBack();paint('before-'+name);
 // Preserve the cat's arrival point; enter far enough for the sprites to separate.
 const gap=78;
 d=Math.max(0,Math.min(route.end,catD+dir*gap));
 heading=at(d);catHeading=at(catD);
 const layerStart=performance.now();
 {waterAt(t);foliageAt(t);padAt(t);daisyAt(t);dappleAt(t);tickOakCatLook(t);}
 const work=performance.now()-layerStart;
 entryLayers.push({name,phaseId,creekIndex,reedFrame,work,roots:atPair(),quiet,baseDraws});
 draw();take(name);
 transfers.push({name,old,next:[heading,catHeading],target:[at(d),at(catD)],roots,after:atPair(),t:performance.now()});
}

let entryPeek=null,lastEntryPeek=-Infinity,entryTurns=0,arrivalTurn=null;
function tickArrivalTurn(t){
 const q=arrivalTurn;if(!q)return;
 if(moving||M!==q.scene||catD!==q.station){arrivalTurn=null;return;}
 if(!quiet&&t<q.at)return;
 arrivalTurn=null;
 if(catHeading===q.from){catHeading=q.to;draw();}
}
function settleEntryLook(t){
 if(!entryPeek)return;
 const q=entryPeek;if(moving||M!==q.scene){
  if(M===q.scene&&q.seen&&catHeading===q.aim)catHeading=q.restore;
  entryPeek=null;return;
 }
 if(quiet||drizzle){
  entryPeek=null;
  if(q.seen&&catHeading===q.aim){catHeading=q.restore;draw();}
  return;
 }
 if(t<q.at)return;
 if(!q.seen){
  const aim=face(getPath().at(catD),q.scene===2?toWorld([388,155]):getPath().at(0));
  if(aim===catHeading){entryPeek=null;return;}
  lastEntryPeek=storyStamp("meadowEntry",t);
  q.seen=true;q.restore=catHeading;q.aim=aim;q.at=t+(M===2?1600:1050);catHeading=aim;entryTurns++;draw();return;
 }
 entryPeek=null;if(catHeading===q.aim){catHeading=q.restore;entryTurns++;draw();}
}
function tick(t){
 if(dryCatAt!==null&&(t>=dryCatAt||moving||quiet)){
  const q=rainLook;
  if(q&&!moving&&!quiet&&!seating&&catD===q.station&&catHeading===q.aim){
   const delta=(q.prev-q.aim+8)%8;
   if(delta>1&&delta<7){
    q.aim=(q.aim+(delta>4?7:1))%8;catHeading=q.aim;
    dryCatAt=t+115;draw();
   }else{dryCatAt=null;endRainLook(quiet);}
  }else{dryCatAt=null;endRainLook(quiet);}
 }
 tickWestCompanionLook(t);finishBankLook(t);tickWestIdleLook(t);trackCatNotice(t);
 if(benchWatch&&!benchWatch.hidden&&(seating?.stage!=='seated'||moving||t>=benchWatchUntil))benchWatch.hidden=true;
 const delta=Math.min(34,t-last||0);last=t;waterAt(t);foliageAt(t);padAt(t);daisyAt(t);dappleAt(t);tickOakCatLook(t);westGladeAt(t);updateBridgeAlert(t);updateLeafRest(t);updateBenchRest(t);flutterAt(t);updateDrift(t);watchBenchCat(t);updateDrizzle(t);tickArrivalTurn(t);settleEntryLook(t);tickMeadowView(t);tickMeadowCall(t,delta);shoreMist(t);
 if(awaitingResume){
  awaitingResume=false;
  resumeLog.push({M,t,waterSlice,reedFrame,creekIndex,d,catD});
  // Encoding a diagnostic image synchronously stalls the first live frame.
  if(!window.__districtRequest)resumeShots['next'+M]=compose().toDataURL();
 }
 if(M===2&&westRoutine){
  const w=westRoutine;let cel;
  if(w.release===null){
   let age=Math.max(0,t-w.at);cel=Math.max(0,groomClock.findIndex((x,i)=>i>0&&x>age)-1);
   if(age>=groomClock.at(-1)){westGroomEvents.push({type:'finished',at:t,catD});westRoutine=null;draw();}
  }else{
   const age=t-w.release;cel=age<90?13:age<170?17:age<250?18:age<320?19:20;
   if(age>=380){westGroomEvents.push({type:'released',at:t,catD,d});westRoutine=null;draw();}
  }
  if(westRoutine&&w.pose!==cel){w.pose=cel;draw();westGroomSamples.push({cel,catD,d,t});if(cel===7&&!moments.westWash)take('westWash');if(cel===20&&w.release!==null&&!moments.westRelease)take('westRelease');}
 }

 if(M===1&&seating?.stage==='departWait'&&d<landPos-37&&benchRestFrame<0){
  markBench(depart, {type:'safe-gap',d,t,lead:landPos-d});seating.stage='down';seating.downAt=null;
 }
 let landedNow=false;
 if(M===1&&seating?.stage==='down'){
  const st=seating;
  if(st.downAt===null){st.downAt=t;if(!moving||!window.__districtRequest)draw();take('startDown');}
  st.elapsed=Math.min(545,t-st.downAt);
  const p=descent(st.elapsed);st.xy=p.xy;st.downCel=p.cel;markBench(downs, {xy:p.xy,cel:p.cel,t:st.elapsed,hero:d});
  if(!moving||!window.__districtRequest)draw();
  if(p.cel===2&&!moments.midDown)take('midDown');
  if(st.elapsed>=545){landedNow=true;if(moving&&window.__districtRequest)draw();if(benchNotice)benchNotice.hidden=true;markBench(depart, {type:'land',d,t,lead:landPos-d,dist:Math.hypot(...paths[1].at(d).map((v,i)=>v-st.xy[i]))});take('landDown');const land=project(paths[1].pts,st.xy);catD=land.dist;
   // Keep the actual contact for the first grounded stride. The bench
   // edge and the path center are not always the same point.
   if(land.error>.35&&[0,.25,.5,.75,1].every(u=>dry(st.xy.map((x,i)=>x+(land.pt[i]-x)*u)))){
    rejoin={xy:st.xy.slice(),to:land.pt,dist:land.dist,travel:0};
    changes.push({type:'landRejoin',p:rejoin.xy.toString(),to:land.pt,distance:land.error,t});
   }
   seating=null;}
 } else if(M===1&&seating&&!['seated','departWait'].includes(seating.stage)){
  const st=seating;const stableSupport=st.stage==='jump'&&st.elapsed>=550;
  if(st.stage==='approach'){
   const p=st.xy,dist=Math.hypot(takeoff[0]-p[0],takeoff[1]-p[1]),step=Math.min(dist,delta*.20);
   if(benchSupport&&dist>3)st.facing=face(p,takeoff);
   if(dist>.005)st.xy=p.map((v,i)=>v+(takeoff[i]-v)*step/dist);
   st.travel+=step;markBench(lead, {xy:st.xy,step});
   if(dist<.01){st.stage='jump';st.from=t;st.xy=takeoff;st.frame=0;st.elapsed=0;}
  }else{
   st.elapsed=Math.min(710,t-st.from);st.xy=point(st.elapsed);
   st.frame=specs.reduce((acc,f,i)=>st.elapsed>=f.t?i:acc,0);
   markBench(hops, {k:st.frame,xy:st.xy,t:st.elapsed});
   if(st.elapsed>=710){st.stage=st.leavePending?'departWait':'seated';st.downAt=null;st.downCel=0;}
  }
  if(benchSpace&&stableSupport&&seating.stage==='jump'&&!moving)benchSkip++;else if(!moving||!window.__districtRequest)draw();
  if(seating.frame===0&&!moments.launch)take('launch');
  if(seating.frame===2&&!moments.air)take('air');
  if(seating.stage==='seated'&&!moments.seated)take('seated');
 }
 if(moving){
  if(!tickT)tickT=t;
  const {dest,action,dir:bias,pace="walk"}=moving, old=d, oldCat=catD, route=getPath();
  const previousWestCat=M===2?westCatPoint(oldCat):null;
  d+=bias*Math.min(Math.abs(dest-d),delta*speed[pace]/1000);
  const at=k=>M===2?westActorPoint(k):route.at(k);const f=at(Math.max(0,d-bias*7)),u=at(Math.max(0,d+bias*7));
  if(Math.hypot(u[0]-f[0],u[1]-f[1])>1)heading=face(f,u);
  const exitFollow=M===2&&action==='westTown'&&westExitMark,southBack=M===1&&action==='town'&&southSign;
  // Ease closer only on the final shared trail to avoid leaving a long
  // gap when the new scene resumes. Side clearance still has priority.
  const closeGap=exitFollow?53-23*Math.max(0,1-d/180):southBack?53-16*Math.max(0,1-d/150):53;
  let target=Math.max(0,Math.min(route.end,d-bias*closeGap));
  if(southBack&&d<=150&&southFollow.length<160)southFollow.push([d,catD,target,closeGap]);
  if(M===2&&action==='westTown'){if(exitFrames.length<256)sampleWestExit({d,catD,target,t});else exitFrameCount++;}
  if(mode==='wait'&&M===1&&downs.length>0&&bias<0&&!seating){
   const p=route.at(d);
   while(target+4<=route.end){const q=route.at(target);if(Math.hypot(p[0]-q[0],p[1]-q[1])>=48)break;target+=4;}
  }
  const rejoining=M===1&&Boolean(rejoin);
  if(rejoining){
   const p=rejoin.xy,h=rejoin.to,length=Math.hypot(h[0]-p[0],h[1]-p[1]),n=Math.min(length,delta*.24);
   if(n>.001){const g=p.map((v,i)=>v+(h[i]-v)*n/length);catHeading=face(p,g);rejoin.xy=g;rejoin.travel+=n;changes.push({type:'step',p:g,px:n,hero:d,t});}
   if(n>=length-.001){catD=rejoin.dist;catOffset=0;passing=false;changes.push({type:'rejoined',p:h,hero:d,t});rejoin=null;}
  }
  if(!landedNow&&!seating&&!westRoutine&&!rejoining&&leafRestFrame<0)catD+=Math.sign(target-catD)*Math.min(Math.abs(target-catD),delta*.43);
  heroTravel+=Math.abs(d-old);
  if(M===1&&!seating&&!rejoining){
   const a=route.at(d), ax=oldCat-d, shouldCross=ax*bias>0&&Math.abs(ax)<148;
   const interior=catD>40&&catD<route.end-95;
   const prior=catPoint(route,oldCat);
   if(!passing&&interior&&shouldCross){
    const left=catPoint(route,catD,54),right=catPoint(route,catD,-54);
    if(dry(left)||dry(right)){passing=true;side=dry(left)?1:-1;}
   }
   if(passing&&(!interior||ax*bias<0&&Math.abs(ax)>46))passing=false;
   if(passing&&Math.abs(catOffset)<44)catD=oldCat;
   const ideal=passing?54*side:0,snap=delta*.42;
   const oldOffset=catOffset;catOffset+=Math.sign(ideal-catOffset)*Math.min(snap,Math.abs(ideal-catOffset));
   if(!dry(catPoint(route,catD)))catOffset=oldOffset;
   const after=catPoint(route,catD),ground=route.at(catD);
   const min=Math.hypot(after[0]-a[0],after[1]-a[1]),oldMin=Math.hypot(ground[0]-a[0],ground[1]-a[1]);
   const travel=Math.hypot(after[0]-prior[0],after[1]-prior[1]);catTravel+=travel;
   catStrideActive=travel>.10;
   if(travel>.2)catHeading=face(prior,after);
   if(interior){bypass.push({offset:catOffset,actual:min,baseline:oldMin,hero:a,cat:after,path:ground,dry:dry(after),afterBench:downs.length>0,t});
    if(min<closest&&oldMin<17&&downs.length===0){
     closest=min;
     if(!window.__districtRequest){
      const saved=catOffset;focus=[(a[0]+after[0])/4,(a[1]+after[1])/4];
      catOffset=0;draw();take('wrongWay');catOffset=saved;draw();take('rightWay');
     }
    }
   }
  }else{
   catOffset=0;passing=false;
   const k=previousWestCat??route.at(oldCat), z=M===2?westCatPoint(catD):route.at(catD);
   const moved=Math.hypot(z[0]-k[0],z[1]-k[1]);if(moved>.2)catHeading=face(k,z);catStrideActive=moved>.10;catTravel+=moved;
  }
  if(M===1&&Math.abs(d-dest)<.001&&Math.abs(catD-target)>.35&&!seating&&standSamples.length<250){
   const stride=Math.floor(heroTravel/(pace==='run'?24:16))%(pace==='run'?9:5);
   standSamples.push({t,stride,pace,catGap:Math.abs(catD-target),heroGap:Math.abs(d-dest),hero:route.at(d),cat:catPoint(route,catD)});
   if(!window.__districtRequest&&!moments.standProbe&&(stride>0||pace==='run')){
    steadyHero=false;draw();take('standBefore');
    steadyHero=true;draw();take('standAfter');steadyHero=true;moments.standProbe=1;
   }
  }
  const lookoutStop=action==='westLookout'&&Math.abs(d-dest)<.001&&!rejoin&&!seating&&Math.abs(catD-target)<.35;
  const lookoutDrawBefore=lookoutStop?drawTicks:0;
  if(!lookoutStop&&!landedNow)draw();
  if(!window.__districtRequest||steps.length<512)
   recordStep({t,M,d,catD,hero:route.at(d),cat:route.at(catD),step:Math.abs(d-old),action,pace,delta,complete:d===dest,heading});
  else totalSteps++;
  if(M===2&&action==='westPath'&&pace==='run'&&!moments.running)take('running');
  if(M===2&&action==='westPath'&&pace==='walk'&&!moments.walking)take('walking');
  if(M===2&&action==='westPath'&&pace==='walk'&&moves.at(-1)?.dir<0&&!moments.retarget)take('retarget');
  if(M===2){
   if(dozePass){
    const hero=westActorPoint(d), animal=route.at(catD), clear=Math.hypot(hero[0]-animal[0],hero[1]-animal[1]);
    const wp=toWest(hero), overLand=wp[0]>270&&wp[0]<376&&wp[1]>123&&wp[1]<155;
    if(leafRestFrame>=0)passProof.push({d,t,clear,hero,animal,overLand});
    if(passProof.length&&leafRestFrame>=0&&(!moments.passBest||clear<passBest)){passBest=clear;take('passBest');}
    if(Math.abs(d-dozePass.mid)>=dozePass.span&&leafRestFrame<0)dozePass=null;
   }
   const verify=p=>{const [x,y]=toWest(p);return x<=109||x>=190||alpha(x,y)>100;};
   if(!verify(route.at(d))||!verify(route.at(catD)))throw Error('off deck at '+JSON.stringify([route.at(d),route.at(catD)]));
   if(toWest(route.at(d))[0]<100&&!moments.westBank)take('westBank');
  }
  if(M===1&&action==='bench' &&d>route.end*.57&&!moments.bend)take('bend');
 if(M===1&&pace==='run'&&!moments.southRun)take('southRun');
  if(Math.abs(d-dest)<.001&&!rejoin&&((!seating&&Math.abs(catD-target)<.35)||(seating?.stage==='departWait'&&action==='trail'))){
   moving=null;
   if(viewSign?.hidden&&viewCaption.hidden&&action!=='meadowView')viewSign.hidden=false;
   if(lowerTrailMarker&&action!=='lowerViaFork')lowerTrailMarker.hidden=true;
   if(westFootprint)westFootprint.hidden=true;
   if(action==='west'){M=2;leftBranch=false;townLink=null;d=15;catD=0;heading=6;commits.push('west');enter('west',1,t);}
   else if(action==='westTown'){if(window.__districtRequest){window.__districtBack?.(window.__districtRequest.id,{gap:catD-d,steps:exitFrameCount,lane:exitLaneProof});return;}M=0;leftBranch=true;townLink=null;d=townWest.end-25;catD=townWest.end-5;heading=2;commits.push('westTown');enter('westTown',-1,t);}
   else if(action==='oakViaFork'){
    if(!oakNext||Math.max(d,catD)>fork+.01)throw Error('unsafe oak switch');
    const next=oakNext;oakNext=null;southSwitch(next.route);
    moving={dest:next.goal,action:next.action,dir:Math.sign(next.goal-d)||1,pace:'walk'};
   }
   else if(action==='meadowView'){
    heading=face(route.at(d),viewWater);const next=face(catPoint(route,catD),viewWater);
    if(next!==catHeading&&t-lastPoolLook>=1800000){
     if(!quiet)watchCompanion={cat:catD,head:next};
     else{poolReturn={cat:catD,from:catHeading,look:next};catHeading=next;lastPoolLook=storyStamp("poolLook",t);viewTurns++;}
    }
    viewArrivals++;viewSign.removeAttribute('aria-busy');
    if(observationDock){viewSign.textContent='結束觀景';viewSign.setAttribute('aria-pressed','true');}
    else {
     if(document.activeElement===viewSign){viewCaption.tabIndex=-1;viewCaption.hidden=false;viewCaption.focus({preventScroll:true});}
     viewSign.hidden=true;
    }
    presentMeadow(quiet?'quiet':'ripples');draw();
    viewBegin=sceneClock(t);
   }
   else if(action==='oakLook'){
    const target=[1421,365];heading=face(route.at(d),target);
    const goal=face(catPoint(route,catD),target);
    if(!quiet&&catHeading!==goal&&t-lastOakCatLook>=1800000)oakCatLook={station:catD,goal,when:t+770};
    oakArrivals++;draw();
   }
   else if(action==='lowerViaFork'){
 if(seating||rejoin||Math.max(d,catD)>fork+.01)throw Error('lower turn before safe fork');
 if(lowerWanted===null)throw Error('lost lower target');
 const goal=lowerWanted;lowerWanted=null;southSwitch(lower);
 moving={dest:goal,action:'trail',dir:1,pace:'walk'};
 }
 else if(action==='benchRoadViaFork'){
   if(seating||rejoin||Math.max(d,catD)>fork+.01)throw Error('road switch before safe fork');
   if(benchRoadWanted===null)throw Error('lost bench road target');
   const goal=benchRoadWanted;benchRoadWanted=null;southSwitch(paths[1]);
   moving={dest:goal,action:'trail',dir:1,pace:'walk'};
 }
 else if(action==='benchViaFork'){if(Math.max(d,catD)>fork+.01)throw Error('actor beyond fork');southSwitch(paths[1]);moving={dest:paths[1].end,action:'benchDirect',dir:1,pace:'walk'};}
   else if(action==='south'){M=1;southRoute=paths[1];townLink=null;d=53;catD=5;heading=0;commits.push('south');enter('south',1,t);}
   else if(action==='town'){if(window.__districtRequest){window.__districtBack?.(window.__districtRequest.id);return;}M=0;d=paths[0].end-37;catD=paths[0].end-6;heading=4;commits.push('town');enter('town',-1,t);}
   else if(action==='westLookout'){
    westLookout.textContent=observationDock?'看溪水':'看溪水 ↓';westLookout.removeAttribute('aria-busy');
    heading=face(westActorPoint(d),toWorld([174,155]));
    if(observationDock){
      const goal=face(westCatPoint(catD),toWorld([174,155]));
      westViewPose={catD,head:catHeading,water:goal};
      if(catHeading!==goal){
       if(quiet){catHeading=goal;westCompanionTurns++;}
       else westCompanionLook={station:catD,goal,at:t+610};
      }else if(!quiet&&face(westCatPoint(catD),westActorPoint(d))!==goal){
       westCompanionLook={station:catD,goal,at:t};
      }
    }
    lookoutArrivals++;westCaption.hidden=false;
    if(observationDock){westLookout.textContent='結束觀景';westLookout.setAttribute('aria-pressed','true');}
    else {
     if(document.activeElement===westLookout){westCaption.tabIndex=-1;westCaption.focus({preventScroll:true});}
     westLookout.hidden=true;
    }if(westAudioButton)westAudioButton.hidden=false;
    if(shorePly&&!quiet&&!drizzle){shoreSince=t;shorePly.style.visibility='visible';prepareShoreGpu();}
    draw();lastLookoutDraws=drawTicks-lookoutDrawBefore;
    if(drift&&!quiet&&t-lastDrift>=1800000){lastDrift=storyStamp("drift",t);driftStart=t+420;}
   }
   else if(action==='westRest'){
    if(!washGuard||t-lastWestWash>=1800000){
     lastWestWash=storyStamp("groom",t);westRoutine={at:t,pose:0,release:null};westGroomEvents.push({type:'begin',at:t,catD,d});draw();take('westRest');
    }else{
     westGroomEvents.push({type:'deferred',at:t,catD,d});draw();take('westWashCooldown');
    }
   }
   else if(action==='westPath'){
    if(!quiet&&bridgeFromRight&&toWest(westActorPoint(d))[0]<86&&toWest(westCatPoint(catD))[0]<103&&t-lastBankLook>=1800000&&!westRoutine&&leafRestFrame<0){
     bridgeFromRight=false;lastBankLook=storyStamp("bankLook",t);
     bankLook={station:catD,goal:face(westCatPoint(catD),toWorld([149,144])),when:t+620};
    }
    draw();take('westBridge');take('before-listen');
    const [x,y]=toWest(route.at(catD)),[heroX]=toWest(route.at(d));
    if(!quiet&&heroX>=135&&heroX<=170&&x>=118&&x<=184&&alpha(x,y)>100&&t-lastBridgeAlert>=1800000)alertReady=t+620;
   }
   else if(action==='bench'||action==='benchDirect'){
    if(action==='benchDirect')beginBenchApproach();
    draw();take('bench');
   }
   else {draw();stops.push({d,catD,hero:route.at(d),cat:route.at(catD)});take('stop'+stops.length);}
  }
 }
 queueDistrict();
}
const held=new Map(),drops=[],touchContacts=new Set(),motionCost=[];
const layout=()=>{const r=c.getBoundingClientRect();return [r.x,r.y,r.width,r.height,M];};
const obs=new ResizeObserver(()=>{if(!held.size)return;const now=layout();for(const v of held.values())if(v.key.some((n,i)=>Math.abs(n-now[i])>.5))v.stale=true;});obs.observe(c);
c.addEventListener('pointerdown',e=>{
 if(guard==='safe'&&e.pointerType==='touch'){touchContacts.add(e.pointerId);if(touchContacts.size>1)for(const v of held.values())if(v.touch)v.multi=true;}
 if(!e.isPrimary)return;
 const key=layout(),at=M===1?[(e.clientX-key[0])*1672/key[2],(e.clientY-key[1])*942/key[3]]:null;
 const benchTarget=at&&!southPlaqueHit(at,key)&&seatedCatHit(at)?seating:null;
 const westCatTarget=heldWestCatTarget(e,key);
 held.set(e.pointerId,{key,stale:false,x:e.clientX,y:e.clientY,at:performance.now(),touch:e.pointerType==='touch',drag:false,multi:touchContacts.size>1,benchTarget,catNotice:westCatTarget,westMove:M===2?moving:null,westDownCat:westCatTarget==='walking'?westCatPoint(catD):null,poolTarget:M===1&&!southPlaqueHit(at,key)&&poolCatTap(at,false),poolMove:moving,poolDownCat:M===1&&moving&&southWalkingCat?[southWalkingCat.x,southWalkingCat.y]:null});
 c.setPointerCapture(e.pointerId);
});
function checkMotion(e,v){if(!v||!v.touch)return;
 const dx=e.clientX-v.x,dy=e.clientY-v.y;
 if(dx*dx+dy*dy>=100)v.drag=true;
}
c.addEventListener('pointermove',e=>{
 if(guard!=='safe')return;
 const start=performance.now();
 const v=held.get(e.pointerId);checkMotion(e,v);
 rememberLayerSample(motionCost,performance.now()-start);
});
let lastCapture=null,secondCapture=null;const captures=[];
c.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){if(e.isPrimary)lastCapture=e.pointerId;else secondCapture=e.pointerId;}});
c.addEventListener('lostpointercapture',e=>{
 if(!held.has(e.pointerId)&&!(secondary&&touchContacts.has(e.pointerId)))return;
 rememberLayerSample(captures,{id:e.pointerId,active:e.isTrusted,contacts:touchContacts.size});
 if(clean){held.delete(e.pointerId);touchContacts.delete(e.pointerId);}
});
window.contactProof=()=>({id:lastCapture,active:held.size,touches:touchContacts.size,events:captures});
window.forceRelease=()=>{if(secondCapture===null||!c.hasPointerCapture(secondCapture))throw Error('no second capture');c.releasePointerCapture(secondCapture);};
c.addEventListener('pointercancel',e=>{const old=held.get(e.pointerId);if(old)rememberLayerSample(drops,{cause:'cancel',trusted:e.isTrusted,id:e.pointerId,pointer:e.pointerType});held.delete(e.pointerId);touchContacts.delete(e.pointerId);});
c.addEventListener('pointerup',e=>{
 const old=held.get(e.pointerId);held.delete(e.pointerId);touchContacts.delete(e.pointerId);
 if(guard==='safe'){checkMotion(e,old);if(old?.multi||old?.drag||old?.touch&&performance.now()-old.at>=550){rememberLayerSample(drops,{cause:old.multi?'multi-touch':old.drag?'drag':'long-press',trusted:e.isTrusted,id:e.pointerId});return;}}
 const current=old&&!old.stale?layout():null;
 if(!old||old.stale||old.key.some((n,i,a)=>Math.abs(n-current[i])>.5)){
  rememberLayerSample(drops,{cause:old?'layout':'no-active',trusted:e.isTrusted,id:e.pointerId,pointer:e.pointerType});
  return;
 }
 const at=[(e.clientX-current[0])*1672/current[2],(e.clientY-current[1])*942/current[3]];
 if(old.benchTarget&&M===1&&seating===old.benchTarget&&seating.stage==='seated'&&!moving&&!southPlaqueHit(at,current)){showSeatedCatNotice();return;}
 if(old.poolTarget&&M===1&&!southPlaqueHit(at,current)&&!seating&&!rejoin){
  if(moving&&moving===old.poolMove){showPoolCatNotice(true);southWalkTapCount++;return;}
  const settled=southStandingCat,start=old.poolDownCat;
  if(!moving&&old.poolMove&&Math.abs(old.poolMove.dest-d)<.01&&start&&settled&&viewCaption?.hidden!==false&&
     Math.hypot(settled.x-start[0],settled.y-start[1])<=3.5&&
     !southHeroCovers(at)){showPoolCatNotice(false,true);return;}
  if(!moving&&!old.poolMove&&viewCaption?.hidden===false){if(meadowCall)showMeadowCalledCatNotice();else showPoolCatNotice();return;}
  if(!moving&&!old.poolMove&&viewCaption?.hidden!==false&&poolCatTap(at,false)){showPoolCatNotice(false,true);return;}
 }
 if(old.catNotice&&M===2&&(old.catNotice==='walking'?moving&&old.westMove===moving:!moving&&westNoticeKindAlive(old.catNotice))){
  if(!mappedWestPlaquePriority(at,current)){showWestCatNotice(old.catNotice);return;}
 }
 // The last stride can finish during one finger contact. Retain the
 // already verified fur target only if the cat stopped within one
 // small step, no fresh route intervened, and the sign has no priority.
 if(M===2&&!moving&&old.catNotice==='walking'&&old.westDownCat&&westVisibleCat?.kind==='idle'&&
    Math.hypot(old.westDownCat[0]-westCatPoint(catD)[0],old.westDownCat[1]-westCatPoint(catD)[1])<=7&&
    !mappedWestPlaquePriority(at,current)){
  showWestCatNotice('idle');return;
 }
 routeDistrictPoint(at,e,current);
});
function heldWestCatTarget(e,key){
 if(M!==2||!westVisibleCat||!catNotice)return null;
 const [x,y,w,h]=key;if(!(w&&h))return null;
 const at=[(e.clientX-x)*1672/w,(e.clientY-y)*942/h];
 return westCatHit(at)?westVisibleCat.kind??'wash':null;
}
function mappedWestPlaquePriority(at,current){
 if(westSignEl?.parentElement?.id!=='stage'||!westExitMark||!current)return false;
 if(westSignSize){
  const [w,h]=westSignSize;
  return Math.abs(at[0]/1672-westSignCenter[0]/416)*current[2]<=Math.max(w,44)/2&&
    Math.abs(at[1]/942-westSignCenter[1]/234)*current[3]<=Math.max(h,44)/2;
 }
 const r=westSignEl.getBoundingClientRect(),padX=Math.max(0,(44-r.width)/2),padY=Math.max(0,(44-r.height)/2);
 const px=current[0]+at[0]*current[2]/1672,py=current[1]+at[1]*current[3]/942;
 return px>=r.left-padX&&px<=r.right+padX&&py>=r.top-padY&&py<=r.bottom+padY;
}
function westNoticeKindAlive(kind){
 return kind==='idle'?westVisibleCat?.kind==='idle':kind==='rain'?!!rainLook:kind==='leaf'?driftGlance!==null:kind==='rest'?leafRestFrame>=0:kind==='listen'?!!bridgeAlert:kind==='entry'?!!entryPeek?.seen:
   kind==='quiet'?westVisibleCat?.kind==='quiet'&&westCaption?.hidden===false:!!westRoutine;
}
let westIdleLook=null,lastWestIdleLook=-Infinity;
function tickWestIdleLook(t){
 const q=westIdleLook;if(!q)return;
 if(q.view){
  if(M!==2||moving||Math.abs(catD-q.dist)>.35||westCaption?.hidden!==false||westRoutine||driftGlance!==null||bridgeAlert||leafRestFrame>=0||rainLook){westIdleLook=null;return;}
 }else if(M!==2||moving||catD!==q.dist||westRoutine||driftGlance!==null||bridgeAlert||leafRestFrame>=0||entryPeek?.seen||rainLook){westIdleLook=null;return;}
 if(t<q.until&&!quiet)return;
 westIdleLook=null;
 if(catHeading===q.to){catHeading=q.from;draw();}
}
function showWestCatNotice(kind){
 // Both guarded touch paths reach this handler. Only a doze can wake
 // here, via the existing whole-body frames rather than a pose swap.
 if(kind==='rest'&&restLogic.phase()==='doze'&&!quiet)leafRestWake=true;
 const now=districtNow();
 if(kind==='idle'&&!quiet&&!moving&&!westIdleLook&&driftGlance===null&&now-lastWestIdleLook>=1800000){
  const to=face(westCatPoint(catD),westActorPoint(d));
  if(to!==catHeading){
   westIdleLook={from:catHeading,to,dist:catD,until:now+1100};
   catHeading=to;lastWestIdleLook=storyStamp('westIdleLook',now);draw();
  }
 }
 if(kind==='quiet'&&westViewPose&&westCaption?.hidden===false&&catHeading===westViewPose.water&&
    !quiet&&!moving&&!westIdleLook&&now-lastWestIdleLook>=1800000){
  const to=face(westCatPoint(catD),westActorPoint(d));
  if(to!==catHeading){
   westIdleLook={from:catHeading,to,dist:catD,until:now+900,view:true};
   westCompanionLook=null;creekListenLook=null;
   catHeading=to;lastWestIdleLook=storyStamp('westIdleLook',now);draw();
  }
 }
 westNoticeUntil=now+1250;
 catNotice.dataset.kind=kind;
 const message=kind==='walking'?'橘白貓沿著溪邊跟上。':kind==='rain'?'橘白貓正看溪水上的雨紋。':kind==='leaf'?'橘白貓正盯著漂下游的葉子。':kind==='listen'?'橘白貓正豎起耳朵聽溪水。':kind==='entry'?'橘白貓正回頭看看來時的路。':
  kind==='idle'?(westIdleLook?'橘白貓聽見你，轉過頭。':'橘白貓在溪邊等你。'):kind==='rest'?(visibleShorePhase()>=0?'橘白貓在薄霧旁趴著休息。':'橘白貓在溪邊休息。'):kind==='quiet'?(westIdleLook?.view?'橘白貓回頭看你，又望向溪水。':creekVoice&&westViewPose&&catHeading===westViewPose.water?'橘白貓在岸邊聽溪水。':'橘白貓在岸邊陪你看溪水。'):'橘白貓正在洗臉。';
 if(catNotice.textContent!==message)catNotice.textContent=message;
 if(catNotice.hidden)catNotice.hidden=false;
 westCatTouches++;
}
function cancelBenchApproach(){
  const p=seating.xy.slice(),point=project(getPath().pts,p);
  rejoin={xy:p,to:point.pt,dist:point.dist,travel:seating.travel};
  changes.push({type:'cancel',old:seating.xy.slice(),p:rejoin.xy.slice(),to:point.pt,distance:point.error,dry:dry(p)&&dry(point.pt),t:performance.now()});
  seating=null;
}
function routeDistrictPoint(at,e,canvasLayout=null){
 // Only the visible plaque overrides the cat. Its expanded 44 px
 // hit target must not steal touches on nearby scenery or a cat.
 const onSouthPlaque=southPlaqueHit(at,canvasLayout);
 if(e.type==='pointerup'&&!onSouthPlaque&&(seatedCatHit(at,true)||poolCatTap(at)))return;
 if(M===2&&!moving&&e.type==='pointerup'&&!mappedWestPlaquePriority(at,canvasLayout)&&westCatHit(at)){showWestCatNotice(westVisibleCat.kind);return;}

 if(M===1&&(oldSeat?oldTap(at):atSeat(...at))){
  if(oakWalk&&southRoute===oakRoad&&!seating){log.push({at,status:'oakToBench',trusted:e.isTrusted});changeSouth(paths[1],paths[1].end,at,e,'benchDirect');return;}

  if(lowerOn&&southRoute===lower){
   log.push({at,status:'benchViaFork',trusted:e.isTrusted});
   if(Math.max(d,catD)<=fork){southSwitch(paths[1]);moving=motion(at,paths[1].end,'benchDirect',e);}
   else moving=motion(at,Math.min(d,fork-97),'benchViaFork',e);return;
  }

  const can=!moving&&!seating&&d>=paths[1].end-5;
  const direct=all&&!seating&&(!moving||moving.action==='trail'||moving.action==='bench'||moving.action==='benchDirect');
  log.push({at,status:can?'hop':direct?'benchDirect':'seat-not-ready',trusted:e.isTrusted});
  if((can||direct)&&viewCaption?.hidden===false)clearMeadowView();
  if(!can&&direct){moving=motion(at,paths[1].end,'benchDirect',e);return;}
  if(can)beginBenchApproach();return;
 }
 if(seating&&(!all&&seating.stage==='jump'||legacy&&seating.stage==='approach')){log.push({at,status:'seat-in-motion',trusted:e.isTrusted});return;}
 if(railStatic&&M===0&&leftBranch&&!townLink&&!moving&&Math.hypot(at[0]-173,at[1]-515)<45){
  const before=atPair();moving=motion(at,townWest.end,'west',e);
  markJunction('reenterWestFromTown',before);
  log.push({at,status:'west-reentry',trusted:e.isTrusted});return;
 }
 if(M===0&&!leftBranch&&(!moving||retargetOn&&moving.action==='south'&&!townLink)&&Math.hypot(at[0]-173,at[1]-515)<45){
  const start=getPath().at(d),nearStart=Math.hypot(start[0]-townWest.pts[1][0],start[1]-townWest.pts[1][1]);
  if(nearStart<12){
   const before=atPair();const heroP=project(townWest.pts,before[0]),catP=project(townWest.pts,before[1]);
   if(heroP.error>.025||catP.error>.025){log.push({at,status:'junction-off-road',trusted:e.isTrusted});return;}
   townLink=null;leftBranch=true;d=heroP.dist;catD=catP.dist;
   markJunction('toWestInTown',before);draw();take('westJunction');
   moving={dest:townWest.end,action:'west',dir:1};log.push({at,status:'west',trusted:e.isTrusted});return;
  }
  if(!oldRoute&&!townLink&&Math.min(d,catD)>=50){
   const before=atPair(),route=paths[0],join=route.at(50);
   const far=Math.max(d,catD),chain=[route.at(far)];
   for(let i=yard.length-2;i>0;i--){
    const nodeD=project(yard,yard[i]).dist;
    if(nodeD<far-.001&&nodeD>50+.001)chain.push(yard[i]);
   }
   chain.push(join,...townWest.pts.slice(2));
   const link=line(chain),heroP=project(chain,before[0]),catP=project(chain,before[1]);
   if(heroP.error>.025||catP.error>.025)throw Error('connector left original route');
   townLink=link;leftBranch=true;d=heroP.dist;catD=catP.dist;
   markJunction(moving?'southToWestRetarget':'southTownToWest',before);draw();take('crossRoute');
   moving={dest:link.end,action:'west',dir:1,pace:'walk'};log.push({at,status:'west-from-south-return',trusted:e.isTrusted});return;
  }
 }
 const opt=M===0?(leftBranch?[[yard.at(-1),'southJoin',0]]:[[yard.at(-1),'south',paths[0].end]]):M===1?[[trail.at(-1),'bench',paths[1].end],[trail[0],'town',0]]:[[preWest[0],'westTown',0],[preWest.at(-1),'westRest',paths[2].end]].map(([p,key,d])=>[toWorld(p),key,d]);
 const wp=M===2?toWest(at):null;
 const mappedWestSign=()=>{
  if(westSignEl?.parentElement?.id!=='stage'||!wp||e.type!=='pointerup')return false;
  if(westSignSize&&canvasLayout){
   const [w,h]=westSignSize,W=canvasLayout[2],H=canvasLayout[3];
   return Math.abs(at[0]/1672-westSignCenter[0]/416)*W<=Math.max(w,44)/2&&
     Math.abs(at[1]/942-westSignCenter[1]/234)*H<=Math.max(h,44)/2;
  }
  westSignReads++;
  const r=westSignEl.getBoundingClientRect(),padX=Math.max(0,(44-r.width)/2),padY=Math.max(0,(44-r.height)/2);
  return e.clientX>=r.left-padX&&e.clientX<=r.right+padX&&e.clientY>=r.top-padY&&e.clientY<=r.bottom+padY;
 };
 const westMarkHit=Boolean(westExitMark&&wp&&(e.type==='click'&&e.target===westSignEl&&Math.abs(wp[0]-westExitCenter[0])<1&&Math.abs(wp[1]-westExitCenter[1])<1||mappedWestSign()));
 if(westMarkHit)westExitTapCount++;
 const exitHit=westMarkHit||exitOn&&wp&&hitMat.isPointInPath(westExit,...wp);
 const southSignHit=Boolean(signEl&&(southDocked?e.type==='click'&&e.target===signEl:(southSize&&canvasLayout?
   Math.abs(at[0]-signCenter[0])/1672*canvasLayout[2]<=Math.max(44,southSize[0])/2&&
   Math.abs(at[1]-signCenter[1])/942*canvasLayout[3]<=Math.max(44,southSize[1])/2:
   Math.abs(at[0]-signCenter[0])<=69&&Math.abs(at[1]-signCenter[1])<=47)));
 if(southSignHit)signHits++;
 const seatedViewButton=!!(observationDock&&e.type==='click'&&e.currentTarget===viewSign&&seating?.stage==='seated');
 const viewHit=Boolean(viewSign&&(!seating||seatedViewButton)&&Math.abs(at[0]-viewPoint[0])<103&&Math.abs(at[1]-viewPoint[1])<66);
 const hit=(exitHit?opt[0]:southSignHit?[signCenter,'town',0]:viewHit?[viewPoint,'meadowView',viewTarget]:null)??opt.find(([p])=>Math.hypot(p[0]-at[0],p[1]-at[1])<38);
 const [sx,sy]=toLocal(at);const onWater=M===1&&sx>=0&&sx<W&&sy>=0&&sy<H&&mq.isPointInPath(water,sx,sy)||Boolean(bankGuard&&wp&&creekWater(wp));
 if(oakWalk&&M===1&&!seating&&!onWater&&!hit){
  const o=project(oakRoad.pts,at),l=project(lower.pts,at),b=project(paths[1].pts,at);
  if(o.dist>fork+45&&o.error<=32&&o.error+8<Math.min(l.error,b.error)){
   const end=oakRoad.end-o.dist<50;
   log.push({at,status:end?'oakLook':'oakWalk',trusted:e.isTrusted});
   changeSouth(oakRoad,end?oakRoad.end:o.dist,at,e,end?'oakLook':'trail');return;
  }
  if(southRoute===oakRoad){
   if(l.dist>fork+24&&l.error+6<b.error&&(l.error<=28||lowerRoadHit(at))){
    log.push({at,status:'oakToLower',trusted:e.isTrusted});changeSouth(lower,l.dist,at,e);return;
   }
   if(b.dist>fork+24&&b.error<=28&&b.error+6<l.error){
    log.push({at,status:'oakToBenchRoad',trusted:e.isTrusted});changeSouth(paths[1],b.dist,at,e);return;
   }
  }
 }
 if(M===1&&reverse&&southRoute===paths[1]&&!onWater&&!hit&&(seating?.stage==='seated'||seating?.stage==='approach'||all&&seating?.stage==='jump')){
 const q=project(lower.pts,at),b=project(paths[1].pts,at);
 if((q.error<=28||(edgeOn&&lowerRoadHit(at)))&&q.dist>fork+24&&q.error+6<b.error){
  log.push({at,status:'lowerViaFork',trusted:e.isTrusted});lowerWanted=q.dist;
  const airborne=seating.stage==='jump', approaching=seating.stage==='approach';
  markBench(depart, {type:airborne?'lowerTapMidair':approaching?'lowerTapBeforeJump':'tap',d,t:performance.now()});
  if(approaching)cancelBenchApproach();
  else if(airborne){seating.leavePending=true;if(benchNotice){if(viewCaption&&!viewCaption.hidden)clearMeadowView();benchNotice.hidden=false;}}
  else{seating.stage='departWait';seating.downAt=null;seating.downCel=0;seating.elapsed=0;}
  moving=motion(at,fork-150,'lowerViaFork',e);pointAtLowerTrail(q.dist);return;
 }
}
if(M===1&&lowerOn&&!onWater&&!hit&&!seating){
 const l=project(lower.pts,at),b=project(paths[1].pts,at);
 if((l.error<=28||(edgeOn&&lowerRoadHit(at)))&&l.dist>fork+24&&l.error+6<b.error){
  if(southRoute!==lower&&Math.max(d,catD)>fork){
   if(!window.__districtRequest?.southMidFork)return;
   lowerWanted=l.dist;log.push({at,status:'lowerViaForkWalk',trusted:e.isTrusted});
   moving=motion(at,Math.min(d,fork-120),'lowerViaFork',e);pointAtLowerTrail(l.dist);
   return;
  }
  if(southRoute!==lower)southSwitch(lower);
  log.push({at,status:'lowerTrail',trusted:e.isTrusted});moving=motion(at,l.dist,'trail',e);pointAtLowerTrail(l.dist);return;
 }
 if(southRoute===lower&&window.__districtRequest?.southMidFork&&b.error<=28&&b.dist>fork+24&&b.error+6<l.error){
  log.push({at,status:'benchRoadViaFork',trusted:e.isTrusted});
  if(Math.max(d,catD)<=fork){southSwitch(paths[1]);moving=motion(at,b.dist,'trail',e);}
  else{benchRoadWanted=b.dist;moving=motion(at,Math.min(d,fork-120),'benchRoadViaFork',e);}
  return;
 }
}
 const look=westLookoutEnabled&&(!observationDock||e.type==='click')&&wp&&!onWater&&!hit&&Math.abs(wp[0]-225)<=25&&Math.abs(wp[1]-79)<=14;
 const near=project(getPath().pts,at),passWest=wp&&near.error<36&&oldBankPass(wp),action=onWater?'off-path':hit?.[1]??(look?'westLookout':M===1&&near.error<=28?'trail':passWest?'westPath':'off-path');
 if(onWater&&M===2&&catNotice&&!moving&&westCaption?.hidden!==false&&!westRoutine&&!rainLook){
  // A rejected target is not a command to either actor. Only use the
  // status slot when there is no active viewing or animal message.
  if(catNotice.hidden){
   catNotice.dataset.kind='shore-blocked';
   catNotice.textContent='溪水不能走。可以點橋面或岸邊小路。';
   catNotice.hidden=false;westNoticeUntil=districtNow()+1320;
  }
 }
 log.push({at,status:action,trusted:e.isTrusted,retarget:action!=='off-path'&&!!moving,stepBefore:d,onWater,error:near.error});
 if(action==='off-path'||M===1&&action==='town'&&moving?.action==='town')return;
 if(action==='meadowView'&&(moving?.action==='meadowView'||moving?.action==='oakViaFork'&&oakNext?.action==='meadowView'||!moving&&viewCaption?.hidden===false))return;
 if(action!=='meadowView'&&viewSign?.hasAttribute('aria-busy'))resetMeadowSign();
 if(action==='westLookout'&&(moving?.action==='westLookout'||!moving&&westCaption?.hidden===false))return;
 if(viewCaption&&!viewCaption.hidden)clearMeadowView(action!=='meadowView');
 if(action==='meadowView'){
  viewSign.textContent=observationDock?'取消前往池邊':'往池邊走…';viewSign.setAttribute('aria-busy','true');
  if(southRoute!==paths[1]){changeSouth(paths[1],viewTarget,at,e,action);return;}
 }
 if(westLookoutEnabled){clearShoreMist();if(driftStart!==null)stopDrift();westCaption.hidden=true;westLookout.hidden=false;
  if(westIdleLook?.view)westIdleLook=null;westViewPose=null;westCompanionLook=null;creekListenLook=null;
  if(observationDock&&westLookout.getAttribute('aria-pressed')==='true'){westLookout.textContent='看溪水';westLookout.setAttribute('aria-pressed','false');}
  if(action==='westLookout'){westLookout.textContent=observationDock?'取消前往溪邊':'往溪邊走…';westLookout.setAttribute('aria-busy','true');}
  else if(westLookout.hasAttribute('aria-busy')){westLookout.textContent=observationDock?'看溪水':'看溪水 ↓';westLookout.removeAttribute('aria-busy');}
  if(westAudioButton){westAudioButton.hidden=true;creekAudioStop();}}
 if(all&&seating?.stage==='jump'&&(action==='town'||(action==='trail'&&near.dist<landPos-45))){
  const goal=action==='town'?0:near.dist;
  seating.leavePending=true;markBench(depart, {type:action==='town'?'exitTapMidair':'pathTapMidair',d,t:performance.now(),elapsed:seating.elapsed});
  if(benchNotice){if(viewCaption&&!viewCaption.hidden)clearMeadowView();benchNotice.hidden=false;}
  moving=motion(at,goal,action,e);return;
 }
 if(seating?.stage==='jump')return;
 if(seating?.stage==='approach')cancelBenchApproach();
 if(M===2&&leafRestFrame>=0&&action==='westTown'&&d>catD){
  const near=toWest(getPath().at(catD));
  if(near[0]>=300&&near[0]<=340&&near[1]>131&&near[1]<144){dozePass={mid:catD,span:Math.min(72,d-catD)};}
 }
 if(M===2){if(bankLook?.turned&&catHeading===bankLook.goal)catHeading=bankLook.restore;bankLook=null;if(toWest(westActorPoint(d))[0]>=201)bridgeFromRight=true;const active=Boolean(bridgeAlert);clearBridgeAlert(districtNow(),'valid touch');if(active)draw();}
 if((M===1||M===2)&&rainLook&&!moving&&!seating)endRainLook();
 if(M===2&&westRoutine&&westRoutine.release===null){westRoutine.release=districtNow();westGroomEvents.push({type:'leaveTap',at:westRoutine.release,catD,d});}

 if(action==='southJoin'){
  if(reverseTown&&townLink&&moving?.action==='west'){
   const before=atPair(), source=townLink, far=project(yard,source.pts[0]);
   if(far.error>.025)throw Error('missing yard connection');
   const remaining=yard.filter(p=>project(yard,p).dist>far.dist+.025);
   const reroute=line([...source.pts.toReversed(),...remaining]);
   d=source.end-d;catD=source.end-catD;leftBranch=false;townLink=reroute;
   markJunction('latestSouthFromWestConnector',before);draw();take('afterThirdTap');
   moving={dest:townLink.end,action:'south',dir:1,pace:'walk'};
   return;
  }
  const before=atPair();const heroD=townWest.end-d,catR=townWest.end-catD;
  if(heroD>linkToSouth.end||catR>linkToSouth.end)throw Error('relink');
  d=heroD;catD=catR;leftBranch=false;townLink=linkToSouth;
  markJunction('westToSouthInTown',before);draw();take('southJunction');
  moving={dest:townLink.end,action:'south',dir:1};return;
 }
 if(seating?.stage==='seated'){markBench(depart, {type:'tap',d,t:performance.now()});seating.stage=mode==='wait'?'departWait':'down';seating.downAt=null;seating.downCel=0;seating.elapsed=0;}
 if(M===2)exitLane=westMarkHit&&catD<d&&toWest(getPath().at(d))[0]>=220&&toWest(getPath().at(d))[0]<=270;
 const dest=look?project(getPath().pts,toWorld([226,131])).dist:hit?.[2]??near.dist;
 moving=motion(at,dest,action,e);
}
const req=window.__districtRequest;
const clockGlobal=key=>catStoryWall.get(key)??null;
const clockLocal=t=>Number.isFinite(t)?t-performance.timeOrigin:-Infinity;
if(req?.catStory){
 for(const key of ["poolLook","bankLook","flutter","drift","groom","alert","rest","rainGlance","meadowEntry","creekCompanionReturn","oakLight","westIdleLook"]){
  const time=req.catStory[key];if(Number.isFinite(time))catStoryWall.set(key,time);
 }
 lastPoolLook=clockLocal(req.catStory.poolLook);lastBankLook=clockLocal(req.catStory.bankLook);lastFlutterTurn=clockLocal(req.catStory.flutter);lastDrift=clockLocal(req.catStory.drift);
 lastWestWash=clockLocal(req.catStory.groom);lastWestIdleLook=clockLocal(req.catStory.westIdleLook);
 lastBridgeAlert=clockLocal(req.catStory.alert);
 lastLeafRest=clockLocal(req.catStory.rest);lastWeatherLook=clockLocal(req.catStory.rainGlance);lastEntryPeek=clockLocal(req.catStory.meadowEntry);lastCompanionReturn=clockLocal(req.catStory.creekCompanionReturn);lastOakCatLook=clockLocal(req.catStory.oakLight);
}
window.__districtCatStory=()=>({poolLook:clockGlobal("poolLook"),bankLook:clockGlobal("bankLook"),flutter:clockGlobal("flutter"),drift:clockGlobal("drift"),groom:clockGlobal("groom"),alert:clockGlobal("alert"),rest:clockGlobal("rest"),meadowEntry:clockGlobal("meadowEntry"),rainGlance:clockGlobal("rainGlance"),creekCompanionReturn:clockGlobal("creekCompanionReturn"),oakLight:clockGlobal("oakLight"),westIdleLook:clockGlobal("westIdleLook")});

if(req){
 M=req.id==='west'?2:1;townLink=null;if(M===1)southRoute=paths[1];
 const liveArrival=req.readArrival?.();
 const pair=liveArrival??req;
 const gap=Math.max(42,Math.min(96,Math.hypot(pair.hero.x-pair.cat.x,pair.hero.y-pair.cat.y)));
 catD=7;d=catD+gap;
 const route=getPath(),f=z=>face(route.at(z-6),route.at(z+10));heading=f(d);catHeading=f(catD);
 // Carry only a nearby last on-screen heading, not a pose pointing back
 // out of the new scene. The first actual step still follows its route.
 const from=pair.cat.heading;
 if(Number.isInteger(from)&&from>=0&&from<8){
  const arc=Math.min((from-catHeading+8)%8,(catHeading-from+8)%8);
  if(arc<=1)catHeading=from;
  else if(!quiet&&arc===2){
   // Finish a small turn using existing complete body poses, at the
   // same planted feet. Large reversals are not carried across maps.
   const turn=(from-catHeading+8)%8===2?1:-1;
   arrivalTurn={scene:M,station:catD,to:catHeading,from:(catHeading+turn+8)%8,at:districtNow()+145};
   catHeading=arrivalTurn.from;
  }
 }
 if(M===2&&Number.isFinite(req.westPhase)&&req.westPhase>=0){visualTime=req.westPhase;needsResume=!quiet;}
 if((M===1||M===2)&&req.entryLook&&!quiet&&districtNow()-lastEntryPeek>=1800000)entryPeek={at:districtNow()+380,scene:M};
 const {readArrival,...intent}=req;
 window.__districtSpawn={id:req.id,from:intent,hero:route.at(d),cat:route.at(catD),gap,arrivalSnapshot:liveArrival??null};
 const first=districtNow();stageBack();
 if(shareRain&&req.districtWeather?.on)setDistrictRain(true,req.districtWeather.started,req.districtWeather.elapsed);
 waterAt(first);foliageAt(first);padAt(first);
 daisyAt(first);dappleAt(first);westGladeAt(first,false);
}
draw();if(pauseDistrict){document.addEventListener('visibilitychange',setDistrictVisibility);setDistrictVisibility();}queueDistrict();
window.__districtFrame=()=>compose().toDataURL();
window.southExit802=()=>({frames:southFollow,measured:southMeasure,busy:southReturnPending,hits:signHits,
 hero:getPath().at(d),cat:catPoint(getPath(),catD),moving:moving?.action??null,pathD:d});
window.__creekAudioProof=()=>({starts:creekAudioStarts,stops:creekAudioStops,live:!!creekVoice,duration:creekBuffer?.duration??0,context:creekCtx?.state??null,peak:creekBuffer?.getChannelData(0).reduce((a,x)=>Math.max(a,Math.abs(x)),0)??0});
window.__southSignProof=()=>({active:!!signEl,hits:signHits,roots:atPair(),moving:moving?.action??null,input:log.at(-1)});
window.__southFlutterProof=()=>({visible:!!flPose,turns:flTurn,pose:flPose,paints:flDraws,cat:catPoint(getPath(),catD),catHeading,hero:getPath().at(d),quiet,settled:flSettled,watching:!!flResume,surface:flutter?[flutter.width,flutter.height]:[]});
window.__southForkProof=()=>({branch:southRoute===lower?'lower':'bench',moving:moving?{...moving}:null,roots:atPair(),catVisual:M===1?catPoint(getPath(),catD):null,d,catD,fork,tap:log.at(-1),switch:branchProof.at(-1),junction:junctions.at(-1)});
window.__westLookoutProof=()=>({arrivals:lookoutArrivals,hero:toWest(westActorPoint(d)),cat:toWest(westCatPoint(catD)),walking:!!moving,caption:westCaption?.hidden===false,marker:westLookout?.hidden===false,heading,catHeading,catTurns:westCompanionTurns,routeCount:moves.filter(x=>x.action==='westLookout').length,drawsOnArrival:lastLookoutDraws});
window.__entryPeekProof=()=>({turns:entryTurns,hero:getPath().at(d),cat:getPath().at(catD),catHeading});
window.__districtPrep=()=>({baseCache:cache.filter(Boolean).length,times:initTimes,creek:creekFrames.length,pond:cacheWater.length,dapple:dappleFrames.size,reed:reedFrames.length,sedge:sedgeFrames.length,flowers:flowerFrames.length});

window.__districtStill=(req,t)=>{
 const sv={d,catD,heading,catHeading,M,visualTime,visualOffset,needsResume,quiet};
 const gap=Math.hypot(req.hero.x-req.cat.x,req.hero.y-req.cat.y), route=getPath(),f=z=>face(route.at(z-6),route.at(z+10));
 catD=7;d=7+gap;heading=f(d);catHeading=f(catD);
 baseId=-1;stageBack();creekKey=-1;reedFrame=-1;waterSlice=-1;dap=-1;padKey='';flowerFrame=-1;quiet=false;visualOffset=0;needsResume=false;
 waterAt(t);foliageAt(t);padAt(t);daisyAt(t);dappleAt(t);tickOakCatLook(t);draw();
 const shot=compose().toDataURL();
 ({d,catD,heading,catHeading,M,visualTime,visualOffset,needsResume,quiet}=sv);draw();return shot;
};



window.reflectProof=()=>{
 const pm=raw(preciseMask),sm=raw(solid),frames=[];
 function only(t,newer){
  const c=make(416,234),q=c.getContext('2d');reflect(q,t,newer?'new':'soft');
  q.globalCompositeOperation='destination-in';q.drawImage(preciseMask,0,0);return raw(c);
 }
 function still(t,which){const c=make(416,234),q=c.getContext('2d');q.drawImage(west,0,0,416,234);q.drawImage(westField(t,true,which),0,0);return c;}
 for(let t=0;t<14;t++){
  const base=raw(still(t,false)),old=raw(still(t,'soft')),n=raw(still(t,'new'));
  let a=0,b=0,leak=0,stone=0;
  for(let p=0;p<base.length;p+=4){
   if(Math.max(...[0,1,2].map(j=>Math.abs(old[p+j]-base[p+j])))>=8)a++;
   if(Math.max(...[0,1,2].map(j=>Math.abs(n[p+j]-base[p+j])))>=8)b++;
   if([0,1,2].some(j=>old[p+j]!==n[p+j])){if(!pm[p+3])leak++;if(sm[p+3]===255)stone++;}
  }
  frames.push({t,a,b,leak,stone});
 }
 const distances=[];
 for(let t=0;t<14;t++){
  const p=only(t,true),z=only(t+1,true);let d=0;
  for(let i=3;i<p.length;i+=4)d+=Math.abs(p[i]-z[i]);
  distances.push(d);
 }
 const p=only(0,true),z=only(14,true),loop=p.every((n,i)=>n===z[i]);
 const show=frames.toSorted((a,b)=>b.b-a.b)[0].t;
 const before=still(show,'soft'),after=still(show,'new');
 const B=make(1170,710),g=B.getContext('2d');g.fillStyle='#111827';g.fillRect(0,0,1170,710);
 g.fillStyle='#e5e7eb';g.font='bold 32px sans-serif';g.fillText('西側溪谷｜橋色更清楚，水紋循環不突跳',24,51);g.font='17px sans-serif';
 g.fillText('右兩欄同一視角、同一水波相位。只改水面上的橋色，不改原橋和岸。',24,85);
 for(const [k,im,rc,title] of [[0,ref,[0,430,676,374],'核准參考｜岸邊與水中亮色'],[1,before,[96,103,120,81],'改前｜倒影試作偏淡'],[2,after,[96,103,120,81],'改後｜靠橋處較清楚，往下淡出']]){
  const x=24+k*380;g.fillText(title,x,131);g.drawImage(im,...rc,x,145,358,223);
 }
 const m=frames[show];g.fillStyle='#a7f3d0';g.fillText('選定相位：相較無倒影，色值差至少 8 階的像素 '+m.a+' → '+m.b+'。',24,429);
 g.fillText('首尾同相位輸出完全相等；14 個相位均未越岸或改實心橋面。',24,464);
 g.fillStyle='#e5e7eb';g.fillText('只驗低解析本機試作。附色差量測，不代表手機上必然可見。未上線。',24,517);
 return {frames,distances,loop,image:B.toDataURL()};
};
window.plantProof=()=>{
 const hidden=plant.hidden;plant.hidden=true;const old=compose(6);
 plant.hidden=false;const fresh=compose(6);plant.hidden=hidden;
 const a=raw(old),b=raw(fresh);let inside=0,outside=0;
 for(let i=0;i<a.length;i+=4){if([0,1,2,3].every(j=>a[i+j]===b[i+j]))continue;
  const x=i/4%836,y=Math.floor(i/4/836);if(x>=389&&x<447&&y>=351&&y<400)inside++;else outside++;}
 return {inside,outside,images:[old.toDataURL(),fresh.toDataURL()],root:[830,784],noInput:getComputedStyle(plant).pointerEvents};
};
window.pathReport=()=>{
 const points=paths[1].pts.map(p=>p.map(q=>q/2));
 const c=getBase(1),g=c.getContext('2d'),a=g.getImageData(0,0,836,471).data;
 function sample(x,y){x=Math.round(x);y=Math.round(y);const i=(x+y*836)*4;return [...a.slice(i,i+3)];}
 const road=(r,g,b)=>r-g>=20&&g-b>=21&&g-b<=78&&g>75&&r>1.39*b;
 const trace=Array.from({length:Math.floor(paths[1].end/8)},(_,i)=>paths[1].at(8*i).map(q=>q/2)).filter(([x,y])=>y>=44&&y<224).map(([x,y])=>({x,y,p:sample(x,y),road:road(...sample(x,y))}));
 const rows=[];for(let y=230;y<470;y+=10){let hits=[],q=[];for(let x=221;x<612;x++){if(!road(...sample(x,y)))continue;if(!q.length||x-q.at(-1)<=2)q.push(x);else{hits.push(q);q=[x];}}if(q.length)hits.push(q);rows.push([y,hits.sort((a,b)=>b.length-a.length).slice(0,4).map(p=>[p[0],p.at(-1),p.length])]);}
 return {points,lower:lower.pts.map(p=>p.map(q=>q/2)),trace,rows,road:trace.filter(p=>p.road).length/trace.length};
};
window.standImages=()=>[moments.standBefore,moments.standAfter];
window.resumeShot=M=>resumeShots['next'+M];
window.proveDraw=()=>{
 if(M!==1||seating)return null;
 const meta={...clearWork},count=drawTicks,n=southPoses.length;
 draw();const box=lastActorBox,a=raw(c);
 lastActorBox=null;draw();const b=raw(c);
 lastActorBox=box;drawTicks=count;southPoses.length=n;Object.assign(clearWork,meta);let diffs=0;
 for(let i=0;i<a.length;i+=4)diffs+=Number([0,1,2,3].some(j=>a[i+j]!==b[i+j]));
 return {diffs,foot:atPair()};
};
window.passStill=()=>moments.passBest;
window.westEndProof=()=>{
 const root=westCatPoint(catD),p=westActorPoint(d),rawGround=raw(getBase(2));
 const ix=Math.round(root[0]/2),iy=Math.round(root[1]/2),offset=4*(ix+836*iy);
 const [r,g,b]=rawGround.slice(offset,offset+3);
 const solo=make(836,471),q=solo.getContext('2d');artDraw(q,1,catD);
 const hero=make(836,471),hq=hero.getContext('2d');artDraw(hq,0,d);
 const a=raw(solo),h=raw(hero);let total=0,visible=0;
 for(let n=3;n<a.length;n+=4)if(a[n]>200){total++;if(h[n]<50)visible++;}
 return {root,hero:p,total,visible,ground:[r,g,b],station:[d,catD]};
};
window.railMatch=()=>{
 westRailOverlay();westRailCanvas();
 const n0=railDraws;
 liveStatic=false;draw();const before=compose(6),a=raw(before);
 if(!railStatic){rq.clearRect(0,0,836,471);rq.drawImage(westRailCanvas(),0,0,836,471);}
 liveStatic=true;draw();const after=compose(6),b=raw(after);
 liveStatic=railStatic;draw();railDraws=n0;
 let n=0,max=0;for(let i=0;i<a.length;i+=4){const d=Math.max(...[0,1,2].map(k=>Math.abs(a[i+k]-b[i+k])));if(d>0){n++;max=Math.max(max,d);}}
 return {n,max,old:before.toDataURL(),now:after.toDataURL()};
};
window.southClearProof=()=>{
 const old={...clearWork},saved=drawTicks;draw();const a=raw(c),first=compose(6);
 diagnosticClear=true;draw();const b=raw(c),second=compose(6);diagnosticClear=false;
 Object.assign(clearWork,old);drawTicks=saved;
 let n=0,max=0;for(let i=0;i<a.length;i+=4){const d=Math.max(...[0,1,2,3].map(j=>Math.abs(a[i+j]-b[i+j])));if(d){n++;max=Math.max(max,d);}}
 return {n,max,frames:[first.toDataURL(),second.toDataURL()]};
};
window.benchReadability=()=>{
 const st=seating;if(!st||st.frame<0)return null;
 const f=specs[st.frame], position=st.xy.map(v=>v*.5),g0=make(836,471),g1=make(836,471);
 const ctx=g0.getContext('2d'),a=getPath().at(d).map(v=>v*.5),ss=.40;
 const {rect:[x,y,w,h],foot}=sprites[0][heading];
 ctx.drawImage(hero,x,y,w,h,a[0]-foot*ss,a[1]-h*ss,w*ss,h*ss);
 g1.getContext('2d').drawImage(f.a,position[0]-f.pivot[0]*S,position[1]-f.pivot[1]*S,f.a.width*S,f.a.height*S);
 const p=raw(g0),q=raw(g1);let overlap=0,cat=0;
 for(let i=3;i<q.length;i+=4)if(q[i]>128){cat++;if(p[i]>128)overlap++;}
 return {overlap,cat,hero:getPath().at(d),catRoot:st.xy,t:st.elapsed,dry:dry(getPath().at(d))};
};
window.benchOverlap=()=>{
 const old=benchDrawOn;benchDrawOn=false;draw();const before=compose(6);benchDrawOn=true;draw();const now=compose(6);
 benchDrawOn=old;draw();
 const a=raw(before),b=raw(now),mask=raw(front);let n=0,spill=0,rect=[836,471,0,0];
 for(let i=0;i<a.length;i+=4){if([0,1,2,3].every(j=>a[i+j]===b[i+j]))continue;
  n++;if(!mask[i+3])spill++;const x=i/4%836,y=Math.floor(i/4/836);rect=[Math.min(rect[0],x),Math.min(rect[1],y),Math.max(rect[2],x),Math.max(rect[3],y)];}
 return {n,spill,rect,a:before.toDataURL(),b:now.toDataURL()};
};
window.exitShot=()=>({frame:compose(6).toDataURL(),vertices:westExitVertices,center:preWest[0]});
window.dapQa=()=>({dap,dapCount,dappleInit,quiet,hidden:dapple.style.visibility,rect:[dapple.offsetLeft,dapple.offsetTop,dapple.offsetWidth,dapple.offsetHeight]});
window.dapStill=(k)=>{const q=make(836,471).getContext("2d");q.drawImage(getBase(1),0,0);const frame=dappleFrame(k);if(frame){const [u,v,w,h]=dappleBounds[k];q.drawImage(frame,dappleBox[0]+u/dappleScale,dappleBox[1]+v/dappleScale,w/dappleScale,h/dappleScale);}return q.canvas.toDataURL();};
window.qa=()=>({flowerFrame,flowerPresents,actualWestCat:M===2?westCatPoint(catD):null,leafRestFrame,restLog,creekSamples,creekKey,railDraws,padsOn,padKey,padCount,contactCounts,passProof,clearWork,resumeLog,standSamples,M,d,catD,log,moving,commits,drawTicks,steps,totalSteps,stops,seating,changes,rejoin,lead,hops,downs,transfers,entryLayers,baseDraws,waterUpdates,waterIdle,drops,junctions,westUpdates,westIdle,actorWorld:atPair(),westRoutine,bridgeAlert,alertLog,westGroomEvents,westGroomSamples,quiet,motionFlips,phaseId,creekIndex,reedFrame,reedUpdates,reedCost,moves,directions,catHeading,bypass,depart,landPos,waterSlice,samplesWater,waterCost,motionCost});
window.cap=(key)=>take(key);window.getMoment=(key)=>moments[key];
window.waterProof=()=>{
 const a=compose(2,false),b=compose(11,false),p=raw(a),z=raw(b);
 const r=raw(cacheWater[2]),y=raw(cacheWater[11]);let n=0,spill=0,pads=0,maskLeak=0;const bands=[0,0,0];
 for(let k=0;k<p.length;k+=4){
  if(![0,1,2,3].some(j=>p[k+j]!==z[k+j]))continue;
  const x=(k/4)%836,u=Math.floor((k/4)/836)-38;n++;
  if(x>=W||u<0||u>=H)spill++;
  else {bands[Math.min(2,Math.floor(u*3/H))]++;if(mask.data[(u*W+x)*4+3]===0)maskLeak++;}
 }
 for(let k=3;k<r.length;k+=4){
  const x=((k-3)/4)%W,u=Math.floor(((k-3)/4)/W);
  if(cutouts.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((u-cy)/ry)**2<.82)&&(r[k]||y[k]))pads++;
 }
 moments.wA=compose(2).toDataURL();moments.wB=compose(11).toDataURL();
 return {n,spill,pads,maskLeak,bands,waterPixels:waterEl.width*waterEl.height};
};
window.creekProof=()=>{
 const n0=raw(westPhase[2]),n1=raw(westPhase[9]),st=raw(solid),mk=raw(westMask);
 let changed=0,stones=0,arch=0,out=0;
 for(let y=0;y<234;y++)for(let x=0;x<416;x++){const j=(y*416+x)*4;if(![0,1,2,3].some(k=>n0[j+k]!==n1[j+k]))continue;changed++;if(st[j+3]===255)stones++;if(mk[j+3]===0)out++;if(x>132&&x<172&&y>122&&y<141)arch++;}
 moments.creekA=compose(2).toDataURL();moments.creekB=compose(9).toDataURL();
 return {changed,stones,arch,out};
};
window.quietShot=()=>compose().toDataURL();
window.shoreCases=()=>{const out=[];for(let y=80;y<941;y+=2)for(let x=40;x<595;x+=2){
const [u,v]=toLocal([x,y]);const a=mask.data[(Math.floor(v)*W+Math.floor(u))*4+3]??0;
const err=project(trail,[x,y]).error;if(a>240&&err<28)out.push({x,y,err,a});}
return out.sort((a,b)=>a.err-b.err).slice(0,4);};
window.waterBlendProof=()=>{
 const probe=make(W,H), q=probe.getContext('2d',{willReadFrequently:true});
 const base=cacheWater[2].getContext('2d').getImageData(0,0,W,H).data, internal=mask.data;
 blendWater(q,2,0);const exact=q.getImageData(0,0,W,H).data;
 const zero=base.every((x,i)=>x===exact[i]);let outside=0;const all=[];
 for(let i=0;i<=5;i++){blendWater(q,2,i/5);const b=q.getImageData(0,0,W,H).data;
  outside+=b.reduce((n,v,p)=>n+(p%4===3&&internal[p]===0&&v!==0?1:0),0);all.push(b);
  if(i===2){
   const scene=make(836,471),bq=scene.getContext('2d');bq.drawImage(getBase(1),0,0);bq.drawImage(cacheWater[2],0,38);moments.waterHold=scene.toDataURL();
   bq.drawImage(getBase(1),0,0);bq.drawImage(probe,0,38);moments.waterBlend=scene.toDataURL();
  }
 }
 const count=(a,b)=>{let n=0,m=0,l1=0;for(let p=0;p<a.length;p+=4){let peak=Math.abs(a[p+3]-b[p+3]);for(let j=0;j<3;j++)peak=Math.max(peak,Math.abs(Math.round(a[p+j]*a[p+3]/255)-Math.round(b[p+j]*b[p+3]/255)));if(peak){n++;m=Math.max(m,peak);l1+=peak;}}return {n,m,l1};};
 return {zero,outside,holdToNext:count(all[0],all[5]),steps:all.slice(1).map((v,i)=>count(all[i],v))};
};
window.bandsProof=()=>{
 const full=make(W,H),partial=make(W,H),fq=full.getContext('2d'),pq=partial.getContext('2d');
 let max=0,fail=0,total=0;
 for(let k=0;k<100;k++){
  const i=Math.floor(k/5)%N,u=k%5/5;blendWater(fq,i,u,false);blendWater(pq,i,u,true);
  const a=raw(full),b=raw(partial);let n=0;
  for(let p=0;p<a.length;p+=4)if(a[p]!==b[p]||a[p+1]!==b[p+1]||a[p+2]!==b[p+2]||a[p+3]!==b[p+3])n++;
  max=Math.max(max,n);fail+=n!==0;total++;
  if(k===12){
   const f=make(836,471),g=f.getContext('2d');g.drawImage(getBase(1),0,0);g.drawImage(full,0,38);moments.waterHold=f.toDataURL();
   g.drawImage(getBase(1),0,0);g.drawImage(partial,0,38);moments.waterBlend=f.toDataURL();
  }
 }
 return {total,fail,max,rects:waterBands,area:waterBands.reduce((a,b)=>a+b[2]*b[3],0),oldArea:W*H};
};









window.board=async()=>{
 const C=make(1152,750),q=C.getContext('2d');
 q.fillStyle='#111827';q.fillRect(0,0,C.width,C.height);q.fillStyle='white';q.font='26px sans-serif';
 q.fillText('南側草甸｜岸邊葉片會動，葉根留在原地',20,40);q.font='19px sans-serif';
 const crop=[159,111,127,88];
 function scene(idx){const z=make(836,471),g=z.getContext('2d');g.drawImage(getBase(1),0,0);if(idx!==null)g.drawImage(reedArtAt(idx),...grassBox);return z;}
 const f=scene(6),e=scene(18),leaf=raw(reedArtAt(6)),back=raw(reedArtAt(18)),pix=raw(f),other=raw(e);let d=0,base=0,out=0;
 for(let j=0;j<leaf.length;j+=4){
  if([0,1,2,3].every(k=>leaf[j+k]===back[j+k]))continue;
  d++;if(Math.floor(j/4/reed.width)/reedScale>=top+h-4)base++;
 }
 for(let j=0;j<pix.length;j+=4){
  if([0,1,2,3].every(k=>pix[j+k]===other[j+k]))continue;
  const x=j/4%836,y=Math.floor(j/4/836);
  if(x<grassBox[0]||x>=grassBox[0]+grassBox[2]||y<grassBox[1]||y>=grassBox[1]+grassBox[3])out++;
 }
 const items=[['南側原概念圖｜同一段岸',meadow,crop.map(v=>v*2)],['改前｜原有靜態植物',scene(null),crop],['改後｜新增一簇獨立可動葉片',f,crop],['小鎮核准原圖｜岸邊植物與水面',ref,[0,460,520,340]],['同處｜風往一側的葉尖',f,[175,137,80,55]],['同處｜風往另一側',e,[175,137,80,55]]];
 for(const [k,[l,im,r]] of items.entries()){const x=20+(k%3)*376,y=94+Math.floor(k/3)*262;q.fillText(l,x,y-13);q.drawImage(im,...r,x,y,360,226);}
 q.fillText('新增葉片是獨立物件；原岸線、底圖、水層和步道不動。減少動態時定住。',20,668);
 q.fillText('本機候選，未上線。',20,700);
 return {image:C.toDataURL(),d,base,out,box:grassBox};
};
};