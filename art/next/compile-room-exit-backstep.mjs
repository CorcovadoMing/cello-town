import fs from 'node:fs';
import {decodePng,encodePng} from './scene-png.mjs';
import {projectExitRing,exitReachScale,gripOpenings} from '../../rpg/target-room-exit-reach.js';
import {exitPullFootRoot} from '../../rpg/target-room-exit-action.js';
// Historical 351 source experiment only. The native full redraw PNG is now
// the live source; regenerating its JS should use actor-sprites.mjs instead.
if(!process.argv.includes('--legacy-351'))
 throw Error('Historical warp compiler; run actor-sprites.mjs for the approved whole-pose atlas.');
const base=new URL('./source/actors/hero-room-exit-reach',import.meta.url).pathname,raw=fs.readFileSync(base+'.png');
const pub=decodePng(raw),meta=JSON.parse(fs.readFileSync(base+'.json'));
const use=decodePng(fs.readFileSync(new URL('./source/actors/hero-room-exit-backstep-source.png',import.meta.url))),r=JSON.parse(fs.readFileSync(new URL('./source/actors/hero-room-exit-backstep-source.json',import.meta.url)));
const W=148,H=182,R=70;
const pick=p=>p<.22?2:p<.305?3:p<.402?4:5;
function view(a,f,x,y,k){const [sx,sy,w,h]=f.rect;
 return x<0||y<0||x>=w||y>=h?0:a.pixels[((sy+y)*a.width+sx+x)*4+k];
}
for(let i=7;i<=14;i++){
 const p=gripOpenings[i-4],m=meta[i],[ox,oy]=m.rect,src=r[pick(p)];
 const world=projectExitRing(p),root=exitPullFootRoot(p),z=exitReachScale(root.y);
 const point=[(world.x-root.x)/z,(world.y-root.y)/z], [atX,atY]=src.palms[0];
 const [u,v]=point,dx=u-atX,dy=v-atY;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  // Whole-cel bend: x translation depends only on floor height and is
  // one-to-one per row. Never leave a second grip at the source position.
  const a=Math.max(0,Math.min(1,(y-(H-113))/71));
  const b=Math.max(0,Math.min(1,(x-R-u-6)/48));
  const w=(1-a*a*(3-2*a))*(1-b*b*(3-2*b));
  const xx=Math.round(x-R+src.foot-dx*w),yy=Math.round(y-dy*w),dest=((oy+y)*pub.width+ox+x)*4;
  for(let k=0;k<4;k++)pub.pixels[dest+k]=view(use,src,xx,yy,k);
 }
 m.palm=point.map(a=>+a.toFixed(2));m.toe=[-4,-1];
 console.log(i,p,root,m.palm,view(pub,m,Math.round(u)+R,Math.round(v)+H,3));
}
const output=encodePng(pub,raw,{adaptive:true});
fs.writeFileSync(base+'.png',output);
fs.writeFileSync(base+'.json',JSON.stringify(meta,null,2)+'\n');
fs.writeFileSync(new URL('../../rpg/target-room-exit-reach-art.js',import.meta.url),'export const heroRoomExitReach = '+JSON.stringify({source:'data:image/png;base64,'+output.toString('base64'),frames:meta})+';\n');
