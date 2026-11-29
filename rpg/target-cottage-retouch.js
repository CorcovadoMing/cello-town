// A final local edit of the approved outdoor/indoor illustrations. These two
// masks are the only areas changed: the baked-open leaf inside the arch, and
// the small upper arched window (sash plus stone surround).
export const cottageRetouch={
 opening:{x:1196,y:217,width:52,height:182,atlasX:0,atlasY:0},
 sash:{x:1194,y:69,width:123,height:111,atlasX:53,atlasY:0},
 shift:7
};
const near=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=(a,b,x)=>{const u=near((x-a)/(b-a),0,1);return u*u*(3-2*u);};
const oldLeaf=[[1199,275],[1204,258],[1213,241],[1223,229],[1235,222],[1241,226],[1246,243],[1247,267],
 [1246,311],[1245,360],[1246,381],[1235,386],[1226,390],[1213,395],[1201,397],[1198,390],[1198,310]];
const sashOutline=[[1238,76],[1253,72],[1270,76],[1286,86],[1297,102],[1304,124],[1304,159],
 [1299,174],[1211,173],[1204,163],[1204,130],[1207,108],[1218,91]];
function inside(list,x,y){
 let b=false;for(let i=0,j=list.length-1;i<list.length;j=i++){const [a,h]=list[i],[c,k]=list[j];
  if((h>y)!==(k>y)&&x<(c-a)*(y-h)/(k-h)+a)b=!b;
 }return b;
}
function distanceTo(list,x,y){
 let dist=Infinity;
 for(let i=0,j=list.length-1;i<list.length;j=i++){
  const [a,b]=list[j],[c,d]=list[i],u=c-a,v=d-b,t=near(((x-a)*u+(y-b)*v)/(u*u+v*v),0,1);
  dist=Math.min(dist,Math.hypot(x-a-u*t,y-b-v*t));
 }
 return dist;
}
export function cottageLeafMask(x,y){
 if(x<1198||x>1248||y<217||y>398||!inside(oldLeaf,x,y))return 0;
 // Leave the real left stone bevel and right book and shelf untouched.
 return ease(0,1.7,distanceTo(oldLeaf,x,y))*ease(219,227,y);
}
export function cottageSashWeight(x,y){
 if(!inside(sashOutline,x,y))return 0;
 return ease(0,12,distanceTo(sashOutline,x,y))
  // Preserve the actual tiny vine flowers at the lower left of the surround.
  * (1-ease(138,162,y)*(1-ease(1210,1237,x)));
}
function lerp(a,b,t){return a+(b-a)*t;}
export function buildCottageRetouch(outdoor,room,buffer,doorless=null){
 const atlas=buffer(176,182),out=atlas.getContext('2d');
 function read(source){
  const c=buffer(1672,941),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(source,0,0);
  return g.getImageData(0,0,1672,941).data;
 }
 const a=read(outdoor),b=read(room),cut=doorless?read(doorless):null;
 const artW=doorless?.naturalWidth||doorless?.width||0,artH=doorless?.naturalHeight||doorless?.height||0;
 // Fit the approved doorless plate into the painted architectural opening.
 // These are measured joints in the two paintings, not color guessing.
 const rows=[[218,27],[244,124],[284,231],[308,300],[347,378],[372,461],[396,551]];
 const srcScale=artH/660;
 function generatedSlice(y,across){
  let i=1;while(i<rows.length-1&&y>rows[i][0])i++;
  const l=rows[i-1],r=rows[i],q=near((y-l[0])/(r[0]-l[0]),0,1);
  const sy=lerp(l[1],r[1],q)*srcScale,j=sy|0;
  let left=0,right=artW-1;
  while(left<right&&cut[(j*1672+left)*4+3]<252)left++;
  while(right>left&&cut[(j*1672+right)*4+3]<252)right--;
  // Preserve the approved outdoor book, stand and shelves on the right.
  // The source cut's left timber and plaster are used, never its second book.
  const end=near(199*srcScale,left+2,right-3);
  return [lerp(left+3,end,near(across,0,1)),sy];
 }
 function sample(p,x,y,z){
  x=near(x,0,1670.99);y=near(y,0,939.99);
  const i=x|0,j=y|0,u=x-i,v=y-j,k=(j*1672+i)*4+z;
  return lerp(lerp(p[k],p[k+4],u),lerp(p[k+6688],p[k+6692],u),v);
 }
 for(const pair of ['opening','sash']){
  const r=cottageRetouch[pair],frame=out.createImageData(r.width,r.height),d=frame.data;
  for(let j=0;j<r.height;j++)for(let i=0;i<r.width;i++){
   const x=r.x+i,y=r.y+j,k=(j*r.width+i)*4;
   if(pair==='sash'){
    const q=cottageSashWeight(x,y);if(!q)continue;
    for(let z=0;z<3;z++)d[k+z]=sample(a,x-cottageRetouch.shift*q,y,z);
    d[k+3]=255;continue;
   }
   const m=cottageLeafMask(x,y);if(!m)continue;
   // Fit literal approved room wall/floor texture behind the old leaf.
   // Lower floor perspective pulls toward the center of the aperture.
   const across=(x-1198)/49, down=ease(338,354,y), outsideX=1249+Math.sin(y*.31)*1.35;
   const woodX=915+across*226,woodY=174+(y-219)*1.63;
   const groundX=477+across*218,groundY=574+(y-341)*4.1;
   const wallFace=ease(1198,1215,x),glow=ease(222,244,y)*(1-ease(268,322,y));
   const seam=ease(1233,1248,x);
   const threshold=ease(373,395,y);
   const source=cut?generatedSlice(y,across):null;
   for(let z=0;z<3;z++){
    const local=sample(a,outsideX,y,z);
    const farther=sample(a,1290+across*20,y,z);
    const approvedWall=sample(b,woodX,woodY,z);
    const approvedFloor=sample(b,groundX,groundY,z);
    const wallGain=[.57,.43,.33][z],shadowGain=.73+.22*wallFace;
    const newWall=(lerp(approvedWall*wallGain,[56,40,26][z],.23)+[16,11,5][z]*glow)*shadowGain;
    const nearWall=lerp(newWall,local*.92,seam*.84);
    const floorGain=.53+.23*threshold+.08*wallFace;
    const warmFloor=lerp(approvedFloor*floorGain,farther,.19+.16*threshold);
    const nearFloor=lerp(warmFloor,local,seam*.78);
    const fallback=lerp(nearWall,nearFloor,down);
    if(!source){d[k+z]=fallback;continue;}
    const slice=sample(cut,source[0],source[1],z),warm=[1.04,.99,.94][z];
    const blend=ease(1233,1247,x)*(.42+.12*down);
    // Darken naturally nearer the reveal and blend to the unmodified right
    // edge instead of a flat pasted rectangle.
    const v=slice*warm*(.73+.24*wallFace)+[6,3,0][z];
    const leftInterior=lerp(v,fallback,blend);
    // At the base keep the same rug, floorboards, and sunlit threshold as
    // the existing right half. These horizontal sections extend to the jamb
    // rather than introducing a misregistered second floor/vertical seam.
    const continueFloor=sample(a,1300+(1-across)*24,y,z)*( .68+.26*wallFace+.04*threshold );
    d[k+z]=lerp(leftInterior,continueFloor,down);
   }
   d[k+3]=Math.round(m*255);
  }
  out.putImageData(frame,r.atlasX,r.atlasY);
 }
 return atlas;
}
export function paintCottageRetouch(ctx,atlas){
 if(!atlas)return;
 for(const r of [cottageRetouch.sash,cottageRetouch.opening]){
  ctx.drawImage(atlas,r.atlasX,r.atlasY,r.width,r.height,r.x,r.y,r.width,r.height);
 }
}
