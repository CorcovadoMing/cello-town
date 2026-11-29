import {gardenPressure,woodyResponse,localFlutter,localBend} from './target-garden-breeze.js?v=096';
import {preparePlantComposite,recomposePlantPixel} from './target-plant-composite.js?v=099';
// The original 2D painting has a local skeleton and separate leaf pieces.
// No replaced artwork, perspective changes, or detached trunk.
export const crownPatch={x:0,y:0,width:690,height:274};
export const shadePatch={x:111,y:274,width:447,height:249};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const ellipse=(x,y,cx,cy,rx,ry)=>{
 const dx=(x-cx)/rx,dy=(y-cy)/ry,d=dx*dx+dy*dy;
 return d>=1?0:1-smooth(.37,1,Math.sqrt(d));
};
const trunk=(x,y)=>1-.99*ellipse(x,y,275,355,119,153);
export function crownWeight(x,y){
 const mass=Math.max(ellipse(x,y,126,101,185,137),ellipse(x,y,244,82,184,186),ellipse(x,y,434,75,210,165),ellipse(x,y,559,77,130,123));
 // The lower fade locks the fence line and anchored boughs in the source art.
 return mass*(1-smooth(168,192,y))*smooth(0,28,x)*(1-smooth(630,687,x))
        *(1-.78*ellipse(x,y,296,164,69,150));
}
export function shadeWeight(x,y){
 // Preserve the roots and anchored trunk shadow. Only the softer dapple behind
 // the canopy shifts; the ground grain is never shifted with it.
 const lobes=Math.max(ellipse(x,y,199,345,172,69),ellipse(x,y,418,344,184,88),ellipse(x,y,416,432,174,78),ellipse(x,y,259,479,143,57));
 return lobes*trunk(x,y)*smooth(274,296,y)*(1-smooth(505,522,y))*smooth(112,137,x)*(1-smooth(532,557,x));
}
export function treeBreeze(ms){
 const bough=.77*woodyResponse(ms,30)+.72*localBend(ms,9,100);
 return {bough,tip:.52*gardenPressure(ms-40)+.25*bough+.62*localBend(ms,69,40),shade:bough};
}

// A 2D articulation graph traced on the reference. Each node holds a visible
// limb centerline, a taper, its attachment on the parent, and a bend response.
// Positions stay in source pixels: the crooked wood and all leaf colors are
// sampled from the original illustration, never drawn over it.
export const treeLimbs=[
 {name:'left-fork',parent:-1,at:0,points:[[264,250],[233,204],[214,159],[185,122],[154,109]],width:24,bend:2.3},
 {name:'crown-fork',parent:-1,at:0,points:[[278,238],[289,180],[316,126],[326,78],[326,10]],width:22,bend:2.7},
 {name:'right-fork',parent:-1,at:0,points:[[282,225],[321,186],[359,153],[408,125],[434,95]],width:22,bend:2.9},
 {name:'outer-left',parent:0,at:.58,points:[[212,158],[176,143],[121,125],[76,126],[39,145]],width:13,bend:2.1},
 {name:'upper-left',parent:0,at:.80,points:[[185,122],[173,91],[146,62],[112,44],[80,49]],width:12,bend:2.5},
 {name:'inner-left',parent:1,at:.48,points:[[313,134],[276,122],[243,93],[225,58]],width:13,bend:1.8},
 {name:'crest-left',parent:1,at:.80,points:[[326,56],[304,35],[283,20],[260,9]],width:13,bend:1.9},
 {name:'crest-right',parent:1,at:.73,points:[[326,71],[356,50],[391,25],[418,11]],width:13,bend:2.3},
 {name:'mid-right',parent:2,at:.65,points:[[377,145],[412,152],[462,138],[513,122],[561,104]],width:13,bend:2.6},
 {name:'outer-right',parent:8,at:.63,points:[[482,133],[516,136],[554,129],[597,112],[630,89]],width:10,bend:2.2},
 {name:'high-right',parent:2,at:.82,points:[[408,125],[443,96],[469,68],[501,42],[538,30]],width:13,bend:2.6},
 {name:'hanging-right',parent:8,at:.72,points:[[506,124],[527,142],[548,160],[579,174]],width:9,bend:2.3},
];
const veins=treeLimbs.map(l=>{
 let sum=0;const seg=l.points.slice(1).map(([x,y],i)=>{
  const [a,b]=l.points[i],dx=x-a,dy=y-b,len=Math.hypot(dx,dy),start=sum;sum+=len;
  return {a,b,dx,dy,len,start,minX:Math.min(a,x),maxX:Math.max(a,x),minY:Math.min(b,y),maxY:Math.max(b,y)};
 });
 return seg.map(s=>({...s,total:sum}));
});
function closestLimb(x,y,bound=Infinity){
 let best=bound*bound,along=0,index=0;
 for(let i=0;i<veins.length;i++)for(const s of veins[i]){
  if(x+bound<s.minX||x-bound>s.maxX||y+bound<s.minY||y-bound>s.maxY)continue;
  const q=clamp(((x-s.a)*s.dx+(y-s.b)*s.dy)/(s.len*s.len),0,1);
  const v=(s.start+q*s.len)/s.total;
  const dd=(x-s.a-q*s.dx)**2+(y-s.b-q*s.dy)**2;
  if(dd<best){best=dd;along=v;index=i;}
 }
 return {index,along,gap:Math.sqrt(best)};
}
const leafWindow=(x,y)=>Math.max(
 ellipse(x,y,87,117,98,86),ellipse(x,y,146,71,113,93),ellipse(x,y,217,47,99,77),
 ellipse(x,y,265,103,68,65),ellipse(x,y,320,146,57,37),ellipse(x,y,359,48,83,87),
 ellipse(x,y,439,62,100,95),ellipse(x,y,524,81,113,97),ellipse(x,y,584,144,91,56));
const phase=(i)=>((i*2.399963229728653)%6.283185307179586);
export function buildTreeArticulation(pixels,w,h){
 const green=new Float32Array(w*h),light=new Float32Array(w*h),leaves=[];
 for(let y=0;y<Math.min(192,h);y++)for(let x=0;x<w;x++){
  const n=y*w+x,k=n*4,r=pixels[k],g=pixels[k+1],b=pixels[k+2],win=leafWindow(x,y)*crownWeight(x,y);
  if(win<=.004)continue;
  // Green-to-gold true leaf pixels exclude the reddish wood and cool gaps.
  const color=smooth(7,29,g-b)*smooth(-32,-3,g-r)*smooth(44,92,g);
  green[n]=win*color;
  light[n]=(.48*r+.50*g+.02*b)*(.50+.50*color);
 }
 // Local, image-driven lamina seeds, not a background lattice. Pick the
 // brightest interior from overlapping windows and suppress shared centers.
 for(let gy=3;gy<Math.min(184,h);gy+=9)for(let gx=5;gx<w-4;gx+=10){
  let best=0,bx=0,by=0,bq=0;
  for(let y=Math.max(2,gy-4);y<=Math.min(h-3,gy+4);y++)for(let x=Math.max(2,gx-4);x<=Math.min(w-3,gx+4);x++){
   const n=y*w+x,v=green[n];if(v<.12)continue;
   const f=(light[n]+light[n-1]+light[n+1]+light[n-w]+light[n+w])/5;
   const q=(green[n-1]+green[n+1]+green[n-w]+green[n+w]+v)/5;
   const score=f*Math.sqrt(q);
   if(score>best){best=score;bx=x;by=y;bq=q;}
  }
  if(best<43||leaves.some(l=>Math.abs(l.y-by)<7&&((l.x-bx)**2+(l.y-by)**2)<45))continue;
  const socket=closestLimb(bx,by),limb=treeLimbs[socket.index],start=limb.points[0];
  const ax=bx-start[0],ay=by-start[1],angle=Math.atan2(ay,ax)+.72*Math.sin(phase(leaves.length+2));
  const ux=Math.cos(angle),uy=Math.sin(angle),long=6+5*Math.min(1,bq+.25),wide=3+3*bq;
  leaves.push({x:bx,y:by,ux,uy,long,wide,stemX:bx-ux*long*.63,stemY:by-uy*long*.63,
   branch:socket.index,bond:Math.min(1,socket.along+.13),phase:phase(leaves.length+7)});
 }
 const parts=new Int16Array(w*h);parts.fill(-1);
 const bond=new Float32Array(w*h),strength=new Float32Array(w*h);
 for(let j=0;j<leaves.length;j++){
  const {x,y,ux,uy,long,wide}=leaves[j],rim=Math.ceil(long);
  for(let yy=Math.max(0,y-rim);yy<=Math.min(h-1,y+rim);yy++)for(let xx=Math.max(0,x-rim);xx<=Math.min(w-1,x+rim);xx++){
   const n=yy*w+xx;if(green[n]<.007)continue;
   const by=yy-y,bx=xx-x;
   const u=(bx*ux+by*uy)/long,v=(by*ux-bx*uy)/wide;
   const s=(1-smooth(.25,1,u*u+v*v))*green[n];
   if(s>strength[n]){strength[n]=s;parts[n]=j+treeLimbs.length;}
  }
 }
 // Sample only pixels with bark-like warm color along the traced silhouette.
 // Origin and the trunk below are stationary even when adjacent leaves flutter.
 for(let y=0;y<Math.min(199,h);y++)for(let x=15;x<Math.min(645,w-1);x++){
  const n=y*w+x,k=n*4,r=pixels[k],g=pixels[k+1],b=pixels[k+2];
  if(parts[n]>=0||r-g<5||r-b<12)continue;
  const mask=crownWeight(x,y);if(mask<.003)continue;
  const v=closestLimb(x,y,25),limb=treeLimbs[v.index];
  const width=limb.width*(1-.56*v.along),s=(1-smooth(width*.40,width,v.gap))*mask*.63*smooth(4,25,r-g);
  if(s>.008){strength[n]=s;parts[n]=v.index;bond[n]=v.along;}
 }
 const active=[];let left=w,top=h,right=-1,bottom=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const n=y*w+x;if(parts[n]<0||strength[n]<.009)continue;
  active.push(n);left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
 }
 return {leaves,parts,bond,strength,active:new Uint32Array(active),
  dirty:active.length?[left,top,right-left+1,bottom-top+1]:null};
}
export function makeTreePose(rig){
 const limbs=treeLimbs.map(()=>({x:0,y:0,dx:0,dy:0,local:0}));
 const foliage=rig.leaves.map(()=>({x:0,y:0,swivel:0}));
 const sums=new Float64Array(limbs.length),weights=new Uint16Array(limbs.length);
 function advance(ms,f){

  for(let i=0;i<limbs.length;i++){
   const l=treeLimbs[i],o=limbs[i],parent=limbs[l.parent],q=l.at;
   o.x=parent?parent.x+parent.dx*q*q:0;o.y=parent?parent.y+parent.dy*q*q:0;
   const lag=40+(i%5)*37,pos=woodyResponse(ms,lag),compliance=.72+(i%4)*.08;
   const flex=localBend(ms,91+i*17,lag), lift=localBend(ms,195+i*23,lag+60);
   const b=(.45*f.bough+.16*pos+.84*flex)*compliance;
   o.dx=l.bend*b*2.72;
   o.dy=l.bend*(lift*1.04+(i%3-1)*b*.32+.15*(pos-woodyResponse(ms,lag+230)));
   sums[i]=0;weights[i]=0;
  }
  for(let i=0;i<foliage.length;i++){
   const l=rig.leaves[i],o=foliage[i],body=limbs[l.branch],at=l.bond*l.bond;
   const lag=15+(i%13)*14, flick=localFlutter(ms,i*11+19,lag),twist=localFlutter(ms,i*13+277,lag+75);
   const curl=localBend(ms,111+i*23,lag);
   o.x=body.x+body.dx*at+1.74*flick+1.40*curl;
   o.y=body.y+body.dy*at+1.37*twist+1.12*localBend(ms,410+i*17,lag+21);
   o.swivel=.19*twist+.09*curl;
   sums[l.branch]+=flick;weights[l.branch]++;
  }
 }
 return {limbs,foliage,sums,weights,advance};
}

export function makeTreeWind(source,createCanvas){
 function read(patch,weight){
  const {x,y,width:w,height:h}=patch,c=createCanvas(w,h),g=c.getContext('2d',{willReadFrequently:true});
  g.drawImage(source,x,y,w,h,0,0,w,h);
  const frame=g.getImageData(0,0,w,h),fresh=g.createImageData(w,h);
  fresh.data.set(frame.data);
  if(!weight)return {patch,c,g,a:frame.data,o:fresh};
  const mask=new Float32Array(w*h),active=[];
  let left=w,top=h,right=-1,bottom=-1;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const n=j*w+i,v=weight(x+i,y+j);
   if(v>.001){
    mask[n]=v;active.push(n);
    left=Math.min(left,i);right=Math.max(right,i);top=Math.min(top,j);bottom=Math.max(bottom,j);
   }
  }
  // drawImage seeded the static pixels. Every painted animation sample can
  // change only where this fixed mask is nonzero; everything else stays put.
  const dirty=active.length?[left,top,right-left+1,bottom-top+1]:null;
  return {patch,c,g,a:frame.data,o:fresh,mask,active:new Uint32Array(active),dirty};
 }
 const leaf=read(crownPatch),shadow=read(shadePatch,shadeWeight);
 const {width:lw,height:lh}=crownPatch;
 const rig=buildTreeArticulation(leaf.a,lw,lh),pose=makeTreePose(rig);
 const crownSilhouette=new Float32Array(lw*lh);
 for(const n of rig.active)if(rig.strength[n]>.10)crownSilhouette[n]=1;
 const crownComposite=preparePlantComposite(leaf.a,lw,lh,crownSilhouette,{radius:10,cap:12});
 leaf.dirty=rig.dirty;
 // Build a smoothed luma-only lighting signal once. Source RGB stays in their
 // exact pixels; no leaf/grass texture moves in the shadow patch.
 const {width:sw,height:sh}=shadePatch,input=shadow.a,lum=new Float32Array(sw*sh),temp=new Float32Array(sw*sh);
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){
  let b=0;for(let dx=-4;dx<=4;dx++){
   const k=4*(y*sw+clamp(x+dx,0,sw-1));b+=input[k]*.2126+input[k+1]*.7152+input[k+2]*.0722;
  }temp[y*sw+x]=b/9;
 }
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){
  let b=0;for(let dy=-4;dy<=4;dy++)b+=temp[clamp(y+dy,0,sh-1)*sw+x];
  lum[y*sw+x]=b/9;
 }
 function mix(data,w,h,x,y,offset,stride){
  x=clamp(x,0,w-1);y=clamp(y,0,h-1);
  const i=x|0,j=y|0, i1=Math.min(i+1,w-1),j1=Math.min(j+1,h-1);
  const fx=x-i,fy=y-j;
  const p=(j*w+i)*stride+offset,p1=(j*w+i1)*stride+offset,p2=(j1*w+i)*stride+offset,p3=(j1*w+i1)*stride+offset;
  return (data[p]+(data[p1]-data[p])*fx)*(1-fy)+(data[p2]+(data[p3]-data[p2])*fx)*fy;
 }
 // Four local penumbrae on the ground follow the adjacent part of the
 // branch graph. Interpolation retains the underlying grass pixels.
 const sxWeight=new Float32Array(sw*sh),syWeight=new Float32Array(sw*sh);
 for(const n of shadow.active){
  const x=n%sw+shadePatch.x,y=(n/sw|0)+shadePatch.y;
  sxWeight[n]=smooth(192,444,x);syWeight[n]=smooth(335,469,y);
 }
 const shadeLimbs=[3,9,4,11], shadeDx=new Float64Array(4),shadeDy=new Float64Array(4);
 function advance(ms){
  const f=treeBreeze(ms);
  pose.advance(ms,f);
  for(const n of crownComposite.active){
   const i=crownComposite.nearest[n],x=i%lw,y=i/lw|0,m=rig.strength[i],part=rig.parts[i];
   const targetX=n%lw,targetY=n/lw|0,k=n*4;
   // The projected leaf never repaints the fence or attached lower trunk.
   if(!crownSilhouette[n]&&crownWeight(targetX,targetY)<.004)continue;
   let dx,dy;
   if(part<treeLimbs.length){
    const b=pose.limbs[part],u=rig.bond[i]*rig.bond[i];
    dx=b.x+b.dx*u;dy=b.y+b.dy*u;
   }else{
    const i=part-treeLimbs.length,l=rig.leaves[i],b=pose.foliage[i];
    dx=b.x-(y-l.stemY)*b.swivel;dy=b.y+(x-l.stemX)*b.swivel;
   }
   recomposePlantPixel(crownComposite,n,dx*m,dy*m,leaf.o.data,k);
   if(!leaf.o.data[k+3]){leaf.o.data[k]=leaf.a[k];leaf.o.data[k+1]=leaf.a[k+1];leaf.o.data[k+2]=leaf.a[k+2];leaf.o.data[k+3]=255;}
  }
  for(let i=0;i<4;i++){
   const limb=shadeLimbs[i],b=pose.limbs[limb];
   const flutter=pose.sums[limb]/Math.max(1,pose.weights[limb]);
   shadeDx[i]=2.55*(b.x+b.dx)+.44*flutter;
   shadeDy[i]=2.12*(b.y+b.dy)+.23*flutter;
  }
  for(const n of shadow.active){
   const x=n%sw,y=(n/sw)|0,m=shadow.mask[n],u=sxWeight[n],v=syWeight[n];
   const dx=m*((shadeDx[0]+(shadeDx[1]-shadeDx[0])*u)*(1-v)+(shadeDx[2]+(shadeDx[3]-shadeDx[2])*u)*v);
   const dy=m*((shadeDy[0]+(shadeDy[1]-shadeDy[0])*u)*(1-v)+(shadeDy[2]+(shadeDy[3]-shadeDy[2])*u)*v);
   const moved=mix(lum,sw,sh,x-dx,y-dy,0,1);
   const low=1-smooth(92,156,lum[n]),newLow=1-smooth(92,156,moved),fade=smooth(0,810,ms);
   // Neutralize the baked exposure before replacing it with the shifted
   // canopy coverage. This works on luminance only: grass grain is fixed.
   const adjust=clamp((moved-lum[n])*.35+(low*.44-newLow*.37)*29*fade,-31,31)*m,k=n*4;
   const gain=1+adjust/Math.max(57,lum[n]);
   for(let c=0;c<3;c++)shadow.o.data[k+c]=input[k+c]*gain;
  }
  if(leaf.dirty){
   const [x,y,w,h]=leaf.dirty,pad=10,left=Math.max(0,x-pad),top=Math.max(0,y-pad);
   leaf.g.putImageData(leaf.o,0,0,left,top,Math.min(lw,x+w+pad)-left,Math.min(lh,y+h+pad)-top);
  }
  if(shadow.dirty)shadow.g.putImageData(shadow.o,0,0,...shadow.dirty);
  return {...f,roadCast:{
   left:[shadeDx[0]*1.45,shadeDy[0]*1.29],
   middle:[shadeDx[2]*1.87,shadeDy[2]*1.55],
   right:[shadeDx[3]*1.78,shadeDy[3]*1.44],
  }};
 }
 function paint(g){
  g.drawImage(leaf.c,crownPatch.x,crownPatch.y);
  g.drawImage(shadow.c,shadePatch.x,shadePatch.y);
 }
 return {advance,paint,partCount:{branches:treeLimbs.length,leaves:rig.leaves.length,active:rig.active.length}};
}
