import {localBend,woodyResponse} from './target-garden-breeze.js?v=096';
// Hand-authored from the reference composition, not sampled leaf pixels.
// Group and individual pivots are in native image units.
export const hostaBounds=Object.freeze({x:1290,y:480,width:310,height:209});
// Each face, petiole, visible curled rim, vein layout and palette is authored.
// All coordinates refer to the original fixed plate; the blades contain no
// cut-out pixels or reference-raster texture.
const leaf=(name,pivot,tip,w,col,path,rim='',curl='')=>({name,pivot,tip,w,col,path,rim,curl});
export const hostaBlades=Object.freeze([
 leaf('left-under',[74,120],[37,82],19,0,'M30 120 C35 108 44 95 37 87 C43 78 54 78 64 75 C86 72 94 82 98 97 C96 109 86 111 76 112 C62 118 50 119 42 125 Z'),
 leaf('high-right-disc',[219,94],[264,87],16,3,'M207 93 C201 84 208 76 222 72 C239 65 252 70 265 77 Q276 86 272 92 C263 93 257 88 248 89 C240 90 229 96 219 94 Z','M214 76 Q237 64 258 74 Q272 79 278 90'),
 leaf('outer-right', [220,112],[295,135],23,3,'M214 112 C218 102 226 95 240 94 C257 93 269 99 281 109 C288 115 297 130 298 139 C289 134 283 130 275 129 C263 129 252 125 241 128 C227 127 218 121 214 112 Z','M222 108 C239 94 264 98 279 109 Q292 125 298 139'),
 leaf('low-right-dark',[231,165],[247,186],25,4,'M209 153 C216 145 226 143 234 149 C245 157 250 173 249 192 C241 189 234 181 223 178 C214 174 208 165 209 153 Z'),
 leaf('left-low-half',[82,139],[39,164],20,0,'M94 128 C101 134 92 151 81 156 Q66 168 49 169 L37 172 Q38 156 48 147 C61 128 78 124 94 128 Z'),
 leaf('standing-left',[106,88],[56,61],27,1,'M103 92 C91 92 77 85 70 75 C64 66 64 56 57 60 L54 65 C54 58 58 53 67 52 C79 51 86 54 98 52 C111 52 122 59 124 72 C128 83 118 93 107 94 Z','M56 62 C59 55 63 52 72 54 C84 56 93 52 105 54 M57 61 C67 53 63 70 75 79 C81 86 90 90 99 91','M58 61 C61 53 67 55 70 66 C75 80 81 86 98 91 C84 90 74 83 69 76 C64 69 64 59 58 61 Z'),
 leaf('cup-top',[150,79],[134,45],33,2,'M147 78 C137 78 129 76 123 71 C118 66 117 60 113 62 C119 53 128 53 134 47 L129 44 C143 44 154 47 163 52 C170 48 181 53 190 55 C197 57 197 59 200 60 C192 57 185 60 182 65 C177 73 170 75 162 77 Q155 79 147 78 Z','M115 61 C119 54 128 55 134 47 L129 44 C142 43 155 47 164 52 Q175 49 188 54 Q196 56 200 60 M118 61 C127 77 138 74 149 76 C163 76 177 76 184 64 Q190 58 201 61','M120 61 C126 64 127 68 134 71 C141 75 150 75 160 75 Q140 79 128 73 Q123 71 120 61 Z'),
 leaf('center-high-right',[166,112],[217,84],21,3,'M158 111 C150 106 148 96 154 89 C159 81 174 79 187 78 C200 79 211 82 221 86 C214 85 211 91 205 98 C199 105 190 105 181 104 C171 108 165 109 158 111 Z','M153 92 Q160 80 186 78 Q208 80 220 86 M169 107 Q191 103 199 101 Q207 93 214 89'),
 leaf('left-fold',[118,119],[71,124],30,1,'M113 119 C103 121 96 122 86 120 C80 118 74 119 71 123 C70 118 76 110 81 104 C91 95 107 90 122 89 C133 89 145 97 143 107 C141 116 137 119 124 119 Z','M72 121 C75 112 79 108 84 103 C97 91 111 89 121 89 Q138 90 143 101 M73 122 C84 117 90 117 96 121 C108 125 122 119 135 119','M73 122 C77 117 86 116 93 119 C103 122 114 122 121 119 Q116 124 102 124 C90 124 83 119 73 122 Z'),
 leaf('down-left-sweep',[79,132],[19,145],25,2,'M79 132 C74 136 70 140 64 142 C51 147 38 143 29 144 L20 147 C23 139 30 127 43 121 C56 113 66 111 75 115 Q81 119 82 126 L83 132 Z','M20 146 C28 132 33 125 43 121 Q64 109 76 116 M20 146 C34 142 47 146 59 142 Q72 139 80 131','M22 145 C40 141 49 140 61 136 C68 133 72 128 77 127 C72 136 56 144 40 144 Q29 143 22 145 Z'),
 leaf('light-arch',[190,133],[227,150],18,1,'M185 129 C184 122 176 119 171 122 C181 114 193 107 206 110 C221 115 228 129 229 146 L227 150 C223 139 212 133 201 131 Q191 132 185 129 Z','M174 121 C185 113 197 107 207 111 C224 117 228 133 228 147'),
 leaf('right-facing-fold',[238,148],[287,177],23,3,'M234 151 C228 146 228 140 235 135 C247 126 262 132 271 140 C282 148 293 160 291 178 Q285 170 277 167 C266 163 253 164 246 160 Z','M232 138 C240 129 254 128 267 138 C279 146 291 159 290 176'),
 leaf('front-left-heart',[107,137],[77,175],22,1,'M105 142 C99 138 91 135 83 140 C70 148 69 163 76 175 C81 167 87 163 99 161 C114 158 126 148 122 140 Q118 132 112 138 L107 142 Z','M77 175 C70 164 71 151 81 141 Q94 134 105 141 M78 175 Q82 165 98 161 Q117 155 123 143','M76 175 C79 161 85 155 101 149 C91 159 82 166 78 176 Z'),
 leaf('front-mid-heart',[148,119],[164,153],25,2,'M148 116 C142 112 135 115 130 122 C122 131 124 139 134 142 C141 145 153 141 164 152 C164 143 170 139 174 133 C183 121 176 113 165 111 C159 109 153 112 148 116 Z','M126 129 C125 140 135 144 149 143 Q158 143 164 151 M161 112 C169 111 175 115 177 121 C178 132 167 136 164 152','M131 137 C142 140 154 138 163 147 L164 152 Q155 144 144 144 Q135 144 131 137 Z'),
 leaf('low-front-ruffle',[190,144],[214,184],29,4,'M187 145 C178 139 169 147 170 156 C170 164 178 172 186 176 C197 180 205 177 212 186 C218 178 225 169 226 158 C227 147 218 139 207 140 Q196 138 187 145 Z','M171 151 C173 144 180 141 188 145 M216 143 C225 148 227 156 223 167 Q220 178 213 185','M220 152 C226 157 221 168 214 182 Q214 171 220 152 Z'),
]);
const root=[149,176],colors=[
 ['#22371a','#405b29','#708d47','#b6c47b','#597842'],
 ['#273c19','#4b6727','#97a653','#e5e6ae','#687c33'],
 ['#304418','#678329','#a9b960','#eeeeae','#7c973a'],
 ['#153a2d','#315842','#648a68','#c6d6a4','#527d58'],
 ['#1e4125','#446637','#8a9f54','#d0d69b','#5f8248'],
];
// Warm highlights are mapped to the illuminated fold on each reference
// blade rather than applied uniformly to all veins.
const illumination={
 'standing-left':[[81,67,22,9,.68,.66],[97,75,14,7,.44,.34]],
 'cup-top':[[139,57,18,9,1.04,.62],[164,67,24,5,-.26,.53]],
 'center-high-right':[[174,89,17,8,-.47,.61],[188,91,10,6,-.35,.44]],
 'left-fold':[[103,101,20,8,-.29,.72],[127,108,11,6,.52,.6]],
 'down-left-sweep':[[48,129,23,7,-.61,.76],[43,138,15,5,-.27,.49]],
 'light-arch':[[202,119,15,7,.49,.8],[217,132,7,11,-.5,.5]],
 'front-left-heart':[[93,151,16,8,-.65,.7],[80,162,6,10,.34,.45]],
 'front-mid-heart':[[150,132,18,9,.30,.63],[164,142,9,7,-.76,.54]],
 'low-front-ruffle':[[194,157,12,7,.88,.71],[207,166,7,13,-.38,.52]],
 'outer-right':[[253,109,18,7,.32,.54],[270,119,18,5,.52,.4]],
 'right-facing-fold':[[251,144,17,8,.25,.47],[271,154,13,7,.66,.39]],
};
function gloss(g,name){
 for(const [x,y,r,s,angle,a] of illumination[name]??[]){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(r,s);
  const tint=g.createRadialGradient(-.18,-.13,.03,0,0,1);
  tint.addColorStop(0,'rgba(251,240,166,'+a*.74+')');
  tint.addColorStop(.39,'rgba(235,231,146,'+a*.42+')');
  tint.addColorStop(.8,'rgba(222,223,137,'+a*.11+')');
  tint.addColorStop(1,'rgba(211,222,138,0)');
  g.globalAlpha=1;g.fillStyle=tint;g.fillRect(-1,-1,2,2);g.restore();
 }
}
const stable=(v)=>Math.max(0,Math.min(1,v));
export function hostaJoint(ms,i){
 const [x,y]=hostaBlades[i].pivot,field=.37*woodyResponse(ms,155+i%4*36)+.73*localBend(ms,409+i*29,90+i%6*20);
 const angle=.035*field+.022*localBend(ms,608+i*13,130+i%4*29);
 return {x:x+field*1.75,y:y+localBend(ms,123+i*43,192)*1.05,angle};
}
// Rebuild pigment on the drawn face using averages, not a clipped bitmap.
// A coarse 3px swatch lattice cannot carry a contour, edge or original leaf
// texture. Outlines, lips and young veins are painted by the paths above.
function pigmentedFace(buffer,pixels,mask,g,d,path){
 const step=3,W=310,H=209,c=buffer(Math.ceil(W/step)+1,Math.ceil(H/step)+1);
 const p=c.getContext('2d'),result=p.createImageData(c.width,c.height);
 const rgb=result.data;
 for(let row=0;row<c.height;row++)for(let col=0;col<c.width;col++){
  const x=Math.min(W-1,col*step),y=Math.min(H-1,row*step),n=(row*c.width+col)*4;
  let w=0,r=0,green=0,b=0;
  for(let py=Math.max(0,y-2);py<=Math.min(H-1,y+2);py++)for(let px=Math.max(0,x-2);px<=Math.min(W-1,x+2);px++){
   const k=(py*W+px)*4,a=mask[k+3]/255;
   if(a<.17)continue;
   const v=a*(5-Math.abs(px-x)-Math.abs(py-y));
   w+=v;r+=pixels[k]*v;green+=pixels[k+1]*v;b+=pixels[k+2]*v;
  }
  if(w){
   // Colour is synthesized from the local group and underlying paint; the
   // high-frequency detail comes from the separately drawn brush marks.
   rgb[n]=r/w;rgb[n+1]=green/w;rgb[n+2]=b/w;rgb[n+3]=255;
  }
 }
 p.putImageData(result,0,0);
 g.save();g.clip(path);g.globalAlpha=.88;g.imageSmoothingEnabled=true;
 g.drawImage(c,-step/2,-step/2,c.width*step,c.height*step);g.restore();
}
function leafStamp(makeCanvas,d,i,referenceColors){
 const q=2,c=makeCanvas(310*q,209*q),g=c.getContext('2d');g.scale(q,q);
 const [x,y]=d.pivot,[tx,ty]=d.tip,dx=tx-x,dy=ty-y,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,w=d.w,pal=colors[d.col];
 const p=new Path2D(d.path), center=g.createLinearGradient(x,y,tx,ty);
 center.addColorStop(0,pal[0]);center.addColorStop(.25,pal[1]);center.addColorStop(.56,pal[2]);center.addColorStop(.8,pal[2]);center.addColorStop(1,pal[4]);g.fillStyle=center;g.fill(p);
 g.save();g.clip(p);
 const convex=g.createLinearGradient(x-nx*w,y-ny*w,x+nx*w,y+ny*w);
 convex.addColorStop(0,'rgba(226,225,163,.27)');convex.addColorStop(.32,'rgba(232,229,151,.03)');convex.addColorStop(.46,'rgba(17,30,12,0)');convex.addColorStop(.63,'rgba(21,37,17,.39)');convex.addColorStop(1,'rgba(20,37,21,.57)');g.fillStyle=convex;g.fillRect(10,37,293,159);
 const light=g.createRadialGradient((x+tx)*.5-4,(y+ty)*.5-8,1,(x+tx)*.5-2,(y+ty)*.5-3,L*.68);
 light.addColorStop(0,'rgba(252,231,142,.35)');light.addColorStop(.57,'rgba(232,227,142,.04)');light.addColorStop(1,'rgba(245,225,151,0)');g.fillStyle=light;g.fillRect(5,41,297,160);
 const swatchMask=makeCanvas(310,209),maskCtx=swatchMask.getContext('2d',{willReadFrequently:true});
 maskCtx.fill(p);
 pigmentedFace(makeCanvas,referenceColors,maskCtx.getImageData(0,0,310,209).data,g,d,p);
 // The reference's ridges run along the blade rather than across it.
 for(let j=-5;j<=5;j++){
  const v=j/5,b=Math.abs(v),seed=((i*13+j*7+51)%17)*.013;
  const q1=L*(.17+seed*.42),q2=L*(.63+seed*.26),q3=L*(1-.15*b);
  const s1=w*v*.36,s2=w*v*(.85+seed),s3=w*v*.56;
  const vein=new Path2D();vein.moveTo(x,y);vein.bezierCurveTo(x+ux*q1+nx*s1,y+uy*q1+ny*s1,
   x+ux*q2+nx*s2,y+uy*q2+ny*s2,x+ux*q3+nx*s3,y+uy*q3+ny*s3);
  g.save();g.translate(.72,1.1);g.globalAlpha=.24-b*.11;g.strokeStyle=pal[0];g.lineWidth=2.45-b*.8;g.stroke(vein);g.restore();
  g.globalAlpha=(j===0?.19:.052)+seed*.31;g.strokeStyle=pal[3];g.lineWidth=j===0?1.25:1.4+seed*3;g.stroke(vein);
 }
 gloss(g,d.name);
 if(d.curl){g.globalAlpha=.55;g.fillStyle=pal[3];g.fill(new Path2D(d.curl));}
 g.restore();
 if(d.rim){
  const rim=new Path2D(d.rim);g.strokeStyle=pal[4];g.lineWidth=2.25;g.globalAlpha=.59;g.stroke(rim);
  g.strokeStyle=pal[3];g.lineWidth=1.18+(i%3)*.17;g.globalAlpha=.75;g.stroke(rim);
 }
 return {c,q};
}
const cutPath='M19 149 Q22 128 41 117 L46 111 Q42 103 37 99 L39 81 Q48 80 64 78 L58 68 Q56 63 56 55 Q63 49 89 53 L116 55 Q123 48 133 44 Q142 46 160 51 Q171 48 190 54 L201 59 Q206 68 214 69 Q238 62 259 71 Q265 76 273 87 L278 95 Q297 104 302 134 Q298 141 292 143 Q296 159 294 179 Q284 171 267 166 L245 170 Q226 179 218 179 L206 174 Q197 166 178 173 L158 165 Q141 156 128 153 Q114 151 99 161 L79 173 Q73 160 69 150 L55 155 Q46 160 32 161 L24 159 Z';
const flowerPath='M75 198 Q79 174 94 171 Q106 164 122 162 Q132 157 142 151 L152 154 Q159 156 167 164 Q180 168 186 164 L199 170 Q204 179 211 180 L228 185 L240 195 L247 209 H75 Z';
export function makeAuthoredHosta(source,buffer){
 const cut=new Path2D(cutPath),frontFlowers=new Path2D(flowerPath);
 const p=hostaBounds,plate=buffer(p.width,p.height),bg=plate.getContext('2d',{willReadFrequently:true});
 bg.drawImage(source,p.x,p.y,p.width,p.height,0,0,p.width,p.height);
 const stencil=buffer(p.width,p.height),sg=stencil.getContext('2d',{willReadFrequently:true});
 sg.filter='blur(2.5px)';sg.fill(cut);sg.lineWidth=8;sg.stroke(cut);sg.filter='none';sg.globalCompositeOperation='destination-out';sg.fill(frontFlowers);
 const stencilAlpha=sg.getImageData(0,0,p.width,p.height).data;
 // Fill the exposed backing with nearby grass / shaded earth. Never sample
 // within the old plant cutout. A separately traced flower foreground stays.
 const replacement=buffer(p.width,p.height),rg=replacement.getContext('2d',{willReadFrequently:true});
 rg.drawImage(source,488,287,355,175,0,0,p.width,p.height);
 const fill=rg.getImageData(0,0,p.width,p.height).data;
 const raw=bg.getImageData(0,0,p.width,p.height),data=raw.data,referenceColors=data.slice();
 for(let y=0;y<p.height;y++)for(let x=0;x<p.width;x++){
  const n=(y*p.width+x)*4,m=stencilAlpha[n+3]/255;if(!m)continue;
  const t=stable((y-78)/105),w=t*t*(3-2*t),grain=((((x*137)^(y*83))&15)-7)*.21;
  const earth=[59,53,28];
  for(let z=0;z<3;z++){
   const a=fill[n+z]*(1-w)*.94+w*(earth[z]+(fill[n+1]-97)*.22)+grain;
   data[n+z]+= (a-data[n+z])*m;
  }
 }
 bg.putImageData(raw,0,0);
 const foreground=buffer(p.width,p.height),fg=foreground.getContext('2d');fg.save();fg.clip(frontFlowers);
 fg.drawImage(source,p.x,p.y,p.width,p.height,0,0,p.width,p.height);fg.restore();
 const frame=buffer(p.width,p.height),g=frame.getContext('2d'),stamps=hostaBlades.map((d,i)=>leafStamp(buffer,d,i,referenceColors));
 function advance(ms,{parts=true}={}){
  g.clearRect(0,0,p.width,p.height);g.drawImage(plate,0,0);
  if(!parts)return;
  const poses=stamps.map((_,i)=>hostaJoint(ms,i));
  for(let i=0;i<poses.length;i++){
   const b=poses[i];g.strokeStyle='#2c4220';g.lineWidth=2.75;g.beginPath();g.moveTo(root[0]+(i%3-1)*10,root[1]);
   g.quadraticCurveTo((b.x+root[0])*.5+4,b.y+27,b.x,b.y);g.stroke();g.strokeStyle='#769046';g.lineWidth=1.04;g.stroke();
  }
  for(let i=0;i<poses.length;i++){
   const b=poses[i],{c,q}=stamps[i],[x,y]=hostaBlades[i].pivot;
   g.save();g.translate(b.x,b.y);g.rotate(b.angle);g.translate(-x,-y);
   g.shadowColor='rgba(21,29,13,.32)';g.shadowOffsetY=1.2;g.shadowBlur=2.1;
   g.drawImage(c,0,0,c.width/q,c.height/q);g.restore();
  }
  g.drawImage(foreground,0,0);
 }
 return {advance,frame,paint(g){g.drawImage(frame,p.x,p.y);},count:stamps.length};
}
