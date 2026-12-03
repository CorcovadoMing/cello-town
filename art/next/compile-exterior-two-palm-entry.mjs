import fs from 'node:fs';
import {decodePng,encodePng} from './scene-png.mjs';
import {exteriorEntryGrips,exteriorEntryPushKeys,exteriorEntryPreparedScale as scale,exteriorEntryRoot as root} from '../../rpg/target-exterior-entry-reach.js';
const base=new URL('./source/actors/hero-exterior-entry',import.meta.url).pathname,raw=fs.readFileSync(base+'.png');
const pub=decodePng(raw),meta=JSON.parse(fs.readFileSync(base+'.json'));
const use=decodePng(fs.readFileSync(new URL('./source/actors/hero-exterior-two-palm-source.png',import.meta.url))),r=JSON.parse(fs.readFileSync(new URL('./source/actors/hero-exterior-two-palm-source.json',import.meta.url)));
const W=182,H=182,grounded=100;
const toLocal=p=>[(p.x-root.x)/scale,(p.y-root.y)/scale];
const pair=p=>exteriorEntryGrips(p).map(toLocal);
const pick=p=>p>.166?2:1;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function view(a,f,x,y,k){const [sx,sy,w,h]=f.rect;
 return x<0||y<0||x>=w||y>=h?0:a.pixels[((sy+y)*a.width+sx+x)*4+k];
}
for(let i=0;i<meta.length;i++){
 const m=meta[i],[ox,oy]=m.rect;
 const opening=exteriorEntryPushKeys[i-3]; const swap=opening!=null?pick(opening):i===2?0:i===12?2:i===13?3:null;
 if(swap==null)continue;
 const src=r[swap],p=opening!=null?pair(opening):null;
 const vectors=p?.map(([x,y],j)=>[x-src.palms[j][0],y-src.palms[j][1]])??[[0,0],[0,0]];
 if(p){m.palms=p.map(q=>q.map(v=>+v.toFixed(3)));m.palm=m.palms[0];}
 const [a,b]=p??src.palms;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const xRel=x-grounded,yRel=y-H;
  let which=(yRel-a[1])/(b[1]-a[1]);which=smooth(.2,.8,which);
  const edge=Math.min(a[0],b[0]);
  const w=smooth(edge-58,edge-2,xRel)*smooth(a[1]-55,a[1]-1,yRel)*(1-smooth(b[1]+1,b[1]+50,yRel));
  const dx=((1-which)*vectors[0][0]+which*vectors[1][0])*w, dy=((1-which)*vectors[0][1]+which*vectors[1][1])*w;
  const ix=Math.round(x-dx),iy=Math.round(y-dy),dest=((oy+y)*pub.width+ox+x)*4;
  for(let k=0;k<4;k++)pub.pixels[dest+k]=view(use,src,ix,iy,k);
 }
 if(p)console.log(i,opening,swap,p.map(([x,y])=>view(pub,m,Math.round(x)+m.foot,Math.round(y)+H,3)));
}
const output=encodePng(pub,raw,{adaptive:true});
fs.writeFileSync(base+'.png',output);
fs.writeFileSync(base+'.json',JSON.stringify(meta,null,2)+'\n');
{
 fs.writeFileSync(new URL('../../rpg/target-exterior-entry-art.js',import.meta.url),'export const heroExteriorEntry = '+JSON.stringify({source:'data:image/png;base64,'+output.toString('base64'),frames:meta})+';\n');
}
