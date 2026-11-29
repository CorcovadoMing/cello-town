// Reference stage coordinates (1672 × 941). Strong central forks are fixed;
// overlapping sprays share the gust but move from their own branch joints.
export const oakRoot=Object.freeze({x:273,y:438});
const TAU=Math.PI*2;
const layout=[
 // x, y of woody attachment, spray width, additional rotation, flip
 [204,171,136,-.32,0],[174,132,146,.13,0],[130,119,134,.03,0],[89,118,128,-.18,0],
 [236,151,151,.04,0],[255,110,174,.12,0],[188,69,151,.39,0],[165,58,140,.10,0],
 [119,57,153,.00,0],[62,76,132,-.20,0],[224,30,168,.65,0],
 [292,163,134,.24,1],[321,144,152,.36,1],[352,125,153,.35,1],
 [392,97,173,.22,1],[458,102,141,-.12,1],[500,104,118,-.38,1],
 [284,94,163,.23,1],[320,64,177,.13,1],[371,60,177,.02,1],
 [413,60,166,-.08,1],[474,52,146,-.16,1],[519,47,118,-.34,1],
 [261,38,157,-.04,1],[307,32,171,-.07,1],[371,22,167,-.07,1],
 // Lower, near-facing clusters cover the exposed offshoots without
 // becoming a straight edge. Scale gives the canopy a near/far rhythm.
 [197,198,155,-.32,0],[156,163,145,-.28,0],[111,141,118,-.43,0],
 [249,183,149,.56,0],[282,189,137,.52,1],[314,184,157,.42,1],
 [350,164,158,.32,1],[402,144,157,.20,1],[459,136,133,-.06,1]
];
const hash=(a,b)=>{const n=Math.sin(a*12.9898+b*78.233)*43758.5453;return n-Math.floor(n);};
export function oakSprayPose(ms,index){
 const time=Math.max(0,ms)/1000,jitter=hash(index,11);
 if(!(ms>0))return {angle:0,x:0,y:0};
 // Gusts arrive on the left first, then follow the branches rightward.
 const gust=Math.sin(time*1.72-index*.044)+.42*Math.sin(time*2.91+index*.027+.51);
 const flutter=Math.sin(time*(3.50+jitter*1.55)+index*.81);
 return {angle:.025*gust+.011*flutter,x:.38*gust,y:.27*flutter};
}
export function oakLeafPose(ms,index,twig){
 if(!(ms>0))return {rotation:0,scale:1};
 const phase=hash(index,twig+9)*TAU,time=ms/1000;
 const flex=Math.sin(time*(5.5+hash(index,twig+2)*4.5)+phase);
 const tremble=Math.sin(time*2.9+phase*.61);
 return {rotation:.16*flex+.07*tremble,scale:1+.065*Math.sin(time*6.1+phase)};
}
function cropRGBA(img,buffer){
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
 if(!w||!h)throw TypeError('Missing decoded oak sprite');
 const source=buffer(w,h),ctx=source.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,0,0);
 const {data}=ctx.getImageData(0,0,w,h);
 let x0=w,y0=h,x1=-1,y1=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>=104){
  x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);
 }
 source.width=source.height=1;
 if(x1<0)throw TypeError('Oak artwork has no opaque silhouette');
 const border=3;
 x0=Math.max(0,x0-border);y0=Math.max(0,y0-border);
 return {img,sx:x0,sy:y0,sw:Math.min(w,x1+1+border)-x0,sh:Math.min(h,y1+1+border)-y0};
}
const blit=(ctx,s,x,y,w,h)=>ctx.drawImage(s.img,s.sx,s.sy,s.sw,s.sh,x,y,w,h);
export function makeBatchOak({trunk,spray,leaf,buffer}){
 const wood=cropRGBA(trunk,buffer),leaves=cropRGBA(spray,buffer),tip=cropRGBA(leaf,buffer);
 const trunkWidth=344,trunkHeight=419,woodX=oakRoot.x-165,woodY=oakRoot.y-trunkHeight;
 const edge=205;
 const canopy=buffer(885,445),c=canopy.getContext('2d');
 const silhouette=buffer(canopy.width,canopy.height),g=silhouette.getContext('2d');
 const paintList=layout.map(([x,y,w,angle,flip],i)=>{
  const h=w*Math.max(.60,Math.min(1.04,leaves.sh/leaves.sw));
  const points=Array.from({length:4},(_,j)=>({
   // Leaf bases are on the moving spray; only each blade adds local flutter.
   x:-w*(.43+.39*hash(i+1,j+4)),y:-h*(.31+.39*hash(i+4,j+2)),
   angle:-.58+1.16*hash(j+23,i+4),w:17+hash(j+2,i+3)*13
  }));
  return {x,y,w,h,angle,flip,points,i};
 });
 let paintedAt=null;
 function sample(ms){
  if(ms===paintedAt)return;
  paintedAt=ms;
  c.clearRect(0,0,canopy.width,canopy.height);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  for(const b of paintList){
   const m=oakSprayPose(ms,b.i),x=b.x+edge+m.x,y=b.y+155+m.y;
   c.save();c.translate(x,y);c.scale(b.flip?-1:1,1);c.rotate(b.angle+m.angle);
   blit(c,leaves,-b.w*.98,-b.h*.97,b.w,b.h);
   for(const [j,p] of b.points.entries()){
    const k=oakLeafPose(ms,b.i,j);
    const h=p.w*Math.max(.38,Math.min(.85,tip.sh/tip.sw));
    c.save();c.translate(p.x,p.y);c.rotate(p.angle+k.rotation);c.scale(1,k.scale);
    c.globalAlpha=.91;blit(c,tip,-p.w*.08,-h*.83,p.w,h);c.restore();
   }
   c.restore();
  }
  g.clearRect(0,0,silhouette.width,silhouette.height);g.drawImage(canopy,0,0);
  g.globalCompositeOperation='source-in';g.fillStyle='#29301a';g.fillRect(0,0,silhouette.width,silhouette.height);
  g.globalCompositeOperation='source-over';
 }
 function paintTrunk(ctx){
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  blit(ctx,wood,woodX,woodY,trunkWidth,trunkHeight);ctx.restore();
 }
 return {
  paintTrunk,
  bounds:{x:0,y:0,width:680,height:438},root:oakRoot,sprayCount:paintList.length,leafCount:paintList.length*4,
  paintShadow(ctx,ms=0){
   sample(ms);
   // Affine sunlight projection uses this frame's real foliage alpha.
   // No ground texture or source shadow is dragged with it.
   ctx.save();ctx.transform(.76,.045,-.25,-.34,171,527);
   ctx.globalAlpha=.22;ctx.filter='blur(2px)';
   ctx.drawImage(silhouette,-edge,-155);ctx.restore();
   ctx.save();ctx.translate(oakRoot.x-7,oakRoot.y-5);ctx.scale(1,.18);
   const contact=ctx.createRadialGradient(0,0,0,0,0,116);
   contact.addColorStop(0,'rgba(29,34,16,.28)');contact.addColorStop(1,'rgba(29,34,16,0)');
   ctx.fillStyle=contact;ctx.fillRect(-116,-116,232,232);ctx.restore();
  },
  paint(ctx,ms=0){
   sample(ms);paintTrunk(ctx);
   ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(canopy,-edge,-155);ctx.restore();
  }
 };
}
