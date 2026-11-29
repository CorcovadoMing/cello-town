// Individually attached background sprites behind the fence. Never transform
// the scene plate; it contains the static cottage, ground, and fence.
const W=1672,H=941;
const layout=[
 [-44,239,284,392,0,.64],[123,237,260,374,1,.65],[305,244,313,462,0,.67],
 [488,242,241,405,1,.72],[655,248,322,422,0,.65],[814,244,280,474,1,.70],
 [1002,252,330,455,0,.72],[1167,247,323,405,1,.61],[1414,250,372,472,0,.74],
 [1615,255,315,445,1,.72],[1760,246,274,449,0,.69],
 [21,260,319,388,1,.90],[168,257,332,443,0,.92],[331,255,335,393,1,.91],
 [494,258,360,432,0,.98],[654,259,306,383,1,.90],[813,256,342,427,0,.92],
 [981,257,338,395,1,.96],[1154,263,305,388,0,.92],[1316,265,341,480,1,.87],
 [1499,264,322,397,0,.93],[1680,262,339,440,1,.95],
 // Short, staggered woodland understory closes the gap below taller
 // crowns. Only the upper leafy region of the independent tree is visible.
 [4,240,237,193,0,.98,.75],[100,243,191,163,1,.98,.66],
 [218,250,252,201,0,.97,.71],[363,239,189,160,1,.94,.68],
 [453,247,258,198,0,.98,.69],[579,253,216,177,1,.96,.65],
 [671,243,221,198,0,.92,.69],[798,247,238,184,1,.95,.63],
 [917,253,254,164,0,.98,.68],[1040,249,223,195,1,.97,.66],
 [1160,250,249,182,0,.96,.69],[1270,247,228,169,1,.98,.62],
 [1410,249,239,178,0,.96,.67],[1540,249,254,210,1,.92,.65],
 [1665,256,218,200,0,.96,.69],[1730,249,221,178,1,.96,.64],
];
export const farTreeCount=layout.length;
export function farCrownShift(ms,i,reach){
 if(!(ms>0))return 0;
 const t=ms/1000,r=Math.max(0,Math.min(1,reach));
 return r===0?0:r*r*(1.8*Math.sin(t*1.42-(i%9)*.49)+.78*Math.sin(t*(2.4+(i%4)*.14)+i*.88));
}
const smooth=(a,b,v)=>{const s=Math.min(1,Math.max(0,(v-a)/(b-a)));return s*s*(3-2*s);};
export function farSkyOpacity(r,g,b){
 // Haze from the clean source is cool/light; brown rail pixels and dark
 // foliage/near grass are excluded. Feather only fractional mattes.
 return smooth(2,7,g-r)*smooth(-19,-7,b-r)*(1-smooth(23,41,g-b))*smooth(90,113,r);
}
function cropTree(img,buffer){
 const w=img.naturalWidth,h=img.naturalHeight;
 const check=buffer(w,h),g=check.getContext('2d',{willReadFrequently:true});
 g.drawImage(img,0,0);
 const d=g.getImageData(0,0,w,h).data;
 let l=w,t=h,r=-1,b=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>=104){
  l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);
 }
 if(r<l)throw Error('Distant tree lacks a silhouette');
 const src=buffer(375,525),p=src.getContext('2d');p.imageSmoothingQuality='high';
 p.drawImage(img,l,t,r-l+1,b-t+1,0,0,src.width,src.height);
 check.width=check.height=1;
 return src;
}
export function makeFarBackground({previous,clean,treeA,treeB,buffer,show=true}){
 const scene=buffer(W,H),bg=scene.getContext('2d');
 bg.drawImage(previous,0,0,W,H);
 // Only take the registered upper background and far right from the clean
 // generated plate, never the garden, pond bank, door or paths below it.
 const patch=buffer(W,H),p=patch.getContext('2d');
 p.drawImage(clean,0,0,W,H);p.globalCompositeOperation='destination-in';
 const fade=p.createLinearGradient(0,267,0,294);fade.addColorStop(0,'#000');fade.addColorStop(1,'transparent');
 p.fillStyle=fade;p.fillRect(0,0,W,H);
 bg.drawImage(patch,0,0);
 bg.save();bg.beginPath();
 bg.moveTo(1642,190);bg.lineTo(W,190);bg.lineTo(W,395);bg.lineTo(1630,395);bg.lineTo(1641,276);bg.closePath();bg.clip();
 bg.drawImage(clean,0,0,W,H);bg.restore();
 patch.width=patch.height=1;
 const h=339,stencil=buffer(W,h),a=stencil.getContext('2d');
 const data=bg.getImageData(0,0,W,h),alpha=data.data;
 for(let i=0;i<alpha.length;i+=4){
  const cell=i/4,y=Math.floor(cell/W),x=cell%W;
  const below=1-smooth(x>1641?277:246,x>1641?323:273,y);
  const roofOrWall=x>1041&&x<1642&&y>198;
  const safeOpenSky=(x<1031||x>1645)&&y<180;
  alpha[i+3]=roofOrWall?0:safeOpenSky?255:Math.round(255*below*farSkyOpacity(alpha[i],alpha[i+1],alpha[i+2]));
  alpha[i]=alpha[i+1]=alpha[i+2]=0;
 }
 a.putImageData(data,0,0);
 const forest=buffer(W,h),f=forest.getContext('2d');
 const trees=[cropTree(treeA,buffer),cropTree(treeB,buffer)];
 let stamp=-1;
 function update(ms){
  const next=ms?Math.floor(ms/45):0;if(next===stamp)return;
  stamp=next;f.clearRect(0,0,W,h);
  f.save();f.imageSmoothingEnabled=true;
  for(const [i,[x,y,w,hh,shape,alpha,crop=1]] of layout.entries()){
   const sprite=trees[shape],n=12;
   f.globalAlpha=alpha;
   for(let j=0;j<n;j++){
    const yt=Math.round(hh*j/n),yb=Math.round(hh*(j+1)/n);
    const top=y-hh+yt;
    if(top+(yb-yt)<0||top>h)continue;
    const dy=farCrownShift(next*45,i,1-(j+.5)/n);
    f.drawImage(sprite,0,sprite.height*crop*j/n,sprite.width,sprite.height*crop/n,x-w/2+dy,top,w,yb-yt);
   }
  }
  f.globalAlpha=1;f.globalCompositeOperation='destination-in';f.drawImage(stencil,0,0);f.restore();
 }
 const caster=show?{x:0,y:0,w:W,h,depth:251,shadowAlpha:.24,paint(ctx,ms){update(ms);ctx.drawImage(forest,0,0);}}:null;
 return {count:layout.length,visible:show,caster,paint(ctx,ms){
  ctx.drawImage(scene,0,0);
  if(show){update(ms);ctx.drawImage(forest,0,0);}
 }};
}
