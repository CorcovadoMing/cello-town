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
export function createPondFish(image,buffer){
 const sprite=shapes.map(({bounds:[x,y,w,h],clip})=>{
  const canvas=buffer(w,h),g=canvas.getContext('2d');
  g.translate(-x,-y);g.clip(new Path2D(clip));g.filter="contrast(1.28) brightness(1.12)";g.drawImage(image,0,0);
  return canvas;
 });
 let clock=980,frames=0;
 const pond=new Path2D();
 pond.moveTo(135,660);pond.lineTo(287,675);pond.lineTo(344,723);pond.lineTo(395,784);
 pond.lineTo(383,824);pond.lineTo(327,864);pond.lineTo(283,921);pond.lineTo(139,925);pond.closePath();
 return {
  advance(ms){clock=980+Math.max(0,ms);if(ms>0)frames++;},
  reset(){clock=980;},
  paint(g){
   if(!clock)return;
   const visible=Math.min(1,clock/800);
   g.save();g.clip(pond);
   for(let i=0;i<sprite.length;i++){
    const p=fishPose(clock,i);if(!inPond(p.x,p.y))continue;
    const c=sprite[i],s=shapes[i],w=s.size*(.64+.36*p.turn),h=w*c.height/c.width;
    const depth=(.88+.12*Math.sin(clock*.0013+i*1.5));
    g.save();g.translate(p.x,p.y);
    g.rotate((p.vx>0?1:-1)*p.vy*.29);g.scale(p.vx>0?-1:1,1);
    g.globalAlpha=s.opacity*visible*depth*(.82+.18*p.turn);g.imageSmoothingEnabled=true;
    const stride=c.width/8;
    for(let k=0;k<8;k++){
     const f=k/8,tail=f*f*f;
     const dy=Math.sin(p.swim-f*2.8)*tail*h*.25;
     const end=k===7?stride:stride+.22;
     g.drawImage(c,k*stride,0,end,c.height,(f-.5)*w,-h/2+dy,w*end/c.width,h);
    }
    g.restore();
   }
   g.restore();
  },
  stats:()=>({frames,clock,fish:shapes.length}),
 };
}
