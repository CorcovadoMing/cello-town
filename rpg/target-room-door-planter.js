import {makeProjectedRoomParts} from './target-room-chair.js?v=497-planter-member';

// Foreground hydrangea at the wardrobe's corner. Foliage clusters, pot
// collar and glazed vessel keep their own boundaries and floor anchors.
const specs=[
 ['back-left-flower',694,[[281,553],[282,547],[287,545],[289,541],[296,541],[300,537],[306,538],[308,542],[313,541],[316,545],[315,552],[313,557],[309,558],[306,565],[298,568],[292,564],[287,563],[287,557]]],
 ['back-crown',697,[[310,540],[315,538],[314,533],[320,534],[324,531],[328,535],[334,532],[340,533],[344,536],[347,535],[350,542],[345,546],[346,552],[341,557],[334,558],[330,554],[324,557],[319,554],[318,548],[312,548]]],
 ['right-flower',702,[[339,566],[339,559],[344,554],[349,554],[352,549],[360,548],[364,551],[369,548],[373,551],[373,555],[378,557],[379,562],[376,569],[372,574],[376,578],[373,584],[366,589],[359,588],[354,584],[348,584],[345,580],[340,577]]],
 ['west-branch',699,[[277,583],[280,576],[284,574],[282,568],[286,564],[293,567],[301,562],[307,563],[311,569],[307,575],[300,578],[295,582],[291,586],[287,592],[282,590],[281,586]]],
 ['west-leaf',704,[[277,610],[280,598],[286,588],[295,587],[302,589],[308,598],[302,602],[296,608],[289,608],[285,614],[283,623],[280,622]]],
 ['right-stem-leaves',702,[[361,588],[368,584],[371,580],[383,578],[389,582],[389,585],[380,589],[384,595],[391,595],[395,590],[399,591],[398,596],[402,603],[401,610],[398,609],[394,603],[385,604],[382,600],[370,601],[366,598]]],
 ['right-trailing-leaf',705,[[361,600],[366,595],[374,595],[381,599],[386,603],[391,604],[395,611],[393,618],[394,627],[389,623],[387,618],[381,618],[377,614],[372,613],[369,625],[365,620],[361,615]]],
 ['forward-leaves',707,[[294,601],[300,597],[307,599],[314,604],[317,601],[322,603],[327,608],[333,603],[340,602],[345,604],[348,594],[355,594],[363,599],[366,606],[364,614],[361,620],[355,617],[351,622],[349,628],[345,631],[340,626],[337,626],[333,633],[328,637],[325,633],[323,625],[315,624],[310,622],[303,625],[298,620],[294,618]]],
 ['main-bloom',705,[[291,581],[294,574],[297,573],[298,568],[302,566],[307,568],[313,564],[318,565],[324,561],[330,562],[334,565],[339,564],[344,569],[344,576],[347,579],[346,585],[341,588],[341,595],[336,600],[330,600],[326,604],[318,602],[314,605],[309,600],[303,599],[298,596],[298,591],[293,588]]],
 ['court-ceramic',708,[[301,630],[310,628],[321,630],[331,633],[341,629],[350,627],[354,632],[351,637],[358,641],[364,649],[366,658],[365,670],[361,678],[357,683],[357,690],[352,697],[345,703],[335,706],[316,707],[306,704],[299,697],[296,687],[291,680],[288,673],[287,662],[291,652],[296,645],[300,641],[298,636]]],
];
export const roomDoorPlanterParts=Object.freeze(specs.map(([id,depth,vertices])=>Object.freeze({
 id,depth,outline:Object.freeze(vertices.map(([x,y])=>Object.freeze({x,y}))),
})));
const contains=(p,x,y)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
 const a=p[i],b=p[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)hit=!hit;
 }return hit;};
export const roomDoorPlanterAt=(x,y)=>roomDoorPlanterParts.some(p=>contains(p.outline,x,y));
export function makeRoomDoorPlanter(plate,buffer){
 const ceramicId='court-ceramic';
 const x=287,y=641,w=80,h=66,c=buffer(w,h),q=c.getContext('2d',{willReadFrequently:true});
 q.drawImage(plate,x,y,w,h,0,0,w,h);
 const a=q.getImageData(0,0,w,h).data,o=q.createImageData(w,h),z=o.data,shape=roomDoorPlanterParts.at(-1).outline;
 const crosses=Array.from({length:h},(_,j)=>{
  const Y=y+j+.5,out=[];
  for(let i=0,k=shape.length-1;i<shape.length;k=i++){
   const a=shape[i],b=shape[k];if((a.y>Y)!==(b.y>Y))out.push((b.x-a.x)*(Y-a.y)/(b.y-a.y)+a.x);
  }return out;
 });
 const within=(edges,X)=>{let hit=false;for(const edge of edges)if(X<edge)hit=!hit;return hit;};
 for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
  const k=(j*w+i)*4,X=x+i+.5,Y=y+j+.5,r=a[k],g=a[k+1],b=a[k+2];
  if(r<55||r>212||g>r*.94||g<r*.52||b>g*.98||
     !within(crosses[j],X-1.5)||!within(crosses[j],X+1.5)||!within(crosses[j],X))continue;
  const hi=Math.max(0,1-Math.abs(X-324-.2*(Y-660))/14)*Math.max(0,1-Math.abs(Y-667)/27);
  const lo=Math.max(0,1-Math.abs(X-356+.35*(Y-669))/11)*Math.max(0,1-Math.abs(Y-675)/26);
  if(hi+lo<.06)continue;
  const f=Math.max(.3,Math.min(1,(r-(a[k-4]+a[k+4])*.5)/16+.68));
  z[k]=r+(30*hi-21*lo)*f;z[k+1]=g+(23*hi-16*lo)*f;z[k+2]=b+(13*hi-10*lo)*f;z[k+3]=255;
 }
 q.putImageData(o,0,0);
 const paintSurface=g=>g.drawImage(c,x,y);
 // Bake the same glaze into the foreground ceramic member. An actor
 // behind it receives one ceramic draw, not a second transparent pass.
 const projected=makeProjectedRoomParts(roomDoorPlanterParts,plate,buffer,(g,id,l,t)=>{
  if(id===ceramicId)g.drawImage(c,x-l,y-t);
 });
 return {paintSurface,paintOver(g,actor){
  if(actor.y>=708||actor.x+100<276||actor.x-100>404)return;
  projected.paintOver(g,actor);
 }};
}
