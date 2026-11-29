import {gardenPressure,localBend} from './target-garden-breeze.js?v=096';
// Each trace is a different crown or planting group on the approved plate.
// Coordinates are from the 820×462 review view; depth is apparent screen
// stiffness, not a global shift. All source pixels are the original art.
const S=1672/820, H=941;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
export const vegetationDepth=Object.freeze({far:.39,middle:.59,near:1});
const crowns=[
 [9,23,24,13,'far'],[15,81,18,20,'middle'],
 [315,55,27,27,'middle'],[332,31,30,27,'far'],[374,19,43,31,'far'],
 [410,35,28,27,'middle'],[440,7,32,19,'far'],[472,24,31,29,'far'],
 [502,40,23,32,'middle'],[454,73,49,23,'middle'],[384,80,53,18,'middle'],
 [299,83,35,14,'middle'],[522,8,27,18,'far'],[552,7,25,14,'far'],
 [685,8,22,12,'far'],[736,8,25,21,'far'],[768,11,19,18,'middle'],
 [805,19,26,23,'far'],[810,52,15,24,'middle'],[812,89,12,18,'middle'],
];
const blades=[
 [24,289,20,12,'near'],[52,296,18,9,'near'],[75,306,16,11,'near'],
 [212,301,22,15,'middle'],[243,283,27,9,'middle'],[264,287,14,11,'middle'],
 [309,294,26,13,'middle'],[370,290,15,11,'middle'],[405,285,29,13,'middle'],
 [706,228,24,7,'middle'],[740,237,28,9,'middle'],[769,245,22,10,'middle'],
 [389,412,28,13,'near'],[415,438,26,14,'near'],[463,410,23,14,'near'],
 [530,423,24,14,'near'],[580,418,24,11,'near'],[642,396,27,10,'near'],
 [266,449,29,12,'near'],[309,451,26,10,'near'],
];
export const vegetationRegions=Object.freeze({
 horizon:[0,0,820,97],verges:[0,217,820,245],
});
// Fence, roof, walls, chimney and path have explicit ownership. The
// color gate further protects openings between crowns and grass patches.
export function vegetationKeepOut(x,y,kind){
 if(kind==='crown'){
  if(y>=98)return true;
  if(x<296&&x>26)return true; // the known foreground oak has its own rig
  if(x>=514&&x<=647&&y>Math.max(3,29-(x-514)*.24))return true;
  if(x>647&&x<804&&y>Math.max(7,(x-647)*.21))return true;
  if(x>=709&&x<=759&&y>5)return true; // chimney
  return false;
 }
 return (x>690&&y<230)||(x<115&&y<280);
}
export function depthVegetationPose(ms,id,depth){
 const lag=26+(id%7)*36;
 const common=.29*gardenPressure(ms-lag);
 const bend=localBend(ms,715+id*31,lag),turn=localBend(ms,1801+id*17,lag+63);
 const k=vegetationDepth[depth]??0;
 return {x:k*(common+1.43*bend)*2.58,y:k*(.21*common+.94*turn)*1.88,roll:k*.32*turn};
}
const foliage=(r,g,b,kind)=>kind==='crown'
 ?Math.max(smooth(-2,17,g-r)*smooth(-8,19,g-b)*smooth(23,83,g),smooth(5,29,g-r)*smooth(-25,4,g-b)*smooth(28,80,g)*.78)
 :smooth(1,24,g-r)*smooth(10,29,g-b)*smooth(50,103,g);
export function makeDepthVegetation(source,canvas){
 const groups=[['crown',crowns],['blade',blades]];
 const dirty=[],patches=[];let nextId=0,visible=false;
 for(const [kind,items] of groups){
 const specs=items.map(([X,Y,rx,ry,d])=>({X,Y,rx,ry,d,id:nextId++}));
 // Coalesce neighboring traces, but never transfer one huge empty plate.
 const widthLimit=168,heightLimit=84, cell=(x,y)=>Math.floor(x/widthLimit)+6*Math.floor(y/heightLimit);
 const cells=new Map();
 for(const f of specs){
  const group=cell(f.X,f.Y);
  if(!cells.has(group))cells.set(group,[]);
  cells.get(group).push(f);
 }
 for(const members of cells.values()){
 const u=Math.max(0,Math.floor(Math.min(...members.map(o=>o.X-o.rx)))),
       v=Math.max(0,Math.floor(Math.min(...members.map(o=>o.Y-o.ry)))),
       w=Math.min(820,Math.ceil(Math.max(...members.map(o=>o.X+o.rx))))-u,
       h=Math.min(462,Math.ceil(Math.max(...members.map(o=>o.Y+o.ry))))-v;
  // Each active pixel belongs to one traced distal tuft/crown. Work in
  // sparse runs rather than warping the entire backdrop or the fence.
  const x=Math.floor(u*S),y=Math.floor(v*S),width=Math.min(1672-x,Math.ceil(w*S)),height=Math.min(H-y,Math.ceil(h*S));
  const c=canvas(width,height),g=c.getContext('2d',{willReadFrequently:true});
  g.drawImage(source,x,y,width,height,0,0,width,height);
  const input=g.getImageData(0,0,width,height).data;
  const frame=g.createImageData(width,height),mask=new Float32Array(width*height),active=[],owner=new Uint8Array(width*height),along=new Float32Array(width*height);
  for(let j=0;j<height;j++)for(let i=0;i<width;i++){
   const X=(i+x)/S,Y=(j+y)/S,n=j*width+i,k=n*4;
   if(vegetationKeepOut(X,Y,kind))continue;
   // Overlapping transfer rectangles still have one and only one owner.
   let closest=Infinity,nearest=null;
   for(const f of specs){
    const dx=(X-f.X)/f.rx,dy=(Y-f.Y)/f.ry,q=dx*dx+dy*dy;
    if(q<closest){closest=q;nearest=f;}
   }
   if(!nearest||cell(nearest.X,nearest.Y)!==cell(members[0].X,members[0].Y))continue;
   const color=foliage(input[k],input[k+1],input[k+2],kind);if(color<.045)continue;
   let best=0,part=0,q=0;
   for(let m=0;m<members.length;m++){
    const s=members[m],dx=(X-s.X)/s.rx,dy=(Y-s.Y)/s.ry;
    const p=dx*dx+dy*dy;if(p>=1)continue;
    const score=(1-smooth(.28,1,p))*smooth(0,1,1-dy);
    if(score>best){best=score;part=m;q=clamp(.44-dy*.59,.04,1);}
   }
   const a=best*color* (kind==='crown'?1-smooth(91,98,Y):1);
   if(a<.035)continue;
   mask[n]=a;owner[n]=part;along[n]=q;active.push(n);
  }
  if(!active.length)continue;
  g.clearRect(0,0,width,height);dirty.push({x,y,width,height,depthLayer:true});patches.push({g,c,x,y,width,height,input,frame,mask,active,owner,along,specs:members,kind});
 }
 }
 function advance(ms){
  visible=ms>0;if(!visible)return;
  for(const p of patches){
   const {g,width:w,height:h,input,frame,mask,active,owner,along,specs,kind}=p;
   const poses=specs.map(s=>depthVegetationPose(ms,s.id,s.d));const out=frame.data;
   for(const n of active){
    const x=n%w,y=n/w|0,k=n*4,z=owner[n],q=along[n],t=q*q,a=mask[n],f=poses[z],stem=specs[z];
    const dx=(f.x*t+f.roll*q*(y+p.y-stem.Y*S)/Math.max(7,stem.ry*S))*a;
    const dy=(f.y*t+f.roll*q*(x+p.x-stem.X*S)/Math.max(7,stem.rx*S))*a;
    const xx=clamp(x-dx,0,w-1.001),yy=clamp(y-dy,0,h-1.001),i=xx|0,j=yy|0,u=xx-i,v=yy-j,l=j*w+i;
    // Never sample the fixed fence, roof or path into a moving silhouette.
    let red=0,green=0,blue=0,total=0;
    for(let s=0;s<4;s++){const id=l+(s&1)+(s>>1)*w;if(mask[id]<=.018)continue;
     const m=(s&1?u:1-u)*(s&2?v:1-v),k0=id*4;
     total+=m;red+=input[k0]*m;green+=input[k0+1]*m;blue+=input[k0+2]*m;
    }
    if(total<.15){out[k+3]=0;continue;}
    const light=1+f.roll*.029*t; // tiny lamina roll, not a sky-wide flicker
    out[k]=red/total*light;out[k+1]=green/total*light;out[k+2]=blue/total*light;
    out[k+3]=255*Math.min(1,a*(kind==='crown'?1.12:.94));
   }
   g.putImageData(frame,0,0);
  }
 }
 return {advance,dirty,paint(g){if(visible)for(const p of patches)g.drawImage(p.c,p.x,p.y);},count:nextId};
}
