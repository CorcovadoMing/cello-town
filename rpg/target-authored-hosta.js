import {localBend,woodyResponse} from './target-garden-breeze.js?v=096';
// Hand-authored from the reference composition, not sampled leaf pixels.
// Group and individual pivots are in native image units.
export const hostaBounds=Object.freeze({x:1290,y:480,width:310,height:209});
export const hostaBlades=Object.freeze([
 [82,106,38,82,17,0],[111,119,59,57,22,1],[145,108,133,47,24,2],
 [148,110,194,55,18,1],[183,117,248,74,19,3],[203,127,290,124,19,3],
 [82,131,22,150,18,1],[111,128,76,112,24,2],[118,149,75,176,19,1],
 [154,139,164,152,24,1],[173,138,228,142,21,2],[192,150,269,156,22,3],
 [174,162,207,184,20,0],[213,150,286,174,17,3],[68,142,39,164,14,0],
]);
const root=[148,178], colors=[
 ['#13381f','#37673d','#779456','#afbc75','#58774c'],
 ['#173720','#557842','#91a960','#dce1a3','#79a35e'],
 ['#284a1f','#789641','#aec16e','#eef0ac','#8cab58'],
 ['#153a30','#3f6551','#75977a','#ccdcb3','#6d9071'],
];
const cutPath='M19 149 Q22 128 41 117 L46 111 Q42 103 37 99 L39 81 Q48 80 64 78 L58 68 Q56 63 56 55 Q63 49 89 53 L116 55 Q123 48 133 44 Q142 46 160 51 Q171 48 190 54 L201 59 Q206 68 214 69 Q238 62 259 71 Q265 76 273 87 L278 95 Q297 104 302 134 Q298 141 292 143 Q296 159 294 179 Q284 171 267 166 L245 170 Q226 179 218 179 L206 174 Q197 166 178 173 L158 165 Q141 156 128 153 Q114 151 99 161 L79 173 Q73 160 69 150 L55 155 Q46 160 32 161 L24 159 Z';
const flowerPath='M75 198 Q79 174 94 171 Q106 164 122 162 Q132 157 142 151 L152 154 Q159 156 167 164 Q180 168 186 164 L199 170 Q204 179 211 180 L228 185 L240 195 L247 209 H75 Z';
const stable=(v)=>Math.max(0,Math.min(1,v));
export function hostaJoint(ms,i){
 const [x,y,tx,ty]=hostaBlades[i],field=.37*woodyResponse(ms,155+i%4*36)+.73*localBend(ms,409+i*29,90+i%6*20);
 const turning=.031*field+.019*localBend(ms,608+i*13,130+i%4*29);
 return {x:x+field*2.2,y:y+localBend(ms,123+i*43,192)*1.25,angle:Math.atan2(ty-y,tx-x)+turning};
}
function bladePath(l,w,i){
 const a=new Path2D(),bend=(i%3-1)*w*.13;
 a.moveTo(0,0);a.bezierCurveTo(l*.14,-w*.48,l*.20,-w*.97,l*.41,-w*.92);
 a.bezierCurveTo(l*.64,-w*1.03,l*.88,-w*.66,l,bend);
 a.bezierCurveTo(l*.79,w*.15,l*.62,w*.82,l*.40,w*.68);
 a.bezierCurveTo(l*.22,w*.58,l*.10,w*.24,0,0);a.closePath();
 return a;
}
function leafStamp(makeCanvas,d,i){
 const [x,y,tx,ty,w,col]=d,L=Math.hypot(tx-x,ty-y),pal=colors[col],q=2.4;
 const c=makeCanvas(Math.ceil((L+9)*q),Math.ceil((2.18*w+10)*q)),g=c.getContext('2d');
 g.scale(q,q);g.translate(4,w*1.13+4);
 const p=bladePath(L,w,i), shade=g.createLinearGradient(L*.12,w*.6,L*.83,-w*.87);
 shade.addColorStop(0,pal[0]);shade.addColorStop(.32,pal[1]);shade.addColorStop(.56,pal[2]);shade.addColorStop(.77,pal[1]);shade.addColorStop(1,pal[4]);g.fillStyle=shade;g.fill(p);
 g.save();g.clip(p);
 const sheen=g.createRadialGradient(L*.63,-w*.42,1,L*.55,-w*.21,L*.57);
 sheen.addColorStop(0,'rgba(248,240,174,.36)');sheen.addColorStop(.45,'rgba(240,233,161,.13)');sheen.addColorStop(1,'rgba(191,188,112,0)');g.fillStyle=sheen;g.fillRect(0,-w*1.1,L*1.05,w*2.1);
 for(let j=0;j<7;j++){
  const u=(j+1)/8,s=Math.sin(Math.PI*u),from=L*u*.83;
  g.beginPath();g.moveTo(from,w*.025);g.bezierCurveTo(from+L*.07,-w*.38*s,L*(u+.21),-w*.80*s,L*(u+.27),-w*.64*s);
  g.strokeStyle=pal[3];g.globalAlpha=.18+s*.23;g.lineWidth=.50+s*.19;g.stroke();
  g.beginPath();g.moveTo(from,w*.026);g.bezierCurveTo(from+L*.07,w*.21*s,L*(u+.16),w*.49*s,L*(u+.27),w*.53*s);
  g.strokeStyle=pal[3];g.globalAlpha=.14+s*.18;g.stroke();
 }
 g.globalAlpha=.59;g.strokeStyle=pal[3];g.lineWidth=.98;
 g.beginPath();g.moveTo(1,0);g.quadraticCurveTo(L*.61,w*.087,L*.96,(i%3-1)*w*.12);g.stroke();
 g.restore();g.globalAlpha=.70;g.strokeStyle=pal[3];g.lineWidth=.74;g.stroke(p);
 return {c,ox:4,oy:w*1.13+4,q};
}
export function makeAuthoredHosta(source,buffer){
 const cut=new Path2D(cutPath),frontFlowers=new Path2D(flowerPath);
 const p=hostaBounds,plate=buffer(p.width,p.height),bg=plate.getContext('2d',{willReadFrequently:true});
 bg.drawImage(source,p.x,p.y,p.width,p.height,0,0,p.width,p.height);
 const stencil=buffer(p.width,p.height),sg=stencil.getContext('2d',{willReadFrequently:true});
 sg.fill(cut);sg.globalCompositeOperation='destination-out';sg.fill(frontFlowers);
 const stencilAlpha=sg.getImageData(0,0,p.width,p.height).data;
 // Fill the exposed backing with nearby grass / shaded earth. Never sample
 // within the old plant cutout. A separately traced flower foreground stays.
 const raw=bg.getImageData(0,0,p.width,p.height);const copy=raw.data.slice(), data=raw.data;
 for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){
  const n=(y*p.width+x)*4,m=stencilAlpha[n+3]/255;if(!m)continue;
  const grass=(((x*17+y*7)%127)+75)+(16+(y%24))*p.width;
  const earth=(274+(x*13+y*3)%21)+(181+(y*9+x)%24)*p.width;
  const t=stable((y-81)/88),w=t*t*(3-2*t);
  for(let z=0;z<3;z++){const a=copy[grass*4+z]*(1-w)*.91+copy[earth*4+z]*w*.72;
   data[n+z]=copy[n+z]+(a-copy[n+z])*m;}
 }
 bg.putImageData(raw,0,0);
 const foreground=buffer(p.width,p.height),fg=foreground.getContext('2d');fg.save();fg.clip(frontFlowers);
 fg.drawImage(source,p.x,p.y,p.width,p.height,0,0,p.width,p.height);fg.restore();
 const frame=buffer(p.width,p.height),g=frame.getContext('2d'),stamps=hostaBlades.map((d,i)=>leafStamp(buffer,d,i));
 function advance(ms,{parts=true}={}){
  g.clearRect(0,0,p.width,p.height);g.drawImage(plate,0,0);
  if(!parts)return;
  const poses=stamps.map((_,i)=>hostaJoint(ms,i));
  for(let i=0;i<poses.length;i++){
   const b=poses[i];g.strokeStyle='#263b21';g.lineWidth=2.6;g.beginPath();g.moveTo(root[0]+(i%3-1)*10,root[1]);
   g.quadraticCurveTo((b.x+root[0])*.5+4,b.y+27,b.x,b.y);g.stroke();g.strokeStyle='#6a854a';g.lineWidth=1.1;g.stroke();
  }
  for(let i=0;i<poses.length;i++){
   const b=poses[i],{c,ox,oy,q}=stamps[i];
   g.save();g.translate(b.x,b.y);g.rotate(b.angle);
   g.drawImage(c,-ox,-oy,c.width/q,c.height/q);g.restore();
  }
  g.drawImage(foreground,0,0);
 }
 return {advance,frame,paint(g){g.drawImage(frame,p.x,p.y);},count:stamps.length};
}
