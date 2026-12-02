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
