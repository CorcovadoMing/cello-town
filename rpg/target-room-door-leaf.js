import {projectRoomDoorOak as projectOak,roomOakDepth,roomDoorGroundCorners} from './target-room-door-ground.js';
import {makeRoomStoneSoffit} from './target-room-soffit.js?v=371-native-stone';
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
// The thin brown strip at the right of the opening was painted into
// the fixed plate, separate from the old swept leaf. Restore it with
// mortar and masonry sampled from the adjoining original stone courses.
function makeDoorStoneJoin(buffer,plate){
 const x0=117,y0=230,w=106,h=521,stone=buffer(w,h),g=stone.getContext('2d',{willReadFrequently:true});
 if(!plate)return ()=>{};
 const original=buffer(251,757),o=original.getContext('2d',{willReadFrequently:true});
 o.drawImage(plate,0,0);const src=o.getImageData(0,0,251,757).data;
 const knots=[[230,121,134,12,-5],[245,135,152,16,-9],[260,149,169,18,-14],[278,168,187,17,-11],[294,176,195,18,-8],[310,184,201,17,-7],[324,188,202,17,-4],[343,191,202,19,0],[397,191,201,19,0],[456,192,201,18,0],[525,192,201,19,0],[600,192,202,18,0],[673,192,203,18,0],[721,192,202,17,0],[750,193,202,17,0]];
 const px=g.createImageData(w,h);
 let k=0;
 for(let row=0;row<h;row++){
  const y=row+y0;if(y>knots.at(-1)[0])continue;
  while(k+1<knots.length-1&&y>knots[k+1][0])k++;
  const A=knots[k],B=knots[k+1],t=(y-A[0])/(B[0]-A[0]);
  const lerp=i=>A[i]+(B[i]-A[i])*t;
  const left=lerp(1);
  // Enclose only orphaned mounting tips baked into the old stone;
  // the new straps still move with the oak face on the left.
  const upper=Math.max(0,Math.min(1,(y-403)/8,(454-y)/8));
  const lower=Math.max(0,Math.min(1,(y-654)/8,(706-y)/8));
  // At the vertical courses the previous plate also carries a dark,
  // narrow line immediately beside the earlier restoration. Sample the
  // same stone course farther right than both old hinge marks; leave
  // the real rounded reveal on the left, and the bright stones on the right.
  const vertical=Math.max(0,Math.min(1,(y-312)/24,(751-y)/19));
  const right=lerp(2)+vertical*7+Math.max(upper,lower)*12;
  for(let col=0;col<w;col++){
   const x=col+x0;if(x<left-1||x>right+1)continue;
   const alpha=Math.min(1,(x-left+1)/2,(right+1-x)/3,(y-y0)/4,(751-y)/4);
   if(alpha<=0)continue;
   const reveal=Math.max(0,Math.min(1,(x-left)/Math.max(1,right-left)));
   const shade=.70+.29*reveal;
   // Do not clone the old dark hinge vertically, or pull a mortar
   // rail onto the face of the adjoining stone at a different height.
   const xx=Math.min(249,Math.round(x+lerp(3)+vertical*(4+3*Math.max(upper,lower)))),yy=Math.max(0,Math.round(y+lerp(4)));
   const i=(row*w+col)*4,j=(yy*251+xx)*4;
   for(let c=0;c<3;c++)px.data[i+c]=src[j+c]*shade;
   px.data[i+3]=alpha*255;
  }
 }
 g.putImageData(px,0,0);
 return ctx=>ctx.drawImage(stone,x0,y0);
}
// Projected occlusion from the shut leaf on the stone sill. The silhouette is
// a screen-space floor contact band; it never draws wood or changes collisions.
// As the leaf exposes the garden, daylight gradually reaches that same sill.
export function roomDoorSillShade(opening){
 const t=Math.max(0,Math.min(1,(opening-.002)/.175));
 return 1-t*t*(3-2*t);
}
function makeRoomDoorSillShadow(buffer){
 const x=59,y=746,w=156,h=156,shadow=buffer(w,h),g=shadow.getContext('2d'),data=g.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const X=i+x,Y=j+y,front=851-(X-62)*96/144,depth=Y-front;
  if(X<61||X>213||depth< -4||depth>49)continue;
  const cap=Math.min(1,(X-60)/4,(214-X)/6),edge=Math.min(1,(depth+4)/8);
  const fade=1-Math.max(0,(depth-19)/30);
  const k=(j*w+i)*4;
  data.data[k]=78;data.data[k+1]=52;data.data[k+2]=34;
  data.data[k+3]=Math.round(131*cap*edge*fade);
 }
 g.putImageData(data,0,0);
 return (ctx,opening)=>{const shade=roomDoorSillShade(opening);if(!shade)return;
  ctx.save();ctx.globalAlpha*=shade;ctx.drawImage(shadow,x,y);ctx.restore();
 };
}
// The near face emerges past the back wall once the orbit has carried the
// leaf more than 8 native pixels toward the room. The hinge point itself
// remains pinned, so the foreground seam contracts with a continuous angle.
export function roomDoorJambForegroundX(opening){
 const radians=opening*Math.PI*.57;
 const behind=Math.min(1,8/(146*Math.max(.00001,Math.sin(radians))));
 return projectOak(1-behind,null,opening).x;
}
export const projectRoomOakPoint=(sourceX,sourceY,opening,z=0)=>projectOak((sourceX-60)/146,sourceY,opening,z);
// The top and face aperture share the upper contour of the same cut
// board. Sampling the authored curves at startup avoids a second
// approximated crown with visible facets during the swing.
const oakCrownCurves=[
 [[62,368],[62,309],[84,263],[111,250]],
 [[111,250],[148,238],[185,277],[195,314]],
 [[195,314],[209,366],[208,607],[207,755]],
];
export function roomOakCrownHeight(x){
 for(const curve of oakCrownCurves){
  if(x>curve[3][0])continue;
  const b=(t,k)=>{const q=1-t;return q*q*q*curve[0][k]+3*q*q*t*curve[1][k]+3*q*t*t*curve[2][k]+t*t*t*curve[3][k];};
  let lo=0,hi=1;
  for(let n=0;n<18;n++){const t=(lo+hi)/2;if(b(t,0)<x)lo=t;else hi=t;}
  return b((lo+hi)/2,1);
 }
 return 755;
}
export function makeRoomDoorMotionArt(buffer,paintClosed,roomPlate,{currentView=()=>null}={}){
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
 for(const [,a,b,c] of oakCrownCurves)edge.bezierCurveTo(...a,...b,...c);
 edge.lineTo(63,850);edge.closePath();
 l.save();l.clip(edge);paintClosed(l);
 // The lamp obscures part of the square texture at rest, but it isn't
 // a hole in the leaf. Extend that same wood upward behind the fixture
 // for a genuinely unbroken moving face, affecting only source alpha.
 const grain=buffer(w,h),g=grain.getContext('2d');
 g.translate(-x,-y);paintClosed(g);
 l.globalCompositeOperation='destination-over';
 l.drawImage(grain,0,116,w,86,x,y,w,168);
 l.globalCompositeOperation='source-over';l.restore();
 // Coordinates describe one rigid arched oak slab rotating about its
 // right jamb. Width and depth use the same perspective, not an alpha fade.
 const hingeX=206,hingeY=755,closedRun=hingeX-x,closedDrop=96,thickness=roomOakDepth;
 const endU=3/closedRun, crown=Array.from({length:101},(_,i)=>{
  const u=endU+(1-endU)*i/100;
  return {u,y:roomOakCrownHeight(x+u*w)};
 });
 const edgeWood=buffer(24,512),e=edgeWood.getContext('2d'),edgePixels=e.createImageData(24,512);
 for(let j=0;j<512;j++)for(let k=0;k<24;k++){
  const wave=Math.sin(k*1.28+Math.sin(j*.029)*.50+Math.sin(j*.011+k*.21)*.67);
  const pores=(Math.sin(j*.71+k*8.9)>.94?-6:0);
  const join=12*Math.max(0,1-j/74)**2;
  const n=wave*4+pores+join+j*.013;
  const i=(j*24+k)*4;
  edgePixels.data[i]=121+n;edgePixels.data[i+1]=71+n*.67;edgePixels.data[i+2]=33+n*.39;edgePixels.data[i+3]=255;
 }
 e.putImageData(edgePixels,0,0);
 const project=(u,opening,z=0,sourceY=null)=>(currentView()?.project??projectOak)(u,sourceY,opening,z);
 const floorAt=opening=>currentView()?.floor(opening)??roomDoorGroundCorners(opening);
 const polygon=(ctx,points,paint)=>{
  ctx.beginPath();points.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fillStyle=paint;ctx.fill();
 };
 const nearFixture=new Path2D();
 addPolygon(nearFixture,[[19,257],[42,251],[56,238],[67,224],[84,222],[98,225],[102,240],[113,252],[106,263],[101,307],[95,321],[91,329],[80,331],[74,339],[62,337],[54,333],[49,341],[41,342],[29,335],[19,334]]);
 const paintOriginalJoin=makeDoorStoneJoin(buffer,roomPlate),paintSoffit=makeRoomStoneSoffit(buffer,roomPlate);
 const paintStoneJoin=ctx=>{paintOriginalJoin(ctx);paintSoffit(ctx);};
 const paintSillShadow=makeRoomDoorSillShadow(buffer);
 return {
  paintOpen(ctx){ctx.drawImage(clean,open.x,open.y);},
  paintStoneJoin,paintSillShadow,
  paintDoorFootprint(ctx,opening){
   if(opening<=0||opening>=1)return;
   const [,front,back]=floorAt(opening);
   const amount=1-roomDoorSillShade(opening);
   if(!amount)return;
   ctx.save();ctx.lineCap='round';
   for(const [width,alpha] of [[8,.065],[4,.09],[2,.18]]){
    ctx.strokeStyle='rgba(67,43,28,'+alpha*amount+')';ctx.lineWidth=width;
    ctx.beginPath();ctx.moveTo(front.x,front.y+.75);ctx.lineTo(back.x,back.y+.75);ctx.stroke();
   }
   ctx.restore();
  },
  paintLeaf(ctx,opening){
   if(opening<=0||opening>=1)return;
   // Keep the fixed right hinge behind the wall. Raster the projected
   // face by native pixel columns, without antialiased seams between
   // strips. The inverse is the same perspective as the palm projection.
   ctx.save();ctx.beginPath();ctx.rect(0,0,hingeX+1,950);ctx.clip();
   const angle=opening*Math.PI*.57,cos=Math.cos(angle),sin=Math.sin(angle);
   const left=project(0,opening).x,right=hingeX;
   if(right>left&&cos>0){
    const inverse=currentView()?x=>(x-left)/(right-left):x=>{const dx=hingeX-x;return 1-dx/(closedRun*cos+.11*sin*dx);};
    for(let x=Math.floor(left);x<right;x++){
     const from=Math.max(left,x),to=Math.min(right,x+1),u=inverse(from),v=inverse(to);
     if(to<=from||v<=u)continue;
     const p=project(inverse((from+to)*.5),opening);
     ctx.drawImage(leaf,u*w,0,(v-u)*w,h,from,p.y,to-from,h*p.scale);
    }
   }
   // Trace each contiguous front-facing piece as one topology. No
   // separately colored triangles, cracks or invented upper profile.
   const edges=crown.map(({u,y})=>[project(u,opening,0,y),project(u,opening,thickness,y)]);
   const crownLight=ctx.createLinearGradient(edges[0][1].x,edges[0][1].y,edges[40][0].x,edges[40][0].y);
   crownLight.addColorStop(0,'#87522b');crownLight.addColorStop(.45,'#9c6338');
   crownLight.addColorStop(.82,'#ab7041');crownLight.addColorStop(1,'#8e542e');
   let run=0;
   const cap=end=>{
    if(end<=run)return;
    const piece=edges.slice(run,end+1);
    polygon(ctx,[...piece.map(([a])=>a),...piece.reverse().map(([,d])=>d)],crownLight);
   };
   for(let i=0;i<edges.length-1;i++){
    const [a,d]=edges[i],[b]=edges[i+1];
    const facing=(b.x-a.x)*(d.y-a.y)-(b.y-a.y)*(d.x-a.x);
    if(facing<0)continue;
    cap(i);run=i+1;
   }
   cap(edges.length-1);
   const top=crown[0].y,bottom=755+(1-endU)*96;
   const a=project(endU,opening,0,top),b=project(endU,opening,0,bottom);
   const d=project(endU,opening,thickness,top),q=project(endU,opening,thickness,bottom);
   // This side is a separate solid section with its own longitudinal
   // wood pores. Each strip joins corresponding positions on both faces.
   // Opaque construction behind the grain strips; antialiasing cannot
   // expose hairline views of the garden through adjacent texture tiles.
   if(a.x>d.x+.024)polygon(ctx,[a,d,q,b],'#79461f');
   const light=ctx.createLinearGradient(d.x,d.y,d.x,d.y+18);
   light.addColorStop(0,'#bf8d56');light.addColorStop(1,'#8b542a');
   if(a.x>d.x+.024){
    ctx.save();ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(d.x,d.y);ctx.lineTo(q.x,q.y);ctx.lineTo(b.x,b.y);ctx.closePath();ctx.clip();
    // Exact camera x is monotonic over this section. Sample each
    // output column at its physical depth and scale it from its own
    // two vertical endpoints, rather than stretching a band at one side.
    for(let nx=Math.floor(d.x);nx<a.x;nx++){
     const mid=Math.max(d.x,Math.min(a.x,nx+.5)),delta=hingeX-mid,d0=closedRun*(1-endU);
     const z=(delta*(1-.11*d0*sin/closedRun)-d0*cos)/(sin-.11*delta*cos/closedRun);
     const f=project(endU,opening,z,top),floor=project(endU,opening,z,bottom);
     const tx=Math.max(0,Math.min(23,Math.floor((1-z/thickness)*24)));
     ctx.drawImage(edgeWood,tx,0,1,512,nx,f.y-1,1,floor.y-f.y+2);
    }
    ctx.restore();
   }
   if(a.x-d.x>.4){
    ctx.lineWidth=.72;ctx.strokeStyle=light;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    // Camera is above the sill. The base is contact, never a visible
    // down-facing wood polygon. Its floor shadow is painted separately.
   }
   ctx.restore();
   // The stone owns the same final depth at rest and throughout the
   // sweep; the moving oak may not repaint beyond the fixed jamb.
   // Only the section behind the depth of the recessed stone can be
   // occluded by that stone. Outside that physical bevel, the oak has
   // rotated in front of the arch and its near grain stays untouched.
   const bevelX=currentView()?.hingeBevel(opening)??roomDoorJambForegroundX(opening);
   ctx.save();ctx.beginPath();ctx.rect(bevelX,0,223-bevelX,950);ctx.clip();paintStoneJoin(ctx);ctx.restore();
   // The source lantern remains in front of the door in every phase.
   if(roomPlate){
    ctx.save();ctx.clip(nearFixture);ctx.drawImage(roomPlate,0,0);ctx.restore();
   }
  },
  blocks(actor,opening){
   if(opening<=0||opening>=1)return false;
   const floor=floorAt(opening);
   const xmin=Math.min(...floor.map(p=>p.x)),xmax=Math.max(...floor.map(p=>p.x));
   if(actor.x+54<xmin||actor.x-54>=xmax+4)return false;
   const x=Math.max(xmin,Math.min(xmax-.00001,actor.x));
   let depth=-Infinity;
   for(let i=0;i<4;i++){
    const a=floor[i],b=floor[(i+1)%4];
    if(x<Math.min(a.x,b.x)||x>Math.max(a.x,b.x)||a.x===b.x)continue;
    depth=Math.max(depth,a.y+(x-a.x)/(b.x-a.x)*(b.y-a.y));
   }
   return actor.y<depth;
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
  closeFrom(opening,now){start=opening;target=0;changed=now;},
  advance(now,wantOpen,reduced=false){
   const next=+!!wantOpen;
   if(next!==target){start=value(now,reduced);target=next;changed=now;}
   return value(now,reduced);
  },
 };
}
