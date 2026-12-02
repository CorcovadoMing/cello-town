import {makeProjectedRoomParts} from './target-room-chair.js?v=282-projected-members';

// Local to the native (745,310) desk crop. The aperture between the
// pedestals is timber behind the desk, not part of the desk or its tap target.
const model=[
 ['worktop',419,[[0,68],[27,53],[83,54],[136,52],[182,51],[259,52],[305,53],[343,52],[409,52],[427,57],[458,82],[457,95],[0,96]]],
 ['central apron',440,[[103,94],[299,95],[299,127],[219,130],[188,129],[100,126]]],
 ['left drawer pedestal',535,[[7,95],[104,95],[109,125],[105,192],[110,210],[103,228],[86,228],[80,222],[25,222],[21,229],[8,228],[8,210],[9,123]]],
 ['right drawer pedestal',535,[[299,94],[447,94],[447,120],[440,134],[439,207],[447,215],[445,224],[424,225],[415,220],[325,221],[320,227],[298,227],[296,209],[301,194]]],
 ['book stack',380,[[50,66],[54,42],[65,38],[68,34],[112,33],[123,40],[124,67],[112,72],[59,72]]],
 ['upright volumes',361,[[123,52],[123,4],[132,-1],[161,0],[168,11],[181,55],[171,59],[126,58]]],
 ['ink and quill',387,[[282,70],[283,60],[291,54],[299,36],[312,16],[322,9],[324,12],[313,36],[298,53],[306,64],[303,71]]],
 ['candlestick',374,[[329,62],[330,57],[337,49],[337,5],[334,1],[334,-5],[344,-5],[343,49],[348,57],[346,62]]],
 ['table vase',380,[[381,21],[386,16],[410,16],[426,22],[430,35],[424,49],[416,58],[388,58],[380,45],[378,31]]],
];
export const manuscriptDeskParts=Object.freeze(model.map(([id,depth,outline])=>Object.freeze({
 id,depth,outline:Object.freeze(outline.map(([x,y])=>Object.freeze({x:x+745,y:y+310}))),
})));
export function manuscriptDeskAt(x,y){
 return manuscriptDeskParts.some(({outline})=>{
  let inside=false;
  for(let i=0,j=outline.length-1;i<outline.length;j=i++){
   const a=outline[i],b=outline[j];
   if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;
  }
  return inside;
 });
}
export const makeManuscriptDesk=(plate,buffer)=>makeProjectedRoomParts(manuscriptDeskParts,plate,buffer);
