import fit from './target-solid-portal-registration.js';
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{const n=clamp(x);return n*n*(3-2*n);};
const sample=(key,p)=>{
 const rows=fit[key];const j=rows.findIndex(v=>v[0]>=p);
 if(j<=0)return rows[j===0?0:rows.length-1].slice(1);
 const [x,a,b]=rows[j-1],[y,c,d]=rows[j],f=(p-x)/(y-x);
 return [a+(c-a)*f,b+(d-b)*f];
};
export function solidGardenOffset(phase,p,t){
 if(phase==='push')return sample('garden',p);
 const n=phase==='contact'?smooth(t*3):phase==='align'?1-smooth(t*3):0;
 return n?sample('garden',phase==='align'?.35:p).map(v=>v*n):[0,0];
}
export function solidRoomOffset(mode,phase,opening,t){
 const k=mode==='in'?'press':'pull';
 const action=mode==='in'?'close':'pull';
 if(phase===action)return sample(k,opening);
 if(mode==='in'&&(phase==='approach'||phase==='reach'))return sample(k,.725).map(v=>v*(phase==='reach'?1:smooth(t)));
 if(phase==='release'||phase==='withdraw')return sample(k,mode==='in'?0:.5).map(v=>v*(1-smooth(t)));
 return [0,0];
}
export function invertSolidRoomGround(x,y){
 const {origin,modelX:a,modelZ:b}=fit.roomView;
 const dx=x-origin[0],dy=y-origin[1],det=a[0]*b[1]-a[1]*b[0];
 return {x:(dx*b[1]-dy*b[0])/det,z:(a[0]*dy-a[1]*dx)/det};
}
export function solidLeafIsInFront(x,y,open){
 const root=invertSolidRoomGround(x,y),angle=74*Math.PI/180*clamp(open/.725);
 const normal={x:Math.sin(angle),z:Math.cos(angle)};
 const side=root.x*normal.x+root.z*normal.z;
 // Camera is on the piano-room side. At this yaw its projected signed
 // distance comes from the actual garden↔room axes, not actor screen Y.
 const cameraFacing=2.85*normal.x-8.05*normal.z;
 return cameraFacing<0?side>.145:side<-.145;
}
const slot=(opening,max,count)=>Math.round(clamp(opening/max)*(count-1));
const draw=(ctx,frame)=>{if(frame)ctx.drawImage(frame.img,frame.x,frame.y);};
async function image(f){
 if(!f)return null;
 const img=new Image();img.decoding='async';img.src=f.source;
 await img.decode();return {img,x:f.x,y:f.y};
}
const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
async function overlayFrame(f,subject){
 if(!('mask' in f))return image(f);
 const [stencil,extra]=await Promise.all([image(f.mask),image(f.extra)]);
 const present=[stencil,extra].filter(Boolean);
 if(!present.length)return null;
 const x=Math.min(...present.map(p=>p.x)),y=Math.min(...present.map(p=>p.y));
 const width=Math.max(...present.map(p=>p.x+p.img.width))-x;
 const height=Math.max(...present.map(p=>p.y+p.img.height))-y;
 const color=surface(width,height),mask=surface(width,height);
 const g=color.getContext('2d');
 if(subject)g.drawImage(subject.img,subject.x-x,subject.y-y);
 if(stencil)mask.getContext('2d').drawImage(stencil.img,stencil.x-x,stencil.y-y);
 g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);
 g.globalCompositeOperation='source-over';
 if(extra)g.drawImage(extra.img,extra.x-x,extra.y-y);
 return {img:color,x,y};
}
async function group(raw){
 if(!raw.base||raw.moving.length!==37)throw Error('Incomplete solid portal');
 const [base,moving]=await Promise.all([image(raw.base),Promise.all(raw.moving.map(image))]);
 const overlay=await Promise.all(raw.overlay.map((f,i)=>overlayFrame(f,moving[i])));
 return {base,moving,overlay};
}
let state,loading,sealed,sealedLoading;
const useManor=new URLSearchParams(globalThis.location?.search??'').get('cottage')!=='455';
async function loadManorPreview(){
 const [facade,p]=await Promise.all([
  import('./target-manor-facade.js?v=463-chimney-touch').then(m=>image(m.default)),
  import('./target-manor-seal-assets.js?v=457-first-view'),
 ]);
 const [base,closed]=await Promise.all([image(p.default.base),image(p.default.closed)]);
 // The facade includes a clipped second barrel in front of the complete
 // barrel already painted into the garden. Clear only that footprint in the
 // facade once, retaining the plant canopy and original garden interaction.
 const cleaned=surface(facade.img.width,facade.img.height),ctx=cleaned.getContext('2d');
 ctx.drawImage(facade.img,0,0);
 ctx.save();ctx.translate(-facade.x,-facade.y);
 ctx.globalCompositeOperation='destination-out';ctx.beginPath();
 ctx.moveTo(1350,387);ctx.lineTo(1408,387);ctx.lineTo(1409,427);ctx.lineTo(1350,437);
 ctx.closePath();ctx.fill();ctx.restore();
 // Tone only the existing native facade where the wall is opaque, once.
 const rect=[1040,180,160,145],mx=rect[0]-facade.x,my=rect[1]-facade.y;
 if(mx>=0&&my>=0&&mx+rect[2]<=cleaned.width&&my+rect[3]<=cleaned.height&&typeof ctx.getImageData==="function"&&typeof ctx.putImageData==="function"){try{
 const mask=surface(rect[2],rect[3]),g=mask.getContext('2d',{willReadFrequently:true});
 g.translate(-rect[0],-rect[1]);const q=g.createRadialGradient(1118,254,0,1118,254,36);q.addColorStop(0,'rgba(133,173,255,.20)');q.addColorStop(1,'rgba(133,173,255,0)');
 g.fillStyle=q;g.beginPath();g.moveTo(1080,225);g.lineTo(1114,222);g.lineTo(1121,225);g.lineTo(1115,263);g.lineTo(1121,273);g.lineTo(1141,270);g.lineTo(1151,290);g.lineTo(1080,296);g.closePath();g.fill();
 const color=ctx.getImageData(mx,my,rect[2],rect[3]),alpha=g.getImageData(0,0,rect[2],rect[3]).data;
 for(let i=0;i<alpha.length;i+=4){const weight=alpha[i+3]/255;if(!weight||!color.data[i+3])continue;for(let j=0;j<3;j++)color.data[i+j]*=1+weight*(alpha[i+j]/255-1);}
 ctx.putImageData(color,mx,my);
 }catch{ /* Keep the original facade if pixel access is unavailable. */ }}

 return {facade:{...facade,img:cleaned},base,closed};
}
async function loadManorCohort(preview){
 const [a,b]=await Promise.all([
  import('./target-manor-garden-assets.js?v=509-threshold'),
  import('./target-manor-room-assets.js?v=508-lossless'),
 ]);
 const [garden,room]=await Promise.all([group(a.default),group(b.default)]);
 if(room.overlay.length!==37)throw Error('Incomplete manor occlusion');
 return {facade:preview.facade,garden,room,stone:null};
}
async function loadOriginalSeal(){
 const m=await import('./target-solid-portal-sealed-assets.js?v=420-left-jamb');
 const [base,closed]=await Promise.all([image(m.default.garden.base),image(m.default.garden.closed)]);
 return {base,closed};
}
export function paintManorFacade(ctx){
 const facade=sealed?.facade;if(!facade)return false;
 draw(ctx,facade);return true;
}
export function warmSolidSealedPortal(){
 sealedLoading??=(useManor?loadManorPreview().catch(()=>null):Promise.resolve(null))
  .then(found=>found??loadOriginalSeal())
  .then(preview=>{sealed=preview;return preview;}).catch(()=>null);
 return sealedLoading;
}
export function paintSealedSolidGarden(ctx){
 if(!sealed)return false;
 draw(ctx,sealed.base);draw(ctx,sealed.closed);return true;
}
async function loadOriginalCohort(){
 const [a,b,stone]=await Promise.all([
  import('./target-solid-portal-garden-assets.js?v=420-left-jamb'),
  import('./target-solid-portal-room-assets.js?v=solid-74-weathered-402'),
  import('./target-solid-piano-room-fixed-intrados-sandstone.js?v=434-intrados-stone').then(m=>image(m.default)).catch(()=>null),
 ]);
 const [garden,room]=await Promise.all([group(a.default),group(b.default)]);
 if(room.overlay.length!==37)throw Error('Incomplete room occlusion');
 return {garden,room,stone};
}
export function warmSolidPortal(){
 loading??=warmSolidSealedPortal().then(async preview=>{
  if(!preview?.facade){state=await loadOriginalCohort();return state;}
  try{state=await loadManorCohort(preview);return state;}catch{}
  // Decode a matching fallback before replacing anything. The door
  // approach waits for this decision, so never switch mid-animation.
  const [original,originalSeal]=await Promise.all([loadOriginalCohort(),loadOriginalSeal()]);
  state=original;sealed=originalSeal;return state;
 }).catch(()=>null);
 return loading;
}
export const solidPortalReady=()=>!!state;
export const roomUsesNativeArch=()=>!!state?.facade;
export function paintSolidPortal(ctx,lane,opening){
 const art=state?.[lane];if(!art)return false;
 if(lane!=='room'||!roomUsesNativeArch()){draw(ctx,art.base);if(lane==='room')draw(ctx,state.stone);}
 draw(ctx,art.moving[slot(opening,lane==='room'?.725:.695,art.moving.length)]);return true;
}
export function paintSolidRoomLeaf(ctx,opening){
 const art=state?.room;if(art)draw(ctx,art.overlay[slot(opening,.725,art.overlay.length)]);
}
