// Authored against the approved 1672×941 frame; no source pixels or
// arbitrary actual canopy ray are copied. Ripple flow decorrelates the
// small groups, and painted depth keeps the fish and lily cluster legible.
const PI=Math.PI;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seeded=(i,k)=>{const v=Math.sin(i*67.19+k*21.371)*43758.763;return v-Math.floor(v);};
const grounds=[
 // world x/y, width, height, strength, palette: 0 grass, 1 path
 [126,307,85,28,.92,0],[327,375,67,20,.94,0],[372,394,76,28,.88,0],[569,405,129,27,.92,0],[634,443,128,36,.97,0],[709,450,93,30,.87,0],[274,508,77,21,.98,1],[350,530,93,26,.90,1],[175,328,59,16,.62,0],[204,362,37,13,.65,0],
 [348,335,46,15,.48,0],[413,315,38,19,.52,0],[473,331,103,29,.96,0],
 [556,337,48,13,.66,0],[545,363,84,21,.78,0],[585,375,35,10,.48,0],[653,330,70,17,.56,0],
 [701,354,69,26,.58,0],[756,400,62,17,.49,0],[537,407,114,24,.86,0],
 [467,431,50,17,.66,0],[502,452,71,17,.61,0],[409,465,21,10,.49,0],
 [222,441,62,13,.47,0],[312,475,106,24,.77,0],[402,485,69,15,.70,0],[478,493,51,16,.70,0],
 [539,497,67,13,.62,0],[618,480,74,20,.55,0],[744,438,80,16,.64,0],
 [225,510,69,11,.70,1],[282,520,46,15,.88,1],[339,517,60,13,.94,1],
 [396,531,84,29,.96,1],[445,546,45,11,.74,1],[488,550,74,13,.98,1],
 [539,560,54,19,.82,1],[583,582,87,28,.91,1],[620,599,53,17,.65,1],
];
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
];
const branches=[
 [35,592,73,613,97,629,5],[97,629,105,645,113,674,6],
 [132,607,147,627,176,644,7],[176,644,193,661,209,671,5],
 [66,618,60,638,56,652,4],[173,665,183,692,209,709,5],
 [211,710,225,722,240,755,3],[123,659,137,686,143,714,3],
];
const grassShade=[
 [30,287,117,29,.43],[291,369,203,41,.58],[357,409,221,45,.63],[538,384,205,58,.59],[634,414,184,57,.64],[103,348,136,34,.37],[168,390,140,37,.45],
 [231,322,159,38,.48],[327,303,170,44,.42],[384,348,168,39,.51],
 [455,299,152,47,.46],[529,375,182,47,.60],[631,349,166,40,.47],
 [725,390,137,31,.51],[385,395,144,31,.43],[431,433,180,43,.61],
 [610,428,206,46,.52],[529,460,175,32,.48],[701,462,189,38,.36],
 [233,453,142,33,.39],[420,482,136,26,.45],[497,505,122,26,.32],
];
const trailShade=[
 [173,511,86,17,.39],[200,521,99,28,.66],[319,530,99,29,.62],[454,542,154,31,.62],[245,525,123,24,.41],[310,534,135,26,.44],
 [371,549,139,29,.46],[423,563,142,35,.42],[483,575,135,30,.41],
 [525,590,108,27,.38],[568,607,103,30,.38],[615,614,92,24,.31],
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
 [7,592,720,26,34,1,0],[27,594,734,15,35,4,0],[57,598,728,-2,34,7,0],
 [73,603,696,15,27,4,1],[97,609,754,24,36,1,1],[122,616,734,18,29,5,1],
 [150,628,780,3,29,3,1],[170,637,753,15,31,6,1],[193,651,755,-9,22,2,1],
 [216,671,752,-9,15,7,1],
];
const pools=[
 [103,642,161,45,'#465c33',.34],[185,653,246,68,'#234e3b',.42],
 [205,694,231,70,'#285044',.37],[135,699,170,43,'#245944',.29],
 [228,749,193,57,'#26594b',.28],[265,779,141,62,'#2b5d48',.22],
];
const opacity=(rgba,a)=>rgba+Math.round(clamp(a)*255).toString(16).padStart(2,'0');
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
function glyph(buffer,k,kind){
 const c=buffer(60,35),g=c.getContext('2d');
 g.filter='blur(.50px)';
 for(let i=0;i<19;i++){
  const x=5+seeded(i,k+1)*50,y=5+seeded(i,k+9)*25;
  const w=1.8+seeded(i,k+7)*8.4,h=.7+seeded(i,k+14)*4.8;
  g.fillStyle=opacity(kind?'#ffe0ae':'#fff3aa',.44+.54*seeded(i,k+3));
  g.save();g.translate(x,y);g.rotate((seeded(i,k+2)-.5)*.74);g.beginPath();
  g.moveTo(-w,0);g.quadraticCurveTo(-w*.73,-h,w*.16,-h*.7);
  g.lineTo(w*.5,-h*.51);g.quadraticCurveTo(w*1.12,-h*.08,w*.37,h*.7);
  g.lineTo(-w*.17,h*.46);g.quadraticCurveTo(-w*.86,h*.65,-w,0);g.fill();g.restore();
 }
 return c;
}
function shadeStamp(buffer,k,soil){
 const c=buffer(122,62),g=c.getContext('2d');
 g.fillStyle=soil?'#58452b':'#234427';
 g.filter='blur(1.55px)';
 g.beginPath();const cx=61,cy=31;
 for(let i=0;i<19;i++){
  const a=i/19*2*PI,r=.48+seeded(i+4,k+17)*.47;
  const x=cx+58*r*Math.cos(a),y=cy+27*r*Math.sin(a);
  if(!i)g.moveTo(x,y);else g.lineTo(x,y);
 }
 g.closePath();g.fill();
 for(let j=0;j<6;j++){
  const x=18+seeded(j,k+20)*88,y=12+seeded(j,k+28)*39;
  g.globalAlpha=.48;g.beginPath();g.ellipse(x,y,8+seeded(j,k+34)*10,2+seeded(j,k+31)*5,.16,0,2*PI);g.fill();
 }
 return c;
}
export function makeReferenceLight({buffer,waterClip,shorePoints}){
 const world={x:55,y:265,w:790,h:357};
 const ground=buffer(world.w,world.h),g=ground.getContext('2d');
 const darkGround=buffer(world.w,world.h),dg=darkGround.getContext('2d');
 const stamps=[false,true].map(soil=>Array.from({length:5},(_,i)=>shadeStamp(buffer,i,soil)));
 const shapes=[0,1].map(kind=>Array.from({length:6},(_,i)=>glyph(buffer,i,kind)));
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
 p.fillStyle=body;p.beginPath();p.moveTo(-5,585);
 for(const [x,y] of [[52,587],[70,581],[95,593],[138,596],[180,610],[199,626],[221,634],
  [235,652],[215,667],[230,682],[213,690],[224,708],[251,722],[221,742],[237,751],
  [202,762],[192,786],[157,773],[142,744],[120,733],[115,710],[78,707],[58,679],[21,666],[-5,658]])p.lineTo(x,y);
 p.closePath();p.filter='blur(2px)';p.fill();p.restore();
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
 const ribbons=ribbonColumns.flatMap(([x,lo,hi,lean,width,phase,palette],i)=>{
  const cells=Math.floor((hi-lo)/5.2),strokes=[];
  for(let j=0;j<cells;j++){
   const u=j/(cells-1),k=i*113+j;
   const spacing=seeded(k,9),thin=seeded(k,18);
   if(spacing<.24 || (thin<.62&&Math.sin(j*.67+phase)<-.47))continue;
   const edge=Math.sin(.32+u*2.68);
   strokes.push({x:x+u*lean+Math.sin(u*8.3+phase)*6+(spacing-.5)*11,
    y:lo+u*(hi-lo)+(thin-.5)*3, w:(.27+seeded(k,13)*.82)*width*edge,
    h:1.05+seeded(k,5)*4.4,palette,id:k,fade:Math.min(1,(1-u)*3.2+.05)});
  }
  return strokes;
 });
 const shadePalette=['#193f36','#305435','#234b34','#3d593a'];
 let landAt=-1,waterAt=-1;
 function updateGround(ms){
  if(ms===landAt)return;
  landAt=ms;g.clearRect(0,0,world.w,world.h);
  for(const [i,[x,y,w,h,power,kind]] of grounds.entries()){
   const m=paintedLightMotion(ms,seeded(i,3)*2*PI,kind?1.9:2.6);
   g.save();g.globalAlpha=power*m.lit*(kind?.92:1);g.translate(x-world.x+m.x,y-world.y+m.y);
   g.rotate((seeded(i,7)-.53)*.43);g.drawImage(shapes[kind][i%6],-w/2,-h/2,w,h);g.restore();
  }
  dg.clearRect(0,0,world.w,world.h);
  for(const [type,list] of [grassShade,trailShade].entries())for(const [i,[x,y,w,h,alpha]] of list.entries()){
   const m=paintedLightMotion(ms,seeded(i,33)*2*PI,1.5);
   dg.save();dg.globalAlpha=alpha;dg.translate(x-world.x+m.x,y-world.y+m.y);
   dg.rotate((seeded(i,27)-.5)*.39);dg.drawImage(stamps[type][i%5],-w/2,-h/2,w,h);dg.restore();
  }
  // The warm flecks are actual openings in the authored dark field.
  dg.globalCompositeOperation='destination-out';dg.globalAlpha=.87;
  dg.drawImage(ground,0,0);dg.globalCompositeOperation='source-over';dg.globalAlpha=1;
 }
 function updateWater(ms){
  if(ms===waterAt)return;
  waterAt=ms;e.clearRect(0,0,w,h);
  e.drawImage(painted,0,0);
  const t=ms/1000;
  const bodyTones=['#1c4838','#2a5235','#375835'];
  for(const [i,[x,y,w,h,tone]] of canopyBodies.entries()){
   const wave=Math.sin(y*.036+t*1.5+i*.59);
   const drift=Math.sin(x*.049-t*1.3+i*.27);
   const cx=x+wave*2.8,cy=y-top+drift*.8;
   e.fillStyle=opacity(bodyTones[tone],.42+.15*wave);e.beginPath();
   for(let j=0;j<15;j++){
    const angle=j/15*2*PI,r=.56+.40*seeded(7+j,17+i);
    const xx=cx+w*r*.58*Math.cos(angle),yy=cy+h*r*.53*Math.sin(angle);
    if(!j)e.moveTo(xx,yy);else e.lineTo(xx,yy);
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
   e.fillStyle=opacity(c,shown*(side?.22+.53*m.s:crest?.42+.51*m.s:.32+.56*m.s)); e.beginPath();
   // Short asymmetric shapes lie flat on the water and split, rather than
   // looking like lines added across the whole pool.
   const x=m.x+drift,y=m.y-top+.52*cross,ww=m.w*(.65+.44*shown)*(side?1.17:1),hh=m.h*(side?.83:1);
   e.moveTo(x-ww*.48,y);e.quadraticCurveTo(x-ww*.13,y-hh,x+ww*.40,y-hh*.20);
   e.quadraticCurveTo(x+ww*.71,y+hh*.23,x+ww*.24,y+hh*.57);
   e.quadraticCurveTo(x-ww*.31,y+hh*.58,x-ww*.48,y);e.fill();
  }
  const ribbonInk=[['#79bed2','#9bdae0','#d1eae4'],['#8c9e47','#adc45d','#d9d874']];
  for(const m of ribbons){
   const wave=Math.sin(m.y*.093-t*2.1),drift=Math.sin(m.x*.067+m.y*.028-t*1.22);
   const strength=.67+.24*wave+.09*drift;
   const c=ribbonInk[m.palette][seeded(m.id,4)>.90?2:seeded(m.id,4)>.43?1:0];
   const x=m.x+wave*2.4+drift*.85,y=m.y-top+drift*.33;
   const w=m.w*(.80+.30*strength),h=m.h;
   e.fillStyle=opacity(c,m.fade*strength*(m.palette?.92:.76));e.beginPath();
   e.moveTo(x-w*.53,y+h*.08);e.quadraticCurveTo(x-w*.32,y-h*.61,x+w*.09,y-h*.33);
   e.lineTo(x+w*.51,y-h*.37);e.quadraticCurveTo(x+w*.38,y+h*.43,x+w*.01,y+h*.39);
   e.quadraticCurveTo(x-w*.21,y+h*.68,x-w*.53,y+h*.08);e.fill();
  }
  e.globalCompositeOperation='destination-in';e.drawImage(mask,0,0);e.globalCompositeOperation='source-over';
 }
 return {
  paintGround(ctx,ms){updateGround(ms);ctx.save();
   ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.81;ctx.drawImage(darkGround,world.x,world.y);
   ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.72;ctx.drawImage(ground,world.x,world.y);
   ctx.globalCompositeOperation='screen';ctx.globalAlpha=.46;ctx.drawImage(ground,world.x,world.y);ctx.restore();},
  paintWater(ctx,ms){updateWater(ms);ctx.drawImage(echo,0,top);},
 };
}
