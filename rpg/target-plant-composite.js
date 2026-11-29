// A moving lamina must replace its source pixels, not be drawn over them.
// Prepare a small erase plate from surrounding stationary pixels and then
// resolve the single fractional source coverage at the destination.
const clamp=(n,l,h)=>Math.min(h,Math.max(l,n));
export function preparePlantComposite(rgb,w,h,mask,{radius=8,cap=8}={}){
 const count=w*h,nearest=new Int32Array(count),clearAt=new Int32Array(count),edge=new Uint8Array(count),q=new Int32Array(count);
 nearest.fill(-1);clearAt.fill(-1);edge.fill(255);
 let end=0,start=0;
 const visit=(n,fn)=>{const x=n%w;if(x>0)fn(n-1);if(x<w-1)fn(n+1);if(n>=w)fn(n-w);if(n<count-w)fn(n+w);};
 for(let n=0;n<count;n++)if(mask[n]){nearest[n]=n;edge[n]=0;q[end++]=n;}
 while(start<end){const n=q[start++],d=edge[n]+1;if(d>radius)continue;
  visit(n,k=>{if(edge[k]>d){edge[k]=d;nearest[k]=nearest[n];q[end++]=k;}});
 }
 const active=q.slice(0,end);end=0;start=0;
 // Propagate background inward only as far as a moving edge can expose it.
 for(const n of active)if(!mask[n]&&edge[n]===1){clearAt[n]=n;q[end++]=n;}
 for(let distance=0;distance<cap&&start<end;distance++){
  const stop=end;
  while(start<stop){const n=q[start++];visit(n,k=>{if(mask[k]&&clearAt[k]<0){clearAt[k]=clearAt[n];q[end++]=k;}});}
 }
 return {active,nearest,clearAt,mask,rgb,w,h};
}
export function recomposePlantPixel(plan,n,flowX,flowY,o,k=n*4){
 const {mask,rgb,w,h,clearAt}=plan,x=n%w,y=n/w|0;
 const sx=clamp(x-flowX,0,w-1.001),sy=clamp(y-flowY,0,h-1.001),i=sx|0,j=sy|0,u=sx-i,v=sy-j,p=j*w+i;
 const a0=(1-u)*(1-v)*mask[p],a1=u*(1-v)*mask[p+1],a2=(1-u)*v*mask[p+w],a3=u*v*mask[p+w+1];
 const a=a0+a1+a2+a3;
 if(!mask[n]&&a<.004){o[k+3]=0;return;}
 // Wherever a leaf moved away, draw the backing instead of leaving its
 // original color. No second leaf can remain visible in a vacated strip.
 const background=(mask[n]&&clearAt[n]>=0?clearAt[n]:n)*4;
 const q=p*4;
 for(let b=0;b<3;b++)o[k+b]=rgb[q+b]*a0+rgb[q+b+4]*a1+rgb[q+b+4*w]*a2+rgb[q+b+4*w+4]*a3+rgb[background+b]*(1-a);
 o[k+3]=255;
}
