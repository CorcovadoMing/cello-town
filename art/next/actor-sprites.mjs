// Track individual actor atlases and pose metadata as Git-native source files.
// The game keeps a self-contained generated module for the static Pages build.
import fs from 'node:fs';
import {decodePng,encodePng} from './scene-png.mjs';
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
const carryTarget=new URL('../../rpg/target-hero-carry-preview-art.js',import.meta.url);
const petTarget=new URL('../../rpg/target-authored-hero-pet.js',import.meta.url);
const heroNoticeETarget=new URL('../../rpg/target-authored-hero-notice-e.js',import.meta.url);
const heroRoomCelloTiptoeTarget=new URL('../../rpg/target-room-cello-tiptoe-art.js',import.meta.url);
const heroRoomCelloReachTarget=new URL('../../rpg/target-room-cello-reach-art.js',import.meta.url);
const catWestGreetTarget=new URL('../../rpg/target-cat-west-greet-art.js',import.meta.url);
const catEastLickTarget=new URL('../../rpg/target-cat-east-chest-lick-art.js',import.meta.url);
const heroScoreLeanTarget=new URL('../../rpg/target-room-score-lean-art.js',import.meta.url);
const catBenchDismountTarget=new URL('../../rpg/target-cat-bench-dismount-art.js',import.meta.url);
const catWholeLapTarget=new URL('../../rpg/target-cat-lap-whole-art.js',import.meta.url);
const lapAffectionTarget=new URL('../../rpg/target-lap-affection-art.js',import.meta.url);
const wholeLapRedrawTarget=new URL('../../rpg/target-lap-affection-whole-redraw-art.js',import.meta.url);
const exteriorEntryTarget=new URL('../../rpg/target-exterior-entry-art.js',import.meta.url);
const roomEntryCloseTarget=new URL('../../rpg/target-room-entry-close-art.js',import.meta.url);
const roomExitReachTarget=new URL('../../rpg/target-room-exit-reach-art.js',import.meta.url);
const catBenchCoilTarget=new URL('../../rpg/target-cat-bench-coil-art.js',import.meta.url);
const eastChairTarget=new URL('../../rpg/target-authored-patio-east-turn.js',import.meta.url);
const strokeTarget=new URL('../../rpg/target-authored-hero-pet-stroke.js',import.meta.url);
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
 function fromPng(key,label,count,meta=label){
  const bytes=read(saved(label,'png')),frames=JSON.parse(read(saved(meta,'json')));
  if(bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error(label+': not PNG');
  validateFrames(label,frames,count,[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]);
  return 'export const '+key+' = '+JSON.stringify({source:dataUrl('image/png',bytes),frames})+';\n';
 }
 function heroWithCanonicalGaits(key,label,mode){
  const oldBytes=read(saved(label,'png')),old=decodePng(oldBytes);
  const W=152,H=169,cols=8;
  const variants=[[2,'east'],[0,'south']].map(([heading,tag])=>{
   const art=decodePng(read(saved('hero-identity-'+tag+'-combination','png')));
   if(art.bpp!==4||art.width!==cols*W||art.height!==3*H)throw Error('Invalid identity gait geometry: '+tag);
   return {art,heading};
  });
  if(old.bpp!==4)throw Error('Invalid old identity sprite geometry');
  const frames=JSON.parse(read(saved(label,'json')));
  const width=Math.max(old.width,cols*W),height=old.height+H*variants.length,pixels=Buffer.alloc(width*height*4);
  // Compact unchanged directions in their existing coordinates. Move the
  // rewritten direction frames into a separate strip so no old body pixels leak.
  for(let y=0;y<old.height;y++)old.pixels.copy(pixels,y*width*4,y*old.width*4,(y+1)*old.width*4);
  for(const [j,{art:curated,heading}] of variants.entries())for(let i=1;i<9;i++){
   const oldFrame=frames[i*8+heading],xs=(i-1)*W,ys=(mode==='run'?2:1)*H;
   const newX=xs,newY=old.height+j*H;
   const [ox,oy,ow,oh]=oldFrame.rect;
   for(let y=oy;y<oy+oh;y++)pixels.fill(0,(y*width+ox)*4,(y*width+ox+ow)*4);
   for(let y=0;y<H;y++)curated.pixels.copy(pixels,((y+newY)*width+newX)*4,((ys+y)*curated.width+xs)*4,((ys+y)*curated.width+xs+W)*4);
   frames[i*8+heading]={...oldFrame,rect:[newX,newY,W,H],foot:76};
  }
  validateFrames(label,frames,72,[width,height]);
  return 'export const '+key+' = '+JSON.stringify({source:dataUrl('image/png',encodePng({width,height,bpp:4,pixels},oldBytes,{adaptive:true})),frames})+';\n';
 }
 const fresh=Object.entries(authored).map(([key,label])=>key==='heroAuthored'?heroWithCanonicalGaits(key,label,'walk'):fromPng(key,label,40)).join('');
 const run=heroWithCanonicalGaits('heroRunAuthored','hero-run-authored','run');
 // Each native pixel has a single owner; composite by replacing RGBA, not
 // blending it again. This preserves the existing near-opaque pixel values.
 const descriptors=JSON.parse(read(saved('hero-carry-directions','json')));
 if(JSON.stringify(descriptors.facingOrder)!==JSON.stringify(headingOrder))throw Error('Carry facing order mismatch');
 const compiled=[], previews=[],compiledMap=[],previewMap=[];
 for(const [index,heading] of headingOrder.entries()){
  const d=descriptors.directions[heading];if(!d)continue;
  if(d.standingFrameIndex!==index)throw Error('Carry standing authority mismatch: '+heading);
  const order=d.stackOrder??['caseLayer','actorLayer','strapLayer'];
  if(order.length!==3||new Set(order).size!==3||!order.every(k=>['caseLayer','actorLayer','strapLayer'].includes(k)))throw Error('Invalid carry layer stack: '+heading);
  const layers=order.map(k=>d[k]);
  const source=read(saved(layers[0],'png')),base=decodePng(source);
  for(const id of layers.slice(1)){
   const top=decodePng(read(saved(id,'png')));
   if(top.width!==base.width||top.height!==base.height||top.bpp!==4||base.bpp!==4)throw Error('Carry layer size mismatch: '+heading);
   for(let i=0;i<top.pixels.length;i+=4)if(top.pixels[i+3])top.pixels.copy(base.pixels,i,i,i+4);
  }
  const label=heading==='se'?'hero-idle-strap':'hero-idle-strap-'+heading;
  const suffix=heading.toUpperCase();
  const flattened=saved(label,'png');
  if(check||init){
   if(!decodePng(read(flattened)).pixels.equals(base.pixels))throw Error('Hero strap atlas differs from its three layer sources: '+heading);
  }else fs.writeFileSync(flattened,encodePng(base,source));
  const attached=heading==='se'?'heroStrapAuthored':'heroStrapAuthored'+suffix, body='heroStrapBody'+suffix;
  compiled.push(fromPng(attached,label,6,d.frameMetadata));
  previews.push(fromPng(body,d.actorLayer,6,d.frameMetadata));
  compiledMap.push(index+':'+attached);previewMap.push(index+':'+body);
 }
 const strap=compiled.join('')+'export const heroStrapByFacing={'+compiledMap.join(',')+'};\n';
 const carry=previews.join('')+'export const heroCleanBodyByFacing={'+previewMap.join(',')+'};\n'+fromPng('heroCaseDetachedSE','hero-cello-case-detached-se',1);
 const pet=fromPng('heroPetAuthored','hero-pet-contact',6);
 const heroNoticeE=fromPng('heroNoticeE','hero-notice-e',11);
 const heroRoomCelloTiptoe=fromPng('heroRoomCelloTiptoe','hero-room-cello-tiptoe',6);
 const heroRoomCelloReach=fromPng('heroRoomCelloReach','hero-room-cello-reach',5);
 const catWestGreet=fromPng('catWestGreet','cat-west-greet',5);
 const catEastLick=fromPng('catEastLick','cat-east-chest-lick',6);
 const heroScoreLean=fromPng('heroScoreLean','hero-score-lean-n',4);
 const catBenchDismount=fromPng('catBenchDismountWest','cat-bench-dismount-west',5);
 const catWholeLap=fromPng('catWholeLap','cat-lap-whole',20);
 const lapAffection=fromPng('lapAffectionAsset','lap-affection-complete',16);
 const wholeLapRedraw=fromPng('wholeLapRedrawAsset','lap-affection-whole-redraw-registered',16);
 const exteriorEntry=fromPng('heroExteriorEntry','hero-exterior-entry',26);
 const roomEntryClose=fromPng('heroRoomEntryClose','hero-room-entry-close',29);
 const roomExitReach=fromPng('heroRoomExitReach','hero-room-exit-reach',19);
 const catBenchCoil=fromPng('catBenchCoilEast','cat-bench-coil-east',5);
 const eastChair=fromPng('heroPatioEastTurn','hero-patio-east-turn',7);
 const stroke=fromPng('heroPetStroke','hero-pet-stroke',10);
 if(check){
  if(read(authoredTarget).toString()!==fresh)throw Error('Authored actor bundle differs from its tracked source sheets');
  if(read(runTarget).toString()!==run)throw Error('Hero run bundle differs from its tracked source sheet');
  if(read(strapTarget).toString()!==strap)throw Error('Hero strap bundle differs from its tracked source sheet');
  if(read(carryTarget).toString()!==carry)throw Error('Independent carry preview bundle differs from its tracked sources');
  if(read(strokeTarget).toString()!==stroke)throw Error('Hero stroke bundle differs from its tracked source sheet');
  if(read(heroNoticeETarget).toString()!==heroNoticeE)throw Error('East cat gaze bundle differs from its tracked source sheet');
  if(read(heroRoomCelloTiptoeTarget).toString()!==heroRoomCelloTiptoe)throw Error('Rear cello tiptoe bundle differs from its tracked source sheet');
  if(read(heroRoomCelloReachTarget).toString()!==heroRoomCelloReach)throw Error('Cello reach bundle differs from its tracked source sheet');
  if(read(catWestGreetTarget).toString()!==catWestGreet)throw Error('Cat west greet differs from its tracked source');
  if(read(catEastLickTarget).toString()!==catEastLick)throw Error('Cat east grooming differs from its tracked source');
  if(read(heroScoreLeanTarget).toString()!==heroScoreLean)throw Error('Room score lean bundle differs from its tracked source sheet');
  if(read(catBenchDismountTarget).toString()!==catBenchDismount)throw Error('Cat dismount bundle differs from its tracked source sheet');
  if(read(catWholeLapTarget).toString()!==catWholeLap)throw Error('Cat whole-body lap bundle differs from its tracked source sheet');
 if(read(wholeLapRedrawTarget).toString()!==wholeLapRedraw)throw Error('Whole lap redraw differs from tracked source');
 if(read(lapAffectionTarget).toString()!==lapAffection)throw Error('Lap affection complete sheet differs from tracked source');
 if(read(exteriorEntryTarget).toString()!==exteriorEntry)throw Error('Exterior entry differs from tracked full actor keys');
 if(read(roomEntryCloseTarget).toString()!==roomEntryClose)throw Error('Room entry close differs from tracked whole actress cels');
 if(read(roomExitReachTarget).toString()!==roomExitReach)throw Error('Room exit reach differs from the tracked complete actor keys');
 if(read(catBenchCoilTarget).toString()!==catBenchCoil)throw Error('Cat bench coil bundle differs from its tracked source sheet');
  if(read(eastChairTarget).toString()!==eastChair)throw Error('Hero east chair bundle differs from its tracked source sheet');
  if(read(petTarget).toString()!==pet)throw Error('Hero pet bundle differs from its tracked source sheet');
 }else if(!init){fs.writeFileSync(authoredTarget,fresh);fs.writeFileSync(runTarget,run);fs.writeFileSync(strapTarget,strap);fs.writeFileSync(carryTarget,carry);fs.writeFileSync(petTarget,pet);fs.writeFileSync(strokeTarget,stroke);fs.writeFileSync(eastChairTarget,eastChair);fs.writeFileSync(catBenchCoilTarget,catBenchCoil);fs.writeFileSync(roomExitReachTarget,roomExitReach);fs.writeFileSync(roomEntryCloseTarget,roomEntryClose);fs.writeFileSync(exteriorEntryTarget,exteriorEntry);fs.writeFileSync(lapAffectionTarget,lapAffection);fs.writeFileSync(wholeLapRedrawTarget,wholeLapRedraw);fs.writeFileSync(catWholeLapTarget,catWholeLap);fs.writeFileSync(catBenchDismountTarget,catBenchDismount);fs.writeFileSync(heroScoreLeanTarget,heroScoreLean);fs.writeFileSync(catEastLickTarget,catEastLick);fs.writeFileSync(catWestGreetTarget,catWestGreet);fs.writeFileSync(heroRoomCelloTiptoeTarget,heroRoomCelloTiptoe);fs.writeFileSync(heroRoomCelloReachTarget,heroRoomCelloReach);fs.writeFileSync(heroNoticeETarget,heroNoticeE);}
 console.log('Checked '+(Object.keys(entries).length+Object.keys(authored).length+16)+' actor source atlases and their frame bounds.');
}
