// Original music-room identity recovered from pre-8d8b4b4 town art.
// The portal controller uses the same doorway and landing bounds as the art.
export const MUSIC_ROOM=Object.freeze({x:580,y:126,w:196,h:113,depth:239});
export const MUSIC_ROOM_DOOR=Object.freeze({x:MUSIC_ROOM.x+73,y:MUSIC_ROOM.y+43,w:46,h:63});
const doorCenter=MUSIC_ROOM_DOOR.x+MUSIC_ROOM_DOOR.w/2;
// Lay the ground under the front wall and the separated wooden treads.
// The wall draws over that overlap; landing and collision geometry stay put.
const soilStart=MUSIC_ROOM.depth-4;
export const MUSIC_ROOM_APPROACH=Object.freeze({centerX:doorCenter,landing:Object.freeze({x:doorCenter-32,y:MUSIC_ROOM.depth+4,w:64,h:20}),soil:Object.freeze({x:doorCenter-38,y:soilStart,w:76,h:298-soilStart})});

// Studio geometry is projected from one local 3D coordinate system. X goes
// across the façade, Y goes away from the path, Z is world height. Its door
// remains in the original interaction rectangle; none of this routes actors.
const P=(x,y,z)=>[Math.round(676+x+y*.43),Math.round(236-y*.59-z)];
const face=(g,pts,color)=>{
 g.fillStyle=color;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
};
const F=(g,pts,color)=>face(g,pts.map(v=>P(...v)),color);
const wallHalf=70,wallDepth=68,wallHeight=81,roofTop=142,roofEdge=84;
const roofRidge=(x)=>roofTop-Math.abs(x)/(wallHalf+9)*(roofTop-roofEdge);
const roofShape=(a,b,start=-6,end=74,offset=0)=>[[a,start,roofRidge(a)+offset],[b,start,roofRidge(b)+offset],[b,end,roofRidge(b)+offset],[a,end,roofRidge(a)+offset]];
const chimney=[[-19,48,147],[-5,48,147],[-5,63,147],[-19,63,147]];
const roofPolys=[roofShape(-79,0),roofShape(0,79),chimney].map(f=>f.map(v=>P(...v)));

export function musicRoomRainCanopy(){
 const left=Math.min(...roofPolys.flat().map(p=>p[0])),right=Math.max(...roofPolys.flat().map(p=>p[0]));
 const columns=new Float32Array(right+1-left);columns.fill(Infinity);
 for(const poly of roofPolys)for(let i=0;i<poly.length;i++){
  const [ax,ay]=poly[i],[bx,by]=poly[(i+1)%poly.length];
  for(let x=Math.min(ax,bx);x<=Math.max(ax,bx);x++){
   const y=ax===bx?Math.min(ay,by):ay+(by-ay)*(x-ax)/(bx-ax);
   columns[x-left]=Math.min(columns[x-left],y);
  }
 }
 return {kind:'roof',left,columns,groundMin:126,groundMax:MUSIC_ROOM.depth};
}
export function roomBlocks(x,y){return x>=580&&x<=776&&y>=126&&y<=239;}
const r=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
function wallWindow(g,x,y,light){
 const glass=g.createLinearGradient(x+3,y+3,x+18,y+25);
 glass.addColorStop(0,light?'#b4c8a2':'#a8b9a8');glass.addColorStop(.52,light?'#809c8d':'#708e87');
 glass.addColorStop(1,light?'#54766e':'#52716d');
 r(g,x-2,y-2,27,35,'#68543d');r(g,x,y,23,30,'#b88d59');r(g,x+1,y+.75,21,2,'#e1bd82');
 r(g,x+3,y+3,17,23,glass);r(g,x+3,y+3,2.5,23,'#53695250');
 face(g,[[x+5,y+5],[x+9,y+5],[x+18,y+20],[x+16,y+24]],'#eaf5db45');
 face(g,[[x+7,y+4],[x+8,y+4],[x+19,y+22],[x+18,y+23]],'#eaf5db55');
 r(g,x+10,y+3,2.5,23,'#d7b889');r(g,x+3,y+14,17,1.7,'#d7b889');
 r(g,x+10,y+3,.65,23,'#f0d3a2');r(g,x+3,y+14,17,.55,'#f0d3a2');
 r(g,x-3,y+28,29,4,'#a47b4e');
 face(g,[[x-4,y+27],[x+27,y+27],[x+25,y+29],[x-3,y+29]],'#e0b77e');
 r(g,x-2,y+32,27,1,'#634d3870');
}
function atticWindow(g,light){
 const x=676,y=142;
 const ring=(rx,ry,tone)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=tone;g.fill();};
 ring(10.3,10.4,'#755d42');
 ring(8.7,8.6,light?'#d4b480':'#b5996d');
 const glass=g.createLinearGradient(x-5,y-6,x+6,y+6);
 glass.addColorStop(0,light?'#bed2ac':'#9bb8a9');glass.addColorStop(1,light?'#547467':'#57776e');
 ring(6.9,6.9,glass);
 face(g,[[x-4,y-4],[x-2,y-5],[x+4,y+3],[x+2,y+5]],'#dbebd260');
 r(g,x-.65,y-6.6,1.3,13.2,'#e0c598');r(g,x-6.5,y-.65,13,1.3,'#e0c598');
}
// Continuous clay relief is painted only when the weather atlas changes.
const clayTone={
 sun:[['#745342','#613f34','#ad7656','#8d6046'],['#9d6549','#704c39','#d59b68','#b87e56']],
 overcast:[['#625b51','#47443e','#917963','#795f50'],['#826b55','#544d43','#b5916b','#9b7a5e']]
};
function tiles(g,a,b,key,isRight){
 const col=clayTone[key==='sun'?'sun':'overcast'][+isRight];
 const roofPoint=(x,y)=>[676+x+y*.43,236-y*.59-roofRidge(x)];
 const move=(x,y)=>g.moveTo(...roofPoint(x,y)),line=(x,y)=>g.lineTo(...roofPoint(x,y));
 const curve=(x,y,toX,toY)=>g.quadraticCurveTo(...roofPoint(x,y),...roofPoint(toX,toY));
 const shade=g.createLinearGradient(...roofPoint(a,-6),...roofPoint(b,74));
 shade.addColorStop(0,col[3]);shade.addColorStop(.43,col[0]);shade.addColorStop(1,col[1]);
 F(g,roofShape(a,b),shade);
 const step=(b-a)/8;
 for(let row=0;row<8;row++){
  const x0=a+step*row+.42,x1=a+step*(row+1)-.42;
  for(let y=-6-(row%2)*6.1,idx=0;y<74;y+=12.15,idx++){
   const near=Math.max(-6,y+.45),far=Math.min(74,y+11.9);
   const edge=Math.min(1.25,(far-near)*.35);
   if(edge<.42)continue;
   const mid=(x0+x1)*.5,seed=(row*23+idx*17+(isRight?11:0))%29;
   // The rounded downhill lip is a highlight, followed by a short contact shadow.
   g.beginPath();move(x0+.48,far);line(x1-.42,far);curve(x1,far,x1,far-edge);
   line(x1,near+edge);curve(mid,near-edge*.45,x0,near+edge);line(x0,far-edge);curve(x0,far,x0+.48,far);g.closePath();
   g.fillStyle=seed%4===0?col[3]:col[0];g.fill();
   g.beginPath();move(x0+.9,near+edge*1.22);curve(mid,near+edge*.35,x1-.75,near+edge*1.14);
   g.strokeStyle=col[2];g.lineWidth=key==='sun'?.68:.5;g.stroke();
   g.beginPath();move(x0+1,near+edge*2.03);curve(mid+.45,near+edge*1.23,x1-.7,near+edge*1.87);
   g.strokeStyle=col[1]+'9f';g.lineWidth=.45;g.stroke();
   if(far-near>6){
    // Small firing and wear variation, in the local direction of the clay.
    g.beginPath();move(x0+1.6+seed%3,near+3.8+(seed%4)*.55);curve(mid,far-3.5,x1-1.4,far-2.6);
    g.strokeStyle=(seed%2?col[2]:col[1])+'55';g.lineWidth=.55;g.stroke();
   }
  }
 }
}
const wallFaces=[
 [[-72,0,-3],[72,0,-3],[72,0,12],[-72,0,12]],
 [[70,0,-3],[70,68,-3],[70,68,12],[70,0,12]],
 [[-70,0,12],[70,0,12],[70,0,81],[0,0,135],[-70,0,81]],
 [[70,0,12],[70,68,12],[70,68,81],[70,0,81]]
];
const eaveFaces=[
 [[0,-6,142],[79,-6,84],[79,-6,78],[0,-6,136],[-79,-6,78],[-79,-6,84]],
 [[0,-7,143],[79,-7,85],[79,-7,83],[0,-7,141],[-79,-7,83],[-79,-7,85]],
 [[79,-6,84],[79,74,84],[79,74,78],[79,-6,78]],
 [[-18,49,130],[-6,49,138],[-6,49,146],[-18,49,146]],
 [[-6,49,138],[-6,62,138],[-6,62,146],[-6,49,146]]
];
const housePolys=[...roofPolys,...wallFaces.concat(eaveFaces).map(f=>f.map(v=>P(...v)))];
export function musicRoomHouseHit(x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y))return false;
 return housePolys.some(poly=>{
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [a,b]=poly[j],[c,d]=poly[i];
   if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
  }
  return inside;
 });
}
export function drawMusicRoom(g,key='sun'){
 const sun=key==='sun';
 g.save();
 // Raised masonry foundation, front plaster, projecting side wall and gable.
 F(g,wallFaces[0],'#887e61');
 F(g,wallFaces[1],'#5b6251');
 F(g,wallFaces[2],sun?'#e8cc92':'#c9bb97');
 F(g,wallFaces[3],sun?'#a3865d':'#8d8165');
 for(let y=0;y<65;y+=13){
  F(g,[[70,y,13],[70,y+.9,13],[70,y+.9,81],[70,y,81]],'#817050');
 }
 // Plaster wears unevenly under the eaves and above the plinth, not in uniform bands.
 const plaster=g.createLinearGradient(604,151,604,226);
 plaster.addColorStop(0,sun?'#daba83':'#b5a386');plaster.addColorStop(.49,sun?'#ead29c':'#cec09f');
 plaster.addColorStop(1,sun?'#d8bb8a':'#bcab88');
 F(g,wallFaces[2],plaster);
 for(let i=0;i<49;i++){
  const x=-67+(i*89)%130,z=14+(i*47)%57,length=2+((i*17)%6)*.66;
  F(g,[[x,0,z],[Math.min(69,x+length),0,z+.43],[Math.min(69,x+length*.85),0,z+1.15],[x,0,z+.72]],
    i%3===0?'#fff3ce39':'#967f6040');
 }
 for(let z=16;z<=81;z+=8){
  F(g,[[70,0,z],[70,68,z],[70,68,z+.7],[70,0,z+.7]],'#695b4234');
 }
 // Timber lintel and braces belong to the same façade plane as the gable.
 F(g,[[-65,0,73],[65,0,73],[65,0,79],[-65,0,79]],'#86694d');
 F(g,[[-64,0,78],[64,0,78],[64,0,79],[-64,0,79]],'#bc966d');
 for(const s of [-1,1]){
  F(g,[[s*52,0,78],[s*53,0,82],[s*32,0,99],[s*30,0,96]],'#946e4f');
  r(g,676+s*58-1,159,3,5,'#6e523f');
 }
 // A shallow stone plinth has staggered joints rather than long stripes.
 const stone=['#a0957c','#b2a68d','#a89b83','#baae95'];
 for(let row=0;row<2;row++)for(let x=-69,i=0;x<69;i++){
  const width=Math.min(69-x,8+(i*7+row*5)%12);
  r(g,676+x,227+row*4,width-1,3,stone[(i*3+row)%stone.length]);
  x+=width;
 }
 for(const x of [607,737]){r(g,x,153,3,67,'#ae8655');r(g,x+1,154,1,65,'#d0a769');}
 // Side window uses the same projection as the side wall, rather than a
 // flat rectangle glued across the return.
 F(g,[[70,21,27],[70,50,27],[70,50,57],[70,21,57]],'#665840');
 F(g,[[70,24,31],[70,47,31],[70,47,53],[70,24,53]],'#8aa492');
 F(g,[[70,33,31],[70,37,31],[70,37,53],[70,33,53]],'#d0ac72');
 F(g,[[70,24,40],[70,47,40],[70,47,43],[70,24,43]],'#d0ac72');
 F(g,[[72,19,28],[72,52,28],[70,53,31],[70,18,31]],'#c39661');
 // Open shutters wrap the existing glazing, with hinge shadows and sill feet.
 for(const x of [617,711])for(const s of [-1,1]){
  const a=x+11+s*17;
  r(g,a-3,171,6,25,'#5b705e');r(g,a-2-s,172,1,22,'#8c987e');
  for(const y of [178,188])r(g,a-3,y,6,1,'#3f5546');
  r(g,x+11+s*8,200,3,3,'#886749');
 }
 wallWindow(g,617,170,sun);wallWindow(g,711,170,sun);
 const d=MUSIC_ROOM_DOOR;
 r(g,d.x,d.y,d.w,d.h,'#70583c');r(g,d.x+3,d.y+3,d.w-6,d.h-3,'#c39b65');
 r(g,d.x+7,d.y+7,d.w-14,d.h-7,'#526d57');
 for (const y of [181,204]){r(g,663,y,26,17,'#395445');r(g,665,y+2,22,12,'#668369');}
 r(g,686,203,4,3,'#e8be67');r(g,d.x-3,d.y+d.h,d.w+6,4,'#c6b38a');r(g,d.x,d.y+d.h,d.w,1,'#f0d6a3');
 // A recessed circular frame instead of the old stepped silhouette.
 atticWindow(g,sun);
 // Sloped eaves have visible thickness at the front and along the right.
 tiles(g,-79,0,key,false);tiles(g,0,79,key,true);
 F(g,eaveFaces[0],'#5b533d');
 F(g,eaveFaces[1],sun?'#e1bd7e':'#bdab7c');
 F(g,roofShape(-1.8,1.8,-7,74,1),'#a89363');
 F(g,eaveFaces[2],'#5c5944');
 // Chimney: shaded front face, lit return and cap sit on the same roof.
 F(g,eaveFaces[3],'#9b654c');
 F(g,eaveFaces[4],'#b9845c');
 F(g,chimney,'#d1a879');
 g.restore();
}
