import {GARDEN_SOIL,GARDEN_ROWS} from './town-bed.js?v=1';
// Original baked pixel terrain. Drawing only; gameplay and water-life coordinates
// remain owned by their existing modules. Two small canvases, never frame noise.
export function createTerrainArt(makeCanvas){
 const make=(w,h)=>{const c=makeCanvas();c.width=w;c.height=h;return c;};
 const pond=make(280,184),bed=make(178,120);
 const paint=(canvas,ox,oy,fn)=>{const g=canvas.getContext('2d');g.translate(-ox,-oy);const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};const p=(points,c)=>{g.fillStyle=c;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};fn(g,r,p);};
 paint(pond,10,370,(g,r,p)=>{
  // Each layer follows an asymmetric painted shoreline around the existing
  // fish clip. Use the same outline for the water paint and submerged objects.
  function shore(ctx){
   ctx.beginPath();ctx.moveTo(39,379);ctx.bezierCurveTo(64,368,132,372,176,375);
   ctx.bezierCurveTo(218,372,248,374,261,397);ctx.bezierCurveTo(276,422,262,456,271,472);
   ctx.bezierCurveTo(277,512,248,537,210,538);ctx.bezierCurveTo(160,543,107,532,62,535);
   ctx.bezierCurveTo(32,535,20,514,24,491);ctx.bezierCurveTo(32,468,15,449,22,428);
   ctx.bezierCurveTo(24,402,30,389,39,379);ctx.closePath();
  }
  const ellipse=(x,y,rx,ry,a,c)=>{g.beginPath();g.ellipse(x,y,rx,ry,a,0,Math.PI*2);g.fillStyle=c;g.fill();};
  g.save();g.translate(-2,3);shore(g);g.fillStyle='#617c534e';g.fill();g.restore();
  shore(g);g.strokeStyle='#8c9470';g.lineWidth=10;g.stroke();
  g.strokeStyle='#c0b483';g.lineWidth=6.5;g.stroke();
  g.strokeStyle='#a89f73';g.lineWidth=2;g.stroke();
  g.fillStyle='#79a99e';g.fill();
  const bottom=g.createRadialGradient(129,446,14,149,466,126);
  for(const [n,c]of [[0,'#628f91'],[.57,'#73a5a1'],[.81,'#8ab5a3'],[1,'#adc3a0']])bottom.addColorStop(n,c);
  g.fillStyle=bottom;g.fill();
  g.save();shore(g);g.clip();
  for(let i=0;i<140;i++){
   const x=24+(i*71)%248,y=380+(i*53)%159,rx=.6+(i%7)*.28;
   ellipse(x,y,rx,rx*.55,(i%8)*.4,i%3?'#ccd0a276':'#466e6c45');
  }
  for(let i=0;i<24;i++){
   const x=32+(i*27)%233,y=387+(i*19)%148;
   const deep=((x-140)/94)**2+((y-455)/63)**2<1;
   if(deep)continue;
   g.beginPath();g.moveTo(x-4,y);g.quadraticCurveTo(x,y-2.4,x+5,y+.2);
   g.strokeStyle=i%2?'#d8e5c876':'#a7c9af9a';g.lineWidth=.65;g.stroke();
  }
  g.restore();
  for(const [x,y,s] of [[29,400,1],[43,383,.78],[236,383,1.15],[261,400,.91],[269,474,.69],[246,528,1],[46,535,.91],[23,493,.8],[164,538,.71]]){
   ellipse(x,y+3.5*s,9*s,4*s,.1,'#52675160');
   g.beginPath();g.moveTo(x-7*s,y+2*s);g.bezierCurveTo(x-10*s,y-5*s,x+2*s,y-7*s,x+7*s,y-3*s);
   g.quadraticCurveTo(x+12*s,y+5*s,x+4*s,y+5*s);g.quadraticCurveTo(x-4*s,y+5*s,x-7*s,y+2*s);
   const rock=g.createLinearGradient(x,y-5*s,x+2*s,y+5*s);rock.addColorStop(0,'#d7d0af');rock.addColorStop(.45,'#a7a789');rock.addColorStop(1,'#737d6a');
   g.fillStyle=rock;g.fill();
   ellipse(x+2*s,y+2*s,3.4*s,1.35*s,.23,'#87956cce');
  }
  for(const[x,y] of [[25,432],[31,438],[24,444],[259,429],[263,434],[68,540],[74,542],[224,541],[31,512]]){
   for(const side of [-1,0,1]){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+side*2,y-7,x+side*5,y-10-Math.abs(side)*2);
    g.strokeStyle=side===1?'#a6ad75':'#6c895d';g.lineWidth=1.12;g.stroke();
   }
  }
 });
 paint(bed,733,400,(g,r,p)=>{
  p(GARDEN_SOIL,'#866c4d');
  g.save();g.beginPath();GARDEN_SOIL.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
  for(const {center:y,start:x,end,spread} of GARDEN_ROWS){
   p([[x,y-3],[x+8,y-spread],[end-8,y-spread],[end,y-3],[end-8,y+spread],[x+9,y+spread]],'#997951');
   for(const [dy,c] of [[-9,'#a98a5f'],[1,'#a4875e'],[10,'#876847']]){
    g.strokeStyle=c;g.lineWidth=1.5;g.beginPath();g.moveTo(x+4,y+dy);g.quadraticCurveTo((x+end)/2,y+dy-1.8,end-3,y+dy);g.stroke();
   }
  }
  for(let i=0;i<93;i++){const x=742+(i*43)%158,y=415+(i*29)%88;r(x,y,1+i%3,1,i%3?'#a0835d':'#6c573e');}
  g.restore();

 });
 return Object.freeze({drawPond:g=>g.drawImage(pond,10,370),drawBed:g=>g.drawImage(bed,733,400),stats:Object.freeze({canvases:2,rgbaBytes:(280*184+178*120)*4})});
}
