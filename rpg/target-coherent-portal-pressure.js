import { dimensions, portalSockets } from './target-coherent-portal-assembly.js';
const mix=(a,b,p)=>a+(b-a)*p;
const limit=(v)=>Math.min(1,Math.max(0,v));
const blend=t=>t*t*(3-2*t);
const point=(a,b,t)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t)});
const nth=(nodes,t)=>{const n=limit(t)*(nodes.length-1),i=Math.min(nodes.length-2,Math.floor(n));return point(nodes[i],nodes[i+1],n-i);};
const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
function track(nodes){
 const offsets=[0];for(let i=1;i<nodes.length;i++)offsets.push(offsets.at(-1)+distance(nodes[i-1],nodes[i]));
 return {length:offsets.at(-1),get(t){
  const s=limit(t)*offsets.at(-1);
  let i=1;while(i<offsets.length-1&&s>offsets[i])i++;
  return point(nodes[i-1],nodes[i],(s-offsets[i-1])/Math.max(.000001,offsets[i]-offsets[i-1]));
 }};
}
function doorPressure(phases,raw,reduce){
 let time=raw;
 for(const p of phases){
  const n=reduce?(p.short??p.ms):p.ms;
  if(time<n)return {id:p.id,f:limit(time/n)};
  time-=n;
 }
 return {id:'settled',f:1};
}
export const portalExitCore=Object.freeze([
 {id:'reach',ms:390,short:70},{id:'pull',ms:1250,short:980},
 {id:'withdraw',ms:425,short:425},{id:'cross',ms:1850,short:1660},
]);
// Outbound only: the released 74° leaf is wider in the room projection
// than the old coherent door. Go around its free tip on the rug, rejoining
// the old path before the threshold. Keep the pressure and withdraw poses.
const solidOutBends=Object.freeze([
 {x:249,y:881},{x:224,y:901},{x:182,y:920},{x:164,y:880},{x:112,y:748},
]);
export const portalArrivalCore=Object.freeze([
 {id:'cross',ms:1850,short:1660},{id:'approach',ms:450,short:440},
 {id:'reach',ms:390,short:95},{id:'close',ms:1110,short:720},
 {id:'release',ms:320,short:155},
]);
/** Independent experimental motor. The proof requires separately authored
 * full character/case cels for each pressure stage; this module has no
 * fallback that stretches a body, clones pressure hands or bypasses touch lock. */
export function createPortalPressure(plan){
 const plain=seq=>seq.map(s=>s.root);
 const pull=plain(plan.fittedPull),back=plain(plan.finish),push=plain(plan.fittedPush);
 if([...pull,...back,...push].some(x=>!x)||!plan.reverseAudit.ok||!plan.exitAudit.ok||
    !plan.inboundContactApproach.ok||!plan.exteriorAudit.ok)return null;
 const exit=track([plan.release,...plan.legibleBends,{x:110,y:749}]);
 const solidExit=track([plan.release,...solidOutBends,{x:110,y:749}]);
 const arrive=track([{x:110,y:749},...plan.legibleBends.slice().reverse(),plan.release]);
 const closeWalk=track([plan.release,push[0]]);
 let owner=null,t0=0,reduced=false,solidOutbound=false;
 return {
  start(which,t,options={}){
   if(owner||!['in','out'].includes(which))return false;
   owner=which;t0=t;reduced=options.reduced===true;
   solidOutbound=which==='out'&&options.solid===true;return true;
  },
  locked:()=>!!owner,
  sample(t){
   if(!owner)return null;
   const {id,f}=doorPressure(owner==='in'?portalArrivalCore:portalExitCore,Math.max(0,t-t0),reduced);
   let target=null,root,open=0,fraction=blend(f);
   const exitTrack=solidOutbound?solidExit:exit;
   if(owner==='out'){
    if(id==='reach')root=pull[0];
    if(id==='pull'){root=nth(pull,fraction);open=fraction*.50/.725;target='insidePull';}
    if(id==='withdraw'){root=nth(back,fraction);open=mix(.50/.725,1,fraction);}
    if(id==='cross'){root=exitTrack.get(fraction);open=1;}
   } else {
    if(id==='cross'){root=arrive.get(fraction);open=1;}
    if(id==='approach'){root=closeWalk.get(fraction);open=1;}
    if(id==='reach'){root=push[0];open=1;}
    if(id==='close'){root=nth(push,fraction);open=1-fraction;target='insidePush';}
    if(id==='release')root=push.at(-1);
   }
   if(id==='settled'){
    const from=owner;owner=null;
    return {phase:id,finished:true,from,open:from==='out'?1:0,root:from==='out'?exitTrack.get(1):push.at(-1)};
   }
   const angle=dimensions.angle*open,handTargets=target?portalSockets(angle,'room',target):null;
   return {phase:id,open,angle,root,handTargets,f,locked:true};
  },
 };
}
