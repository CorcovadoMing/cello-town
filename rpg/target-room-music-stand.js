import {makeProjectedRoomParts} from './target-room-chair.js?v=282-projected-members';

// The raised page board, shaft and splayed feet have distinct floor
// projections. None of the openings between them is solid wood.
const source=[
 ['angled page board',646,[[26,107],[32,103],[61,47],[65,43],[103,45],[106,43],[119,46],[125,50],[143,51],[167,53],[170,59],[147,108],[137,132],[132,133],[89,124],[30,116]]],
 ['turned upright',646,[[100,127],[116,128],[116,133],[111,135],[114,140],[111,145],[114,151],[111,160],[110,191],[116,194],[117,201],[115,207],[112,211],[113,218],[117,225],[117,232],[98,233],[99,224],[98,218],[100,211],[98,204],[98,194],[101,188],[101,163],[99,159],[101,151],[99,145],[101,137]]],
 ['foot collar',646,[[98,228],[116,228],[118,238],[113,245],[99,251],[86,251],[85,244],[90,235]]],
 ['left foot',655,[[96,232],[102,235],[100,243],[92,248],[87,251],[80,259],[70,263],[67,260],[70,253],[78,248],[84,240],[89,234]]],
 ['right foot',654,[[109,232],[118,231],[126,237],[133,247],[143,248],[149,254],[146,261],[136,261],[124,254],[119,245],[112,243]]],
 ['forward foot',665,[[111,236],[117,234],[120,241],[121,251],[127,264],[131,269],[126,273],[123,270],[118,267],[115,256],[111,248]]],
];
export const roomMusicStandParts=Object.freeze(source.map(([id,depth,outline])=>Object.freeze({
 id,depth,outline:Object.freeze(outline.map(([x,y])=>Object.freeze({x:x+1195,y:y+392}))),
})));
export const makeRoomMusicStand=(plate,buffer)=>makeProjectedRoomParts(roomMusicStandParts,plate,buffer);

// Keep the existing solid support area. Its old projected triangle extended
// well onto clear rug, past the real nearest wooden heel. The floor grid's
// usual actor-radius expansion still protects the solid feet.
export function physicalMusicStandFoot(points){
 const front=roomMusicStandParts.find(p=>p.id==='forward foot').depth+3;
 const trimmed=[];
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const a=points[j],b=points[i],was=a.y<=front,inside=b.y<=front;
  if(was!==inside)trimmed.push({x:a.x+(b.x-a.x)*(front-a.y)/(b.y-a.y),y:front});
  if(inside)trimmed.push(b);
 }
 return trimmed;
}
