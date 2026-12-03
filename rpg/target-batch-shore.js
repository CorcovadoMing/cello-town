// Root coordinates and crown extents were traced against the approved
// 1672×941 frame. Individual patches sit on land beside existing bank rocks,
// rather than placing decorative grass throughout the pond.
const patch=(id,kind,x,y,width,height,phase,mirror=false)=>({id,kind,x,y,width,height,phase,mirror});
export const batchShorePatches=Object.freeze([
 patch('reed-west-behind-mossy-boulder','reed',96,547,173,132,.18),
 patch('white-west-between-rocks','flowers',171,598,86,73,1.48),
 patch('reed-bend-by-triangular-stone','reed',324,669,133,127,2.61,true),
 patch('white-middle-inland-edge','flowers',422,719,93,76,3.66),
 patch('white-front-behind-shore-stone','flowers',473,865,100,70,4.34,true),
 patch('small-reed-shoulder','reed',261,621,63,64,5.2,true),
 patch('small-white-above-corner-stone','flowers',439,781,64,53,2.04,false),
 patch('reed-front-behind-corner-boulder','reed',422,923,150,130,5.59),
]);
const clamp=(x,n,m)=>Math.max(n,Math.min(m,x));
export function batchShoreWind(ms,patch,u,v){
 if(!Number.isFinite(ms)||ms<=0)return {dx:0,dy:0};
 const t=ms/1000,p=patch.phase,r=clamp(v,0,1),leaf=u<.39?0:u>.63?2:1;
 const gust=.76*Math.sin(t*1.86-p*.21)+.24*Math.sin(t*3.13+.62);
 // Left/right sides and center do not all sway together. The stronger
 // shared flow folds stems; the faster offset gives independent tip flutter.
 const local=Math.sin(t*(4.5+leaf*.6)+p+leaf*1.78);
 const stiffness=patch.kind==='reed'?1:.76;
 return {dx:stiffness*r*r*(4.2*gust+1.87*local*(.6+.4*r)),
  dy:stiffness*r*r*r*(1.04*gust+.53*local)};
}
function crop(sprite,buffer){
 const w=sprite?.naturalWidth||sprite?.width,h=sprite?.naturalHeight||sprite?.height;
 if(!w||!h)throw Error('Missing decoded shore art');
 const c=buffer(w,h),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(sprite,0,0);
 const {data}=g.getImageData(0,0,w,h);
 let x1=w,y1=h,x2=-1,y2=-1,opaque=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>=101){
  x1=Math.min(x1,x);y1=Math.min(y1,y);x2=Math.max(x2,x);y2=Math.max(y2,y);opaque++;
 }
 if(x2<=x1||y2<=y1||opaque>=w*h*.99)throw Error('Shore art needs a transparent cutout');
 x1=Math.max(0,x1-2);y1=Math.max(0,y1-2);
 const box=[x1,y1,Math.min(w,x2+3)-x1,Math.min(h,y2+3)-y1];
 c.width=1;c.height=1;return box;
}
const pad=7;
function prep(p,img,source,buffer){
 const {width,height}=p,w=width+pad*2,h=height+pad*2;
 const base=buffer(w,h),g=base.getContext('2d',{willReadFrequently:true});
 g.imageSmoothingQuality='high';
 if(p.mirror){g.translate(w,0);g.scale(-1,1);}
 g.drawImage(img,...source,pad,pad,width,height);
 const working=buffer(w,h),paint=working.getContext('2d');
 const grid=g.getImageData(0,0,w,h).data,buf=paint.createImageData(w,h),live=new Uint16Array(w*h);
 let n=0;
 // Only pixels close to the stem/crown alpha need resampling. A coarse
 // occupancy tile keeps the six little sprites inexpensive on mobile.
 const tile=8,cols=Math.ceil(w/tile),rows=Math.ceil(h/tile);
 const occupied=new Uint8Array(cols*rows);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(grid[(y*w+x)*4+3]>5)occupied[(x/tile|0)+cols*(y/tile|0)]=1;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
  const a=x/tile|0,b=y/tile|0;
  let seen=false;
  for(let j=Math.max(0,b-1);j<=Math.min(rows-1,b+1)&&!seen;j++)
   for(let i=Math.max(0,a-1);i<=Math.min(cols-1,a+1);i++)if(occupied[i+cols*j]){seen=true;break;}
  if(seen)live[n++]=y*w+x;
 }
 // The wind blend depends only on the column and the root only
 // on the row. Keep the original floating-point operation order.
 const xOf=new Uint16Array(n),yOf=new Uint16Array(n),root=new Float64Array(h);
 const lane=new Uint8Array(w),blend=new Float64Array(w),dx=new Float64Array(w),dy=new Float64Array(w);
 for(let i=0;i<n;i++){xOf[i]=live[i]%w;yOf[i]=live[i]/w|0;}
 for(let y=0;y<h;y++)root[y]=clamp(((p.rootLocalY??p.height)+pad-y)/(p.rootLocalY??p.height),0,1);
 for(let x=0;x<w;x++){
  const u=clamp((x-pad)/p.width,0,1);
  lane[x]=u<.5?0:1;const f=u<.5?u*2:u*2-1;blend[x]=f*f*(3-2*f);
 }
 return {p,base,working,paint,grid,buf,w,h,live,n,xOf,yOf,root,lane,blend,dx,dy,ms:NaN};
}
function render(o,ms){
 const t=ms;
 if(o.ms===t)return;
 o.ms=t;
 const {p,paint,w,h,grid,buf,live,n,xOf,yOf,root,lane,blend,dx,dy}=o,d=buf.data;
 d.fill(0);
 // Blend subgroups so their independent flutter is continuous between
 // adjacent blades, without narrow holes at arbitrary crop boundaries.
 const gust=[];
 for(let i=0;i<3;i++)gust.push(batchShoreWind(t,p,i*.46+.04,1));
 for(let x=0;x<w;x++){
  const j=lane[x],m=blend[x];
  dx[x]=gust[j].dx*(1-m)+gust[j+1].dx*m;
  dy[x]=gust[j].dy*(1-m)+gust[j+1].dy*m;
 }
 for(let i=0;i<n;i++){
  const dst=live[i]*4,x=xOf[i],y=yOf[i],r=root[y];
  const sx=x-dx[x]*r*r;
  const sy=y-dy[x]*r*r*r;
  if(sx<0||sy<0||sx>=w-1||sy>=h-1)continue;
  const x0=sx|0,y0=sy|0,fx=sx-x0,fy=sy-y0;
  const a=(y0*w+x0)*4,b=a+4,c=a+w*4,e=c+4;
  const wa=grid[a+3]*(1-fx)*(1-fy),wb=grid[b+3]*fx*(1-fy),wc=grid[c+3]*(1-fx)*fy,we=grid[e+3]*fx*fy;
  const alpha=wa+wb+wc+we;d[dst+3]=alpha;
  if(alpha>.01)for(let q=0;q<3;q++)d[dst+q]=(grid[a+q]*wa+grid[b+q]*wb+grid[c+q]*wc+grid[e+q]*we)/alpha;
 }
 paint.putImageData(buf,0,0);
}
// The legacy white spray lands on exposed rock in the registered view.
// Keep the fallback profile, but let the native lower daisies supply this bank.
export const residualShoreIds=new Set(['small-reed-shoulder']);
// Use the same selected patches for lazy loading and raster preparation.
export function legacyShorePatches(registered=[],includeLegacy=true){
 const hasNativeShoulder=registered.some(a=>a.name==='shore-sedge-shoulder-native');
 return includeLegacy?batchShorePatches.filter(p=>!registered.length||(!hasNativeShoulder&&residualShoreIds.has(p.id))):[];
}
function prepRegistered(a,i,buffer) {
 const p={id:a.name,kind:/fan|seam|shoulder/.test(a.name)?'reed':'flowers',
  x:a.anchorX,y:a.anchorY,x0:a.x,y0:a.y,rootLocalY:a.anchorY-a.y,
  width:a.w,height:a.h,phase:a.name==='shore-sedge-shoulder-native'?5.2:i*1.57,paintDepth:a.paintDepth};
 if(a.image.naturalWidth!==a.w||a.image.naturalHeight!==a.h) throw Error('Registered shore dimensions disagree');
 return prep(p,a.image,[0,0,a.w,a.h],buffer);
}
export function rootedShoreFanInFront(actorY,box,fan){
 return Number.isFinite(actorY)&&actorY<fan.depth&&box.x<fan.x+fan.w&&box.x+box.w>fan.x&&
  box.y<fan.y+fan.h&&box.y+box.h>fan.y;
}
export function makeBatchShore({reed,flowers,westUpperPathArch,westFanArchBlade,westWhiteTwinStems,westTrailFanLeaves,registered=[],bankRock,middleRock,bendStone,upperSedgeWedge,frontFanBroadBlade,lowerFanSeed,daisyShoulderStone,upperDaisyKeystone,daisyUpperStone,daisyLowerStone,foregroundCompanionStone,foregroundMainBoulder,fanFootRock,buffer,includeLegacy=true}){
 const patches=legacyShorePatches(registered,includeLegacy),sprites={reed,flowers},sources={};
 for(const {kind} of patches)sources[kind]??=crop(sprites[kind],buffer);
 const layers=patches.map(p=>prep(p,sprites[p.kind],sources[p.kind],buffer));
 layers.push(...registered.map((a,i)=>prepRegistered(a,i,buffer)));
 layers.sort((a,b)=>(a.p.paintDepth??a.p.y)-(b.p.paintDepth??b.p.y));
 const casters=layers.map(layer=>{
  const {p}=layer,x=(p.x0??Math.round(p.x-p.width*.5))-pad,y=(p.y0??Math.round(p.y-p.height))-pad;
  let stamped=-1;
  function raster(ms){
   const moving=Number.isFinite(ms)&&ms>0;
   if(moving&&stamped!==ms){stamped=ms;render(layer,ms);}
   return moving?layer.working:layer.base;
  }
  return {x,y,w:layer.base.width,h:layer.base.height,id:p.id,depth:p.y,raster,paint(ctx,ms){ctx.drawImage(raster(ms),x,y);}};
 });
 const lowerFan=casters.find(c=>c.id==='shore-fan-lower');
 const upperFan=casters.find(c=>c.id==='shore-fan-upper');
 const paintFrontFanBlade=(ctx,ms)=>{
  if(!frontFanBroadBlade)return;
  ctx.save();ctx.translate(419,914);ctx.transform(1,0,.009*Math.sin(ms/1280),1,0,0);
  ctx.drawImage(frontFanBroadBlade,0,0,82,69,-7,-68,82,69);ctx.restore();
 };
 // Reuse the same wind raster. The caller clips it to real actor pixels.
 const foregroundFan=lowerFan?{...lowerFan,w:Math.max(lowerFan.w,frontFanBroadBlade?412+frontFanBroadBlade.width-lowerFan.x:0),paint(ctx,ms){
  lowerFan.paint(ctx,ms);paintFrontFanBlade(ctx,ms);
 }}:null;
 return {count:layers.length,registered:registered.length,casters,
  paintUpperFanTip(ctx,ms){
   if(!upperFan)return;
   // The pale blade tip passes in front of the distant west-bank shrub.
   // Keep its base and every other blade on the existing shore paint pass.
   const x=77,y=423,w=35,h=33;
   ctx.drawImage(upperFan.raster(ms),x-upperFan.x,y-upperFan.y,w,h,x,y,w,h);
  },
  actorOccluder(actorY,box){return foregroundFan&&rootedShoreFanInFront(actorY,box,foregroundFan)?foregroundFan:null;},
  paint(ctx,ms){
  ctx.save();ctx.imageSmoothingEnabled=true;
  if(bendStone)ctx.drawImage(bendStone,371,725);
  if(fanFootRock)ctx.drawImage(fanFootRock,257,595);
  if(daisyShoulderStone)ctx.drawImage(daisyShoulderStone,314,668);
  if(upperDaisyKeystone)ctx.drawImage(upperDaisyKeystone,179,572);
  if(daisyUpperStone)ctx.drawImage(daisyUpperStone,322,657);
  if(daisyLowerStone)ctx.drawImage(daisyLowerStone,365,697);
  if(lowerFan&&lowerFanSeed){
   // This stalk uses the lower fan root. Its connection passes behind
   // the foreground stone, not across the rock's nearer face.
   ctx.save();ctx.translate(419,914);ctx.transform(1,0,.009*Math.sin(ms/1280),1,0,0);
   ctx.drawImage(lowerFanSeed,-59,-87);ctx.restore();
  }
  if(foregroundMainBoulder)ctx.drawImage(foregroundMainBoulder,270,818);
  if(upperSedgeWedge)ctx.drawImage(upperSedgeWedge,248,603);
  if(westFanArchBlade){
   ctx.save();ctx.translate(89,512);ctx.transform(1,0,.013*Math.sin(ms/1330),1,0,0);
   ctx.drawImage(westFanArchBlade,-70,-61);ctx.restore();
  }
  if(westWhiteTwinStems){
   ctx.save();ctx.translate(156,477);
   ctx.transform(1,0,.016*Math.sin(ms/1370),1,0,0);
   ctx.drawImage(westWhiteTwinStems,-13,-48);ctx.restore();
  }
  if(westTrailFanLeaves){
   ctx.save();ctx.translate(230,578);
   ctx.transform(1,0,.011*Math.sin(ms/1270),1,0,0);
   ctx.drawImage(westTrailFanLeaves,-29,-46);ctx.restore();
  }
  for(const c of casters){
   c.paint(ctx,ms);
   if(c===upperFan&&westUpperPathArch){
    const {dx,dy}=batchShoreWind(ms,{phase:6*1.57,kind:'reed'},.84,.28);
    ctx.save();ctx.translate(135,531);
    ctx.transform(1+dx/56,dy/56,0,1,0,0);
    ctx.drawImage(westUpperPathArch,-8,-40);ctx.restore();
   }
  }
  // The new visible lamina shares the rooted bank pose without adding a second shadow.
  paintFrontFanBlade(ctx,ms);
  // Separate small sedge root behind the foreground companion stone.
  // Its lamina occupies a second atlas slice; the main actor occluder
  // and the broad blade above keep their original first sprite rectangle.
  if(frontFanBroadBlade?.height>=116){
   ctx.save();ctx.translate(468,928);ctx.transform(1,0,.007*Math.sin(ms/1350+.54)-.007*Math.sin(.54),1,0,0);
   ctx.drawImage(frontFanBroadBlade,0,69,82,47,-35,-39,82,47);ctx.restore();
  }
  if(foregroundCompanionStone)ctx.drawImage(foregroundCompanionStone,367,899);
  if(bankRock)ctx.drawImage(bankRock.image,bankRock.x,bankRock.y);
  if(middleRock)ctx.drawImage(middleRock,192,572);
  ctx.restore();
 }};
}
