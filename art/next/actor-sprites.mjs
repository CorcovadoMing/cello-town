// Track individual actor atlases and pose metadata as Git-native source files.
// The game keeps a self-contained generated module for the static Pages build.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
const root=new URL('./source/actors/',import.meta.url);
const target=new URL('../../rpg/target-direction-assets.js',import.meta.url);
export const headingOrder=Object.freeze(['s','se','e','ne','n','nw','w','sw']);
export const entries=Object.freeze({
 catIdle:['cat-idle',8,'image/webp'],catSteps:['cat-walk-legacy',16,'image/webp'],catStretch:['cat-stretch',4,'image/webp'],
 heroIdle:['hero-idle',8,'image/webp'],heroSteps:['hero-walk-legacy',16,'image/webp'],
});
const authored=Object.freeze({heroAuthored:'hero-walk-remade',catAuthored:'cat-walk-authored'});
const authoredTarget=new URL('../../rpg/target-authored-actor-assets.js',import.meta.url);
const runTarget=new URL('../../rpg/target-authored-hero-run.js',import.meta.url);
const strapTarget=new URL('../../rpg/target-authored-hero-strap.js',import.meta.url);
const petTarget=new URL('../../rpg/target-authored-hero-pet.js',import.meta.url);
const read=p=>fs.readFileSync(p);
const saved=(key,ext)=>new URL(key+'.'+ext,root);
const dataUrl=(mime,data)=>'data:'+mime+';base64,'+data.toString('base64');
function dimensions(bytes){
 if(bytes.length<30||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP')throw Error('Expected WebP source');
 if(bytes.toString('ascii',12,16)==='VP8L'){
  const d=bytes.readUInt32LE(21);return [1+(d&16383),1+((d>>>14)&16383)];
 }
 if(bytes.toString('ascii',12,16)==='VP8X')return [1+bytes.readUIntLE(24,3),1+bytes.readUIntLE(27,3)];
 throw Error('Expected lossless or extended WebP sprite atlas');
}
export function validateFrames(label,frames,count,sheet){
 if(!Array.isArray(frames)||frames.length!==count)throw Error(label+': wrong frame count: '+frames?.length);
 for(const [i,f] of frames.entries()){
  const {rect,foot}=f;
  if(!Array.isArray(rect)||rect.length!==4||rect.some(v=>!Number.isInteger(v)))throw Error(label+': bad frame rectangle '+i);
  const [x,y,w,h]=rect;
  if(x<0||y<0||w<1||h<1||x+w>sheet[0]||y+h>sheet[1]||!Number.isInteger(foot)||foot<0||foot>=w)throw Error(label+': invalid sheet bounds or foot anchor '+i);
 }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const init=process.argv.includes('--extract-existing'),check=process.argv.includes('--check');
 if(init){
  const old=await import(target);
  for(const [key,[label,,mime]] of Object.entries(entries)){
   const source=old[key], prefix='data:'+mime+';base64,';
   if(!source?.source.startsWith(prefix))throw Error(key+': invalid data url');
   fs.writeFileSync(saved(label,'webp'),Buffer.from(source.source.slice(prefix.length),'base64'),{flag:'wx'});
   fs.writeFileSync(saved(label,'json'),JSON.stringify(source.frames,null,2)+'\n',{flag:'wx'});
  }
 }
 let out='';
 for(const [key,[label,count,mime]] of Object.entries(entries)){
  const bytes=read(saved(label,'webp')),frames=JSON.parse(read(saved(label,'json')));
  validateFrames(label,frames,count,dimensions(bytes));
  out+='export const '+key+' = '+JSON.stringify({source:dataUrl(mime,bytes),frames})+';\n';
 }
 if(check||init){if(read(target).toString()!==out)throw Error('Actor bundle differs from its tracked source sheets');}
 else fs.writeFileSync(target,out);
 function fromPng(key,label,count){
  const bytes=read(saved(label,'png')),frames=JSON.parse(read(saved(label,'json')));
  if(bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error(label+': not PNG');
  validateFrames(label,frames,count,[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]);
  return 'export const '+key+' = '+JSON.stringify({source:dataUrl('image/png',bytes),frames})+';\n';
 }
 const fresh=Object.entries(authored).map(([key,label])=>fromPng(key,label,key==='heroAuthored'?72:40)).join('');
 const run=fromPng('heroRunAuthored','hero-run-authored',72);
 const strap=fromPng('heroStrapAuthored','hero-idle-strap',6);
 const pet=fromPng('heroPetAuthored','hero-pet-contact',6);
 if(check){
  if(read(authoredTarget).toString()!==fresh)throw Error('Authored actor bundle differs from its tracked source sheets');
  if(read(runTarget).toString()!==run)throw Error('Hero run bundle differs from its tracked source sheet');
  if(read(strapTarget).toString()!==strap)throw Error('Hero strap bundle differs from its tracked source sheet');
  if(read(petTarget).toString()!==pet)throw Error('Hero pet bundle differs from its tracked source sheet');
 }else if(!init){fs.writeFileSync(authoredTarget,fresh);fs.writeFileSync(runTarget,run);fs.writeFileSync(strapTarget,strap);fs.writeFileSync(petTarget,pet);}
 console.log('Checked '+(Object.keys(entries).length+Object.keys(authored).length+3)+' actor source atlases and their frame bounds.');
}
