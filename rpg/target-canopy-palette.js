// Grade leaf pigment only. Amber bark, alpha and the brightest sunlit tips
// retain their original contrast; the shaded pockets are deeper moss green.
const smooth=(lo,hi,x)=>{const t=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));return t*t*(3-2*t);};
export function gradeCanopyInk(bytes,weight=1){
 for(let k=0;k<bytes.length;k+=4){
  if(bytes[k+3]===0)continue;
  const r=bytes[k],g=bytes[k+1],b=bytes[k+2];
  const leaf=smooth(-7,9,g-r)*smooth(8,29,g-b);
  const sun=smooth(119,202,g)*smooth(0,49,b);
  const mix=leaf*weight*(1-sun*.88);
  bytes[k]=r*(1-.30*mix);
  bytes[k+1]=g*(1-.19*mix);
  bytes[k+2]=b*(1-.10*mix);
 }
 return bytes;
}
export function canopyArtwork(img,buffer,weight=1){
 const width=img.naturalWidth??img.width,height=img.naturalHeight??img.height;
 const out=buffer(width,height),ctx=out.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,0,0);
 const frame=ctx.getImageData(0,0,width,height);
 gradeCanopyInk(frame.data,weight);
 ctx.putImageData(frame,0,0);
 return out;
}
