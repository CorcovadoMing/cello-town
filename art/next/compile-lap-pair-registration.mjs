import fs from 'node:fs';import{decodePng,encodePng}from './scene-png.mjs';import{heroSeating}from '../../rpg/target-bench-art.js';
const path=new URL('./source/actors/',import.meta.url).pathname,target=decodePng(fs.readFileSync(path+'hero-bench-blink-open.png')),pairSource=fs.readFileSync(path+'lap-affection-whole-redraw.png'),source=decodePng(pairSource),frames=JSON.parse(fs.readFileSync(path+'lap-affection-whole-redraw.json'));
const out={...source,pixels:Buffer.alloc(source.pixels.length)};
const info=(src,{rect:[u,v,w,h],foot})=>{
 let left=Infinity,top=Infinity,boot=-Infinity;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(src.pixels[((v+y)*src.width+u+x)*4+3]<170)continue;
  const rx=x-foot,ry=y-h;
  if(rx<-26&&ry<-34){left=Math.min(left,rx);top=Math.min(top,ry);}
  if(rx>=-21&&rx<=21&&ry>=-15)boot=Math.max(boot,ry);
 }
 return {left,top,boot};
};
const canonical={rect:[0,0,target.width,target.height],foot:heroSeating.frames[2].foot},t=info(target,canonical);
for(const [i,f] of frames.entries()){
 const {rect:[u,v,w,h],foot}=f,s=info(source,f);
 // One plane transform for the full two-character cel. The case, feet, face,
 // and contact remain a single coherently authored image; no pasted layers.
 const ax=t.left/s.left,ay=(t.boot-t.top)/(s.boot-s.top),by=t.boot-ay*s.boot;
 const pull=(x,y)=>[(x-foot)/ax+foot,(y-h-by)/ay+h];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const [fx,fy]=pull(x,y),u0=Math.round(fx),v0=Math.round(fy);
  if(u0<0||u0>=w||v0<0||v0>=h)continue;
  const from=((v+v0)*source.width+u+u0)*4,to=((v+y)*out.width+u+x)*4;
  // Preserve the exact source palette / alpha; blending at this small
  // pixel-art scale softens crisp eyes, case straps and the reset to rest.
  source.pixels.copy(out.pixels,to,from,from+4);
 }
 // These invert the actual texture registration when existing semantic cat
 // face regions are consulted; they never move or rescale the figure root.
 f.benchRegistration={ax,ay,by,foot,height:h};
 const r=info(out,f);
 if(r.boot!==t.boot||r.top!==t.top||r.left!==t.left)throw Error('Bench registration drift in complete cel '+i);
}
const png=encodePng(out,pairSource,{adaptive:true});
const json=JSON.stringify(frames,null,2)+'\n';
const basename=path+'lap-affection-whole-redraw-registered';
if(process.argv.includes('--check')){
 if(!fs.readFileSync(basename+'.png').equals(png)||fs.readFileSync(basename+'.json','utf8')!==json)
  throw Error('Whole registered bench pair differs from its three original seating anchors.');
}else{
 fs.writeFileSync(basename+'.png',png);
 fs.writeFileSync(basename+'.json',json);
}
