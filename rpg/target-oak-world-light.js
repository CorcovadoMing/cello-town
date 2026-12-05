import {groundShadowTransform} from './target-batch-sun-rays.js?v=278-reuse-sun-ray';
export const oakLightRegion=Object.freeze({x:15,y:370,w:760,h:259});
export function makeOakLightWindow(buffer){
 const {x,y,w,h}=oakLightRegion,mask=buffer(w,h),g=mask.getContext('2d');
 // Terrain patch anchored to the root and the path, not the spawn photograph.
 g.translate(0,0);g.save();g.translate(336,136);g.rotate(.067);g.scale(359,109);
 const f=g.createRadialGradient(0,0,.36,0,0,1);
 f.addColorStop(0,'#000');f.addColorStop(.65,'rgba(0,0,0,.94)');f.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=f;g.fillRect(-1,-1,2,2);g.restore();
 return {image:mask,x,y,w,h,
  remove(ctx,lx,ly,ww,hh){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.82;ctx.globalCompositeOperation='destination-out';ctx.drawImage(mask,(x-lx)*ctx.canvas.width/ww,(y-ly)*ctx.canvas.height/hh,w*ctx.canvas.width/ww,h*ctx.canvas.height/hh);ctx.restore();},
  weight(px,py){const u=px-x-336,v=py-y-136,a=.067;
   return ((u*Math.cos(a)+v*Math.sin(a))/359)**2+((v*Math.cos(a)-u*Math.sin(a))/109)**2<1;}
 };
}
export function makeProjectedOakGround(buffer,oak,windowMask){
 const {x,y,w,h}=windowMask,s=2,tw=w/s,th=Math.ceil(h/s);
 const shadow=buffer(tw,th),g=shadow.getContext('2d'),light=buffer(tw,th),l=light.getContext('2d');
 const broad=buffer(tw,th),b=broad.getContext('2d');
 // Blue-green skylight under the tree, feathered across the land.
 b.save();b.translate((oak.root.x-x+47)/s,(oak.root.y-y+58)/s);b.rotate(.055);b.scale(285/s,96/s);
 const ambient=b.createRadialGradient(0,0,.1,0,0,1);
 ambient.addColorStop(0,'rgba(48,65,42,.36)');ambient.addColorStop(.66,'rgba(44,63,41,.23)');ambient.addColorStop(1,'rgba(43,62,43,0)');
 b.fillStyle=ambient;b.fillRect(-1,-1,2,2);b.restore();b.globalCompositeOperation='destination-in';b.drawImage(windowMask.image,0,0,tw,th);b.globalCompositeOperation='source-over';
  const apertures=[[-133,51,17,6],[-104,43,10,4],[-94,69,15,5],[-58,54,24,7],[-36,79,13,4],[-13,54,13,6],[12,43,18,6],[26,64,27,8],[51,49,13,5],[68,87,20,6],[97,62,14,5],[116,99,20,7],[144,75,11,4],[165,93,27,7],[193,119,16,5],[217,99,14,5],[232,109,24,8],[252,119,13,4],[271,109,17,5],[296,129,24,8],[323,133,12,4]];
  const pockets=Array.from({length:3},()=>buffer(tw,th));
  for(let i=0;i<apertures.length;i++){
   const [dx,dy,rx,ry]=apertures[i],phase=i*2.399963;
   const l=pockets[i%3].getContext("2d"),drift=0,pulse=.95;
   l.save();l.translate((oak.root.x+dx-x+drift)/s,(oak.root.y+dy-y+.48*drift)/s);l.rotate(.11+Math.sin(phase)*.18);l.scale(rx/s,ry/s);
   const shade=l.createRadialGradient(-.1,0,.12,0,0,1.16);
   shade.addColorStop(0,"rgba(255,229,161,"+(.79*pulse)+")");shade.addColorStop(.47,"rgba(251,215,138,"+(.57*pulse)+")");shade.addColorStop(1,"rgba(244,204,126,0)");
   l.fillStyle=shade;l.beginPath();l.moveTo(-.99,.13);l.bezierCurveTo(-.69,-.51,-.12,-.23,.04,-.86);l.bezierCurveTo(.35,-.29,.74,-.31,.99,.14);l.bezierCurveTo(.43,.25,.12,.92,-.21,.45);l.bezierCurveTo(-.43,.77,-.55,.39,-.99,.13);l.fill();l.restore();
  }
 const solar=groundShadowTransform(oak.root.y);
 const ashape=buffer(tw,th),a=ashape.getContext('2d');
 a.save();a.scale(1/s,1/s);a.translate(-x,-y);a.transform(...solar);oak.paintCanopy(a,0,false);a.restore();
 a.globalCompositeOperation='source-in';a.fillStyle='#454e39';a.fillRect(0,0,tw,th);a.globalCompositeOperation='source-over';
 const trunk=buffer(tw,th),r=trunk.getContext('2d');
 // Trunk starts at the actual foot; the top of the vertical trunk is
 // projected along the same solar vector, not along the walking path.
 const f=oak.root,tip={x:solar[2]*(-127)+f.x,y:solar[3]*(-127)+f.y};
 r.save();r.scale(1/s,1/s);r.translate(-x,-y);r.filter='blur(2.1px)';
 const ink=r.createLinearGradient(f.x,f.y,tip.x,tip.y);
 ink.addColorStop(0,'rgba(53,68,41,.57)');ink.addColorStop(.60,'rgba(59,72,46,.42)');ink.addColorStop(1,'rgba(59,72,46,0)');
 const dx=tip.x-f.x,dy=tip.y-f.y,n=Math.hypot(dx,dy),ux=-dy/n,uy=dx/n;
 r.fillStyle=ink;r.beginPath();r.moveTo(f.x-ux*18,f.y-uy*18);r.quadraticCurveTo(f.x+dx*.46-ux*10,f.y+dy*.46-uy*10,tip.x-ux*6,tip.y-uy*6);
 r.lineTo(tip.x+ux*6,tip.y+uy*6);r.quadraticCurveTo(f.x+dx*.51+ux*9,f.y+dy*.51+uy*9,f.x+ux*15,f.y+uy*15);r.closePath();r.fill();r.restore();
 const sunWash=buffer(tw,th),u=sunWash.getContext('2d');
 u.save();u.translate((oak.root.x-x+77)/s,(oak.root.y-y+64)/s);u.scale(310/s,108/s);
 const open=u.createRadialGradient(0,0,.1,0,0,1);open.addColorStop(0,'rgba(249,219,151,.24)');open.addColorStop(.68,'rgba(252,220,158,.16)');open.addColorStop(1,'rgba(249,219,151,0)');
 u.fillStyle=open;u.fillRect(-1,-1,2,2);u.restore();

 let rev=Symbol();
 function update(ms){
  const next=oak.casterRevision(ms);if(next===rev)return;rev=next;
  const gust=ms>0?Math.sin(ms/1735)*1.24+Math.sin(ms/822)*.48:0;
  g.clearRect(0,0,tw,th);g.drawImage(ashape,gust,.27*gust);
  l.clearRect(0,0,tw,th);l.drawImage(sunWash,0,0);
  l.globalCompositeOperation='destination-out';l.filter='blur(1.2px)';l.drawImage(shadow,0,0);l.filter='none';l.globalCompositeOperation='source-over';
  for(let i=0,t=ms/1000;i<pockets.length;i++){const drift=ms>0?Math.sin(t*.66+i*2.39996)*1.15:0;
   l.globalAlpha=.74+.21*Math.cos(t*.85+i*2.39996);l.drawImage(pockets[i],drift,.45*drift);}
  l.globalAlpha=1;
  l.globalCompositeOperation='destination-in';l.drawImage(windowMask.image,0,0,tw,th);l.globalCompositeOperation='source-over';
  g.globalCompositeOperation='destination-in';g.drawImage(windowMask.image,0,0,tw,th);g.globalCompositeOperation='source-over';
 }
 return {paint(ctx,ms){
  update(ms);ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.24;ctx.drawImage(broad,x,y,w,h);
  ctx.globalAlpha=.255;ctx.drawImage(shadow,x,y,w,h);ctx.globalAlpha=.59;ctx.drawImage(trunk,x,y,w,h);ctx.globalCompositeOperation='screen';ctx.globalAlpha=.93;ctx.drawImage(light,x,y,w,h);ctx.restore();
 }};
}
