import {makeProjectedRoomParts} from './target-room-chair.js?v=282-projected-members';

// Shape coordinates are relative to the exact window-chest crop of the
// approved fixed-angle plate. Lid, oak box, books and potted daisies are
// separately textured, not a polygon containing the neighboring floor.
const X=1357,Y=594;
const parts=[
 ['oak-body-and-bands',941,[[63,202],[68,196],[87,204],[113,212],[139,224],[169,236],[193,247],[217,260],[240,265],[266,262],[290,254],[315,254],[315,347],[62,347],[62,310],[63,273]]],
 ['lid-left-and-front-bevel',941,[[63,201],[64,194],[71,191],[83,188],[99,188],[116,183],[132,182],[147,189],[159,198],[182,208],[209,219],[237,231],[258,242],[254,251],[249,265],[245,268],[221,261],[205,253],[184,243],[163,233],[141,226],[113,214],[90,207],[76,204],[67,204]]],
 ['lid-right-oak-panel',941,[[143,186],[155,174],[173,165],[195,158],[222,155],[247,150],[271,143],[292,142],[315,138],[315,260],[270,270],[245,267],[253,254],[252,248],[236,239],[220,231],[201,221],[181,214],[163,206],[150,199]]],
 ['lower-bound-volume',840,[[132,177],[137,173],[138,169],[148,169],[162,174],[179,178],[190,183],[206,184],[229,176],[248,170],[254,164],[260,170],[260,180],[255,187],[256,194],[253,201],[246,205],[225,210],[204,215],[191,220],[184,220],[165,215],[150,207],[137,203],[131,197]]],
 ['upper-bound-volume',832,[[137,161],[140,152],[146,146],[163,141],[185,138],[208,136],[230,133],[247,130],[254,133],[260,139],[260,150],[256,157],[250,163],[230,167],[207,172],[192,176],[186,184],[180,187],[164,182],[149,177],[140,173]]],
 ['pot-and-rim',861,[[247,196],[256,190],[269,188],[288,185],[315,187],[315,255],[303,260],[290,261],[277,259],[265,250],[260,244],[253,231],[247,211]]],
 ['daisy-overhanging-left-branch',856,[[188,105],[190,100],[196,98],[200,93],[198,90],[204,86],[215,87],[221,85],[226,89],[224,92],[218,93],[219,98],[225,97],[227,94],[233,92],[237,96],[239,102],[235,106],[231,108],[236,112],[235,117],[228,115],[225,113],[223,118],[218,123],[217,129],[212,132],[207,129],[208,122],[214,115],[207,114],[202,117],[195,116],[191,121],[187,118],[191,109]]],
 ['daisy-upper-sprays',854,[[220,82],[220,77],[227,74],[229,69],[237,68],[239,66],[243,69],[245,73],[254,75],[253,69],[253,61],[248,58],[244,53],[241,53],[237,50],[238,46],[244,43],[242,37],[245,32],[250,35],[253,29],[259,27],[261,31],[258,37],[266,40],[266,44],[261,49],[260,55],[266,51],[271,51],[274,53],[274,59],[268,64],[267,69],[273,69],[279,63],[286,63],[290,57],[293,54],[291,47],[289,46],[284,41],[279,39],[279,35],[284,34],[290,40],[294,39],[296,34],[301,34],[302,38],[304,44],[310,42],[315,41],[315,80],[307,85],[302,88],[300,93],[293,96],[283,91],[278,89],[270,94],[264,99],[261,105],[254,103],[249,105],[246,99],[248,95],[242,93],[240,87],[233,84],[227,86]]],
 ['daisy-forward-leaves',874,[[217,129],[222,123],[222,119],[228,116],[236,119],[242,120],[251,117],[256,122],[263,122],[265,113],[272,111],[278,113],[279,107],[273,105],[273,100],[281,98],[284,91],[289,91],[295,95],[299,91],[305,88],[310,92],[310,96],[305,100],[306,104],[311,103],[315,102],[315,235],[306,228],[301,229],[290,232],[280,228],[278,224],[270,230],[264,236],[258,236],[252,245],[245,252],[241,251],[241,247],[245,241],[245,229],[252,219],[261,214],[270,214],[276,210],[279,198],[272,197],[264,198],[259,189],[253,186],[245,185],[239,177],[240,172],[246,165],[252,164],[254,161],[251,154],[244,154],[240,158],[233,160],[231,155],[237,148],[233,145],[227,149],[224,145],[226,139],[220,136]]],
];
export const windowChestParts=Object.freeze(parts.map(([id,depth,vertices])=>Object.freeze({
 id,depth,outline:Object.freeze(vertices.map(([x,y])=>Object.freeze({x:X+x,y:Y+y}))),
})));
const bounds=new Map(windowChestParts.map(({outline})=>[outline,[Math.min(...outline.map(p=>p.x)),Math.max(...outline.map(p=>p.x)),Math.min(...outline.map(p=>p.y)),Math.max(...outline.map(p=>p.y))]]));
function contains(p,x,y){const b=bounds.get(p);if(x<b[0]||x>b[1]||y<b[2]||y>b[3])return false;let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
 const a=p[i],b=p[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)hit=!hit;
 }return hit;}
export const windowChestAt=(x,y)=>windowChestParts.some(p=>contains(p.outline,x,y));
export function makeWindowChest(plate,buffer){
 const parts=makeProjectedRoomParts(windowChestParts,plate,buffer);
 const left=1418,top=882,w=254,h=48,c=buffer(w,h),q=c.getContext('2d',{willReadFrequently:true});
 q.drawImage(plate,left,top,w,h,0,0,w,h);
 const raw=q.getImageData(0,0,w,h),toned=q.createImageData(w,h),rgb=raw.data;
 const wood=windowChestParts[0],keep=windowChestParts.slice(1);
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
  const k=(y*w+x)*4,X=left+x+.5,Y=top+y+.5,r=rgb[k],g=rgb[k+1],b=rgb[k+2];
  if(!rgb[k+3]||r<76||r>212||g>r*.90||g<r*.58||b<g*.48||b>g*.93)continue;
  if(!contains(wood.outline,X,Y)||keep.some(p=>contains(p.outline,X,Y)))continue;
  const grain=Math.max(0,Math.min(1,(r-(rgb[k-4]+rgb[k+4])*.5)/17+.38));
  const amount=Math.max(0,1-Math.abs(Y-904-.16*(X-1530))/13)*Math.max(0,1-Math.abs(X-1551)/97)*grain;
  if(amount<.04)continue;
  toned.data[k]=r+27*amount;toned.data[k+1]=g+17*amount;toned.data[k+2]=b+9*amount;toned.data[k+3]=255;
 }
 q.putImageData(toned,0,0);
 const paintSurface=ctx=>ctx.drawImage(c,left,top);
 return {paintSurface,paintOver(ctx,actor){
  // Exact outer bounds of all projected members, including their margins.
  if(actor.y>=941||actor.x+100<1418||actor.x-100>1674)return;
  parts.paintOver(ctx,actor);paintSurface(ctx);
 }};
}
