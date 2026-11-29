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
  leave(now,reduced){approaching=false;due=Infinity;set(0,now,reduced);},
  advance(now,reduced){if(now>=due)this.leave(due,reduced);return position(now,reduced);},
  state(){return approaching?'approach':goal?'open':'closed';},
 };
}

export function createCottageDoorArt(original,buffer){
 const leaf=buffer(126,184),paint=leaf.getContext('2d');
 // Recover the vertical grain directly from the painted leaf. Sample the
 // grain below the arch, above the existing hardware, and along the height
 // of the leaf; the aperture mask supplies the curved head.
 paint.drawImage(original,1222,262,14,127,0,0,126,184);
 for(const x of [31,62,92]){
  paint.fillStyle='rgba(51,27,12,.46)';paint.fillRect(x,0,1.35,184);
  paint.fillStyle='rgba(230,179,110,.18)';paint.fillRect(x+1.4,0,1,184);
 }
 const light=paint.createLinearGradient(0,0,126,0);
 light.addColorStop(0,'rgba(37,21,9,.21)');light.addColorStop(.32,'rgba(241,184,103,.13)');light.addColorStop(1,'rgba(41,22,9,.15)');
 paint.fillStyle=light;paint.fillRect(0,0,126,184);
 // The old handle remains an art sample, not a new icon.
 paint.drawImage(original,1207,310,14,25,98,94,14,25);
 const aperture=new Path2D();
 aperture.moveTo(1198.5,394);aperture.lineTo(1198.5,276);aperture.bezierCurveTo(1198.5,243,1225,219,1256,219);
 aperture.bezierCurveTo(1290,219,1318,243,1324.5,271);aperture.lineTo(1325.5,394);
 aperture.closePath();
 return {paint(cx,progress){
  if(progress>=1)return;
  cx.save();cx.clip(aperture);
  cx.globalAlpha=1-ease((progress-.65)/.35);
  cx.drawImage(leaf,1198,215,128-81*progress,180);
  cx.restore();
 }};
}
