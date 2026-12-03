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
const masterPress=5;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
function view(a,f,x,y,k){const [sx,sy,w,h]=f.rect;
 return x<0||y<0||x>=w||y>=h?0:a.pixels[((sy+y)*a.width+sx+x)*4+k];
}
// Complete rigid-head west pose. The full assembled body is one image and
// one continuous coordinate map: no head/cheek paste, no runtime face layer.
// Restore a natural arm/torso bend while keeping the head and case interior
// free of the old unconstrained inverse palm transforms.
function pressureFrame(src,source,world,opening){
 const targets=world.map(([x,y])=>[x+grounded,y+H]);
 const hands=src.palms.map(([x,y])=>[x+grounded,y+H]);
 // Stay planted as the oak gets close. Toward the final shallow angle
 // the torso stops following the palms, straightening the actual elbow
 // along its contact line instead of bringing the face to the door.
 const flex=2.7*smooth(.08,.6,opening);
 const leanX=Math.round(targets[0][0]-hands[0][0]-flex);
 const leanY=Math.round((targets[0][1]-hands[0][1])*.25);
 const global=(x,y)=>{
  const rigidity=1-smooth(107,164,y);
  return [leanX*rigidity,leanY*rigidity];
 };
 const deltas=targets.map(([x,y],n)=>{
  const [u,v]=hands[n],d=global(u,v);
  return [x-u-d[0],y-v-d[1]];
 });
 const deformation=(x,y)=>{
  const d=global(x,y),[first,second]=hands;
  // Upper eye and chin remain in the rigid material region. The raised
  // forearm is the narrow diagonal to their left; the lower sleeve flares
  // outward below the neck, tapering smoothly back into the posed shoulder.
  const maxX=first[0]+3.5+(second[0]+15-first[0]-3.5)*smooth(first[1]+4,second[1]-2,y);
  const allowed=1-smooth(maxX-1.7,maxX+3.2,x);
  const which=smooth(.17,.83,(y-first[1])/(second[1]-first[1]));
  const contact=hands.map(([px,py])=>Math.max(0,1-Math.hypot((x-px)/24,(y-py)/25)));
  const w=Math.min(1,2.2*Math.max(...contact))*allowed;
  return [d[0]+w*(deltas[0][0]*(1-which)+deltas[1][0]*which),
          d[1]+w*(deltas[0][1]*(1-which)+deltas[1][1]*which)];
 };
 const cell=Buffer.alloc(W*H*4);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  let xx=x-leanX,yy=y-leanY;
  for(let n=0;n<18;n++){const [dx,dy]=deformation(xx,yy);xx=x-dx;yy=y-dy;}
  // Preserve native pixel art. The rigid head maps to integer source texels.
  const ix=Math.round(xx),iy=Math.round(yy),o=(y*W+x)*4;
  for(let k=0;k<4;k++)cell[o+k]=view(source,src,ix,iy,k);
 }
 return cell;
}
for(const m of meta){
 if(m.phase!=='press')continue;
 const [ox,oy]=m.rect,p=pair(m.opening);
 const cel=pressureFrame(r[masterPress],use,p,m.opening);
 for(let y=0;y<H;y++)cel.copy(pub.pixels,((oy+y)*pub.width+ox)*4,y*W*4,(y+1)*W*4);
 // The contact and phase machine continue to read their approved original
 // target positions, route, timing and two-palm spacing byte-for-byte.
 const samples=m.palms.map(([x,y])=>{
  const n=((oy+H+Math.round(y))*pub.width+ox+grounded+Math.round(x))*4;
  return Array.from(pub.pixels.subarray(n,n+4));
 });
 console.log(m.opening,samples);
}
const output=encodePng(pub,raw,{adaptive:true});
fs.writeFileSync(base+'.png',output);
fs.writeFileSync(base+'.json',JSON.stringify(meta,null,2)+'\n');
{
 fs.writeFileSync(new URL('../../rpg/target-room-entry-close-art.js',import.meta.url),'export const heroRoomEntryClose = '+JSON.stringify({source:'data:image/png;base64,'+output.toString('base64'),frames:meta})+';\n');
}
