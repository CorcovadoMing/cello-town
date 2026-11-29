import {inPond} from './target-ground.js?v=080';

const smooth=(x)=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const pondWaveBounds=Object.freeze({x:0,y:567,width:400,height:374});
export const oldArcBounds=Object.freeze({x:0,y:722,width:194,height:167});
// Trace only the conspicuous ink-like rings visible in the actual source by
// the lily pads. Coordinates are local to the exact hand-painted aperture.
// Half-complete arcs are intentional: no inference over the pad leaves.
const painted=[
 [[54,13],[60,15],[63,19],[62,24],[57,27],[49,29]],
 [[58,12],[64,15],[66,20],[65,25],[62,27],[55,30]],
 [[40,34],[45,35],[48,38],[44,41],[39,42]],
 [[44,45],[41,47],[42,49],[48,51]],[[47,45],[45,47],[51,50]],
 [[178,74],[184,77],[188,81],[185,84],[180,86]],
 [[177,75],[180,77],[181,80],[178,83]],
 [[154,111],[161,115],[164,119],[164,122],[160,126]],
 [[160,114],[170,120],[174,126],[170,132],[163,138],[157,139]],
 [[167,114],[174,119],[178,122]],[[153,116],[157,119],[156,122]],
 [[99,126],[104,130],[112,134],[117,133]],
 [[14,139],[23,143],[31,144],[39,144]],
 [[28,142],[33,146],[45,148],[57,148]],
];
const pads=[
 [32,734,22,9],[20,754,22,9],[70,769,21,9],[90,781,19,10],[125,781,20,10],
 [42,798,24,12],[157,801,23,11],[88,796,22,10],[15,817,23,12],[118,812,25,14],
 [52,831,22,14],[83,826,26,16],[119,838,24,15],[20,841,25,15],[64,856,30,14],
 [79,819,23,22],
];
export function underPad(x,y,margin=1){
 return pads.some(([cx,cy,rx,ry])=>((x-cx)/(rx+margin))**2+((y-cy)/(ry+margin))**2<1);
}
function arcAt(x,y){
 let best=25,dx=0,dy=0;
 for(const a of painted)for(let i=1;i<a.length;i++){
  const [ax,ay]=a[i-1],[bx,by]=a[i],u=bx-ax,v=by-ay,len=u*u+v*v;
  const t=clamp(((x-ax)*u+(y-ay)*v)/len,0,1);
  const d=(x-ax-u*t)**2+(y-ay-v*t)**2;
  if(d<best){best=d;dx=-v/Math.sqrt(len);dy=u/Math.sqrt(len);}
 }
 return {weight:1-smooth(Math.sqrt(best)/4.55),dx,dy};
}
export function removePaintedPondArcs(plate){
 const context=plate.getContext('2d',{willReadFrequently:true});
 const {x,y,width:w,height:h}=oldArcBounds,frame=context.getImageData(x,y,w,h),frame0=frame.data.slice();
 const get=(x,y,k)=>frame0[(clamp(y,0,h-1)*w+clamp(x,0,w-1))*4+k];
 for(let j=3;j<h-3;j++)for(let i=0;i<w;i++){
  const px=x+i,py=y+j;
  if(!inPond(px,py))continue;
  const n=(j*w+i)*4,r=frame0[n],g=frame0[n+1],b=frame0[n+2];
  // Explicit geometry guards the pad centers, then supplement with olive
  // and petal color guards to preserve feathered bits and tiny silhouettes.
  if((underPad(px,py,-4)&&b<g+4)||g-b>10||r-g>10)continue;
  const a=arcAt(i,j);if(a.weight<.017)continue;
  const samples=[-8,-6,6,8].map(q=>[Math.round(i+a.dx*q),Math.round(j+a.dy*q)]).filter(([u,v])=>{
   const gg=get(u,v,1),bb=get(u,v,2);return gg-bb<9&&inPond(x+u,y+v)&&!underPad(x+u,y+v,-4);
  });
  if(samples.length<2)continue;
  for(let k=0;k<3;k++){
   const target=samples.reduce((s,[u,v])=>s+get(u,v,k),0)/samples.length;
   const fade=a.weight*.94;
   frame.data[n+k]=frame0[n+k]+(target-frame0[n+k])*fade;
  }
 }
 context.putImageData(frame,x,y);
 return plate;
}
export function pondRippleRadius(age,speed=.037){return age<0?0:4+age*speed;}
export function rippleEnvelope(age,duration){
 if(age<=0||age>=duration)return 0;
 return smooth(age/155)*(1-smooth((age-duration*.28)/(duration*.72)));
}
function safe(x,y){
 return !underPad(x,y,1.5)&&inPond(x,y)&&inPond(x+2,y)&&inPond(x,y-2);
}
// Continuous open seams of reflected sky, in several loose lanes across the
// pond. Each travels down/right, lengthens gently and disappears before the
// next arrives; none trace around the plants or rebuild a ripple ring.
const sheenLanes=[
 [11,606,6550,920,58,11.6,4.0,.83],
 [38,645,7330,2500,87,12.4,4.5,1.00],
 [75,675,7810,180,78,13.2,4.8,.91],
 [143,674,6930,3510,72,12.9,4.7,1.00],
 [195,721,7990,2550,65,10.3,4.8,.94],
 [214,764,7650,4300,61,9.1,4.3,.74],
 [157,842,8960,2860,70,11.0,4.3,.83],
];
export function surfaceSheen(elapsed,wind=0){
 if(!(elapsed>0))return [];
 const air=clamp(wind,-1.4,1.4),startup=smooth(elapsed/850);
 return sheenLanes.map(([x,y,dur,phase,len,vx,vy,gain],i)=>{
  const age=(elapsed+phase)%dur, t=age*.001,u=age/dur;
  const fade=smooth(u/.22)*(1-smooth((u-.74)/.26));
  return {i,x:x+vx*t+3.2*air,y:y+vy*t+1.5*air,len:len*(.79+.28*smooth(u)),
   gain:gain*fade*startup,clock:elapsed*.001};
 });
}
function traces(g,crest,offset,width,alpha,color){
 const {i,x,y,len,clock}=crest;
 g.lineWidth=width;g.strokeStyle=`rgba(${color},${alpha})`;
 g.beginPath();let active=false;
 // Avoid long single straight marks: refraction separates each highlight
 // into two or three softly shaped gaps without flickering on/off.
 for(let j=0;j<=34;j++){
  const u=j/34, px=x+len*u;
  const v=y+Math.sin(u*5.1+i*.57+clock*1.03)*(1.45+i%3*.35)+Math.sin(u*12.1+i)*.42
   +u*(4.1-i%3*2.2)+offset;
  const gap=Math.sin(u*13.8+i*1.41+clock*.42)>-.57;
  if(!safe(px,v)||!gap||(px<173&&v>714&&v<877)){active=false;continue;}
  if(active)g.lineTo(px,v);else{g.moveTo(px,v);active=true;}
 }
 g.stroke();
}
export function createPondWaves(){
 let cost=0,maxCost=0,frames=0;
 return {
  paint(g,{elapsed=0,wind=0,clip,ambient=true}={}){
   const t=performance.now();
   g.save();if(clip)g.clip(clip);
   if(ambient&&elapsed>0){
    g.lineCap='round';g.lineJoin='round';
    for(const crest of surfaceSheen(elapsed,wind)){
     if(crest.gain<.018)continue;
     // Broad faint transmitted edge, darker neighboring trough, then the
     // one translucent sky highlight reads even on the narrow view.
     traces(g,crest,1,7.0,crest.gain*.079,'152,226,220');
     traces(g,crest,3.8,2.8,crest.gain*.092,'11,51,60');
     traces(g,crest,0,2.95,crest.gain*.300,'173,235,224');
    }
   }
   g.restore();frames++;cost=performance.now()-t;maxCost=Math.max(cost,maxCost);
  },
  stats:()=>({frames,cost,maxCost}),
 };
}

// Travel through source pigments, not a blue surface overlay. Two long,
 // oblique wave trains shift a sampled highlight/refraction gradient down
 // the pond, with reduced coupling in the eddies immediately beside pads.
const flowRect={x:0,y:598,width:388,height:343};
export function makePondFlow(plate,buffer){
 const {x:X,y:Y,width:W,height:H}=flowRect,c=buffer(W,H),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(plate,X,Y,W,H,0,0,W,H);
 const rgb=g.getImageData(0,0,W,H).data,frame=g.createImageData(W,H),out=frame.data;
 const active=[],weights=new Float32Array(W*H);
 const rightSin=new Float32Array(W),rightCos=new Float32Array(W),leftSin=new Float32Array(W),leftCos=new Float32Array(W);
 for(let x=0;x<W;x++){
  rightSin[x]=Math.sin(x*.077);rightCos[x]=Math.cos(x*.077);
  leftSin[x]=Math.sin(x*.028);leftCos[x]=Math.cos(x*.028);
 }
 for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){
  const wx=X+x,wy=Y+y;if(underPad(wx,wy,4)||!safe(wx,wy))continue;
  let mask=1;
  for(const d of [5,12,20])if(!inPond(wx+d,wy-d))mask*=.53;
  if(underPad(wx,wy,13))mask*=.44;
  const n=y*W+x,i=n*4;
  mask*=.33+.67*smooth((rgb[i+2]-rgb[i]+25)/81);
  if(mask<.05)continue;active.push(n);weights[n]=mask;
 }
 const coeff=new Float32Array(H*4);
 let frames=0,cost=0,maxCost=0;
 return {
  advance(elapsed,wind){
   const t=performance.now(),ms=elapsed*.001;
   for(let y=0;y<H;y++){
    const f=y*.153-ms*2.24,q=y*.081-ms*1.13;
    coeff[y*4]=Math.cos(f);coeff[y*4+1]=Math.sin(f);
    coeff[y*4+2]=Math.cos(q);coeff[y*4+3]=Math.sin(q);
   }
   for(const n of active){
    const x=n%W,y=n/W|0,p=y*4,k=n*4,m=weights[n];
    const w1=rightSin[x]*coeff[p]+rightCos[x]*coeff[p+1],w2=leftSin[x]*coeff[p+2]+leftCos[x]*coeff[p+3];
    const dx=m*(.84*w1+.46*w2)*(1+.21*Math.abs(wind));
    const dy=m*(.43*w1-.38*w2);
    const sx=x-dx,sy=y-dy,ix=sx|0,iy=sy|0,u=sx-ix,v=sy-iy;
    const a=4*(iy*W+ix),b=a+W*4;
    for(let j=0;j<3;j++){
     const p0=rgb[a+j]+(rgb[a+j+4]-rgb[a+j])*u,p1=rgb[b+j]+(rgb[b+j+4]-rgb[b+j])*u;
     out[k+j]=p0+(p1-p0)*v;
    }
    out[k+3]=Math.round(255*m*.75);
   }
   g.putImageData(frame,0,0);frames++;cost=performance.now()-t;maxCost=Math.max(cost,maxCost);
  },
  paint(target){if(frames)target.drawImage(c,X,Y);},
  stats:()=>({frames,cost,maxCost,active:active.length}),
 };
}
