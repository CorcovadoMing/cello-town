import {inPond} from './target-ground.js?v=080';

export const pondFishPatch=Object.freeze({x:135,y:716,width:220,height:208});
// Fish A and B traced around the exact two silhouettes on the generated
// detail plate; do not carry over any of that plate's water or stones.
const shapes=[
 {bounds:[16,13,92,41],clip:'M 17 46 Q 20 41 29 35 Q 40 29 51 27 L 61 20 L 67 20 L 64 25 Q 78 24 88 26 Q 99 17 106 15 L 100 27 L 106 34 Q 95 35 87 32 Q 77 38 67 42 L 61 47 L 54 46 L 47 51 L 43 49 Q 23 51 17 46 Z',size:67,opacity:.97},
 {bounds:[102,49,72,36],clip:'M 105 77 Q 110 69 127 64 L 139 55 L 143 55 L 141 62 Q 151 61 159 62 Q 165 54 172 51 L 167 65 L 172 73 Q 163 74 156 69 Q 144 75 135 78 L 129 83 L 126 79 Q 109 83 105 77 Z',size:49,opacity:.86},
];
export function fishPose(ms,i){
 const t=Math.max(0,ms)*.001, a=t*(i?.205:.175)+(i?3.65:.18);
 const sway= Math.sin(a*2+.5)*(i?5:6);
 const x=(i?229:225)+(i?43:52)*Math.sin(a);
 const y=(i?862:785)+(i?22:26)*Math.cos(a)+sway;
 const vx=Math.cos(a), vy=-Math.sin(a);
 return {x,y,vx,vy,turn:Math.abs(vx),swim:t*(i?7.4:6.1)+i*1.25};
}
// Derivative of the actual pond route, including its vertical meander.
export function fishForward(ms,i){
 const rate=i?.205:.175, a=Math.max(0,ms)*.001*rate+(i?3.65:.18);
 const dx=(i?43:52)*Math.cos(a);
 const dy=-(i?22:26)*Math.sin(a)+2*(i?5:6)*Math.cos(a*2+.5);
 const l=Math.hypot(dx,dy);
 const ux=dx/l,uy=dy/l,sign=ux>=0?1:-1;
 const broadside=Math.min(1,Math.abs(ux)/.55);
 const width=(i?49:67)*(.40+.60*broadside*broadside*(3-2*broadside));
 return {ux,uy,speed:l*rate,width,angle:Math.atan2(uy*sign,ux*sign),sign};
}
const contacts=Object.freeze([[8100,37100,64900],[22600,50600,82300]].map(Object.freeze));
const surfaceCycle=97000,surfaceDuration=1620;
export function fishSurfaceLift(ms,i){
 const marks=contacts[i];
 if(!marks||!Number.isFinite(ms)||ms<0)return 0;
 const local=ms%surfaceCycle;
 for(const lift of marks){
  const delta=local-lift;
  if(delta< -1300||delta>850)continue;
  const ramp=1-Math.abs(delta)/(delta<0?1300:850);
  return ramp*ramp*(3-2*ramp);
 }
 return 0;
}
export function fishSurfaceContact(ms){
 if(!Number.isFinite(ms)||ms<0)return null;
 const period=Math.floor(ms/surfaceCycle),local=ms-period*surfaceCycle;
 for(let i=0;i<contacts.length;i++)for(const lift of contacts[i]){
  const age=local-lift;
  if(age<0||age>=surfaceDuration)continue;
  const at=period*surfaceCycle+lift,p=fishPose(at,i);
  const reach=(i===0?18:15)*(.66+.34*p.turn),x=p.x+Math.sign(p.vx)*reach,y=p.y-3;
  if(!inPond(x,y))continue;
  const progress=age/surfaceDuration;
  return {i,x,y,age,progress,alpha:Math.sin(Math.PI*Math.min(1,progress/.16)*.5)*(1-progress)**1.6,
   radius:3+29*(1-(1-progress)**1.45)};
 }
 return null;
}
export function createPondFish(image,buffer,{surface=false,contactMark=true}={}){
 const sprite=shapes.map(({bounds:[x,y,w,h],clip})=>{
  const canvas=buffer(w,h),g=canvas.getContext('2d');
  g.translate(-x,-y);g.clip(new Path2D(clip));g.filter=surface?"contrast(1.38) brightness(1.29) saturate(1.11)":"contrast(1.28) brightness(1.12)";g.drawImage(image,0,0);
  return canvas;
 });
 const frozenFishTime=980;
 const pose=(time,i)=>{
  const p=fishPose(time,i);
  if(!inPond(p.x,p.y))return null;
  return {...p,lift:surface?fishSurfaceLift(time,i):0};
 };
 let clock=frozenFishTime,frames=0;
 const pond=new Path2D();
 pond.moveTo(135,660);pond.lineTo(287,675);pond.lineTo(344,723);pond.lineTo(395,784);
 pond.lineTo(383,824);pond.lineTo(327,864);pond.lineTo(283,921);pond.lineTo(139,925);pond.closePath();
 return {
  advance(ms){clock=frozenFishTime+Math.max(0,ms);if(ms>0)frames++;},
  reset(){clock=frozenFishTime;},
  visibleCenters(ms){
   const time=frozenFishTime+Math.max(0,ms);
   return shapes.map((_,i)=>{
    const p=pose(time,i);
    return p?{x:p.x,y:p.y-3*p.lift}:null;
   });
  },
  paint(g){
   if(!clock)return;
   const visible=Math.min(1,clock/800);
   const contact=surface?fishSurfaceContact(clock):null;
   g.save();g.clip(pond);
   for(let i=0;i<sprite.length;i++){
    const p=pose(clock,i);if(!p)continue;
    const c=sprite[i],s=shapes[i],forward=surface&&!contactMark&&clock>980?fishForward(clock,i):null;
    const w=forward?.width??s.size*(.64+.36*p.turn),h=w*c.height/c.width;
    const depth=(surface?.94:.88)+(surface?.06:.12)*Math.sin(clock*.0013+i*1.5);
    const lift=p.lift;
    g.save();g.translate(p.x,p.y-3*lift);
    g.rotate(forward?.angle??(p.vx>0?1:-1)*p.vy*.29);g.scale(-(forward?.sign??(p.vx>0?1:-1)),1);
    g.globalAlpha=Math.min(1,s.opacity*visible*depth*(.82+.18*p.turn)+(surface?.07:0)+lift*.08);g.imageSmoothingEnabled=true;
    const stride=c.width/8;
    for(let k=0;k<8;k++){
     const f=k/8,tail=f*f*f;
     const dy=Math.sin(p.swim-f*2.8)*tail*h*.25;
     const end=k===7?stride:stride+.22;
     g.drawImage(c,k*stride,0,end,c.height,(f-.5)*w,-h/2+dy,w*end/c.width,h);
    }
    g.restore();
   }
   if(contact&&contactMark){
    // A brief mark at the fish's muzzle contact, not a ring that follows
    // the fish or appears in response to a tap.
    const {x,y,radius,alpha}=contact;
    for(let ring=0;ring<2;ring++){
     const r=radius-ring*7;
     if(r<3)continue;
     g.beginPath();g.ellipse(x,y,r,r*.39,-.08,0,Math.PI*2);
     g.lineWidth=ring?.65:1.15;
     g.strokeStyle=ring?'rgba(155,200,162,.62)':'rgba(244,241,185,.78)';
     g.globalAlpha=alpha*(ring?.52:.76);
     g.stroke();
    }
   }
   g.restore();
  },
  stats:()=>({frames,clock,fish:shapes.length,surface:surface?fishSurfaceContact(clock):null}),
 };
}
