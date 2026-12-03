import {manuscriptSvg,manuscriptCss} from './target-room-manuscript-art.js?v=294-original-score';

// Registered against the sheet on the approved piano-room tabletop.
export const roomScoreCenter=Object.freeze({x:971,y:386});
const contour=[[926,393],[936,387],[952,375],[957,371],[986,374],[1021,376],[1014,386],[1001,399],[978,398],[949,396]];
export const scoreInspectionMs=328;
export function scoreInspectionCel(elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0)return -1;
 return elapsed<65?0:elapsed<135?1:elapsed<220?2:3;
}
// Release reuses the registered whole-body lean; cel zero meets standing.
export function scoreReleaseCel(elapsed){
 if(!Number.isFinite(elapsed)||elapsed<0)return -1;
 return elapsed<45?3:elapsed<116?2:elapsed<188?1:elapsed<231?0:-1;
}
export function scoreFlightTransform(source,paper){
 return `translate(${source.x-paper.left-paper.width/2}px,${source.y-paper.top-paper.height/2}px) scale(${source.width/paper.width},${source.height/paper.height}) rotate(-5deg)`;
}
export function scoreScreenPoint(rect){return {x:rect.left+rect.width*roomScoreCenter.x/1672,y:rect.top+rect.height*roomScoreCenter.y/941,width:rect.width*94/1672,height:rect.height*27/941};}
export function makeScoreBlank(plate,buffer){
 const x=922,y=370,w=101,h=30;
 const patch=buffer(w,h),g=patch.getContext('2d'),reference=buffer(170,h).getContext('2d',{willReadFrequently:true});
 reference.drawImage(plate,868,y,170,h,0,0,170,h);
 const pixels=reference.getImageData(0,0,170,h).data,out=g.createImageData(w,h);
 const read=(x,y,k)=>pixels[(y*170+Math.max(0,Math.min(169,x-868)))*4+k];
 const median=(x,y,k)=>[-3,-2,-1,0,1,2,3].map(d=>read(x+d,y,k)).sort((a,b)=>a-b)[3];
 for(let row=0;row<h;row++){
  const line=y+row+.5,hits=[];
  for(let i=0,j=contour.length-1;i<contour.length;j=i++){
   const [ax,ay]=contour[j],[bx,by]=contour[i];
   if((ay>line)===(by>line))continue;
   hits.push(Math.round(ax+(bx-ax)*(line-ay)/(by-ay)));
  }
  if(hits.length!==2)continue;
  const lo=Math.min(...hits),hi=Math.max(...hits);
  const left=[0,1,2].map(k=>median(lo-4,row,k)),right=[0,1,2].map(k=>median(hi+4,row,k));
  const grain=Array.from({length:31},(_,i)=>[0,1,2].map(k=>(read(875+i,row,k)-median(875+i,row,k))*.34));
  for(let col=Math.max(0,lo-x);col<Math.min(w,hi-x);col++){
   const weight=(x+col-lo)/Math.max(1,hi-lo),i=(row*w+col)*4;
   const grit=grain[col%31];
   for(let k=0;k<3;k++){
    // Color-match the adjacent boards on each side. Carry only restrained
    // same-row wood grain from the donor, not its distant book shadow.
    out.data[i+k]=left[k]+(right[k]-left[k])*weight+grit[k];
   }
   out.data[i+3]=255;
  }
 }
 g.putImageData(out,0,0);
 return target=>target.drawImage(patch,x,y);
}
export function attachScorePaper(dialog,head,copy,close,canvas){
 const style=document.createElement('style');
 style.textContent=manuscriptCss+`
 .town-score-dialog[open]{margin:auto!important;overflow:visible!important;border:0!important;background:none!important;box-shadow:none!important;padding:0 10px!important;max-width:min(510px,92vw)!important;text-align:center;color:#fff6df!important}
 .town-score-dialog::backdrop{background:#21180b82}
 body:has(.town-score-dialog[open]) #town-fps{visibility:hidden}
 .town-score-dialog h2{position:absolute!important;clip-path:inset(50%);overflow:hidden;inline-size:1px;block-size:1px;white-space:nowrap}
 .town-score-dialog .town-manuscript-paper{margin:0 auto;width:clamp(154px,65vw,320px);max-width:100%;filter:drop-shadow(0 5px 10px #170f08ae)}
 .town-score-dialog .town-score-line{margin:8px auto;max-width:27em;padding:0 4px;font-size:clamp(.82rem,3.8vw,.99rem);text-shadow:0 2px 5px #1d170e,0 0 9px #1d170e}
 .town-score-dialog .town-score-line p{margin:6px 0 0}
 .town-score-dialog .town-score-line p:last-child{font-weight:650}
 .town-score-dialog .town-score-close{position:relative!important;right:auto!important;top:auto!important;margin:5px auto 0;background:#f7e9cb;color:#3d3020;border:1px solid #ab8959;border-radius:9px;padding:5px 18px!important;min-width:44px;min-height:44px}
 @media(max-height:520px){.town-score-dialog .town-manuscript-paper{width:clamp(130px,40dvh,205px)}.town-score-dialog .town-score-line{font-size:.81rem;line-height:1.36}.town-score-dialog .town-score-line p{margin:3px 0}}
 `;
 document.head.append(style);
 const paper=document.createElement('div');paper.className='town-manuscript-paper';paper.hidden=true;
 // The source is a checked-in artwork literal, not dynamic/user HTML.
 paper.innerHTML=manuscriptSvg;dialog.insertBefore(paper,copy);
 let animations=[];
 return {
  prepare(use){
   for(const animation of animations)animation.cancel();animations=[];
   dialog.classList.toggle('town-score-dialog',use);paper.hidden=!use;
   copy.classList.toggle('town-score-line',use);close.classList.toggle('town-score-close',use);
   close.textContent=use?'放回桌上':'×';
   head.lang=use?'en':'zh-Hant';
  },
  animate(){
   if(matchMedia('(prefers-reduced-motion: reduce)').matches||!paper.animate)return;
   const source=scoreScreenPoint(canvas.getBoundingClientRect());
   animations=[paper.animate([
    {transform:scoreFlightTransform(source,paper.getBoundingClientRect()),opacity:.95},
    {transform:'translateY(7px) scale(.8) rotate(-4deg)',offset:.72},
    {transform:'none',opacity:1},
   ],{duration:575,easing:'cubic-bezier(.22,.68,.21,1)'}),
   copy.animate([{opacity:0},{opacity:1}],{duration:275,delay:260,fill:'backwards',easing:'ease-out'})];
  },
 };
}
