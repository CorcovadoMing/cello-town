import {roomDoorAssemblyArt} from './target-room-door-assembly-art.js?v=307-registered-assembly';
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
const closedRoomDoorTexture=atob(roomDoorAssemblyArt);
const addPolygon=(path,polygon)=>{
 polygon.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));path.closePath();
};
export function makeRoomClosedDoor(buffer){
 const {x,y,w,h}=closedRoomDoorBounds,canvas=buffer(w,h),g=canvas.getContext('2d');
 const width=closedRoomDoorTexture.charCodeAt(0)*256+closedRoomDoorTexture.charCodeAt(1);
 const height=closedRoomDoorTexture.charCodeAt(2)*256+closedRoomDoorTexture.charCodeAt(3);
 if(width!==134||height!==512||closedRoomDoorTexture.length!==772+width*height)throw new Error('Invalid closed room door texture');
 const wood=buffer(width,height),paint=wood.getContext('2d'),data=paint.createImageData(width,height);
 for(let i=0;i<width*height;i++){
  const k=4+3*closedRoomDoorTexture.charCodeAt(772+i),p=i*4;
  data.data[p]=closedRoomDoorTexture.charCodeAt(k);
  data.data[p+1]=closedRoomDoorTexture.charCodeAt(k+1);
  data.data[p+2]=closedRoomDoorTexture.charCodeAt(k+2);
  data.data[p+3]=255;
 }
 paint.putImageData(data,0,0);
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
