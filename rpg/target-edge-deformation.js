const ease=(a,b,p)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
export function edgeGroveWind(ms,index,reach,bough=0){
 if(!(ms>0)||!(reach>0))return {x:0,y:0};
 const s=ms*.001,ph=index*2.3999632,g=Number.isFinite(bough)?Math.max(-1.6,Math.min(1.6,bough)):0;
 const r=ease(0,660,ms)*reach;
 return {x:r*(1.38*g+2.2*Math.sin(s*(1.72+index%4*.11)+ph)+.71*Math.sin(s*3.3+ph*.49)),
  y:r*(.62*Math.sin(s*2.71+ph*.72)+.38*g)};
}

export function steadiedAlpha(enabled,rest,warped){
 return enabled&&rest>=170?Math.max(0,rest*.32-warped):0;
}

export function deformEdge({ink,w,h,active,zone,neighbor,weight,blend,steadyCrown=false},o,tick,gust){
  o.set(ink);
  const poses=Array.from({length:54},(_,i)=>edgeGroveWind(steadyCrown?tick*.63:tick,i,1,gust));
  for(const k of active){
   const p=poses[zone[k]],other=poses[neighbor[k]],r=weight[k]/255,m=blend[k]/255;
   const dx=p.x+(other.x-p.x)*m,dy=p.y+(other.y-p.y)*m;
   const row=k/w|0,col=k%w;
   const xx=Math.max(0,Math.min(w-1.001,col-r*dx)),yy=Math.max(0,Math.min(h-1.001,row-r*dy));
   const x0=xx|0,y0=yy|0,u=xx-x0,v=yy-y0,j=(y0*w+x0)*4,j1=j+4,j2=j+w*4,j3=j2+4,out=k*4;
   const z0=(1-u)*(1-v)*ink[j+3],z1=u*(1-v)*ink[j1+3],z2=(1-u)*v*ink[j2+3],z3=u*v*ink[j3+3],alpha=z0+z1+z2+z3;
   // For this traced crown, never let a moving pixel drain a previously
   // painted leaf to transparency. Leave naturally empty source gaps alone.
   const fixed=steadiedAlpha(steadyCrown,ink[out+3],alpha);
   o[out+3]=alpha+fixed;
   for(let n=0;n<3;n++)o[out+n]=alpha+fixed<.5?0:(z0*ink[j+n]+z1*ink[j1+n]+z2*ink[j2+n]+z3*ink[j3+n]+fixed*ink[out+n])/(alpha+fixed);
  }

 return o;
}
