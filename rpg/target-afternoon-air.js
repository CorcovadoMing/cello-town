// Dust/pollen is a light effect, not another asset. Keep it out of deep shade
// and use long, low-opacity individual paths instead of blanket snowfall.
export const airBounds=Object.freeze([
 {x:239,y:469,width:240,height:106},
 {x:714,y:494,width:275,height:139},
 {x:875,y:599,width:362,height:140},
]);
const TAU=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,v)=>{const x=clamp((v-a)/(b-a));return x*x*(3-2*x);};
export function airborneMote(seconds,i,bough){
 const seed=(i*.61803398875)%1,band=i%3;
 const duration=5.3+(i%5)*.87,day=seconds+seed*15.2;
 const cycle=((day/duration)%1+1)%1,box=airBounds[band];
 const movement=Math.sin(day*.65+i)*6+cycle*(19+i%5*8)+bough*7*cycle;
 const x=box.x+16+seed*(box.width-83)+movement;
 const y=box.y+box.height*.85-cycle*(35+(i*11)%43)+Math.sin(day*.97+i*.70)*4;
 const sun=smooth(box.x+6,box.x+37,x)*(1-smooth(box.x+box.width-41,box.x+box.width-6,x));
 const focus=(1+Math.sin(i*11+day*.49))*.21+.58;
 return {x,y,r:1.02+seed*.80,alpha:sun*focus*smooth(0,.16,cycle)*(1-smooth(.57,1,cycle))*(.22+seed*.42)};
}
export function makeAfternoonAir(){
 let visible=false;
 const motes=[];
 return {
  advance(elapsed,bough){
   visible=elapsed>0;
   if(!visible)return;
   const t=elapsed*.001,ramp=smooth(0,1.7,t);
   motes.length=0;
   for(let i=0;i<14;i++){const m=airborneMote(t,i,bough);m.alpha*=ramp;motes.push(m);}
  },
  clear(){visible=false;},
  paint(cx){
   if(!visible)return;
   cx.save();cx.fillStyle='#fbebba';
   for(const m of motes){
    if(m.alpha<.02)continue;
    // No shadowBlur: a tiny layered fill preserves the painted environment.
    cx.globalAlpha=m.alpha*.16;cx.beginPath();cx.ellipse(m.x,m.y,m.r*2.5,m.r*1.9,0,0,TAU);cx.fill();
    cx.globalAlpha=m.alpha;cx.beginPath();cx.ellipse(m.x,m.y,m.r,m.r*.80,0,0,TAU);cx.fill();
   }
   cx.restore();
  }
 };
}
