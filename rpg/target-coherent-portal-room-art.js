import {createPortalPressure} from './target-coherent-portal-pressure.js';
import {coherentRoomPlan} from './target-coherent-portal-room-plan.js';
const base=new URL('../art/next/source/actors/coherent-portal/',import.meta.url);
const image=async url=>{const i=new Image();i.src=url;i.decoding='async';await i.decode();return i;};
const metadata=async url=>{const r=await fetch(url);if(!r.ok)throw Error('Door motion art is incomplete');return r.json();};
let preparation;
async function load(){
 async function atlas(kind){
  const root='whole-body-indoor-'+kind;
  const [sheet,records]=await Promise.all([image(new URL(root+'-authored.png',base)),metadata(new URL(root+'-registration.json',base))]);
  if(records.length!==29)throw Error('Door motion art is incomplete');
  return records.map(f=>({...f,sheet}));
 }
 const [close,pull,roomFrame,gardenFrame]=await Promise.all([atlas('pressure'),atlas('pull'),image(new URL('coherent-stone-frame-room.png',base)),image(new URL('coherent-stone-frame-garden.png',base))]);
 return {close,pull,roomFrame,gardenFrame};
}
export async function prepareCoherentRoomDoor(){
 const motion=createPortalPressure(coherentRoomPlan);
 if(!motion)return null;
 preparation??=load().catch(()=>null);
 const art=await preparation;
 if(!art)return null;
 let direction=null;
 return {
  paintRoomFrame:ctx=>ctx.drawImage(art.roomFrame,0,207),
  paintGardenFrame:ctx=>ctx.drawImage(art.gardenFrame,1080,147),
  pullStance:coherentRoomPlan.fittedPull[0].root,
  locked:()=>motion.locked(),
  start(mode,t,reduced){
   if(!motion.start(mode,t,{reduced}))return false;
   direction=mode;
   return true;
  },
  sample:motion.sample,
  pose(q){
   if(!q||q.finished)return null;
   const {phase,open,f}=q;
   if(direction==='in'){
    const cel=phase==='reach'?Math.min(3,Math.floor(f*4)):phase==='close'?4+Math.round(open*20):phase==='release'?25+Math.min(3,Math.floor(f*4)):-1;
    return art.close[cel]??null;
   }
   const cel=phase==='reach'?Math.min(3,Math.floor(f*4)):phase==='pull'?4+Math.min(20,Math.round(open*.725/.5*20)):phase==='withdraw'?25+Math.min(3,Math.floor(f*4)):-1;
   return art.pull[cel]??null;
  },
 };
}
