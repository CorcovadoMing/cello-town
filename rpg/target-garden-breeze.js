// Closed-form response: stable if a browser skips visual ticks, and shared
// between the main thread and the independently scheduled plant worker.
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
function unit(i){
 i=Math.imul(i^0x68c4f20b,0x27d4eb2d);i=Math.imul(i^(i>>>15),0x165667b1);
 return ((i^(i>>>13))>>>0)/4294967296;
}
const region=7200;
// Stretch a gust rather than shaking a leaf faster. Anchor the new clock
// near the first coast-in so entering the scene doesn't imply a long wait.
const stretch=1.7, strength=1.8, anchor=870;
const pacedTime=ms=>anchor+(ms-anchor)/stretch;
export function breezePulse(u,attack,sustain,recovery){
 if(u<=0||u>=attack+sustain+recovery)return 0;
 if(u<attack)return smooth(u/attack);
 if(u<attack+sustain)return 1-.16*smooth((u-attack)/sustain);
 return .84*(1-smooth((u-attack-sustain)/recovery))**1.65;
}
export function gustPressure(ms){
 if(!(ms>0))return 0;
 const t=pacedTime(ms),epoch=Math.floor(t/region);let air=0;
 for(let i=Math.max(0,epoch-1);i<=epoch;i++){
  const at=i*region+540+unit(13*i+2)*1350;
  const attack=390+unit(13*i+3)*560,sustain=430+unit(13*i+4)*880;
  const recovery=1130+unit(13*i+5)*1900;
  const direction=i%5===3?-1:1;
  air+=direction*(.60+unit(13*i+9)*.36)*breezePulse(t-at,attack,sustain,recovery);
 }
 return air*strength;
}
export function gardenPressure(ms){
 if(!(ms>0))return 0;
 // The clearing has a light prevailing draft even between the slow gusts.
 // Two different long periods avoid a still gap or a repeated sway loop.
 const gust=gustPressure(ms);
 const steady=smooth(ms/720)*(.78+.52*Math.sin(ms*.00145)+.15*Math.sin(ms*.0021+.8));
 return gust+steady*(1-.46*smooth(Math.abs(gust)/1.65));
}
export function woodyResponse(ms,lag=0){
 const t=ms-lag;
 return .27*gardenPressure(t-155)+.5*gardenPressure(t-485)+.23*gardenPressure(t-915);
}
export function localFlutter(ms,id,lag=0){
 const t=ms-lag;
 const flow=gardenPressure(t),speed=flow-gardenPressure(t-180);
 const carrier=Math.sin(t*(.0032+unit(id+231)*.0032)+unit(id+881)*6.28318);
 // A rippling leaf is liberated by local changes in pressure rather than
 // driven by a continuous independent sine during the calm between gusts.
 return carrier*Math.min(.64,Math.abs(flow)*.16+Math.abs(speed)*1.12);
}

// Each pocket of air has its own arrival and direction. Only part of the
// force is shared at long range, while elasticity supplies secondary motion.
const TAU=Math.PI*2;
export function localBend(ms,id,lag=0){
 if(!(ms>0))return 0;
 const t=ms-lag;
 const turn=unit(id*29+131)*TAU, rate=.00115+unit(id*19+297)*.00125;
 const eddy=Math.sin(t*rate+turn)+.38*Math.sin(t*(rate*.61)+turn*1.7);
 const stretch=Math.sin(t*(.00078+.00024*unit(id+380))+turn*.51);
 return smooth(ms/430)*(eddy*.81+stretch*.42);
}
