import fs from 'node:fs';
import {decodePng,encodePng} from './scene-png.mjs';
import {exteriorEntryGrips,exteriorEntryPushKeys,exteriorEntryPreparedScale as z,exteriorEntryRoot as root} from '../../rpg/target-exterior-entry-reach.js';
const actor=name=>new URL('./source/actors/'+name,import.meta.url).pathname;
const base=actor('hero-exterior-entry'),raw=fs.readFileSync(base+'.png'),out=decodePng(raw),m=JSON.parse(fs.readFileSync(base+'.json'));
const src=actor('hero-exterior-entry-nw-pressure'),a=decodePng(fs.readFileSync(src+'.png')),n=JSON.parse(fs.readFileSync(src+'.json'));
const target=p=>exteriorEntryGrips(p).map(({x,y})=>[(x-root.x)/z,(y-root.y)/z]);
const clamp=q=>Math.max(0,Math.min(1,q)),smooth=(a,b,x)=>{const f=clamp((x-a)/(b-a));return f*f*(3-2*f);};
const stance=actor('hero-walk-remade'),hh=decodePng(fs.readFileSync(stance+'.png')),h5=JSON.parse(fs.readFileSync(stance+'.json'))[5];
function get(sheet,f,x,y,k){
 const [ox,oy,w,h]=f.rect;
 return x<0||x>=w||y<0||y>=h?0:sheet.pixels[((oy+y)*sheet.width+ox+x)*4+k];
}
for(let i=0;i<=13;i++){
 const f=m[i],[ox,oy,w,h]=f.rect,ang=exteriorEntryPushKeys[i-3],aim=ang===undefined?null:target(ang);
 const id=i===0?-1:aim?(ang<.16?1:ang<.26?5:2):i===2||i===12?4:i===13?3:0;
 const source=id===-1?hh:a,pose=id===-1?h5:n[id]; if(id===-1)f.phase='plant';
 if(aim)f.palms=aim.map(s=>s.map(x=>+x.toFixed(3)));if(aim)f.palm=f.palms[0];
 const pair=aim?f.palms:pose.palms,vectors=aim?pair.map((s,j)=>s.map((x,k)=>x-pose.palms[j][k])):[[0,0],[0,0]];
 for(let j=0;j<h;j++)for(let k=0;k<w;k++){
  const xx=k-f.foot,yy=j-h;
  let dx=0,dy=0;
  if(aim){
   const t=smooth(pair[0][1]+3,pair[1][1]-3,yy),edge=Math.max(pair[0][0],pair[1][0]),
    // Broad row-monotone body pressure field. Full cels; no wrist layer
    // or duplicate original hand under a transformed hand.
    u=(1-smooth(edge+2,edge+55,xx))*smooth(pair[0][1]-47,pair[0][1]-4,yy)*(1-smooth(pair[1][1]+3,pair[1][1]+47,yy));
   dx=(vectors[0][0]*(1-t)+vectors[1][0]*t)*u;
   dy=(vectors[0][1]*(1-t)+vectors[1][1]*t)*u;
  }
  const o=((oy+j)*out.width+ox+k)*4,x0=Math.round(xx+pose.foot-dx),y0=Math.round(yy+pose.rect[3]-dy);
  for(let c=0;c<4;c++)out.pixels[o+c]=get(source,pose,x0,y0,c);
 }
 if(aim)console.log(i,ang,f.palms.map(([x,y])=>get(out,f,Math.round(x)+f.foot,Math.round(y)+h,3)));
 if(i===0)console.log('NW opening exact source complete registered stance');
}
// The registered whole turn changes camera-facing case projection. No body
// layer, hand patch, or nonuniform image scaling is involved here.
function registerKeys(source,keys){
 const stem=actor(source),art=decodePng(fs.readFileSync(stem+'.png')),poses=JSON.parse(fs.readFileSync(stem+'.json'));
 for(const [i,k,shift=0] of keys){
  const f=m[i],[ox,oy,w,h]=f.rect,pose=poses[k],h0=pose.rect[3];
  let lo=Infinity,hi=-Infinity;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const o=((oy+y)*out.width+ox+x)*4;
   for(let c=0;c<4;c++)out.pixels[o+c]=get(art,pose,x-f.foot+pose.foot+shift,y-h+h0,c);
   if(out.pixels[o+3]>48){lo=Math.min(lo,x-f.foot);hi=Math.max(hi,x-f.foot);}
  }
  f.span=[lo,hi];
 }
}
registerKeys('hero-exterior-entry-nw-pivot',[[19,0],[18,1],[20,2]]);
registerKeys('hero-exterior-entry-nw-cross',[[21,0],[22,1],[23,2,-8],[24,3],[25,3]]);
const png=encodePng(out,raw,{adaptive:true});fs.writeFileSync(base+'.png',png);fs.writeFileSync(base+'.json',JSON.stringify(m,null,2)+'\n');
fs.writeFileSync(new URL('../../rpg/target-exterior-entry-art.js',import.meta.url),'export const heroExteriorEntry = '+JSON.stringify({source:'data:image/png;base64,'+png.toString('base64'),frames:m})+';\n');
