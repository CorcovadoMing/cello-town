// The reference figures are not ground observations. In the high-resolution
// exposure field their feet and cast shadows otherwise get projected back onto
// the empty path. Keep the earlier dapple and the original ground material.
const hiddenGround=Object.freeze([
 // The instrument case, body, shoes, and the full adjacent contact shadow.
 [[569,526],[575,473],[583,452],[583,424],[593,412],[620,411],
  [633,422],[655,424],[675,442],[683,473],[681,514],[677,541],
  [700,556],[700,573],[680,579],[616,578],[588,563],[571,545]],
 // The cat's ears, body, tail and contact shadow. This is the position in
 // the source picture, not the runtime NPC's spawn or current coordinates.
 [[691,519],[701,507],[700,499],[716,502],[726,502],[733,500],
  [750,506],[757,522],[758,533],[773,547],[771,565],[739,572],
  [704,569],[693,561],[688,540]],
]);
function maskAt(px,py,poly){
 let inside=false,d=Infinity;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [ax,ay]=poly[j],[bx,by]=poly[i];
  if((ay>py)!==(by>py)&&px<(bx-ax)*(py-ay)/(by-ay)+ax)inside=!inside;
  const ux=bx-ax,uy=by-ay,dx=px-ax,dy=py-ay;
  const t=Math.max(0,Math.min(1,(dx*ux+dy*uy)/(ux*ux+uy*uy)));
  d=Math.min(d,Math.hypot(dx-t*ux,dy-t*uy));
 }
 if(inside)return 1;
 const t=Math.max(0,1-d/6);
 return t*t*(3-2*t);
}
export function excludeActorGroundTone(encoded,cols=430,rows=140){
 if(encoded.length!==cols*rows||cols!==430||rows!==140)throw Error('Invalid registered ground light map');
 const safe=Uint8Array.from(encoded,c=>c.charCodeAt(0));
 // Main and fine shadow fields still pass through the same region. Only
 // the photographic residual fades to its neutral value underneath both
 // reference figures; no terrain patch, new shadow or content is introduced.
 for(let gy=43;gy<135;gy++)for(let gx=247;gx<359;gx++){
  const x=65+2*(gx+.5),y=319+2*(gy+.5);
  const cover=Math.max(...hiddenGround.map(poly=>maskAt(x,y,poly)));
  const i=gy*cols+gx;
  safe[i]=Math.round(128+(safe[i]-128)*(1-cover));
 }
 return safe;
}
