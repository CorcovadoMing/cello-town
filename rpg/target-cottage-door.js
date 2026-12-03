import {paintCottageRetouch} from './target-cottage-retouch.js?v=091';
import {doorSection,projectDoorEdge,projectExteriorLeafEnd,doorLeafOpacity} from './target-door-projection.js?v=352-solid-oak-end';
import {recoverCottageLeaf,drawExteriorClosedOak} from './target-door-texture.js?v=370-forged-exterior-pull';
// Coordinates refer to the unmodified 1672×941 target artwork. The visual
// opening and walkable doorstep are separate: never route into the collider.
export const cottageStep=Object.freeze({x:1262,y:438});
export const cottageNear=(actor,radius=110)=>Math.hypot(actor.x-cottageStep.x,actor.y-cottageStep.y)<=radius;
export const cottageDoorHit=({x,y})=>x>=1197&&x<=1327&&y>=217&&y<=408;

const sweep=560,hold=4300;
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function createCottageDoor(){
 let from=0,goal=0,changed=0,due=Infinity,approaching=false;
 function position(now,reduced=false){return reduced?goal:from+(goal-from)*ease((now-changed)/sweep);}
 function set(value,now,reduced){if(goal===value)return;from=position(now,reduced);goal=value;changed=now;}
 return {
  approach(){approaching=true;},
  arrive(now,reduced){if(!approaching)return false;approaching=false;set(1,now,reduced);due=now+hold;return true;},
  closeFrom(opening,now){from=opening;goal=0;changed=now;approaching=false;due=Infinity;},
  leave(now,reduced){approaching=false;due=Infinity;set(0,now,reduced);},
  advance(now,reduced){if(now>=due)this.leave(due,reduced);return position(now,reduced);},
  state(){return approaching?'approach':goal?'open':'closed';},
 };
}

export const ajarLeaf=Object.freeze({left:1196,top:217,hingeX:1198,hingeY:317});
export function ajarDoorPose(progress){
 const p=Math.max(0,Math.min(1,progress));
 const rest=Math.PI*0.33,angle=rest+(Math.PI*.495-rest)*p;
 return {width:Math.cos(angle)/Math.cos(rest),depth:1-.14*p,opacity:doorLeafOpacity(p)};
}
export function createCottageDoorArt(original,buffer,approvedClosedTexture=null,retouch=null,approvedAjar=null){
 const leaf=original||approvedClosedTexture?recoverCottageLeaf(original,buffer,approvedClosedTexture):null;
 const nativeClosed=approvedAjar?drawExteriorClosedOak(buffer):null;
 const aperture=new Path2D();
 aperture.moveTo(1198.5,394);aperture.lineTo(1198.5,276);
 aperture.bezierCurveTo(1198.5,243,1225,219,1256,219);
 aperture.bezierCurveTo(1290,219,1318,243,1324.5,271);aperture.lineTo(1325.5,394);
 aperture.closePath();
 const pieces=44;
 let palmShadow=null,palmShadowKey=null;
 function paintPalmContact(cx,opening,pose,point,scale,opacity){
  if(!nativeClosed||!pose?.palm||!point||opacity<=0)return false;
  const [sx,sy,,sh]=pose.rect,[px,py]=pose.palm,[rx,ry]=[Math.round(sx+pose.foot+px)-6,Math.round(sy+sh+py)-12];
  if(!palmShadow)palmShadow=buffer(16,28);
  if(palmShadowKey!==pose){
   const mark=palmShadow.getContext('2d');mark.clearRect(0,0,16,28);
   mark.drawImage(pose.sheet,rx,ry,12,24,2,2,12,24);
   mark.globalCompositeOperation='source-in';mark.fillStyle='#352213';mark.fillRect(0,0,16,28);
   mark.globalCompositeOperation='source-over';palmShadowKey=pose;
  }
  const hinge=projectDoorEdge(0,opening),latch=projectDoorEdge(1,opening);
  cx.save();cx.clip(aperture);
  // Limit hand-shaped contact darkening to the same rotating front
  // face. It accompanies the palm across real wood grain and never
  // darkens the revealed room or the character.
  cx.beginPath();cx.moveTo(hinge.x,hinge.top);cx.lineTo(latch.x,latch.top);
  cx.lineTo(latch.x,latch.bottom);cx.lineTo(hinge.x,hinge.bottom);cx.closePath();cx.clip();
  cx.globalAlpha=.29*opacity;
  cx.imageSmoothingEnabled=true;
  cx.filter='blur(0.65px)';
  cx.drawImage(palmShadow,point.x-8*scale+1.5,point.y-14*scale+1.1,16*scale,28*scale);
  cx.restore();return true;
 }
 return {paintPalmContact,paint(cx,progress,surround=true){
  if(approvedAjar&&!surround){
   if(progress>=1)return;
   // The recess and frame are structural plates. The upright wood face
   // itself owns the whole aperture at rest, then pivots away when used.
   const {left,top,right,bottom}=doorSection;
   cx.save();cx.clip(aperture);cx.globalAlpha=doorLeafOpacity(progress);
   if(progress===0)cx.drawImage(nativeClosed,left,top,right-left,bottom-top);
   else for(let i=0;i<pieces;i++){
    const here=projectDoorEdge(i/pieces,progress),there=projectDoorEdge((i+1)/pieces,progress);
    const w=nativeClosed.width/pieces;
    cx.drawImage(nativeClosed,w*i,0,w,nativeClosed.height,here.x,here.top,Math.max(.05,there.x-here.x)+.26,here.bottom-here.top);
   }
   if(progress>0){
    const {front,back}=projectExteriorLeafEnd(progress),width=back.x-front.x;
    if(width>.1){
     // Textured depth follows the same hinge as the face. This is a bevel
     // of the same moving oak leaf, not a stationary fill over the recess.
     cx.save();cx.beginPath();cx.moveTo(front.x,front.top);cx.lineTo(back.x,back.top);
     cx.lineTo(back.x,back.bottom);cx.lineTo(front.x,front.bottom);cx.closePath();cx.clip();
     const iw=Math.max(4,Math.round(nativeClosed.width*.055));
     cx.drawImage(nativeClosed,nativeClosed.width-iw,0,iw,nativeClosed.height,front.x,front.top,width,back.bottom-front.top);
     cx.fillStyle='rgba(56,32,18,.28)';cx.fillRect(front.x,front.top,width,back.bottom-front.top);
     cx.fillStyle='rgba(233,163,95,.24)';cx.fillRect(front.x,front.top,Math.min(1,width),back.bottom-front.top);
     cx.restore();
    }
   }
   cx.restore();return;
  }
  if(surround)paintCottageRetouch(cx,retouch);
  if(progress>=1)return;
  if(!leaf)throw Error('Legacy door artwork was not prepared');
  cx.save();cx.clip(aperture);cx.globalAlpha=doorLeafOpacity(progress);
  if(progress===0){
   const {left,top,right,bottom}=doorSection;
   cx.drawImage(leaf,left,top,right-left,bottom-top);
  }else{
   for(let i=0;i<pieces;i++){
    const u=i/pieces,s=(i+1)/pieces,here=projectDoorEdge(u,progress),there=projectDoorEdge(s,progress);
    const w=leaf.width/pieces,wide=Math.max(.05,there.x-here.x);
    cx.drawImage(leaf,w*i,0,w,leaf.height,here.x,here.top,wide+.26,here.bottom-here.top);
   }
  }
  cx.restore();
 }};
}
