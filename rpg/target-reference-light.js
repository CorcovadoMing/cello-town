import {makeExactOakGround} from './target-exact-oak-ground.js?v=469-left-oak';
import {makeCalibratedGround} from './target-reference-ground.js?v=469-left-oak';
// Authored against the approved 1672×941 frame; no source pixels or
// arbitrary actual canopy ray are copied. Ripple flow decorrelates the
// small groups, and painted depth keeps the fish and lily cluster legible.
const PI=Math.PI;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seeded=(i,k)=>{const v=Math.sin(i*67.19+k*21.371)*43758.763;return v-Math.floor(v);};
// Authored dark foliage volumes, not a blurred copy of the on-land tree.
// The broken branches trace a readable silhouette around the brighter marks.
const leafDepth=[
 [14,604,49,27,.65,13],[43,618,62,32,.68,18],[87,610,54,28,.71,18],
 [111,623,73,40,.74,24],[150,635,66,44,.67,20],[187,633,53,30,.76,15],
 [190,659,62,34,.74,21],[224,671,48,38,.73,16],[251,693,42,25,.66,12],
 [180,700,61,44,.72,19],[213,711,63,27,.67,20],[265,731,48,36,.72,13],
 [201,742,57,40,.68,17],[145,717,49,35,.55,16],[66,675,40,29,.60,12],
 [45,641,42,31,.67,14],[100,652,49,41,.63,15],[240,754,57,40,.63,15],
];
const canopyBodies=[
 [10,599,44,13,0],[44,607,63,21,1],[70,622,68,19,0],[104,619,61,22,2],
 [137,634,83,23,0],[172,648,64,28,1],[203,657,66,20,0],[217,676,66,27,1],
 [235,693,56,22,2],[178,681,52,29,1],[189,711,79,23,0],[220,718,72,26,1],
 [207,740,45,20,2],[133,682,47,21,0],[70,652,45,17,1],[91,665,51,16,2],
].map(([x,y,w,h,tone],i)=>({x,y,tone,vertices:Array.from({length:15},(_,j)=>{
 const angle=j/15*2*PI,r=.56+.40*seeded(7+j,17+i);
 return [w*r*.58*Math.cos(angle),h*r*.53*Math.sin(angle)];
})}));
const branches=[
 [35,592,73,613,97,629,5],[97,629,105,645,113,674,6],
 [132,607,147,627,176,644,7],[176,644,193,661,209,671,5],
 [66,618,60,638,56,652,4],[173,665,183,692,209,709,5],
 [211,710,225,722,240,755,3],[123,659,137,686,143,714,3],
];
const water=[
 // x/y, spread width/height, patch count, shade class
 [17,607,34,38,15,0],[43,630,41,53,26,1],[70,658,58,52,23,1],
 [113,641,56,43,24,2],[153,654,58,40,25,1],[183,659,69,57,33,0],
 [45,655,28,84,22,1],[96,667,38,81,26,1],[154,680,43,58,24,1],[58,696,47,46,25,0],[116,696,69,40,24,2],[166,708,64,38,26,1],
 [200,732,88,32,29,2],[140,746,43,28,19,0],[234,743,58,31,21,1],
 [252,779,74,37,25,2],[211,806,63,37,18,0],[310,794,49,30,10,0],
 [14,624,28,38,16,3],[27,658,34,53,19,3],[15,703,27,59,18,3],
 [64,638,29,41,18,4],[109,663,42,52,24,4],[158,687,47,62,22,4],
 [121,717,53,32,17,4],[176,723,48,35,13,4],
];
// Denser broken strokes follow separate vertical paths in the painted
// reflection; the sparse marks above provide texture, not its silhouette.
// World anchors stay put: only the small horizontal crests slide.
const ribbonColumns=[
 // x, y start/end, lean, broadest stroke, gap phase, sky or canopy
 [6,594,738,13,38,1,0],[26,598,741,10,39,4,0],[52,599,733,-6,31,7,0],
 [73,603,734,14,30,4,1],[96,609,765,18,39,1,1],[119,616,755,16,34,5,1],
 [150,629,779,3,31,3,1],[173,647,765,10,35,6,1],[197,661,762,-11,25,2,1],
 [216,671,752,-9,15,7,1],
 [88,680,752,-7,26,2,0],[119,691,775,-10,19,3,0],
 [227,699,773,5,25,9,1],[260,718,782,-16,20,6,1],
];
const pools=[
 [103,642,161,45,'#465c33',.34],[185,653,246,68,'#234e3b',.42],
 [205,694,231,70,'#285044',.37],[135,699,170,43,'#245944',.29],
 [228,749,193,57,'#26594b',.28],[265,779,141,62,'#2b5d48',.22],
 [195,831,233,148,'#526648',.22],
];
// Canvas sees the exact same quantized CSS colours. Reuse the finite
// palette instead of allocating and formatting these strings every frame.
const alphaCSS=Array.from({length:256},(_,a)=>a.toString(16).padStart(2,'0'));
const opacityPalette=Object.create(null);
const opacity=(rgb,a)=>{
 const table=opacityPalette[rgb]??=([]),level=Math.round(clamp(a)*255);
 return table[level]??=(rgb+alphaCSS[level]);
};
export function paintedLightMotion(time,phase,amplitude=1){
 if(!(time>0))return {x:0,y:0,lit:1};
 const t=time/1000;
 return {x:amplitude*(.72*Math.sin(t*1.17+phase)+.28*Math.sin(t*1.82+phase*.79)),
         y:amplitude*(.39*Math.sin(t*1.36+phase*.83)),lit:.86+.14*Math.cos(t*1.34+phase)};
}
export function makeEdgeFeather(buffer,clip,points,{w=442,h=386,top=555,fade=20}={}){
 const mask=buffer(w,h),g=mask.getContext('2d');
 g.save();g.translate(0,-top);g.fillStyle='black';g.fill(clip);
 // Only the painted bank, not the viewport edges on left and bottom.
 const bank=new Path2D();
 points.slice(0,-1).forEach(([x,y],i)=>i?bank.lineTo(x,y):bank.moveTo(x,y));
 g.globalCompositeOperation='destination-out';g.lineCap='round';g.lineJoin='round';
 g.strokeStyle='black';g.lineWidth=fade;g.filter='blur(6px)';g.stroke(bank);
 g.lineWidth=3;g.globalAlpha=.68;g.stroke(bank);g.restore();
 return mask;
}
export function makeReferenceLight({buffer,waterClip,shorePoints,exactGround,exactReflection,exactReflectionShadow,exactReflectionSky,oakWindow}){
 const calibrated=makeCalibratedGround(buffer,oakWindow);
 const exactOak=exactGround?makeExactOakGround(exactGround,buffer,oakWindow):null;
 const w=442,top=555,h=386;
 const echo=buffer(w,h),e=echo.getContext('2d');
 const mask=makeEdgeFeather(buffer,waterClip,shorePoints,{w,h,top});
 const painted=buffer(w,h),p=painted.getContext('2d');
 for(const [x,y,wide,deep,color,a] of pools){
  p.save();p.translate(x,y-top);p.scale(wide/2,deep/2);
  const grad=p.createRadialGradient(-.06,0,.13,0,0,1);
  grad.addColorStop(0,opacity(color,a));grad.addColorStop(.56,opacity(color,a*.81));grad.addColorStop(1,opacity(color,0));
  p.fillStyle=grad;p.fillRect(-1,-1,2,2);p.restore();
 }
 // Graphic silhouettes of dark foliage under the glints. The edge is
 // broken and hand-placed, with small gaps where the blue ground shows.
 p.save();p.translate(0,-top);
 const body=p.createLinearGradient(0,588,0,795);
 body.addColorStop(0,'#24574275');body.addColorStop(.55,'#25564061');body.addColorStop(1,'#22584400');
 const bodyOutline=[[52,587],[70,581],[95,593],[138,596],[180,610],[199,626],[221,634],
  [235,652],[215,667],[230,682],[213,690],[224,708],[251,722],[221,742],[237,751],
  [202,762],[192,786],[157,773],[142,744],[120,733],[115,710],[78,707],[58,679],[21,666],[-5,658]];
 const bodyBlur=2;
 p.fillStyle=body;p.beginPath();p.moveTo(-5,585);
 for(const [x,y] of bodyOutline)p.lineTo(x,y);
 p.closePath();p.filter=`blur(${bodyBlur}px)`;p.fill();p.restore();
 // Exposed sky between the left edge of the frame and the reflected
 // crown: a low-energy cyan base, overlaid by broken bright wave facets.
 // It ends above the lily cluster instead of tinting the whole water plate.
 const skySpotX=18,skySpotRadiusX=50;
 p.save();p.translate(skySpotX,666-top);p.scale(skySpotRadiusX,89);
 const sky=p.createRadialGradient(-.21,-.06,.09,0,0,1);
 sky.addColorStop(0,'#85cbd965');sky.addColorStop(.54,'#76bed24f');
 sky.addColorStop(1,'#5caec300');p.fillStyle=sky;p.fillRect(-1,-1,2,2);p.restore();
 const marks=water.flatMap(([x,y,dx,dy,count,kind],b)=>Array.from({length:count},(_,i)=>{
  const j=200*b+i,A=2*PI*seeded(j,1),radius=Math.sqrt(seeded(j,2));
  return {x:x+Math.cos(A)*dx*.53*radius,y:y+Math.sin(A)*dy*.61*radius,kind,phase:seeded(j,12)*2*PI,
   w:3+seeded(j,3)*12,h:.45+seeded(j,4)*2.0,s:seeded(j,5)};
 }));
 const pigment=[['#669767','#86a173','#c2d79e'],['#839e49','#bec75e','#f1d775'],['#3b7660','#6caa89','#a2c799'],['#4e9dac','#77c9d5','#c4e9e2'],['#90a54a','#cbd367','#f6d969']];
 const leafSplotches=leafDepth.flatMap(([x,y,w,h,alpha,count],b)=>Array.from({length:count},(_,i)=>{
  const k=b*91+i,ang=seeded(k,4)*2*PI,f=Math.sqrt(seeded(k,22));
  return {x:x+Math.cos(ang)*w*f*.55,y:y+Math.sin(ang)*h*f*.52,alpha,
    phase:seeded(k,3)*2*PI,w:8+seeded(k,8)*18,h:1.4+seeded(k,12)*5,kind:k%4};
 }));
 const ribbonInk=[['#85cbdc','#a8e2ed','#d1eae4'],['#8c9e47','#b3c75d','#d9d874']];
 const ribbons=ribbonColumns.flatMap(([x,lo,hi,lean,width,phase,palette],i)=>{
  const cells=Math.floor((hi-lo)/(palette?5.2:4.7)),strokes=[];
  const attenuation=lo>=680&&!palette ? .79 : 1;
  for(let j=0;j<cells;j++){
   const u=j/(cells-1),k=i*113+j;
   const spacing=seeded(k,9),thin=seeded(k,18);
   if(spacing<.24 || (thin<.62&&Math.sin(j*.67+phase)<-.47))continue;
   const edge=Math.sin(.32+u*2.68);
   strokes.push({x:x+u*lean+Math.sin(u*8.3+phase)*6+(spacing-.5)*11,
    y:lo+u*(hi-lo)+(thin-.5)*3, w:(.27+seeded(k,13)*.82)*width*edge,
    h:1.05+seeded(k,5)*4.4,palette,color:ribbonInk[palette][seeded(k,4)>.90?2:seeded(k,4)>.43?1:0],fade:attenuation*Math.min(1,(1-u)*3.2+.05)});
  }
  return strokes;
 });
 // Separate openings in the canopy reflection carry streaks of bright sky
 // deeper into the pool. Each breaks at a different height, keeping the
 // tree silhouette legible instead of scattering highlights uniformly.
 const skyWindows=[
  [39,597,725,16,23,.91,.3],
  [90,652,718,-13,19,.86,2.1],
  [147,666,771,24,28,.96,4.8],
  [181,698,781,14,26,.91,7.3],
  [200,723,781,3,19,.93,1.5],
  [228,704,779,-7,27,.93,3.4],
  [247,728,782,-6,16,.86,4.4],
 ];
 const windows=skyWindows.map(([x,lo,hi,lean,wide,alpha,phase],i)=>Array.from({length:Math.ceil((hi-lo)/4.6)},(_,j)=>{
  const y=lo+j*4.6,k=203+i*181+j,u=(y-lo)/(hi-lo),r=seeded(k,4);
  const notch=i===3 ? .42+.58*Math.min(1,Math.abs(y-741)/11) : 1;
  const envelope=notch*Math.min(1,u*4+.25,(1-u)*4+.15);
  if(r<.19||Math.sin(j*.47+phase)<-.39&&r<.68)return null;
  return {x:x+u*lean+Math.sin(u*6.1+phase)*6,y:y+(r-.5)*2.7,
   w:wide*(.32+.82*seeded(k,13))*envelope,
   h:1.45+seeded(k,17)*4.25,phase,alpha:alpha*envelope,
   tint:r>.78?'#c6e6ef':r>.33?'#9bd8e9':'#6db6cf'};
 }).filter(Boolean)).flat();
 const shadePalette=['#193f36','#305435','#234b34','#3d593a'];
 // In the central reflection, authored olive glints replace the busiest
 // generated marks. The pool's tint, sky, shoreline mask and fish are separate.
 const foliageGain=(x,y)=>exactReflection?1-.59*Math.max(0,Math.min(1,(x-31)/24,(254-x)/28,(y-600)/25,(770-y)/25)):1;
 // Sky artwork replaces sprayed highlights only at the left-hand gaps.
 const skyGain=(x,y)=>exactReflectionSky?1-.68*Math.max(0,Math.min(1,(107-x)/20,(y-597)/13,(724-y)/25)):1;
 // The entire authored reflection layer has a conservative right extent
 // independent of time. A quadratic reaches its extremum before the
 // convex-hull control point (for the main crest: .40, .71, .24).
 // Reserve three more world pixels for coverage and camera filtering.
 const crestRight=.40+.31*.31/.78;
 const echoRight=Math.ceil(Math.max(
  ...pools.map(([x,_y,width])=>x+width/2),
  Math.max(...bodyOutline.map(([x])=>x))+6*bodyBlur,skySpotX+skySpotRadiusX,
  ...canopyBodies.map(({x,vertices})=>x+2.8+Math.max(...vertices.map(v=>v[0]))),
  ...branches.map(([x0,_y0,x1,_y1,x2,_y2,width])=>Math.max(x0+2,x1+2.6,x2+2)+width/2),
  ...marks.map(m=>m.x+1+m.s*3+1.6+crestRight*m.w*1.09*(m.kind===3?1.17:1)),
  ...leafSplotches.map(m=>m.x+4.5+.47*m.w),
  ...ribbons.map(m=>m.x+3.25+.53*m.w*1.1),
  ...windows.map(m=>m.x+2.6+.57*m.w*1.05),
  ...[[exactReflectionShadow,72,.58],[exactReflection,29,1],[exactReflectionSky,0,.70]]
   .map(([image,x,drift])=>image?x+image.naturalWidth+drift*1.45:0),
 ))+3;
 let waterAt=-1;
 function updateWater(ms){
  if(ms===waterAt)return;
  waterAt=ms;e.clearRect(0,0,w,h);
  e.drawImage(painted,0,0);
  const t=ms/1000;
  const bodyTones=['#1c4838','#2a5235','#375835'];
  for(const [i,{x,y,tone,vertices}] of canopyBodies.entries()){
   const wave=Math.sin(y*.036+t*1.5+i*.59);
   const drift=Math.sin(x*.049-t*1.3+i*.27);
   const cx=x+wave*2.8,cy=y-top+drift*.8;
   e.fillStyle=opacity(bodyTones[tone],.42+.15*wave);e.beginPath();
   for(let j=0;j<vertices.length;j++){
    const [x,y]=vertices[j];
    if(!j)e.moveTo(cx+x,cy+y);else e.lineTo(cx+x,cy+y);
   }
   e.closePath();e.fill();
  }
  for(const [x0,y0,x1,y1,x2,y2,wide] of branches){
   e.lineWidth=wide;e.lineCap='round';e.strokeStyle='#264f3bd9';e.globalAlpha=.52;
   const a=Math.sin(y0*.037-t*1.5),b=Math.sin(y2*.048+t*1.4);
   e.beginPath();e.moveTo(x0+a*2,y0-top);e.quadraticCurveTo(x1+b*2.6,y1-top,x2+b*2,y2-top);
   e.stroke();
  }
  e.globalAlpha=1;
  for(const m of leafSplotches){
   const delta=Math.sin(m.x*.056+m.y*.043-t*1.82),cross=Math.sin(m.y*.082-m.x*.047+t*1.37+m.phase*.15);
   const x=m.x+delta*3.4+cross*1.1,y=m.y-top+.58*cross,w=m.w,h=m.h;
   e.fillStyle=opacity(shadePalette[m.kind],m.alpha*(.48+.32*delta));e.beginPath();
   e.moveTo(x-w*.50,y);e.quadraticCurveTo(x-w*.19,y-h*.68,x+w*.31,y-h*.43);
   e.lineTo(x+w*.47,y+h*.09);e.quadraticCurveTo(x+w*.15,y+h*.51,x-w*.32,y+h*.32);e.fill();
  }
  for(const m of marks){
   const roll=Math.sin(m.x*.047+m.y*.055-t*1.87),cross=Math.sin(m.x*.073-m.y*.071+t*1.53+m.phase*.12);
   const drift=roll*(1.0+m.s*3.0)+cross*1.6;
   const side=m.kind===3,crest=m.kind===4;
   const shown=clamp((side?.60:.66)+.52*roll+.25*cross,.10,1);
   const tones=pigment[m.kind],c=tones[m.s>(crest?.72:.86)?2:m.s>.39?1:0];
   e.fillStyle=opacity(c,shown*(side?.22+.53*m.s:crest?.42+.51*m.s:.32+.56*m.s)*(side?skyGain(m.x,m.y):foliageGain(m.x,m.y))); e.beginPath();
   // Short asymmetric shapes lie flat on the water and split, rather than
   // looking like lines added across the whole pool.
   const x=m.x+drift,y=m.y-top+.52*cross,ww=m.w*(.65+.44*shown)*(side?1.17:1),hh=m.h*(side?.83:1);
   e.moveTo(x-ww*.48,y);e.quadraticCurveTo(x-ww*.13,y-hh,x+ww*.40,y-hh*.20);
   e.quadraticCurveTo(x+ww*.71,y+hh*.23,x+ww*.24,y+hh*.57);
   e.quadraticCurveTo(x-ww*.31,y+hh*.58,x-ww*.48,y);e.fill();
  }
  for(const m of ribbons){
   const wave=Math.sin(m.y*.093-t*2.1),drift=Math.sin(m.x*.067+m.y*.028-t*1.22);
   const strength=.67+.24*wave+.09*drift;
   const x=m.x+wave*2.4+drift*.85,y=m.y-top+drift*.33;
   const w=m.w*(.80+.30*strength),h=m.h*(m.palette?1:1.20);
   e.fillStyle=opacity(m.color,m.fade*strength*(m.palette?.97*foliageGain(x,m.y):.95*skyGain(m.x,m.y)));e.beginPath();
   e.moveTo(x-w*.53,y+h*.08);e.quadraticCurveTo(x-w*.32,y-h*.61,x+w*.09,y-h*.33);
   e.lineTo(x+w*.51,y-h*.37);e.quadraticCurveTo(x+w*.38,y+h*.43,x+w*.01,y+h*.39);
   e.quadraticCurveTo(x-w*.21,y+h*.68,x-w*.53,y+h*.08);e.fill();
  }
  for(const m of windows){
   const a=Math.sin(m.y*.091-t*2.02+m.phase),b=Math.sin(m.x*.072+t*1.47);
   const x=m.x+a*2.6,y=m.y-top+b*.39,w=m.w*(.92+a*.13),h=m.h;
   e.fillStyle=opacity(m.tint,m.alpha*(.78+a*.15+b*.07)*skyGain(m.x,m.y));
   e.beginPath();e.moveTo(x-w*.48,y);e.quadraticCurveTo(x-w*.3,y-h*.56,x+w*.12,y-h*.32);
   e.quadraticCurveTo(x+w*.57,y-h*.51,x+w*.50,y+h*.12);
   e.quadraticCurveTo(x+w*.23,y+h*.49,x-w*.27,y+h*.35);e.closePath();e.fill();
  }
  function paintRegistered(image,sx,worldY,drift,opacityFloor){
   if(!image)return;
   const sy=worldY-top,rw=image.naturalWidth,rh=image.naturalHeight;
   if(ms===0)e.drawImage(image,sx,sy);
   else{
    for(let i=0;i<rh;i+=3){
     const dy=Math.min(3,rh-i),y=sy+i;
     const sway=drift*(.92*Math.sin(y*.12-t*2.17)+.53*Math.sin(y*.053+t*1.24));
     e.globalAlpha=opacityFloor+(1-opacityFloor)*(.5+.5*Math.sin(y*.082-t*1.36));
     e.drawImage(image,0,i,rw,dy,sx+sway,y,rw,dy);
    }
    e.globalAlpha=1;
   }
  }
  paintRegistered(exactReflectionShadow,72,625,.58,.92);
  paintRegistered(exactReflection,29,594,1,.83);
  paintRegistered(exactReflectionSky,0,593,.70,.94);
  e.globalCompositeOperation='destination-in';e.drawImage(mask,0,0);e.globalCompositeOperation='source-over';
 }
 return {
  paintGround(ctx,ms){calibrated.paint(ctx,ms);exactOak?.paint(ctx,ms);},
  reflectionIsLeftOf(minX){return Number.isFinite(minX)&&minX>echoRight;},
  paintWater(ctx,ms){updateWater(ms);ctx.drawImage(echo,0,top);},
 };
}
