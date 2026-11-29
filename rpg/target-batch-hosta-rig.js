// One independently generated blade is instanced at independently attached joints.
// Offsets are in the approved 310×209 hosta plate, back-to-front. The roots
// are fixed. Each blade has its own reach, roll, bend and phase, not a shared
// sheet transform.
const leaf=(root,tip,width,tone,phase,roll)=>({root,tip,width,tone,phase,roll});
export const batchHostaLeaves=Object.freeze([
 leaf([147,170],[66,89],49,2,.40,-.32),
 leaf([147,156],[86,59],49,0,1.5,-.18),
 leaf([149,152],[129,44],53,0,4.9,.27),
 leaf([154,154],[191,49],55,1,1.9,.15),
 leaf([158,159],[253,68],54,1,3.7,-.20),
 leaf([161,166],[287,106],65,2,5.4,.29),
 leaf([145,172],[36,121],53,2,2.3,-.22),
 leaf([143,169],[72,106],66,0,5.6,.29),
 leaf([150,165],[113,82],60,0,3.2,-.31),
 leaf([154,162],[181,86],66,1,.3,.21),
 leaf([160,166],[235,98],65,1,4.1,-.27),
 leaf([164,168],[289,141],64,2,1.4,.20),
 leaf([152,172],[142,113],49,2,.83,.18),
 leaf([159,174],[189,124],46,1,3.1,-.13),
 leaf([145,175],[48,166],62,0,6.1,.32),
 leaf([147,175],[102,184],58,1,3.9,-.25),
 leaf([154,173],[162,188],65,0,2.4,.24),
 leaf([158,174],[229,173],65,1,5.2,-.33),
]);
const tau=Math.PI*2;
export function batchHostaPose(ms,i,t){
 const p=batchHostaLeaves[i], [rx,ry]=p.root,[tx,ty]=p.tip;
 const dx=tx-rx,dy=ty-ry,len=Math.max(1,Math.hypot(dx,dy));
 const time=Number.isFinite(ms)&&ms>0?ms/1000:0, active=time>0;
 const gust=active?(Math.sin(time*1.77+(rx-144)*.023)*.70+Math.sin(time*2.86+(i*.04))*.30):0;
 const flutter=active?Math.sin(time*(3.5+(i%5)*.31)+p.phase):0;
 const cross=len*(.042*gust+.024*flutter)*t*t;
 const reach=len*(.012*gust+.009*flutter)*t*t*t;
 // A curved blade rolls at a fixed petiole. Separate foreshortening changes
 // its silhouette independently even at similar wind phases.
 const arch=p.roll*len*.31*Math.sin(Math.PI*t);
 return {x:rx+dx*t+(dx*reach-dy*(cross+arch))/len,
  y:ry+dy*t+(dy*reach+dx*(cross+arch))/len,
  sideX:-dy/len,sideY:dx/len,
  width:p.width*(1+(.12*gust+.08*flutter)*t*t)};
}
function cropLeaf(leaf,buffer){
 const w=leaf.naturalWidth||leaf.width,h=leaf.naturalHeight||leaf.height;
 if(!w||!h)throw Error('Missing hosta blade image');
 const scan=buffer(w,h),c=scan.getContext('2d',{willReadFrequently:true});
 c.drawImage(leaf,0,0);
 const pixels=c.getImageData(0,0,w,h).data;
 let minX=w,minY=h,maxX=-1,maxY=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]>96){
  minX=Math.min(x,minX);minY=Math.min(y,minY);maxX=Math.max(x,maxX);maxY=Math.max(y,maxY);
 }
 if(maxX<minX||maxY-minY<8)throw Error('No valid hosta blade alpha');
 let sx=0,n=0;
 for(let y=Math.max(minY,maxY-Math.ceil((maxY-minY)*.065));y<=maxY;y++)
  for(let x=minX;x<=maxX;x++)if(pixels[(y*w+x)*4+3]>96){sx+=x;n++;}
 const left=Math.max(0,minX-2),top=Math.max(0,minY-2);
 const sw=Math.min(w,maxX+3)-left,sh=Math.min(h,maxY+3)-top;
 const pivot=(n?sx/n:(minX+maxX)/2)-left;
 const out=buffer(104,128),g=out.getContext('2d');
 g.imageSmoothingQuality='high';g.drawImage(leaf,left,top,sw,sh,0,0,104,128);
 scan.width=1;scan.height=1;
 return {sprite:out,pivot:Math.max(.15,Math.min(.85,pivot/sw))};
}
function pigment(base,buffer,color){
 const c=buffer(base.width,base.height),g=c.getContext('2d');g.drawImage(base,0,0);
 g.globalCompositeOperation='source-atop';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
 return c;
}
function drawBlade(g,img,pivot,poses){
 const sh=img.height,sw=img.width,n=poses.length-1;
 for(let j=0;j<n;j++){
  const a=poses[j],b=poses[j+1],midWidth=(a.width+b.width)*.5;
  // Map each small horizontal texture strip between two points on the curved
  // midrib. Using exact shared boundaries avoids detached bands.
  g.save();
  g.transform(a.sideX*midWidth,a.sideY*midWidth,a.x-b.x,a.y-b.y,b.x,b.y);
  const top=sh*(1-(j+1)/n),rows=sh/n;
  g.drawImage(img,0,top,sw,rows,-pivot,0,1,1.018);
  g.restore();
 }
}
export function makeBatchHostaRig({leaf,buffer,box}){
 const {sprite,pivot}=cropLeaf(leaf,buffer);
 const leaves=[pigment(sprite,buffer,'rgba(223,193,94,.09)'),sprite,
  pigment(sprite,buffer,'rgba(18,56,35,.21)')];
 const silhouette=pigment(sprite,buffer,'#222517');
 const shade=buffer(330,112),s=shade.getContext('2d');
 const segments=8;
 return {count:batchHostaLeaves.length,paint(ctx,ms){
  const poses=batchHostaLeaves.map((_,i)=>Array.from({length:segments+1},(_,j)=>batchHostaPose(ms,i,j/segments)));
  ctx.save();ctx.translate(box.x,box.y+12*box.height/209);ctx.scale(box.width/310,box.height/209);
  ctx.imageSmoothingEnabled=true;
  // Shadow is a single composited silhouette from the same per-blade
  // positions (not a static shadow or stacked alpha darkening).
  s.clearRect(0,0,330,112);s.save();
  s.setTransform(1,.025,-.19,.25,43,1);
  for(const p of poses)drawBlade(s,silhouette,pivot,p);
  s.restore();
  ctx.save();ctx.globalAlpha=.22;ctx.drawImage(shade,0,132);ctx.restore();
  ctx.save();ctx.translate(151,170);ctx.scale(1,.26);
  const contact=ctx.createRadialGradient(0,0,1,0,0,46);
  contact.addColorStop(0,'rgba(49,41,21,.32)');contact.addColorStop(1,'rgba(49,41,21,0)');
  ctx.fillStyle=contact;ctx.beginPath();ctx.arc(0,0,46,0,tau);ctx.fill();ctx.restore();
  for(let i=0;i<poses.length;i++)drawBlade(ctx,leaves[batchHostaLeaves[i].tone],pivot,poses[i]);
  ctx.restore();
 }};
}
