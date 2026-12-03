// Two independently visible, fully generated whole-body WEST contact keys.
// Normalize their leading boot before registering both palms to the oak;
// preserve original standing endpoints. No runtime arm overlay.
import fs from 'node:fs';
import {decodePng,encodePng} from './scene-png.mjs';
import {projectRoomOakPoint} from '../../rpg/target-room-door-leaf.js';
const base=new URL('./source/actors/hero-room-entry-close',import.meta.url).pathname,raw=fs.readFileSync(base+'.png');
const pub=decodePng(raw),meta=JSON.parse(fs.readFileSync(base+'.json'));
const use=decodePng(fs.readFileSync(new URL('./source/actors/hero-room-two-palm-source.png',import.meta.url))),r=JSON.parse(fs.readFileSync(new URL('./source/actors/hero-room-two-palm-source.json',import.meta.url)));
const W=182,H=182,grounded=75,scale=1.3422,root=[220,790];
const toLocal=p=>[(p.x-root[0])/scale,(p.y-root[1])/scale];
const pair=p=>[toLocal(projectRoomOakPoint(148,671,p)),toLocal(projectRoomOakPoint(161,695,p))];
const pick=p=>p>.155?3:5;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function view(a,f,x,y,k){const [sx,sy,w,h]=f.rect;
 return x<0||y<0||x>=w||y>=h?0:a.pixels[((sy+y)*a.width+sx+x)*4+k];
}
for(let i=0;i<meta.length;i++){
 const m=meta[i],[ox,oy]=m.rect;
 const swap=m.phase==='press'?pick(m.opening):i===1?1:i===2?2:i===3?3:i===25?5:i===26?6:i===27?1:null;
 if(swap==null)continue;
 const src=r[swap],p=m.phase==='press'?pair(m.opening):null;
 const vectors=p?.map(([x,y],j)=>[x-src.palms[j][0],y-src.palms[j][1]])??[[0,0],[0,0]];
 if(p){m.palms=p.map(q=>q.map(v=>+v.toFixed(2)));m.palm=m.palms[0];}
 const [a,b]=p??src.palms;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const xRel=x-grounded,yRel=y-H;
  const a0=Math.max(0,1-Math.hypot((xRel-a[0])/27,(yRel-a[1])/27));
  const b0=Math.max(0,1-Math.hypot((xRel-b[0])/27,(yRel-b[1])/27));
  let which=(yRel-a[1])/(b[1]-a[1]);which=smooth(.22,.78,which);
  const w=Math.min(1,2.5*Math.max(a0,b0)), dx=((1-which)*vectors[0][0]+which*vectors[1][0])*w, dy=((1-which)*vectors[0][1]+which*vectors[1][1])*w;
  const ix=Math.round(x-dx),iy=Math.round(y-dy),dest=((oy+y)*pub.width+ox+x)*4;
  for(let k=0;k<4;k++)pub.pixels[dest+k]=view(use,src,ix,iy,k);
 }
 if(p)console.log(i,m.opening,swap,p.map(([x,y])=>view(pub,m,Math.round(x)+m.foot,Math.round(y)+H,3)));
}
const output=encodePng(pub,raw,{adaptive:true});
fs.writeFileSync(base+'.png',output);
fs.writeFileSync(base+'.json',JSON.stringify(meta,null,2)+'\n');
{
 fs.writeFileSync(new URL('../../rpg/target-room-entry-close-art.js',import.meta.url),'export const heroRoomEntryClose = '+JSON.stringify({source:'data:image/png;base64,'+output.toString('base64'),frames:meta})+';\n');
}
