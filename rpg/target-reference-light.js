// Authored against the approved 1672×941 frame; no source pixels or
// arbitrary actual canopy ray are copied. Ripple flow decorrelates the
// small groups, and painted depth keeps the fish and lily cluster legible.
const PI=Math.PI;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seeded=(i,k)=>{const v=Math.sin(i*67.19+k*21.371)*43758.763;return v-Math.floor(v);};
const grounds=[
 // world x/y, width, height, strength, palette: 0 grass, 1 path
 [126,307,68,27,.78,0],[175,328,59,16,.62,0],[204,362,37,13,.65,0],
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
const water=[
 // x/y, spread width/height, patch count, shade class
 [17,607,34,38,15,0],[43,630,41,53,26,1],[70,658,58,52,23,1],
 [113,641,56,43,24,2],[153,654,58,40,25,1],[183,659,69,57,33,0],
 [45,655,28,84,22,1],[96,667,38,81,26,1],[154,680,43,58,24,1],[58,696,47,46,25,0],[116,696,69,40,24,2],[166,708,64,38,26,1],
 [200,732,88,32,29,2],[140,746,43,28,19,0],[234,743,58,31,21,1],
 [252,779,74,37,25,2],[211,806,63,37,18,0],[310,794,49,30,10,0],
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
 g.filter='blur(.64px)';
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
export function makeReferenceLight({buffer,waterClip,shorePoints}){
 const world={x:55,y:265,w:790,h:357};
 const ground=buffer(world.w,world.h),g=ground.getContext('2d');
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
 const pigment=[['#669767','#86a173','#c2d79e'],['#839e49','#bec75e','#f1d775'],['#3b7660','#6caa89','#a2c799']];
 let landAt=-1,waterAt=-1;
 function updateGround(ms){
  if(ms===landAt)return;
  landAt=ms;g.clearRect(0,0,world.w,world.h);
  for(const [i,[x,y,w,h,power,kind]] of grounds.entries()){
   const m=paintedLightMotion(ms,seeded(i,3)*2*PI,kind?1.9:2.6);
   g.save();g.globalAlpha=power*m.lit*(kind?.92:1);g.translate(x-world.x+m.x,y-world.y+m.y);
   g.rotate((seeded(i,7)-.53)*.43);g.drawImage(shapes[kind][i%6],-w/2,-h/2,w,h);g.restore();
  }
 }
 function updateWater(ms){
  if(ms===waterAt)return;
  waterAt=ms;e.clearRect(0,0,w,h);
  e.drawImage(painted,0,0);
  const t=ms/1000;
  for(const m of marks){
   const roll=Math.sin(m.x*.047+m.y*.055-t*1.87),cross=Math.sin(m.x*.073-m.y*.071+t*1.53+m.phase*.12);
   const drift=roll*(1.0+m.s*3.0)+cross*1.6;
   const shown=clamp(.66+.52*roll+.25*cross,.10,1);
   const tones=pigment[m.kind],c=tones[m.s>.86?2:m.s>.39?1:0];
   e.fillStyle=opacity(c,shown*(.32+.56*m.s)); e.beginPath();
   // Short asymmetric shapes lie flat on the water and split, rather than
   // looking like lines added across the whole pool.
   const x=m.x+drift,y=m.y-top+.52*cross,ww=m.w*(.65+.44*shown),hh=m.h;
   e.moveTo(x-ww*.48,y);e.quadraticCurveTo(x-ww*.13,y-hh,x+ww*.40,y-hh*.20);
   e.quadraticCurveTo(x+ww*.71,y+hh*.23,x+ww*.24,y+hh*.57);
   e.quadraticCurveTo(x-ww*.31,y+hh*.58,x-ww*.48,y);e.fill();
  }
  e.globalCompositeOperation='destination-in';e.drawImage(mask,0,0);e.globalCompositeOperation='source-over';
 }
 return {
  paintGround(ctx,ms){updateGround(ms);ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.69;ctx.drawImage(ground,world.x,world.y);
   ctx.globalCompositeOperation='screen';ctx.globalAlpha=.33;ctx.drawImage(ground,world.x,world.y);ctx.restore();},
  paintWater(ctx,ms){updateWater(ms);ctx.drawImage(echo,0,top);},
 };
}
