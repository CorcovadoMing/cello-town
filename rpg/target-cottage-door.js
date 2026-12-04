import {paintCottageRetouch} from './target-cottage-retouch.js?v=091';
import {doorSection,projectDoorEdge,projectExteriorOakPoint,projectExteriorOakColumn,exteriorLeafDepth,exteriorOakTop,doorLeafOpacity} from './target-door-projection.js?v=385-constant-oak-depth';
import {recoverCottageLeaf,drawExteriorClosedOak,paintNewOakDoor} from './target-door-texture.js?v=370-forged-exterior-pull';
// Coordinates refer to the unmodified 1672×941 target artwork. The visual
// opening and walkable doorstep are separate: never route into the collider.
export const cottageStep=Object.freeze({x:1262,y:438});
export const cottageNear=(actor,radius=110)=>Math.hypot(actor.x-cottageStep.x,actor.y-cottageStep.y)<=radius;
export const cottageDoorHit=({x,y})=>x>=1197&&x<=1327&&y>=217&&y<=408;

// Extend only a touch aimed near the visible solid frame and stone sill.
// Deliberately stay inside the doorway approach so the flowerbeds, barrel,
// benches and free path keep their original meaning.
export function solidFrontDoorTouchHit({x,y},cssWidth){
 if(![x,y,cssWidth].every(Number.isFinite)||cssWidth<=0)return false;
 const center=1262,half=Math.max(82,Math.min(101,22*1672/cssWidth));
 const left=Math.max(1171,center-half),right=Math.min(1343,center+half);
 if(x<left||x>right||y<202||y>444)return false;
 // The upper arch narrows without producing a hard point at its crown.
 if(y<251){const u=(x-center)/half,v=(y-251)/49;return u*u+v*v<=1;}
 // The step is accessible below the planks, not all the way into the grass.
 return y<=429||x>=1184&&x<=1335;
}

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
 const pieces=44,archSteps=16,upper=Array.from({length:archSteps+1},(_,i)=>exteriorOakTop(i/archSteps));
 const movingOak=nativeClosed?buffer(nativeClosed.width,nativeClosed.height):null;
 if(movingOak){
  const g=movingOak.getContext('2d'),{width:w,height:h}=movingOak;
  g.drawImage(nativeClosed,0,0);g.globalCompositeOperation='destination-in';
  g.beginPath();g.moveTo(0,h);
  for(let i=0;i<=64;i++)g.lineTo(w*i/64,h*exteriorOakTop(i/64));
  g.lineTo(w,h);g.closePath();g.fill();g.globalCompositeOperation='source-over';
 }
 // A separately milled edge from the same oak source, with no inherited
 // vertical plank boundaries, ring, lock or front-face wall texture.
 const oakDepth=approvedAjar?buffer(24,178):null;
 if(oakDepth){const g=oakDepth.getContext('2d');paintNewOakDoor(g,24,178,{interior:true});
  const line=g.createLinearGradient(0,0,24,0);
  line.addColorStop(0,'rgba(42,25,14,.44)');line.addColorStop(.68,'rgba(42,25,14,.16)');
  line.addColorStop(1,'rgba(226,164,104,.08)');g.fillStyle=line;g.fillRect(0,0,24,178);
 }
 function traceSurface(g,qs){g.beginPath();for(const [i,p] of qs.entries())i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);g.closePath();}
 function tile(g,image,sx,sw,sTop,sH,q){
  const [a,b,c,d]=q;
  if(b.x<=a.x+.001||sH<=0)return;
  g.save();traceSurface(g,q);g.clip();g.transform((b.x-a.x)/sw,(b.y-a.y)/sw,0,((c.y-b.y)+(d.y-a.y))/(sH*2),a.x,a.y);
  g.drawImage(image,sx,sTop,sw,sH,0,0,sw,sH);g.restore();
 }
 function prism(g,p,projectPoint=projectExteriorOakPoint,projectColumn=projectExteriorOakColumn){
  const [nearEnd,farEnd]=[0,exteriorLeafDepth].map(z=>[projectPoint(1,upper[archSteps],p,z),projectPoint(1,1,p,z)]);
  if(farEnd[0].x>nearEnd[0].x+.025){
   // Opaque core behind textured strips avoids antialiasing gaps, and
   // only the camera-facing solid end is drawn (not its hidden underface).
   const side=[nearEnd[0],farEnd[0],farEnd[1],nearEnd[1]];
   traceSurface(g,side);g.fillStyle='#59351f';g.fill();
   for(let i=0;i<12;i++){
    const a=exteriorLeafDepth*i/12,b=exteriorLeafDepth*(i+1)/12;
    const t=upper[archSteps],z=oakDepth.height;
    tile(g,oakDepth,i*2,2,t*z,(1-t)*z,[projectPoint(1,t,p,a),projectPoint(1,t,p,b),
      projectPoint(1,1,p,b),projectPoint(1,1,p,a)]);
   }
  }
  // Wood at the arch is the same leaf, backlit only across true top
  // segments that face the outdoor camera. No extra sill/card polygon.
  for(let i=0;i<archSteps;i++){
   const a=i/archSteps,b=(i+1)/archSteps,fa=upper[i],fb=upper[i+1];
   const A=projectPoint(a,fa,p),B=projectPoint(b,fb,p);
   const C=projectPoint(b,fb,p,exteriorLeafDepth),D=projectPoint(a,fa,p,exteriorLeafDepth);
   if((B.x-A.x)*(D.y-A.y)-(B.y-A.y)*(D.x-A.x)<=0)continue;
   traceSurface(g,[A,B,C,D]);g.fillStyle='#70472c';g.fill();
  }
  // Preserve the native closed oak/ring texture, sampled on the face
  // carrying those same already-calibrated two palms. Its arch is in
  // leaf coordinates, not a fixed outline that warps it during rotation.
  const w=movingOak.width/pieces,h=movingOak.height;
  for(let i=0;i<pieces;i++){
   const u=i/pieces,v=(i+1)/pieces;
   const a=projectColumn(u,p),b=projectColumn(v,p);
   if(b.x<=a.x+.001)continue;
   g.drawImage(movingOak,w*i,0,w,h,a.x,a.top,b.x-a.x+.26,a.bottom-a.top);
  }
 }

 let palmShadow=null,palmShadowKey=null;
 function paintPalmContact(cx,opening,pose,point,scale,opacity,projection=projectDoorEdge){
  if(!nativeClosed||!pose?.palm||!point||opacity<=0)return false;
  const [sx,sy,,sh]=pose.rect,[px,py]=pose.palm,[rx,ry]=[Math.round(sx+pose.foot+px)-6,Math.round(sy+sh+py)-12];
  if(!palmShadow)palmShadow=buffer(16,28);
  if(palmShadowKey!==pose){
   const mark=palmShadow.getContext('2d');mark.clearRect(0,0,16,28);
   mark.drawImage(pose.sheet,rx,ry,12,24,2,2,12,24);
   mark.globalCompositeOperation='source-in';mark.fillStyle='#352213';mark.fillRect(0,0,16,28);
   mark.globalCompositeOperation='source-over';palmShadowKey=pose;
  }
  const hinge=projection(0,opening),latch=projection(1,opening);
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
 return {paintPalmContact,paint(cx,progress,surround=true,projection=null){
  if(approvedAjar&&!surround){
   if(progress>=1)return;
   // The recess and frame are structural plates. The upright wood face
   // itself owns the whole aperture at rest, then pivots away when used.
   const {left,top,right,bottom}=doorSection;
   cx.save();cx.clip(aperture);cx.globalAlpha=doorLeafOpacity(progress);
   if(progress===0)cx.drawImage(nativeClosed,left,top,right-left,bottom-top);
   else prism(cx,progress,projection?.point,projection?.column);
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
