// Restore only pinholes surrounded by already-painted foliage; wide
// openings and any seam connected to the silhouette are left transparent.
export function interiorCanopyMatte(rgba,w,h){
 const fill=new Uint8ClampedArray(rgba.length);
 for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
  const i=4*(y*w+x);
  if(rgba[i+3]>=95)continue;
  const find=(delta)=>[i+delta,i+2*delta].find(k=>rgba[k+3]>=175);
  const l=find(-4),r=find(4),t=find(-4*w),b=find(4*w);
  if([l,r,t,b].some(k=>k===undefined))continue;
  const support=Math.min(rgba[l+3],rgba[r+3],rgba[t+3],rgba[b+3]);
  for(let n=0;n<3;n++)fill[i+n]=Math.round((rgba[l+n]+rgba[r+n]+rgba[t+n]+rgba[b+n])*.25);
  fill[i+3]=Math.min(229,support);
 }
 return fill;
}
