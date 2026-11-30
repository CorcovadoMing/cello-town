const worldBox={x:1292,y:506,w:308,h:166},root={x:1451,y:666};
// In world coordinates, each visible face keeps a pivot on its own
// petiole. The low back face is support seen through natural overlaps;
// its tiny response does not move the buried root.
export function nativeHostaPose(ms,i){
 if(!(ms>0&&Number.isFinite(ms)))return {turn:0,pitch:0};
 const t=ms*.001,p=i*.754;
 if(i===0)return {turn:0,pitch:0};
 return {turn:.019*Math.sin(t*1.62+p*.39)+.014*Math.sin(t*(2.22+(i%4)*.28)+p),
  pitch:.016*Math.sin(t*1.71+p)+.010*Math.sin(t*3.13+p*1.45)};
}
export function makeNativeHostaRig({parts,buffer}){
 if(parts.length<2)throw new Error('Hosta needs separately registered native faces');
 const {x,y,w,h}=worldBox,art=buffer(w,h),g=art.getContext('2d');
 let previous=-1,version=0;
 function render(ms){
  const frame=ms>0&&Number.isFinite(ms)?ms:0;
  if(previous===frame)return art;
  previous=frame;version++;
  g.clearRect(0,0,w,h);
  for(const [i,leaf] of parts.entries()){
   const {x:lx,y:ly,root:[rx,ry],image}=leaf;
   const {turn,pitch}=nativeHostaPose(frame,i);
   if(turn===0&&pitch===0)g.drawImage(image,lx-x,ly-y);
   else{
    g.save();g.translate(rx-x,ry-y);g.rotate(turn);
    // A restrained diagonal roll gives a different tip reach on wide
    // blades without sending the protected petiole off its own pivot.
    g.transform(1,pitch*.39,pitch*.61,1+pitch,0,0);
    g.drawImage(image,lx-rx,ly-ry);g.restore();
   }
  }
  return art;
 }
 render(0);
 const caster={x,y,w,h,depth:root.y,raster:render,revision:()=>version};
 return {count:parts.length,caster,paint(ctx,ms,ground=true){
  if(ground){
   ctx.save();ctx.translate(root.x,root.y+1);ctx.scale(1,.22);
   const shade=ctx.createRadialGradient(0,0,0,0,0,56);
   shade.addColorStop(0,'rgba(39,34,19,.29)');shade.addColorStop(1,'rgba(39,34,19,0)');
   ctx.fillStyle=shade;ctx.fillRect(-56,-56,112,112);ctx.restore();
  }
  ctx.drawImage(render(ms),x,y);
 }};
}
