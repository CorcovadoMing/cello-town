import {umbrellaShape} from './rain-geometry.js?v=35';
// Original, ephemeral 8-bit scenery. No state, route, timing or storage ownership.
import {drawPlayer,PLAYER_PALETTE} from './avatar.js?v=45';
import {drawTeacher} from './teacher.js?v=49';
const freeze=o=>Object.freeze(o);
export const LOUNGE_LAYOUT=freeze({table:freeze({x:490,y:218,depth:245,solid:freeze({x:458,y:214,w:64,h:31})}),seats:freeze([
 freeze({id:'left',x:440,y:232,facing:'right',approach:freeze({x:423,y:250}),solid:freeze({x:430,y:225,w:20,h:12})}),
 freeze({id:'right',x:540,y:232,facing:'left',approach:freeze({x:557,y:250}),solid:freeze({x:530,y:225,w:20,h:12})})])});
const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
// One unhurried, finite page turn shared by the reader's hands and book.
export function loungePageTurn(t,reduced=false){
 if(reduced||!Number.isFinite(t))return 0;
 const f=((t%7800)+7800)%7800;
 return f>=6400&&f<7100?(f-6400)/700:0;
}
// One atlas upload, then only change book UVs. Padding prevents adjacent
// frames from bleeding when the tabletop texture is sampled at an angle.
export const LOUNGE_BOOK_ATLAS=freeze({x:96,y:80,columns:7,rows:7,count:43});
export function loungeBookFrameUV(frame){
 const {x,y,columns,rows,count}=LOUNGE_BOOK_ATLAS,n=Math.min(count-1,Math.max(0,Math.round(frame)));
 const px=(n%columns)*x+8,py=Math.floor(n/columns)*y+4;
 return {u:px/(columns*x),v:1-(py+72)/(rows*y),w:80/(columns*x),h:72/(rows*y)};
}
export function paintLoungeBookAtlas(canvas){
 const {x,y,columns,rows,count}=LOUNGE_BOOK_ATLAS;
 canvas.width=x*columns;canvas.height=y*rows;
 const g=canvas.getContext('2d');if(!g)return false;
 for(let n=0;n<count;n++){
  g.setTransform(2,0,0,2,(n%columns)*x+48,Math.floor(n/columns)*y+40);
  drawLoungeBook(g,n/(count-1));
 }
 return true;
}
export function drawLoungeBook(g,phase=0){
 rect(g,-16,-13,32,26,'#48695a');rect(g,-15,-12,14,23,'#f1e3bb');rect(g,1,-11,14,22,'#e4d5ae');
 rect(g,-1,-11,2,23,'#af9875');rect(g,-14,-12,12,2,'#fff4d4');rect(g,2,-11,12,2,'#fff0cc');
 for(const y of[-6,-2,2,6]){rect(g,-12,y,8,1,'#bca98a');rect(g,3,y+1,8-(y===6?3:0),1,'#c0aa87');}
 rect(g,10,9,2,5,'#b97b77');
 if(phase>0&&phase<1){
  const cosine=Math.cos(Math.PI*phase),edge=cosine*13,lift=Math.sin(Math.PI*phase)*4;
  const blend=(1-cosine)/2;
  const fade=Math.min(1,phase/.14,(1-phase)/.14);
  g.save();g.globalAlpha=fade*fade*(3-2*fade);
  g.fillStyle=`rgb(${Math.round(255-22*blend)},${Math.round(241-27*blend)},${Math.round(203-35*blend)})`;
  g.beginPath();g.moveTo(0,-11);
  g.quadraticCurveTo(edge*.55,-11-lift*.65,edge,-11-lift);
  g.lineTo(edge,11-lift);
  g.quadraticCurveTo(edge*.55,11-lift*.65,0,11);
  g.closePath();g.fill();
  if(Math.abs(edge)>.8)rect(g,edge-.28,-9-lift,.56,16,'#d2b88c');
  g.restore();
 }
}
export function drawLoungeTable(g,{rain=false,readingSide=null,t=0,reduced=false}={}){
 g.save();g.translate(490,218);
 // The low screen-space top and slender legs leave the meadow visible around it.
 rect(g,-32,23,67,5,'#415d3c22');rect(g,-28,11,6,16,'#78624b');rect(g,23,11,6,16,'#78624b');
 rect(g,-27,11,2,15,'#bc9d70');rect(g,24,11,2,15,'#bc9d70');
 rect(g,-29,17,57,3,'#92734e');rect(g,-31,-16,62,3,'#dcc292');
 rect(g,-34,-13,68,17,'#c2a473');rect(g,-34,4,68,5,'#92734e');rect(g,-32,9,64,3,'#755f48');
 rect(g,-32,-12,64,2,'#e3ca9b');rect(g,-32,-3,64,1,'#a68b61');rect(g,-32,4,64,1,'#d1b180');
 for(const[x,y,w]of[[-26,-8,13],[-4,-7,12],[16,-9,10],[-21,0,18],[7,1,14]])rect(g,x,y,w,1,'#b19366');
 // Read from the teacher's chair: the bottom margin faces their hands.
 if(!rain&&(readingSide==='left'||readingSide==='right')){
  const left=readingSide==='left';g.save();g.translate(left?-17:17,-5);
  g.scale(1,.52);g.rotate(left?Math.PI/2:-Math.PI/2);
  drawLoungeBook(g,loungePageTurn(t,reduced));g.restore();
 }
 g.restore();
}
export function drawLoungeChair(g,seat){
 g.save();g.translate(seat.x,seat.y);if(seat.facing==='left')g.scale(-1,1);
 rect(g,-12,2,26,4,'#415d3c22');
 rect(g,-10,-29,3,33,'#8b704e');rect(g,-9,-28,1,31,'#d1b381');
 rect(g,-7,-26,5,3,'#c0a273');rect(g,-7,-19,5,3,'#b39769');
 rect(g,-9,-11,20,4,'#d0b181');rect(g,-9,-7,20,3,'#937550');
 rect(g,7,-6,3,10,'#92734e');rect(g,8,-5,1,8,'#c0a273');
 rect(g,-6,-10,15,1,'#e2c89a');g.restore();
}
export function drawSeatedResident(g,{x,y,kind='player',facing='right',t=0,reduced=false,reading=false,holdingUmbrella=false}){
 const teacher=kind==='teacher',side=facing==='left'?'left':'right';
 const turn=teacher&&reading&&!holdingUmbrella?Math.sin(Math.PI*loungePageTurn(t,reduced)):0;
 g.save();g.translate(x,y);
 // Keep the existing face/upper body identity, clipped only at the seat line.
 // Sitting is not a scaled standing sprite: bent knees and grounded shoes follow.
 g.save();g.beginPath();g.rect(-30,-65,60,57);g.clip();
 (teacher?drawTeacher:drawPlayer)(g,{x:0,y:teacher?1:3,t,walking:false,facing:side,reduced,holdingUmbrella});g.restore();
 if(side==='left')g.scale(-1,1);
 const cloth=teacher?'#b7809e':PLAYER_PALETTE.coat,dark=teacher?'#936681':PLAYER_PALETTE.shade;
 rect(g,-5,-8,13,5,dark);rect(g,-5,-8,12,3,cloth);rect(g,6,-5,4,6,teacher?'#f5cfa7':cloth);
 rect(g,5,1,8,3,'#493e43');rect(g,7,1,4,1,'#8c7460');
 rect(g,-6,-3,8,3,dark);rect(g,0,-1,3,3,teacher?'#f5cfa7':dark);rect(g,-1,2,7,2,'#493e43');
 if(teacher){rect(g,-5,-6,10,2,'#f6dfcd');rect(g,-3,-8,3,2,'#e3bf97');}
 if(teacher&&reading&&!holdingUmbrella){
  // Hands reach toward the table; the book is drawn once on the tabletop.
  const reach=turn*5,lift=turn*4;
  rect(g,6,-18-lift,9+reach,3,'#b7809e');rect(g,13+reach,-18-lift,4,3,'#f5cfa7');
  rect(g,4,-14,11,3,'#936681');rect(g,14,-14,4,3,'#f5cfa7');
 }
 g.restore();
}
const easeGrip=q=>{const u=Math.max(0,Math.min(1,q));return u*u*(3-2*u);};
export function umbrellaWrist(opening,preparation){
 return Math.round(-18-3*easeGrip(preparation)-12*easeGrip(opening));
}
// Paint one resident and its gear on the same plane. Rear sleeves, grip and
// lower shaft are naturally occluded by the exact moving body silhouette.
export function drawUmbrellaResident(facing,drawResident,drawUmbrella){
 if(facing==='back'){drawUmbrella();drawResident();}
 else{drawResident();drawUmbrella();}
}
export function drawRainUmbrella(g,{x,y,facing='front',kind='player',bodyShift=0},opening=1,stage='open',prep=1){
 if(stage==='closed')return;
 g.save();g.translate(x,y);if(facing==='left')g.scale(-1,1);
 const back=facing==='back',shaft=back?-7:10,teacher=kind==='teacher';
 const wrist=umbrellaWrist(opening,prep),shoulder=back?-11:facing==='front'?12:-2,sy=-22-bodyShift;
 const elbow=back?-13:12,ey=Math.round((sy+wrist)*.5)+2;
 const coat=teacher?'#c58da8':'#7e926e',shade=teacher?'#9e708d':'#506751',skin=teacher?'#f5cfa7':'#f4c998';
 const segment=(ax,ay,bx,by)=>{
  const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)));
  for(let k=0;k<=n;k++){
   const x=Math.round(ax+(bx-ax)*k/n),y=Math.round(ay+(by-ay)*k/n);
   rect(g,x-1,y-1,4,4,shade);rect(g,x-1,y-2,3,3,coat);
  }
 };
 const drawGrip=()=>{segment(shoulder,sy,elbow,ey);segment(elbow,ey,shaft,wrist);rect(g,shaft-1,wrist-2,4,4,skin);};
 if(stage==='prepare'||opening<=0){
  g.strokeStyle=teacher?'#a5aaa6':'#647d73';g.lineWidth=2.5;g.lineCap='round';g.beginPath();
  g.moveTo(shaft+1,wrist-20);g.lineTo(shaft+1,wrist-1);g.stroke();
  drawGrip();g.restore();return;
 }
 const stem=teacher?'#858c86':'#766b54';
 g.strokeStyle=stem;g.lineWidth=1.25;g.lineCap='round';g.beginPath();
 g.moveTo(shaft,-74);g.lineTo(shaft,wrist-1);g.quadraticCurveTo(shaft,wrist+3,shaft+3,wrist+1);
 g.quadraticCurveTo(shaft+4,wrist,shaft+4,wrist-2);g.stroke();
 drawGrip();
 g.translate(shaft,0);g.scale(opening,1);drawUmbrellaCloth(g,kind);g.restore();
}
// Canvas coordinates shared by both viewports. Only the gear is antialiased;
// sleeves and hands remain on the resident's pixel grid.
export function umbrellaClothProfile(kind='player'){
 const {bands}=umbrellaShape(kind);
 return [[0,bands[0][1]],...bands.map(([w,y,h],i)=>[w/2,i===bands.length-1?y+h:y+h/2])];
}
const clothProfiles={player:umbrellaClothProfile(),teacher:umbrellaClothProfile('teacher')};
function drawUmbrellaCloth(g,kind){
 const teacher=kind==='teacher',ridge=clothProfiles[teacher?'teacher':'player'];
 const crown=ridge[0][1], [r,hem]=ridge.at(-1);
 // Short quadratic joins preserve the existing canopy envelope as it opens.
 g.beginPath();g.moveTo(-r,hem);
 for(let i=ridge.length-2;i>0;i--){const [x,y]=ridge[i], [u,v]=ridge[i-1];g.quadraticCurveTo(-x,y,-(x+u)/2,(y+v)/2);}
 g.quadraticCurveTo(0,crown,ridge[1][0]/2,(crown+ridge[1][1])/2);
 for(let i=1;i<ridge.length-1;i++){const [x,y]=ridge[i], [u,v]=ridge[i+1];g.quadraticCurveTo(x,y,(x+u)/2,(y+v)/2);}
 g.lineTo(r,hem);
 const seams=teacher?5:6;
 for(let i=0;i<seams;i++){
  const x=r-(2*r*i)/seams,n=r-(2*r*(i+1))/seams;
  g.quadraticCurveTo((x+n)/2,hem+(teacher?5:2),n,hem);
 }
 g.closePath();
 const wash=g.createLinearGradient(-r*.55,crown,r*.72,hem+3);
 for(const [at,c] of (teacher?[[0,'#fffdf4'],[.42,'#e8e5df'],[.75,'#c3cec8'],[1,'#98aea8']]:[[0,'#b9cabe'],[.36,'#8eb0a0'],[.7,'#6b9485'],[1,'#456b5e']]))wash.addColorStop(at,c);
 g.fillStyle=wash;g.fill();
 g.strokeStyle=teacher?'#80908a':'#45675b';g.lineWidth=.7;g.stroke();
 g.save();g.clip();
 for(let i=1;i<seams;i++){
  const x=-r+2*r*i/seams;
  g.beginPath();g.moveTo(0,crown);
  g.bezierCurveTo(x*.51,crown+2,x*.78,hem-8,x,hem+1);
  g.strokeStyle=teacher?'#657d7455':'#244d4055';g.lineWidth=.65;g.stroke();
  g.beginPath();g.moveTo(1,crown);
  g.bezierCurveTo(x*.51+1,crown+2,x*.78+1,hem-8,x+1,hem+1);
  g.strokeStyle=teacher?'#fffdf3a0':'#dcf1de75';g.lineWidth=.55;g.stroke();
 }
 g.restore();
 // Brushed metal tip sits on the crown used by the rain simulation.
 g.beginPath();g.ellipse(0,crown-1.5,1.1,1.6,0,0,2*Math.PI);
 g.fillStyle=teacher?'#82968d':'#4d665c';g.fill();
}
