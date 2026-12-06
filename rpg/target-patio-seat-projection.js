// The installed stools are 90° off: both inherited the table's long axis.
// Rotate the solid wooden model before projection, not an already projected
// sprite. Heel contact is fixed; raise the solid planks to the seated hip.
// Both stools share the same world size and the same table-parallel frame.
const size={width:72,height:63};
const tableAxis=[1,.105],acrossTable=[-.61,.36];
const uv={
 top:[[115,158],[595,207],[158,123]],
 end:[[582,219],[628,184],[580,251]],
 rail:[[231,269],[448,290],[225,288]],
 leg:[[160,246],[191,246],[139,365]],
};
export function patioStoolGeometry(side){
 if(side!=='west'&&side!=='east')throw new TypeError('Expected west or east patio stool');
 const center=[36,47], yaw=0;
 const project=([x,y,z])=>{
  const a=x*Math.cos(yaw)-y*Math.sin(yaw),b=x*Math.sin(yaw)+y*Math.cos(yaw);
  return [center[0]+tableAxis[0]*a+acrossTable[0]*b,center[1]+tableAxis[1]*a+acrossTable[1]*b-z];
 };
 const blocks=[];
 const add=(kind,x0,x1,y0,y1,z0,z1)=>blocks.push({kind,x0,x1,y0,y1,z0,z1});
 for(const [x0,x1] of [[-13,-7],[7,13]])for(const [y0,y1] of [[-28,-21],[21,28]])add('leg',x0,x1,y0,y1,0,29);
 add('rail',8,12,-22,22,10,14);
 add('rail',-12,-8,-22,22,10,14);
 add('rail',-8,8,22,26,12,16);
 add('top',-15,15,-30,30,27,32);
 const depth=({x0,x1,y0,y1})=>project([(x0+x1)/2,(y0+y1)/2,0])[1];
 blocks.sort((a,b)=>(a.kind==='top')-(b.kind==='top')||depth(a)-depth(b));
 const faces=[];
 const draw=(key,outline,tone,mapping=[0,1,3])=>faces.push({key,outline:outline.map(project),tone,mapping});
 for(const {kind,x0,x1,y0,y1,z0,z1} of blocks){
  const far=[x0,y0,z1], right=[x1,y0,z1], front=[x1,y1,z1],left=[x0,y1,z1];
  draw(kind==='top'?'end':'leg',[left,front,[x1,y1,z0],[x0,y1,z0]],.18);
  draw(kind==='top'?'rail':kind,[right,front,[x1,y1,z0],[x1,y0,z0]],.07);
  draw(kind,[right,front,left,far],kind==='top'?0:.08);
 }
 const feet=blocks.filter(b=>b.kind==='leg').map(b=>project([(b.x0+b.x1)/2,(b.y0+b.y1)/2,0]));
 return {...size,faces,feet,longAxis:[project([0,-30,32]),project([0,30,32])]};
}
// Derive the tappable outline from the same model as the painted stool.
export function patioStoolTouchHull(side,base,slop=3){
 const g=patioStoolGeometry(side);
 const points=g.faces.flatMap(f=>f.outline).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=([ax,ay],[bx,by],[x,y])=>(bx-ax)*(y-ay)-(by-ay)*(x-ax);
 const half=ps=>{
  const chain=[];
  for(const p of ps){
   while(chain.length>1&&cross(chain.at(-2),chain.at(-1),p)<=0)chain.pop();
   chain.push(p);
  }
  return chain.slice(0,-1);
 };
 const ox=base.x,oy=base.y+base.height-g.height;
 const cy=g.height/2,cx=g.width/2;
 return [...half(points),...half(points.slice().reverse())].map(([x,y])=>[
  x+ox+(x-cx)*slop/cx,y+oy+(y-cy)*slop/cy
 ]);
}
// Affine-map only distinct wood faces from the existing matte. Sampling
// enclosed UVs preserves its wear, grain and color; the model sets silhouette,
// perspective and contact points. The tiny layer is baked once, never per frame.
export function bakePatioStool(image,buffer,side,dest){
 const g=patioStoolGeometry(side), scale=2, c=buffer(g.width*scale,g.height*scale),ctx=c.getContext('2d');
 ctx.scale(scale,scale);
 for(const {key,outline,tone,mapping} of g.faces){
  const from=uv[key].map(([x,y])=>[x*image.naturalWidth/768,y*image.naturalHeight/512]);
  const q=mapping.map(i=>outline[i]);
  const [[u0,v0],[u1,v1],[u2,v2]]=from,[[x0,y0],[x1,y1],[x2,y2]]=q;
  const du=u1-u0,dv=v1-v0,eu=u2-u0,ev=v2-v0,inv=1/(du*ev-eu*dv);
  const a=((x1-x0)*ev-(x2-x0)*dv)*inv,b=((y1-y0)*ev-(y2-y0)*dv)*inv;
  const d=((y2-y0)*du-(y1-y0)*eu)*inv,k=((x2-x0)*du-(x1-x0)*eu)*inv;
  ctx.save();ctx.beginPath();outline.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
  ctx.fillStyle='#8a603c';ctx.fill();ctx.clip();
  ctx.save();ctx.transform(a,b,k,d,x0-a*u0-k*v0,y0-b*u0-d*v0);ctx.drawImage(image,0,0);ctx.restore();
  if(tone){ctx.fillStyle='rgba(36,21,10,'+tone+')';ctx.fill();}
  ctx.restore();
 }
 const pos={x:dest.x,y:dest.y+dest.height-g.height,width:g.width,height:g.height};
 return {image:c,src:{x:0,y:0,width:c.width,height:c.height},dest:pos,
  contacts:g.feet.map(([x,y])=>[x/g.width,y-g.height+2])};
}
