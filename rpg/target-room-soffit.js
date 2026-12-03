// Native coordinates of the thin wood-grained inner reveal. The exterior
// voussoirs, fixed hinge, lantern, and garden all remain in their own layers.
const bounds=Object.freeze([[235,126,135],[241,122,140],[247,120,145],[254,126,151],
 [261,133,156],[271,139,163],[283,146,170],[295,152,178],[307,156,182],[317,160,186],[322,162,187]].map(Object.freeze));
export function roomSoffitBand(y){
 if(y<bounds[0][0]||y>=bounds.at(-1)[0])return null;
 const k=bounds.findIndex(row=>row[0]>y);
 const [a,b]=[bounds[k-1],bounds[k]],f=(y-a[0])/(b[0]-a[0]);
 return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];
}
const cap=v=>Math.max(0,Math.min(1,v));
export function makeRoomStoneSoffit(buffer,plate){
 if(!plate)return ()=>{};
 const x0=119,y0=235,w=70,h=87,canvas=buffer(w,h),g=canvas.getContext('2d');
 const ref=buffer(61,145),r=ref.getContext('2d',{willReadFrequently:true});
 r.drawImage(plate,189,207,61,145,0,0,61,145);
 const src=r.getImageData(0,0,61,145).data,patch=g.createImageData(w,h);
 for(let row=0;row<h;row++){
  const y=y0+row,[left,right]=roomSoffitBand(y);
  for(let col=0;col<w;col++){
   const x=x0+col,alpha=cap((x-left)/1.2)*cap((right-x)/1.4)*cap(row/3)*cap((h-row-1)/4);
   if(!alpha)continue;
   const u=(x-left)/(right-left);
   // Take adjacent real stone at the corresponding course, with its
   // masonry joints angled inward across the fixed underside.
   const xx=Math.round(19+28*u+Math.sin(row*.19+u*2.8)*1.3);
   const yy=Math.round(18+row*1.06+(u-.5)*13.2);
   const val=(yy*61+xx)*4,i=(row*w+col)*4;
   const shade=.82+.11*(1-u);
   patch.data[i]=src[val]*shade;
   patch.data[i+1]=src[val+1]*shade;
   patch.data[i+2]=src[val+2]*shade;
   patch.data[i+3]=Math.round(alpha*255);
  }
 }
 g.putImageData(patch,0,0);
 return ctx=>ctx.drawImage(canvas,x0,y0);
}
