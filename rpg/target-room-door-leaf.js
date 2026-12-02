import {paintNewOakDoor,paintDoorIron} from './target-door-texture.js?v=306-redrawn-oak';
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


// Registered interior aperture. The stone arch, lantern, threshold and
// surrounding floor remain from the original plate; only the interior
// opening and its own physical leaf are replaced while shut.
export function makeRoomClosedDoor(plate,buffer){
 const left=49,top=248,right=215,bottom=899,w=right-left,h=bottom-top;
 const canvas=buffer(w,h), g=canvas.getContext('2d');
 const oak=buffer(w,h),wood=oak.getContext('2d');
 paintNewOakDoor(wood,w,h,{interior:true});
 paintDoorIron(wood,{x:88-left,y:605-top,scale:1.63,hingeX:178-left,hinges:[384-top,713-top]});
 // Recover only the exposed footprint of the old open toe. The donor
 // is the immediately adjoining untouched stone threshold below it.
 g.save();g.beginPath();
 roomDoorLeafParts[0].outline.forEach(({x,y},i)=>i?g.lineTo(x-left,y-top):g.moveTo(x-left,y-top));
 g.closePath();g.clip();g.beginPath();g.rect(100-left,809-top,115,92);g.clip();
 g.drawImage(plate,100,871,115,65,100-left,808-top,115,91);g.restore();
 const seam=new Path2D();
 seam.moveTo(60-left,892-top);seam.bezierCurveTo(63-left,759-top,60-left,536-top,62-left,369-top);
 seam.bezierCurveTo(61-left,313-top,80-left,265-top,109-left,251-top);
 seam.bezierCurveTo(137-left,241-top,176-left,271-top,192-left,311-top);
 seam.bezierCurveTo(208-left,347-top,208-left,515-top,211-left,677-top);
 seam.lineTo(212-left,780-top);seam.lineTo(60-left,892-top);
 seam.closePath();
 g.save();g.clip(seam);
 g.fillStyle='#392314';g.fillRect(0,0,w,h);
 // Set the door face visibly behind the wall lip. Its construction is
 // distinct from the outer arched doorway and the original pivoted leaf.
 g.save();g.translate(3,4);g.scale(.974,.988);g.clip(seam);
 g.drawImage(oak,0,0);g.restore();
 // The warm lantern strikes the left side; the deeper stone reveals a
 // narrow dark stop on the hinge side and along the threshold.
 const ambient=g.createLinearGradient(15,15,w-3,h*.42);
 ambient.addColorStop(0,'rgba(248,174,96,.18)');ambient.addColorStop(.5,'rgba(84,45,26,.04)');ambient.addColorStop(1,'rgba(21,15,13,.38)');
 g.fillStyle=ambient;g.fillRect(0,0,w,h);
 g.strokeStyle='#33231a';g.lineWidth=6.4;g.stroke(seam);
 g.strokeStyle='rgba(190,127,73,.52)';g.lineWidth=1.15;g.stroke(seam);
 g.beginPath();g.moveTo(61-left,884-top);g.lineTo(211-left,772-top);g.lineWidth=1.4;g.strokeStyle='rgba(203,148,94,.43)';g.stroke();
 g.restore();
 // The existing hanging lantern is in front of the aperture, never part
 // of its leaf. Preserve its silhouette and the warm iron/glass light.
 const lamp=[[19,257],[42,251],[56,238],[67,224],[84,222],[98,225],[102,240],[113,252],[106,263],[101,307],[95,321],[91,329],[80,331],[74,339],[62,337],[54,333],[49,341],[41,342],[29,335],[19,334],[19,257]];
 g.save();g.beginPath();lamp.forEach(([x,y],i)=>i?g.lineTo(x-left,y-top):g.moveTo(x-left,y-top));g.closePath();g.clip();g.drawImage(plate,-left,-top);g.restore();
 return ctx=>ctx.drawImage(canvas,left,top);
}

// This visual timer never changes navigation or interaction targets.
export function roomDoorInUse(now,enteredAt,distance=Infinity,reduced=false){
 return now-enteredAt<(reduced?120:390)||distance<76;
}
