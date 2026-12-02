import {roomDoorOpenArt} from './target-room-door-open-art.js?v=309-empty-aperture';
import {roomDoorAssemblyArt} from './target-room-door-assembly-art.js?v=308-one-ring';
// Open oak leaf, independently projected from the fixed room plate.
// The walk collider is not its screen silhouette. Each vertical strip has
// the depth of its lower contact, from the near toe to its recessed hinge.
const members=[
 ['oak-and-end-grain',[[112,442],[112,405],[117,378],[122,359],[129,343],[138,329],[146,322],[155,319],[166,319],[178,322],[189,326],[197,336],[201,352],[205,383],[207,450],[208,548],[208,631],[211,694],[210,778],[204,789],[201,800],[193,812],[186,823],[177,833],[169,847],[157,862],[146,869],[121,869],[117,862],[117,824],[118,779],[116,723],[116,665],[115,614],[115,565],[114,514]]],
 ['outer-strap-and-latch',[[104,574],[106,563],[112,563],[112,553],[117,551],[126,554],[132,559],[131,568],[128,575],[128,584],[126,591],[129,601],[129,607],[124,612],[119,613],[114,607],[113,598],[112,587],[108,581]]],
 ['black-ring-pull',[[143,556],[150,553],[156,556],[158,566],[164,569],[170,573],[174,581],[174,594],[168,605],[158,611],[151,609],[145,601],[141,592],[141,580],[143,573],[141,563]]],
 ['upper-hinge',[[183,420],[193,417],[200,417],[203,411],[207,411],[211,417],[211,439],[206,444],[200,439],[190,440],[185,442],[182,436]]],
 ['lower-hinge',[[187,691],[189,682],[198,677],[204,671],[204,665],[209,662],[214,667],[215,691],[211,696],[206,694],[201,699],[194,707],[187,710],[184,704]]],
];
export const roomDoorLeafParts=Object.freeze(members.map(([id,vertices])=>Object.freeze({
 id,outline:Object.freeze(vertices.map(([x,y])=>Object.freeze({x,y}))),
})));
const toeX=146,toeY=869,hingeFall=1.38;
export const doorLeafDepthAt=x=>toeY-Math.max(0,x-toeX)*hingeFall;
export function makeRoomDoorLeaf(plate,buffer){
 const layers=roomDoorLeafParts.map(({outline})=>{
  const x=Math.min(...outline.map(p=>p.x))-1,y=Math.min(...outline.map(p=>p.y))-1;
  const w=Math.max(...outline.map(p=>p.x))-x+2,h=Math.max(...outline.map(p=>p.y))-y+2;
  const a=buffer(w,h),g=a.getContext('2d');
  g.beginPath();outline.forEach((q,i)=>i?g.lineTo(q.x-x,q.y-y):g.moveTo(q.x-x,q.y-y));g.closePath();g.clip();
  g.drawImage(plate,-x,-y);
  return {a,x,y,w,h};
 });
 return {paintOver(g,actor){
  if(actor.y>=toeY||actor.x-100>215||actor.x+100<104)return;
  const edge=toeX+(toeY-actor.y)/hingeFall;
  // Restrict foreground to physical strips nearer the camera. Each cached
  // alpha layer keeps its original wood/iron silhouette and painting.
  for(const {a,x,y,w,h} of layers){
   const use=Math.min(w,edge-x);
   if(use>0)g.drawImage(a,0,0,use,h,x,y,use,h);
  }
 }};
}


// Only the actual opening, the old swept oak silhouette, and its own
// hardware may change. The original wall, cat, plants, lamp and rug
// are intentionally not part of the cropped assembly.
export const closedRoomDoorBounds=Object.freeze({x:50,y:239,w:168,h:660});
const addPolygon=(path,polygon)=>{
 polygon.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));path.closePath();
};
function drawIndexedDoorArt(encoded,buffer,width,height){
 const bytes=atob(encoded),w=bytes.charCodeAt(0)*256+bytes.charCodeAt(1),h=bytes.charCodeAt(2)*256+bytes.charCodeAt(3);
 if(w!==width||h!==height||bytes.length!==772+w*h)throw new Error('Invalid registered room door texture');
 const canvas=buffer(w,h),g=canvas.getContext('2d'),data=g.createImageData(w,h);
 for(let i=0;i<w*h;i++){
  const k=4+3*bytes.charCodeAt(772+i),p=i*4;
  data.data[p]=bytes.charCodeAt(k);data.data[p+1]=bytes.charCodeAt(k+1);data.data[p+2]=bytes.charCodeAt(k+2);data.data[p+3]=255;
 }
 g.putImageData(data,0,0);return canvas;
}
export function makeRoomClosedDoor(buffer){
 const {x,y,w,h}=closedRoomDoorBounds,canvas=buffer(w,h),g=canvas.getContext('2d');
 const wood=drawIndexedDoorArt(roomDoorAssemblyArt,buffer,134,512);
 g.translate(-x,-y);
 const aperture=new Path2D();
 aperture.moveTo(61,892);aperture.bezierCurveTo(63,761,60,536,62,369);
 aperture.bezierCurveTo(61,314,80,265,108,248);
 aperture.bezierCurveTo(136,239,175,271,193,311);
 aperture.bezierCurveTo(208,347,208,514,211,678);
 aperture.lineTo(213,781);aperture.lineTo(61,892);aperture.closePath();
 const originalOpenLeaf=new Path2D();
 for(const {outline} of roomDoorLeafParts)addPolygon(originalOpenLeaf,outline.map(({x,y})=>[x,y]));
 // The near masonry isn't a ruler-straight edge. Cover only the few
 // notches where the old daylight reaches beyond the median aperture
 // edge, plus the exposed tip of the old swept sill.
 const apertureNotches=new Path2D();
 for(const notch of [
  [[57,374],[64,370],[65,387],[59,393]],
  [[55,544],[65,539],[66,565],[56,562]],
  [[57,629],[65,626],[65,651],[58,650]],
  [[54,734],[65,725],[66,755],[58,757]],
  [[64,885],[74,876],[89,865],[103,855],[119,850],[127,849],[117,866],[116,870],[100,873],[84,887],[70,893]],
 ])addPolygon(apertureNotches,notch);
 // The independent loaded texture contains the complete closed leaf and
 // structural shadows as one paint, never a stretched photograph of the
 // old plank or a simulated translucent strip over the threshold.
 for(const path of [aperture,originalOpenLeaf,apertureNotches]){
  g.save();g.clip(path);g.imageSmoothingQuality='high';g.drawImage(wood,x,y,w,h);g.restore();
 }
 // Erase the masked overlay over the fixture rather than redrawing it:
 // its exact source pixels, glass and light belong to the original room.
 const lamp=new Path2D();
 addPolygon(lamp,[[19,257],[42,251],[56,238],[67,224],[84,222],[98,225],[102,240],[113,252],[106,263],[101,307],[95,321],[91,329],[80,331],[74,339],[62,337],[54,333],[49,341],[41,342],[29,335],[19,334],[19,257]]);
 g.globalCompositeOperation='destination-out';g.fill(lamp);g.globalCompositeOperation='source-over';
 return ctx=>ctx.drawImage(canvas,x,y);
}

// This visual timer never changes navigation or interaction targets.
export function roomDoorInUse(now,enteredAt,distance=Infinity,reduced=false){
 return now-enteredAt<(reduced?120:390)||distance<76;
}


// Replace only the old leaf's original pixels with the newly revealed
// garden and threshold. No old leaf is ever redrawn over this base.
export function makeRoomDoorMotionArt(buffer,paintClosed){
 const open={x:99,y:314,w:120,h:568};
 const clean=buffer(open.w,open.h),c=clean.getContext('2d');
 const cleanArt=drawIndexedDoorArt(roomDoorOpenArt,buffer,108,468);
 const oldLeaf=new Path2D();
 for(const {outline} of roomDoorLeafParts)addPolygon(oldLeaf,outline.map(({x,y})=>[x,y]));
 const matte=buffer(open.w,open.h),m=matte.getContext('2d',{willReadFrequently:true});
 m.translate(-open.x,-open.y);m.fill(oldLeaf);
 const pixels=m.getImageData(0,0,open.w,open.h);
 // A faint blend only within the already-visible garden prevents a
 // vertical compositing seam, without retaining any old wood under it.
 for(let y=0;y<open.h;y++){
  const row=y*open.w;
  let left=open.w;
  for(let x=0;x<open.w;x++)if(pixels.data[(row+x)*4+3]){left=x;break;}
  if(left===open.w)continue;
  for(let x=Math.max(0,left-11);x<left;x++){
   const t=(11-left+x)/11;
   pixels.data[(row+x)*4+3]=Math.round(255*t*t*(3-2*t));
  }
  // The silhouette edge itself must not leave a second antialiased slab.
  for(let x=left;x<open.w;x++)if(pixels.data[(row+x)*4+3])pixels.data[(row+x)*4+3]=255;
 }
 m.putImageData(pixels,0,0);
 c.imageSmoothingQuality='high';c.drawImage(cleanArt,0,0,open.w,open.h);
 c.globalCompositeOperation='destination-in';c.drawImage(matte,0,0);c.globalCompositeOperation='source-over';
 const x=60,y=242,w=147,h=625,leaf=buffer(w,h),l=leaf.getContext('2d');
 l.translate(-x,-y);
 const edge=new Path2D();
 edge.moveTo(63,850);edge.bezierCurveTo(65,739,61,512,62,368);
 edge.bezierCurveTo(62,309,84,263,111,250);edge.bezierCurveTo(148,238,185,277,195,314);
 edge.bezierCurveTo(209,366,208,607,207,755);edge.lineTo(63,850);edge.closePath();
 l.save();l.clip(edge);paintClosed(l);
 // The lamp obscures part of the square texture at rest, but it isn't
 // a hole in the leaf. Extend that same wood upward behind the fixture
 // for a genuinely unbroken moving face, affecting only source alpha.
 const grain=buffer(w,h),g=grain.getContext('2d');
 g.translate(-x,-y);paintClosed(g);
 l.globalCompositeOperation='destination-over';
 l.drawImage(grain,0,116,w,86,x,y,w,168);
 l.globalCompositeOperation='source-over';l.restore();
 const hingeX=206,hingeY=755,closedRun=hingeX-x,closedDrop=96,pieces=48;
 const project=(u,opening)=>{
  const d=1-u,angle=opening*Math.PI*.50,cos=Math.cos(angle),sin=Math.sin(angle),p=1/(1-.11*d*sin);
  const foot=hingeY+d*(closedDrop*cos+66*sin)*p;
  return {x:hingeX-closedRun*d*cos*p,foot,scale:p,base:y-hingeY-d*closedDrop};
 };
 return {
  paintOpen(ctx){ctx.drawImage(clean,open.x,open.y);},
  paintLeaf(ctx,opening){
   if(opening<=0||opening>=1)return;
   const opacity=1-Math.max(0,(opening-.955)/.045),slices=w/pieces;
   ctx.save();ctx.globalAlpha=opacity;
   for(let i=0;i<pieces;i++){
    const a=project(i/pieces,opening),b=project((i+1)/pieces,opening);
    ctx.drawImage(leaf,i*slices,0,slices,h,a.x,a.foot+a.base*a.scale,Math.max(.06,b.x-a.x)+.19,h*a.scale);
   }
   ctx.restore();
  },
  blocks(actor,opening){
   if(opening<=0||opening>=1)return false;
   const foot=project(0,opening);
   const x=Math.min(hingeX,Math.max(foot.x,actor.x));
   const depth=hingeY+(hingeX-x)/(Math.max(1,hingeX-foot.x))*(foot.foot-hingeY);
   return actor.x+54>=foot.x&&actor.x-54<hingeX+4&&actor.y<depth;
  },
 };
}
export const roomDoorSwingMs=570;
const smoothDoor=x=>{const q=Math.max(0,Math.min(1,x));return q*q*(3-2*q);};
export function createRoomDoorSwing(){
 let start=0,target=0,changed=0;
 const value=(now,reduced)=>reduced?target:start+(target-start)*smoothDoor((now-changed)/roomDoorSwingMs);
 return {
  enter(now,reduced=false){start=reduced?0:1;target=0;changed=now+(reduced?0:155);},
  advance(now,wantOpen,reduced=false){
   const next=+!!wantOpen;
   if(next!==target){start=value(now,reduced);target=next;changed=now;}
   return value(now,reduced);
  },
 };
}
