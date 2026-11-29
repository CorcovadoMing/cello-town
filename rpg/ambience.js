import {umbrellaTop,umbrellaCoversGround,canopyCoversGround} from './rain-geometry.js?v=35';
// Pure bounded animation state; seed supplied once by app, no saved-state changes.
export function fishVariants(seed=1){let n=seed>>>0;const rand=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};const colors=['#ed923d','#f5dd91','#535a78','#d66f62','#757449'];for(let k=0;k<5;k++)rand();for(let i=colors.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[colors[i],colors[j]]=[colors[j],colors[i]];}return Array.from({length:3},(_,i)=>({color:colors[i],size:.8+rand()*.35,length:.78+rand()*.5,girth:.72+rand()*.65,fin:['round','fork','none'][Math.floor(rand()*3)]}));}
const defaultFish=fishVariants(1);
export function pondLife(time,reduced=false){const t=reduced?0:Math.max(0,time);return [0,1,2].map(i=>{const a=t/6400+i*2.1,cycle=(t+i*5700)%19000;return {x:140+Math.sin(a)*64,y:452+Math.cos(a*.83+i)*39,dir:Math.cos(a)>=0?1:-1,tail:reduced?0:Math.sin(t/150+i)*2,surface:!reduced&&cycle>16600?(cycle-16600)/2400:null};});}
// Analytic hysteresis: retain the incoming heading within a small turning zone.
export function flightDirection(phase){const speed=Math.cos(phase);return Math.abs(speed)<.1?(Math.sin(phase)>=0?1:-1):speed>=0?1:-1;}
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function reactVisitor(visitor,cat,attention=1){if(!visitor)return null;const distance=Math.hypot(visitor.x-cat.x,visitor.y-(cat.y-20));const notice=ease((110-distance)/55)*attention;return {...visitor,x:visitor.x+Math.tanh((visitor.x-cat.x)/22)*28*notice,y:visitor.y-(20+cat.paw*1.6+(cat.burst||0)*18)*notice,alert:notice};}
function gardenCore(time,reduced=false,story=true){
 const t=reduced?0:Math.max(0,time),cycle=t%30000,phase=t/2300,idleClock=Math.floor(t/30000)*23000+Math.min(cycle,20000)+Math.max(0,cycle-27000);
 const visitor=cycle<22000?{kind:['butterfly','bird','bee'][Math.floor(t/30000)%3],x:819+Math.sin(phase)*47,y:417+Math.cos(t/1900)*11,dir:flightDirection(phase),wing:reduced?0:Math.sin(t/90)}:null;
 const approach=story?ease((cycle-4000)/4000):0,retreat=ease((cycle-17000)/2500),engaged=approach*(1-retreat),track=819+Math.sin((t-600-Math.max(0,Math.min(1500,cycle-15500)))/2300)*40,idleX=820+Math.sin(idleClock/3000)*16;
 const aim=story&&!reduced&&cycle>=13000&&cycle<14500?Math.sin((cycle-13000)/1500*Math.PI):0;
 const wiggle=aim*Math.sin((cycle-13000)/1500*Math.PI*4)*4;
 const pounce=story&&!reduced&&cycle>=14500&&cycle<15500,burst=pounce?Math.sin((cycle-14500)/1000*Math.PI):0,jump=burst*18;
 const running=story&&!reduced&&cycle>=4000&&cycle<19500;
 const sit=reduced?0:Math.max(ease((cycle-20000)/700)*(1-ease((cycle-23200)/700)),cycle>=14000&&cycle<15500?Math.sin((cycle-14000)/1500*Math.PI):0),lie=reduced?0:ease((cycle-23200)/700)*(1-ease((cycle-27000)/700));
 const rest=sit+lie;
 const restStroll=reduced?0:-8*ease((cycle-27200)/650)*(1-ease((cycle-28800)/650)),groundY=535-43*engaged+restStroll;
 const cat={groundY,x:idleX+(track-idleX)*engaged+burst*10*flightDirection((t-600)/2300),y:groundY-jump,dir:engaged>.5?flightDirection((t-600)/2300):flightDirection(idleClock/3000),tail:reduced?0:Math.sin(t/550)*3,pounce,running,sit,lie,aim,wiggle,burst,paw:pounce?Math.sin((cycle-14000)/1500*Math.PI)*10:0,stride:reduced?0:Math.sin(t/(running?90:180))*(running?3:1.5)*(1-rest),phase:!story||cycle<4000?'idle':cycle<8000?'approach':cycle<14000?'chase':cycle<15500?'pounce':cycle<19500?'retreat':'idle'};
 const attention=reduced||!story?0:ease((cycle-6000)/1500)*(1-ease((cycle-16000)/2500));
 const reacted=reactVisitor(visitor,cat,attention);
 if(reacted&&attention>.1){const dx=reacted.x-cat.x;if(Math.abs(dx)>4)cat.dir=dx>0?1:-1;}
 cat.searching=story&&!reduced&&cycle>=15500&&cycle<18500;
 if(cat.searching){cat.stride*=cycle<17000?0:.25;cat.tail*=.5;}
 return {visitor:reacted,cat};
}
// Use ground travel, never the vertical pounce arc, to choose a readable body direction.
export function catFacing(vx,vy,fallback='right'){if(Math.hypot(vx,vy)<.008)return fallback;if(Math.abs(vy)>Math.abs(vx)*1.05)return vy<0?'up':'down';return vx<0?'left':'right';}
export function gardenLife(time,reduced=false,story=true){const result=gardenCore(time,reduced,story);const before=gardenCore(Math.max(0,time-16),reduced,story),after=gardenCore(time+16,reduced,story);let vx=after.cat.x-before.cat.x,vy=after.cat.groundY-before.cat.groundY;let fallback=result.cat.dir>0?'right':'left';if(!reduced&&Math.hypot(vx,vy)<.008){const earlier=gardenCore(Math.max(0,time-240),false,story);fallback=catFacing(result.cat.x-earlier.cat.x,result.cat.groundY-earlier.cat.groundY,fallback);}result.cat.facing=reduced?'right':catFacing(vx,vy,fallback);result.cat.groundVX=vx;result.cat.groundVY=vy;if(result.visitor&&!reduced){const bv=gardenCore(Math.max(0,time-8),false,story).visitor,av=gardenCore(time+8,false,story).visitor;if(bv&&av){const speed=av.x-bv.x;if(Math.abs(speed)>.012)result.visitor.dir=speed>0?1:-1;}}return result;}
// Original integer-grid sprites: O fur, L cheek/paws, S tabby, E eye, N nose.
const CAT_SIDE_WALK=[
'....................O....O..',
'....................OO..OO..',
'....................OOOOOO..',
'....................OSOOO...',
'....................OOOEOO..',
'.....................OLLLON.',
'..O.....OOOOOOOOOOOOOOLLLL..',
'.OO...OOOSOOOSOOOSOOOOOO....',
'.O...OOOOOSOOOSOOOSOOOOO....',
'.OO.OOOOOOOOOOOOOOOOOOOO....',
'..OOOOOOOOOOOOOOOOOOOOOO....',
'.....OOOOOOOOOOOOOOOOOO.....',
'......OOOOOOOOOOOOOOOO......',
'......OOO..........OOO......',
'......OO...........OO.......',
'......OO...........OO.......',
'......OO...........OO.......',
'......OO...........OO.......',
'......LLL..........LLL......'];
const CAT_SIDE_REST=[
'....................O....O..',
'....................OO..OO..',
'....................OOOOOO..',
'.......OOOOOOOOOOOOOOSOOO...',
'.....OOOOSOOOSOOOSOOOOEEOO..',
'....OOOOOOSOOOSOOOSOOOLLLON.',
'...OOOOOOOOOOOOOOOOOOOLLLL..',
'...OOOOOOOOOOOOOOOOOOOOO....',
'....OOOOOOOOOOOOOOOOOO......',
'..OOOOOOLLL......LLLLLL.....'];
const CAT_FRONT_WALK=[
'...O......O...',
'...OO....OO...',
'...OOOOOOOO...',
'...OSOSOSOO...',
'...OOEOOEOO...',
'...OLLLLLLO...',
'....LLNLLL....',
'....OLLLLO....',
'.....OOOO.....',
'....OOOOOO....',
'....SOOOOS....',
'....OOOOOO....',
'....SOOOOS....',
'....OOOOOO....',
'....OO..OO....',
'....OO..OO....',
'....OO..OO....',
'....OO..OO....',
'....OO..OO....',
'....LL..LL....'];
const CAT_FRONT_REST=[
'...O......O...',
'...OO....OO...',
'...OOOOOOOO...',
'...OSOSOSOO...',
'...OEEOOEEO...',
'...OLLLLLLO...',
'....LLNLLL....',
'...OOLLLLOO...',
'..OSOOOOOOSO..',
'..OOOOOOOOOO..',
'...LLL..LLL...'];
const CAT_BACK_WALK=[
'...O......O...', '...OOOOOOOO...', '...OOOOOOOO...', '...OOSSSSOO...',
'...OOOOOOOO...', '....OSSSSO....', '....OOOOOO....', '.....OOOO.....',
'....OSSSSO....', '...OOOOOOOO...', '...OSSSSSSO...', '...OOOOOOOO...',
'...OOOSSOOO...', '....OOSSOO....', '....OOSSOO....', '....OO..OO....',
'....OO..OO....', '....OO..OO....', '....OO..OO....', '....LL..LL....'];
const CAT_BACK_REST=[
'...O......O...', '...OOOOOOOO...', '...OOOOOOOO...', '...OOSSSSOO...',
'....OOOOOO....', '...OOSSSSOO...', '..OOOOOOOOOO..', '..OSSSSSSSSO..',
'..OOOOOOOOOO..', '...OOOSSOOO...', '....OOSSOO....'];
// Advance gait by actual ground distance: fast umbrella following cannot skate
// through the same tiny time-based foot wiggle used for a leisurely stroll.
export function petGaitCycle(speed=58){const u=Math.max(0,Math.min(1,(speed-37)/21));return 12+12*u*u*(3-2*u);}
export function advancePetGait(p,distance,speed=58){p.gaitPhase=((p.gaitPhase||0)+distance/petGaitCycle(speed)*Math.PI*2)%(Math.PI*2);return p.gaitPhase;}
export function articulatePaws(pixels,{h,vertical,phase,fur='O',shade='S',anchors=[6,9,19,22],sideForward=1,dogEndOn=false,back=false}){
 const top=h-5;
 for(const id of [...pixels.keys()]){const [x,y]=id.split(',').map(Number);if(y>=top&&(!dogEndOn||x<=12))pixels.delete(id);}
 // Diagonal pairs: rear-near + front-far, then rear-far + front-near.
 const legs=dogEndOn?[
  {x:6,far:true,p:0},{x:8,far:true,p:Math.PI},
  {x:5,far:false,p:Math.PI},{x:10,far:false,p:0}
 ]:vertical?[{x:5,far:true,p:0},{x:8,far:true,p:Math.PI},{x:4,far:false,p:Math.PI},{x:9,far:false,p:0}]:anchors.map((x,i)=>({x,far:i%2===1,p:[0,Math.PI,Math.PI,0][i]}));
 for(const leg of legs.sort((a,b)=>Number(b.far)-Number(a.far))){
  const t=((phase+leg.p)/(Math.PI*2)%1+1)%1;
  // Paw is planted for half a cycle, travels backward relative to the body,
  // then lifts and swings forward. Hip stays attached to the same silhouette.
  const swing=t<.5?1-4*t:-1+4*(t-.5),lift=t<.5?0:Math.sin((t-.5)*Math.PI*2)*2;
  // The horizontal dog atlas faces left; the horizontal cat atlas faces right.
  const dx=vertical?0:Math.round(swing*2)*sideForward;
  const depth=dogEndOn?(leg.far?3:1):(leg.far?1:0);
  const projected=vertical?Math.round(swing)*(dogEndOn&&back?-1:1):0;
  const end=Math.min(h-1,h-1-depth-Math.round(lift)+projected);
  for(let y=top;y<=end;y++){const x=leg.x+Math.round(dx*(y-top)/Math.max(1,end-top));for(let k=0;k<2;k++)pixels.set((x+k)+','+y,y===end?'L':leg.far?shade:fur);}
 }
}
// Keep the paw line at the world anchor. Move head, shoulders and rump at
// staggered phases, rather than translating the whole animal and its shadow.
export function groundedShakePixels(pixels,{h,pose,kind}){
 const cat=kind==='cat',top=h-(cat?6:4),far=[cat?9:11,cat?21:26],near=[cat?6:8,cat?18:23];
 const fur=cat?'O':'C',shade=cat?'S':'D',bodyHeight=.68+.32*pose.stand;
 const out=new Map(),foot=h-1;
 for(const [id,k] of pixels){
  const [x,y]=id.split(',').map(Number);
  if(y>=top)continue;
  const part=cat?(x>=20?'head':x<=5?'tail':'body'):(x<=12?'head':x>=30?'tail':'body');
  const weight=Math.min(1,(foot-y)/Math.max(1,foot-top+2));
  const dx=Math.round(pose[part]*weight),yy=foot-(foot-y)*bodyHeight;
  // Round only at draw-grid resolution so the sprite stays crisp.
  out.set((x+dx)+','+Math.round(yy),k);
 }
 const footTop=Math.round(foot-(foot-top)*bodyHeight);
 for(const [feet,isFar] of [[far,true],[near,false]]){
  for(const x of feet){
   const end=foot-(isFar?1:0);
   for(let y=footTop;y<=end;y++)for(let i=0;i<2;i++)out.set((x+i)+','+y,y===end?'L':isFar?shade:fur);
  }
 }
 return out;
}
export function sampleGroundedShake(u,kind='dog'){
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
 const stand=smooth(u/.24)*smooth((1-u)/.15);
 const beat=(u-.24)/.61;
 const wave=(lag,amplitude)=>{
  const p=(beat-lag)/(1-lag);
  return p<=0||p>=1?0:Math.sin(Math.PI*p)**.8*Math.sin((kind==='cat'?11:9)*Math.PI*p)*amplitude*(kind==='cat'?.78:1);
 };
 return {stand,head:wave(0,2.2),body:wave(.12,1.55),tail:wave(.23,2),spray:Math.max(0,Math.sin(Math.PI*Math.max(0,Math.min(1,beat))))};
}
function petBodyPixels(pixels,h,pose,kind){return pose?groundedShakePixels(pixels,{h,pose,kind}):pixels;}
export function drawGardenCat(g,c){
 const facing=c.facing||(c.dir<0?'left':'right'),vertical=facing==='up'||facing==='down',back=facing==='up',rest=Math.max(c.lie||0,c.sit||0),playing=!!c.pounce||(c.paw||0)>.1,tucked=!c.wetShake&&!playing&&rest>.6;
 const rows=vertical?(back?(tucked?CAT_BACK_REST:CAT_BACK_WALK):(tucked?CAT_FRONT_REST:CAT_FRONT_WALK)):(tucked?CAT_SIDE_REST:CAT_SIDE_WALK),pixels=new Map(),w=rows[0].length,h=rows.length,put=(x,y,k)=>pixels.set(x+','+y,k);
 rows.forEach((row,y)=>[...row].forEach((k,x)=>{if(k!=='.'){if(back&&y<8)k=k==='E'||k==='L'||k==='N'?'O':k;put(x,y,k)}}));
 if(back){for(const[x,y]of[[7,h-7],[7,h-6],[8,h-5],[9,h-4],[10,h-3],[11,h-3],[12,h-4],[12,h-5]]){put(x,y,'S');put(x,y+1,'O');}}
 if(c.calico){for(let y=Math.floor(h*.45);y<Math.floor(h*.7);y++)for(let x=Math.floor(w*.48);x<Math.floor(w*.68);x++)if(pixels.get(x+','+y)==='O')put(x,y,'H');}
 if(!vertical&&!tucked){for(const[x,y]of[[23,2],[22,3],[23,3],[24,3],[22,4],[23,4],[24,4],[23,5]])put(x,y,'E');put(22,3,'W');put(23,4,'I');}
 // Replace the stationary leg pixels, rather than drawing a tiny extra paw
 // beside them. Resting / reaching / airborne poses retain their own anatomy.
 if(!tucked&&!playing&&((c.moving??c.running)||Math.abs(c.stride||0)>.01))articulatePaws(pixels,{h,vertical,phase:c.gaitPhase??((c.stride||0)>0?1:4)});
 if(!back){const y=vertical?8:(tucked?4:7);for(let x=vertical?5:10;x<(vertical?9:16);x++)if(pixels.get(x+','+y)==='O')put(x,y,'H');}
 if(!tucked&&(c.aim||0)>.05){const amount=c.aim,compressed=new Map();for(const[id,k]of pixels){const[x,y]=id.split(',').map(Number),ny=Math.round(h-1-(h-1-y)*(1-.28*amount));compressed.set((x+(!vertical&&y>8?Math.round((c.wiggle||0)*.25):0))+','+ny,k);}pixels.clear();for(const[id,k]of compressed)pixels.set(id,k);}
 if(playing){
  // Extended forelegs and trailing hocks make a real reach/pounce silhouette;
  // ground shadow and airborne translation still come from the original timeline.
  if(!vertical){for(const id of [...pixels.keys()]){const[x,y]=id.split(',').map(Number);if(x>=19&&y>=h-6)pixels.delete(id);}
   const lift=Math.round(Math.min(3,(c.paw||0)*.25));for(let i=0;i<11;i++){const yy=c.pondPaw?h-5+Math.floor(i*.3):12-Math.floor(i*.3)-lift;put(20+i,yy,'O');put(20+i,yy+1,'L');}put(30,c.pondPaw?h-1:10-lift,'L');
   for(let i=0;i<4;i++){put(6-i,h-5+i,'S');put(5-i,h-5+i,'O');}}
  else{for(const id of [...pixels.keys()]){const[x,y]=id.split(',').map(Number);if((x<=5||x>=8)&&y>=h-6)pixels.delete(id);}
   for(let i=0;i<5;i++){put(3-i,10-i,'O');put(10+i,10-i,'O');}put(-2,5,'L');put(15,5,'L');}
 }

 if(!vertical&&c.greetingTail>.1){
  for(const id of [...pixels.keys()]){const [x,y]=id.split(',').map(Number);if(x<6&&y<h-3)pixels.delete(id);}
  const rise=Math.round(c.greetingTail*4);
  for(let k=0;k<=rise+6;k++){
   const x=Math.max(1,8-k),y=h-7-k;
   if(y>=-1){put(x,y,'S');put(x+1,y,'O');}
  }
 }
 if(!vertical&&c.pondLean>.06){
  const front=[];
  for(const [id,color] of pixels){const [x,y]=id.split(',').map(Number);
   if(x>=w-13&&y<h-4){front.push([x,y,color]);pixels.delete(id);}
  }
  for(const [x,y,color] of front){
   const weight=ease((x-(w-13))/9)*c.pondLean;
   put(x+Math.round(weight*3),Math.min(h-4,y+Math.round(weight*3)),color);
  }
 }
 if(!c.wetShake&&!c.moving&&!back&&c.socialPaw>.08){
  const reach=Math.round(c.socialPaw*4),px=vertical?w-3:w-8,py=h-4;
  for(let dx=0;dx<=reach;dx++){put(px+dx,py-Math.round(dx*.36),'O');put(px+dx,py+1-Math.round(dx*.36),'L');}
 }
 if(!c.wetShake&&!c.moving&&c.groom>.1){const px=vertical?4:w-7;put(px,h-3-Math.round(c.groom*5),'L');put(px,h-2-Math.round(c.groom*5),'O');}
 const colors=c.palette||{W:'#fff0cb',I:'#b9854a',H:'#e9aa62',O:'#d58b43',L:'#f4d4a0',S:'#a6572f',E:'#353b32',N:'#824b3a'},size=c.palette?1:1.10,scale=1.35*size;
 g.save();g.translate(c.x,c.groundY??c.y);g.fillStyle='#3f58372a';g.beginPath();g.ellipse(0,4,(vertical?11:20)*size,2.5,0,0,Math.PI*2);g.fill();g.translate(0,c.y-(c.groundY??c.y));if(!vertical&&facing==='left')g.scale(-1,1);g.scale(scale,scale);g.translate(-w/2,-h+2);
 // Four-neighbour one-pixel outline gives crisp stepped edges, not antialiased ellipses.
 const body=petBodyPixels(pixels,h,c.wetShake,'cat');
 g.fillStyle='#74533a';for(const id of body.keys()){const[x,y]=id.split(',').map(Number);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!body.has((x+dx)+','+(y+dy)))g.fillRect(x+dx,y+dy,1,1);}
 for(const[id,k]of body){const[x,y]=id.split(',').map(Number);g.fillStyle=colors[k];g.fillRect(x,y,1,1);}
 if(vertical&&!back&&!tucked){g.fillStyle='#fff0cb';g.fillRect(5,4,1,1);g.fillRect(8,4,1,1);}
 g.restore();if(c.wetShake?.spray>.14)drawPetShake(g,c.x,c.groundY??c.y,c.wetShake);
}
// Small pond sprites retain a crisp painted edge at the original map scale.
export function drawPondFish(g,f,v){
 g.save();g.translate(f.x,f.y);g.scale(f.dir*v.size*v.length,v.size*v.girth);
 const path=(color,coords,opacity=.9)=>{
  g.fillStyle=color;g.globalAlpha=opacity;g.beginPath();
  g.moveTo(coords[0],coords[1]);for(let i=2;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);
  g.closePath();g.fill();
 };
 const tail=f.tail;
 if(v.fin==='round')path(v.color,[-6,-1,-13,-4+tail,-16,-2+tail,-16,2+tail,-13,5+tail,-6,1],.69);
 if(v.fin==='fork')path(v.color,[-6,-1,-16,-5+tail,-15,-1+tail,-12,tail,-15,1+tail,-16,5+tail,-6,1],.72);
 if(v.fin==='none')path(v.color,[-6,-1,-12,-2+tail,-14,tail,-12,2+tail,-6,1],.70);
 path(v.color,[1,-3,4,-3,2,-6,-1,-5,-4,-3],.59);
 path(v.color,[3,2,1,5,-3,5,-4,3],.66);
 path(v.color,[-9,-1,-6,-2,-4,-3,0,-4,5,-4,7,-3,9,-1,9,1,7,2,5,3,0,4,-4,3,-7,2,-9,1]);
 // Species keep their existing seeded pigments; transparent accents catch
 // the small reflective highlights without flattening the whole body.
 g.globalAlpha=.39;g.fillStyle='#243c42';g.fillRect(-4,2,7,1);g.fillRect(3,1,1,2);
 g.globalAlpha=.45;g.fillStyle='#fff0bc';g.fillRect(-4,-2,4,1);g.fillRect(0,-3,3,1);
 if(v.fin==='round'){g.fillRect(-4,0,2,1);g.fillRect(1,-1,2,1);}
 if(v.fin==='fork'){g.globalAlpha=.39;g.fillStyle='#364744';g.fillRect(-3,-1,2,2);g.fillRect(0,-1,1,2);}
 g.globalAlpha=.82;g.fillStyle='#253839';g.fillRect(6,-1,1.4,1.4);
 g.globalAlpha=.62;g.fillStyle='#fff4cf';g.fillRect(6,-1,.6,.6);
 g.restore();
}
export function drawPondLife(g,time,reduced,variants=defaultFish){
 g.save();g.beginPath();g.rect(48,388,187,135);g.clip();
 for(const [i,f] of pondLife(time,reduced).entries()){
  drawPondFish(g,f,variants[i]);
  if(f.surface!==null){g.globalAlpha=(1-f.surface)*.55;g.strokeStyle='#e2f0d9';g.lineWidth=1.2;
   g.beginPath();g.ellipse(f.x,f.y,5+f.surface*19,2+f.surface*7,0,0,Math.PI*2);g.stroke();g.globalAlpha=1;}
 }
 g.restore();
}
// Authored tiny visitors: species-specific markings ride the existing wingbeat.
// No spawn, trajectory, timing, direction or attention-state changes here.
export function drawGardenVisitor(g,v){
 if(!v)return;g.save();g.translate(v.x,v.y);g.scale(v.dir,1);
 const oval=(x,y,rx,ry,angle,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,angle,0,Math.PI*2);g.fill();};
 const dot=(x,y,w,h,c)=>oval(x+w/2,y+h/2,w/2,h/2,.1,c);
 const beat=Math.abs(v.wing);
 if(v.kind==='butterfly'){
  for(const side of[-1,1]){const x=side*4.2,w=2.4+beat*2;
   oval(x,-2,w+1,5.4,side*.28,'#a97550');oval(x,-2,w,4.6,side*.28,'#f3ce83');
   oval(side*3.4,3,w*.83,3.3,-side*.35,'#b58361');oval(side*3.4,2.7,w*.66,2.6,-side*.35,'#eab888');
   oval(side*4.7,-3.2,Math.max(.7,w*.28),1.5,side*.2,'#fff0c3');
   oval(side*4.6,.2,.85,1.1,0,'#a16c55');dot(side>0?6:-7,-5,1,1,'#fff5d7');
  }
  dot(-1,-3,2,8,'#77634b');dot(-1,-4,2,2,'#514e3e');
  dot(-3,-6,1,1,'#77634b');dot(-2,-5,1,2,'#77634b');dot(2,-6,1,1,'#77634b');dot(1,-5,1,2,'#77634b');
 }else if(v.kind==='bee'){
  oval(-3,-4.5,4.2,2+beat*2,-.4,'#c2d7ce');oval(-2,-4.8,3.1,1.2+beat*1.8,-.4,'#f7f4d8');
  oval(1,-4.2,3.3,1.8+beat*1.4,.4,'#dce7d6');
  oval(-1,0,6.3,3.8,0,'#765b3e');oval(-1,-.3,5.7,3.1,0,'#e9b94e');
  dot(-4,-2.5,1.8,5,'#8b653b');dot(0,-3,1.8,6,'#795a38');dot(-3,-2,2,1,'#ffe299');
  oval(5.2,-.7,2.7,2.8,0,'#8b6a44');dot(6,-2,1.3,1.6,'#343d32');dot(6,-2, .6,.6,'#fff7db');
  dot(7,0,1,1,'#e8b986');dot(4,-5,1,2,'#7c6544');dot(-4,3,1,2,'#7c6544');dot(1,3,1,2,'#7c6544');
 }else{
  // A blue garden songbird, with cream cheek and layered flight feathers.
  g.fillStyle='#597b89';g.beginPath();g.moveTo(-6,0);g.lineTo(-12,-3);g.lineTo(-10,3);g.closePath();g.fill();
  oval(0,0,7.6,4.5,0,'#577a8d');oval(1,1.6,5.5,2.5,0,'#d7d7b7');
  oval(-2,-2.8,6.2,1.8+beat*3.5,-.4,'#86a9b9');oval(-3,-3.3,4.3,1+beat*2,-.4,'#b9d0cd');
  dot(-6,-3,2,1,'#e0e4ce');dot(-4,-2,2,1,'#6b90a0');
  oval(5,-2,3.4,3.5,0,'#789bac');oval(6,-.7,1.8,1.5,0,'#f0e5be');
  dot(5.3,-3,1.5,1.5,'#354b49');dot(5.3,-3,.6,.6,'#fff7df');
  g.fillStyle='#cea55f';g.beginPath();g.moveTo(8,-2);g.lineTo(11,-.8);g.lineTo(8,.3);g.closePath();g.fill();
  dot(3,4,2,1,'#a88a58');dot(5,3,2,1,'#a88a58');
 }
 g.restore();
}
export function drawGardenLife(g,time,reduced,context=null){const {visitor:v,cat:c}=context?.life||gardenLife(time,reduced);g.save();drawGardenVisitor(g,v);

drawGardenCat(g,c);g.restore();}

// Uses the owning app's single gameWeather snapshot; never a second schedule.
export function townWeather(time,key,reduced=false){const t=reduced?0:Math.max(0,time);if(key==='rain')return Array.from({length:42},(_,i)=>({x:(i*137+t*.017)%960,y:(i*89+t*.072)%560,length:7+i%4}));if(key==='breeze')return Array.from({length:7},(_,i)=>({x:(i*157+t*.025)%960,y:85+i*64+Math.sin(t/1600+i)*9,length:22+i%3*7}));return [];}
export function drawTownWeather(g,time,key,reduced,excludeRects=[]){
 g.save();g.beginPath();g.rect(0,0,960,560);g.clip();
 if(key==="sun"){
  // Quiet warm corner glow, not conspicuous sparkling crosses.
  const light=g.createRadialGradient(790,75,10,790,75,240);light.addColorStop(0,"#fff6bb25");light.addColorStop(1,"#fff6bb00");g.fillStyle=light;g.fillRect(550,0,410,310);
  g.fillStyle="#f7efc650";for(let i=0;i<4;i++){const x=672+i*48,y=119+i*18+(reduced?0:Math.sin(time/4200+i)*2);g.fillRect(Math.round(x),Math.round(y),i%2?1:2,1);}
 }else if(key==="rain"){
  for(const d of rainLandings(time,reduced,excludeRects)){
   if(d.phase==="fall") {g.strokeStyle="#dce9e0";g.globalAlpha=d.opacity;g.lineWidth=d.width;g.beginPath();g.moveTo(d.x-d.length*.04,d.y-d.length);g.lineTo(d.x,d.y);g.stroke();g.globalAlpha=1;}
   else if(d.phase==="impact"){
    const p=d.progress;g.globalAlpha=(1-p)*.42;
    if(d.surface==="water") {g.save();g.beginPath();g.rect(48,388,187,135);g.clip();g.strokeStyle="#e2efe4";g.lineWidth=1;g.beginPath();g.ellipse(d.landingX,d.landingY,2+p*8,1+p*3,0,0,Math.PI*2);g.stroke();g.restore();}
    else {g.fillStyle="#dce3cc";const spread=1+p*3,lift=Math.sin(p*Math.PI)*3;g.fillRect(Math.round(d.landingX-spread),Math.round(d.landingY-lift),1,1);g.fillRect(Math.round(d.landingX+spread),Math.round(d.landingY-lift),1,1);if(p<.35)g.fillRect(d.landingX,d.landingY,2,1);}
    g.globalAlpha=1;
   }
  }
 }else if(key==="breeze")drawMeadowMist(g,time,reduced);
 g.restore();
}
// Explicit world contacts: water, open ground and exposed bed soil.
// Each impact is the continuation of its own approaching drop, not another RNG.
export function rainLandings(time,reduced=false,excludeRects=[]){
 const points=[[752,420],[804,425],[846,420],[889,422],[754,459],[795,461],[841,460],[891,461],[750,499],[797,496],[846,499],[890,499],[82,424],[126,465],[183,492],[214,414],[398,263],[529,207],[738,267],[574,395],[389,439],[637,415],[690,379],[511,507],[239,345],[366,329],[479,352],[609,340],[705,347],[466,459]];
 const t=reduced?0:Math.max(0,time),impact=420;
 return points.map(([landingX,landingY],id)=>{
  const depth=landingY<300?0:landingY<400?1:2,fall=[800,720,650][depth],cycle=fall+1000;
  const age=(t+id*197)%cycle,surface=landingX>=48&&landingX<=235&&landingY>=388&&landingY<=523?"water":"ground";
  const phase=age<fall?"fall":(!reduced&&age<fall+impact?"impact":"rest");
  const remain=Math.max(0,1-age/fall);
  return {id,cycle,age,depth,fallDuration:fall,opacity:[.42,.52,.62][depth],width:[1,1.2,1.4][depth],length:[8,11,14][depth],landingX,landingY,surface,phase,x:landingX-remain*3,y:landingY-remain*84,progress:Math.max(0,(age-fall)/impact)};
 }).filter(d=>!excludeRects.some(r=>d.landingX>=r.x&&d.landingX<=r.x+r.w&&d.landingY>=r.y&&d.landingY<=r.y+r.h));
}


export function restTailMotion(time,reduced=false){if(reduced)return{cat:0,dog:0};const t=Math.max(0,time),c=t%17800,d=t%23100;const pulse=(v,start,duration,turns,amplitude)=>{if(v<start||v>start+duration)return 0;const u=(v-start)/duration;return Math.sin(u*Math.PI)*Math.sin(u*Math.PI*turns)*amplitude;};return{cat:pulse(c,14500,900,2.5,2.7),dog:pulse(d,17400,1300,4,3.8)};}
export function drawBenchLife(g,time,reduced,context=null){const flick=restTailMotion(time,reduced);const breath=reduced?0:Math.sin(time/1350)*.7;if(!context?.benchCatActive){g.save();
// Original pixel calico: flat torso, chin on outstretched paws, irregular patches.
const loaf=[
'....C....D..............................',
'....CC..DD.........CCCCCC...............',
'....CCCDDD...CCCCCDDCCCCOOOCCC...........',
'....CCCCCCCCCCCCDDDDCCCOOOOCCCC..........',
'...CCCCCCCCCCCCCDDDDCCCOOOOCCCCC.........',
'..CCEECCCCCCCCCCCCCCCCCCCCCCCCCC........',
'.NCCCCLLLCCCCCCCCCCCCCCCCCCCCCCCC........',
'..LLLLLLLLLLLLLLLLLLLLLLLLLLLLLL........',
'...LLLLLLL.................LLLLLL.......'];
const pixels=new Map();loaf.forEach((r,y)=>[...r].forEach((k,x)=>{if(k!=='.')pixels.set(x+','+y,k)}));
// The tail alone occasionally twitches; the head, chin and paws remain planted.
const tip=Math.round(flick.cat*.55);for(const[x,y]of[[32,5],[33,5],[34,6],[35,6],[36,7],[36,8],[36,9],[35,10+tip],[34,10+tip]])pixels.set(x+','+y,'O');
g.translate(195,197);g.scale(1.45,1.45);g.fillStyle='#6d62482a';g.fillRect(2,9,35,2);g.fillStyle='#87725a';for(const id of pixels.keys()){const[x,y]=id.split(',').map(Number);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!pixels.has((x+dx)+','+(y+dy)))g.fillRect(x+dx,y+dy,1,1);}
const palette={C:'#ead4ae',L:'#f5e2c1',D:'#665b50',O:'#cd955d',E:'#6b5944',N:'#ad7f71'};for(const[id,k]of pixels){const[x,y]=id.split(',').map(Number);g.fillStyle=palette[k];g.fillRect(x,y,1,1);}g.restore();}
if(context?.dogActive)return;
// Original sleepy dog pixel sprite; the dark ear overlaps the head, never floats.
g.save();g.translate(213,224);g.scale(1.5,1.5);
const dog=[
'................CCCCCCCC.............',
'..............CCCCCCCCCCCC...........',
'............CCCCCCCCCCCCCCC..........',
'.......CCCCCCCCCCCCCCCCCCCCCC.........',
'.....CCCCDDCCCCCCCCCCCCCCCCCCC........',
'....CCCCCDDDCCCCCCCCCCCCCCCCCCC.......',
'...CCCCCCDDDCCCCCCCCCCCCCCCCCCC.......',
'...CEEECCDDDCCCCCCCCCCCCCCCCCCCC......',
'.LLLCCCCCDDDCCCCCCCCCCCCCCCCCCCC......',
'NLLLLCCCCDDDCCCCCCCCCCCCCCCCCCCC......',
'NLLLLLCCCCDDCCCCCCCCCCCCCCCCCCC.......',
'.LLLLLLLLCCCCCCCCCCCCCCCCCCCCC........',
'...LLLLLLLLLL.......LLLLLLLLLL........',
'....LLLLLLLLL......LLLLLLLLLL.........'];
const dogPixels=new Map();dog.forEach((r,y)=>[...r].forEach((k,x)=>{if(k!=='.')dogPixels.set(x+','+y,k)}));
const wag=Math.round(flick.dog*.5);for(const[x,y]of[[29,7],[30,7],[31,7],[32,8],[33,9],[33,10],[33,11],[32,12+wag],[31,13+wag]])dogPixels.set(x+','+y,'C');
g.fillStyle='#4f583329';g.fillRect(3,14,31,2);g.fillStyle='#79634d';for(const id of dogPixels.keys()){const[x,y]=id.split(',').map(Number);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!dogPixels.has((x+dx)+','+(y+dy)))g.fillRect(x+dx,y+dy,1,1);}
for(let y=3;y<7;y++)for(let x=18;x<24;x++)if(dogPixels.get(x+','+y)==='C')dogPixels.set(x+','+y,'D');for(let y=8;y<11;y++)dogPixels.set('11,'+y,'B');
const dogPalette=DOG_PALETTE;for(const[id,k]of dogPixels){const[x,y]=id.split(',').map(Number);g.fillStyle=dogPalette[k];g.fillRect(x,y,1.08,1.08);}g.fillStyle='#cfb89a';g.fillRect(18,2,5,1);g.restore();}


export function foliageWind(time,seed,weather='sun',reduced=false){if(reduced||seed%3!==0)return 0;const strength=weather==='breeze'?1:weather==='rain'?.7:.4;const phase=seed*1.731;return strength*(.55+.24*Math.sin(time/2600+phase)+.16*Math.sin(time/4100+phase*.7));}

// One tiny cached feathered sprite. Local occasional drift, never a screen veil.
let mistSprite=null;
export function meadowMist(time,reduced=false){
 if(reduced)return null;
 const phase=((Math.max(0,time)%18000)+18000)%18000;
 if(phase>=6500)return null;
 const q=phase/6500;
 return {x:458+q*92,y:182+Math.sin(q*Math.PI)*5,alpha:Math.sin(q*Math.PI)**2*.12,width:122,height:42};
}
function drawMeadowMist(g,time,reduced){
 const m=meadowMist(time,reduced);if(!m||m.alpha<.001)return;
 if(!mistSprite){
  const doc=g.canvas?.ownerDocument||globalThis.document;
  if(!doc)return;
  mistSprite=doc.createElement("canvas");mistSprite.width=96;mistSprite.height=40;
  const c=mistSprite.getContext("2d"),light=c.createRadialGradient(48,20,0,48,20,45);
  light.addColorStop(0,"#f8f7df");light.addColorStop(.45,"#f8f7df8c");light.addColorStop(1,"#f8f7df00");
  c.scale(1,.44);c.fillStyle=light;c.fillRect(0,0,96,92);
 }
 g.save();g.globalAlpha=m.alpha;g.drawImage(mistSprite,m.x,m.y,m.width,m.height);g.restore();
}

// Draw the exact already-sampled frame: no second trajectory/impact calculation.
export function drawRainFrame(g,frame){
 g.save();g.beginPath();g.rect(0,0,960,560);g.clip();
 for(const d of frame.drops){
  if(d.phase==='fall'){g.globalAlpha=d.opacity;g.strokeStyle='#e5eee9';g.lineWidth=d.width;g.beginPath();g.moveTo(d.x,d.y-d.length);g.lineTo(d.x,d.y);g.stroke();}
  else if(d.phase==='impact'){
   const p=d.progress;g.globalAlpha=(1-p)*.5;
   if(d.surface==='water'){g.save();g.beginPath();g.rect(48,388,187,135);g.clip();g.strokeStyle='#e2efe4';g.lineWidth=1;g.beginPath();g.ellipse(d.impactX,d.impactY,2+p*9,1+p*3,0,0,Math.PI*2);g.stroke();g.restore();}
   else {const spread=1+p*4,lift=Math.sin(p*Math.PI)*3;g.fillStyle='#dde9db';g.fillRect(Math.round(d.impactX-spread),Math.round(d.impactY-lift),1.5,1.5);g.fillRect(Math.round(d.impactX+spread),Math.round(d.impactY-lift),1.5,1.5);}
  }
 }
 g.restore();
}
// Ephemeral weather response. Routes use the caller's pet navigation and the
// exact visible canopy columns; nothing writes save data or changes collision.
// Pet-only ground core includes the drawn roots plus small-body clearance.
export function petTrunkBlocked(trees,x,y){return trees.some(([tx,ty,scale])=>x>=tx-9*scale-14&&x<=tx+10*scale+14&&y>=ty+34*scale-7&&y<=ty+46*scale+7);}
// Snapshot only the town's immutable static trunk layout. Animated pet state and
// the original live-array predicate above remain untouched.
export function createPetTrunkBlocker(trees, cellSize=30){
 const rows=new Map();
 for(const[tx,ty,scale]of trees){
  const b={left:tx-9*scale-14,right:tx+10*scale+14,top:ty+34*scale-7,bottom:ty+46*scale+7};
  for(let cy=Math.floor(b.top/cellSize);cy<=Math.floor(b.bottom/cellSize);cy++){
   if(!rows.has(cy))rows.set(cy,new Map());const row=rows.get(cy);
   for(let cx=Math.floor(b.left/cellSize);cx<=Math.floor(b.right/cellSize);cx++){if(!row.has(cx))row.set(cx,[]);row.get(cx).push(b);}
  }
 }
 return (x,y)=>{const cells=rows.get(Math.floor(y/cellSize))?.get(Math.floor(x/cellSize));if(!cells)return false;for(const b of cells)if(x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom)return true;return false;};
}
export function rainPetGesture(time,offset=0,reduced=false){const phase=(time/1000+offset)%17;return {shake:reduced?0:phase>2&&phase<2.7?Math.sin((phase-2)*45)*1.1:0,groom:reduced?0:phase>8&&phase<10.3?Math.max(0,Math.sin((phase-8)*6)):0};}
// A second deterministic stream never consumes the shelter path RNG.
const stillShelterPose={shake:0,groom:0,look:null};
function shelterRoutine(seed,episode,index,visit){
 let state=(seed^Math.imul(episode,0x7feb352d)^Math.imul(index+1,0x846ca68b)^Math.imul(visit,0x632be59b))>>>0;
 const next=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 const weights=[['shake','shake','shake','look','look','rest'],['groom','groom','groom','look','look','shake','rest'],['look','look','look','groom','groom','shake','rest']][index];
 const actions=[];let at=.35+index*.44+next()*1.8;
 for(let n=0;n<8;n++){
  const choices=weights.filter(k=>k!==actions.at(-1)?.kind),kind=choices[Math.floor(next()*choices.length)];
  const duration={shake:1.16,groom:1.85,look:1.28,rest:.7}[kind];
  actions.push({kind,at,duration,side:next()<.5?'left':'right'});
  const gap=next();at+=duration+(n<2?8+gap*13:48+gap*25)+index;
 }
 return {actions,age:0,cursor:0,petKind:index===0?'dog':'cat'};
}
function sampleShelterRoutine(routine,allow){
 let action=routine.actions[routine.cursor];
 while(action&&routine.age>=action.at+action.duration)action=routine.actions[++routine.cursor];
 if(!action||routine.age<action.at)return stillShelterPose;
 if(action.allowed===undefined)action.allowed=action.kind==='rest'||allow(action.kind);
 if(!action.allowed)return stillShelterPose;
 const {kind,at,duration,side}=action,u=(routine.age-at)/duration;
 if(kind==='shake'){const wetShake=sampleGroundedShake(u,routine.petKind);return {shake:wetShake.head,groom:0,look:side,wetShake,story:kind};}
 if(kind==='groom')return {shake:0,groom:Math.max(0,Math.sin(u*7*Math.PI))*Math.sin(u*Math.PI),look:side};
 if(kind==='look'&&u>.12&&u<.85)return {shake:0,groom:0,look:side,story:kind};
 return stillShelterPose;
}
// A visit has room for stillness. Each gesture is a compact, eased envelope,
// spaced apart so the dog responds rather than moving on the same beat.
const petPulse=(age,at,length)=>{
 const t=(age-at)/length;
 return t>0&&t<1?ease(Math.min(t,1-t)*2):0;
};
export function samplePetVisit(kind,age,variation=0,travel=0){
 const phase=Math.max(0,Math.min(1,variation));
 const offset=phase*1.8;
 const dwell=({perch:15,playDog:13,greet:8,groom:9})[kind]+phase*5+
  (kind==='playDog'?Math.min(5,travel*.4):0);
 const settle=ease((age-.6)/1.2);
 const paw=kind==='playDog'?Math.max(petPulse(age,2.1+offset,1.05),
  phase>.32?petPulse(age,8.1+offset,1.25)*.72:0):0;
 const bow=kind==='playDog'?Math.max(petPulse(age,4.1+offset,1.7),
  phase>.72?petPulse(age,10.2+offset,1.45)*.66:0):0;
 const groom=kind==='groom'?Math.max(petPulse(age,2+offset,.9),petPulse(age,3.35+offset,.85)*.8,
  petPulse(age,6.3+offset,.95)*.62):0;
 const rise=kind==='perch'?ease((age-1.2)/.8):0;
 const down=kind==='perch'?ease((age-dwell)/.82):0;
 const hop=kind==='perch'?Math.max(petPulse(age,1.2,.8),petPulse(age,dwell,.82)):0;
 return {paw,bow,groom,settle,lift:rise-down,hop,dwell,done:age>=dwell+(kind==='perch'?.82:0)};
}
// A rolling window, not a half-hour bucket. Shares discretionary gesture
// types across all three animals; walking and shelter navigation do not use it.
const PET_STORY_TYPES=new Set(['chase','perch','playDog','greet','groom','pondWatch','trackLeaf','sniff','listen','stretch','catStretch','shake','look']);
export function createPetStoryWindow(quietMs=1800000, saved={}, store=()=>{}){
 const used=new Map(Object.entries(saved||{}).filter(([k,v])=>PET_STORY_TYPES.has(k)&&Number.isFinite(v)));
 const free=(kind,time)=>!used.has(kind)||time-used.get(kind)>=quietMs;
 return {free,take(kind,time){
  if(!free(kind,time))return false;
  used.set(kind,time);
  try{store(Object.fromEntries(used));}catch{}
  return true;
 }};
}
// Shared behavior choices are based on reachable space, not coat or name.
export function chooseCasualCatVisit(kind, actors, {navigation,people=[],dog,tableFree=false}){
 const options=[];
 for(const {origin,...actor} of actors){
  const targets=kind==='greet'?people.filter(p=>p&&!p.walking&&p.x>48&&p.y>140)
   .map(person=>({person,target:{x:person.x+(person.x<800?34:-34),y:person.y+4}})):
   kind==='perch'&&tableFree?[{target:{x:489,y:253}}]:
   kind==='playDog'&&dog&&!dog.moving&&['home','dryRest'].includes(dog.mode)?
    [{target:{x:dog.x+(dog.x<810?44:-44),y:dog.y+9}}]:
   kind==='groom'?[{target:{x:origin.x-13,y:origin.y}}]:[];
  for(const {person,target} of targets){
   if(!navigation.isWalkable(target.x,target.y))continue;
   // The other cat still has its own routine; keep visits out of its resting
   // footprint, even when two candidate routes would offer the same scene.
   if(actor.avoid&&Math.hypot(target.x-actor.avoid.x,target.y-actor.avoid.y)<33)continue;
   const path=navigation.findPath(origin,target);
   if(!path)continue;
   let p=origin,length=0;
   for(const q of path){length+=Math.hypot(q.x-p.x,q.y-p.y);p=q;}
   options.push({...actor,origin,target,person,path,length});
  }
 }
 return options.sort((a,b)=>a.length-b.length||a.origin.x-b.origin.x||a.origin.y-b.origin.y)[0]??null;
}
export function createRainPets({navigation,rainNavigation=navigation,canopies=[],trees=[],random=Math.random,
 gestureSeed=null,storyOffset=0,storyHistory={},saveStories=()=>{}}={}){
 let shelterEpisode=0,gestureOrigin=0,currentTime=0;
 const stories=createPetStoryWindow(1800000,storyHistory,saveStories);
 let gardenWave=-1,gardenStory=false,gardenDecided=false,social=null,socialAfter=47000,socialTurn=0;
 const take=kind=>stories.take(kind,currentTime+storyOffset);
 const visitVariation=(turn,tag)=>((Math.imul((gestureOrigin^tag)+Math.imul(turn+1,0x9e3779b9),0x85ebca6b)>>>0)%997)/996;

 const shelterActors=[{routine:null,visit:0,settled:false},{routine:null,visit:0,settled:false},{routine:null,visit:0,settled:false}];
 function shelterPose(p,index,wet,reduced,dt){
  const state=shelterActors[index];
  if(!wet||reduced||p.mode!=='shelter'||p.moving||p.path.length){
   state.routine=null;state.settled=false;return stillShelterPose;
  }
  if(!state.settled){
   state.settled=true;
   if(sheltered(p.x,p.y))state.routine=shelterRoutine(gestureOrigin,shelterEpisode,index,++state.visit);
  }
  if(!state.routine)return stillShelterPose;
  state.routine.age+=dt;
  return sampleShelterRoutine(state.routine,take);
 }

 let last=null,clock=0,raining=false,rainAge=0,dryAge=0,homePrevious=null;const homeGait={};
 const benchCat={x:223,y:211,facing:'left',mode:'home',path:[],moving:false},benchHome={x:223,y:211},benchLanding={x:238,y:247};let benchAge=0,benchJump=null,dogOutAfter=0,benchDryDone=false;
 function jumpBench(up){benchJump={from:{x:benchCat.x,y:benchCat.y},to:up?benchHome:benchLanding,age:0,up};benchCat.mode=up?'jumpUp':'jumpDown';benchCat.path=[];}
 const dog={x:240,y:245,facing:'left',mode:'home',path:[],wait:.65},cat={x:820,y:535,facing:'right',mode:'home',path:[],wait:1.45};
 let returnCat={x:820,y:535},dogGoal=null,catGoal=null,replan=0,pondCheck=0,windCheck=0,leafScene=null;
 const pondLand={x:282,y:481},pondWater={x:244,y:481};let pond=null,lastPondCat=null,pondRipple=null;
 const homeDog={x:240,y:245};
 const point=p=>({x:p.x,y:p.y});
 const sheltered=(x,y)=>canopies.some((c,i)=>{const k=Math.floor(x-c.left),tree=trees[i];return tree&&k>=8&&k<c.columns.length-8&&Number.isFinite(c.columns[k])&&canopyCoversGround(c,y)&&Math.abs(y-(tree[1]+46*tree[2]))<=66;});
 function chooseShelter(p,avoid=[]){
  const candidates=[];
  for(let i=0;i<trees.length;i++){const[x,y,s]=trees[i],c=canopies[i];if(!c)continue;for(const dx of[-(12*s+18),12*s+18])for(const dy of[8,14,-8]){const q={x:x+dx,y:y+46*s+dy};if(rainNavigation.isWalkable(q.x,q.y)&&sheltered(q.x,q.y)&&avoid.every(a=>!a||Math.hypot(a.x-q.x,a.y-q.y)>=46))candidates.push({q,tree:i,bound:Math.hypot(q.x-p.x,q.y-p.y)});}}
  candidates.sort((a,b)=>a.bound-b.bound);const viable=[],triedTrees=new Set();let checks=0;const checked=new Set();
  // One short list per shelter decision, never re-roll a settled animal.
  // Nearby alternate trees get a chance without querying every candidate path.
  for(const candidate of candidates){if(checks>=8||viable.length>=3)break;if(viable.length&&candidate.bound>viable[0].bound+140)break;if(triedTrees.has(candidate.tree))continue;
   checks++;checked.add(candidate);const path=rainNavigation.findPath(p,candidate.q);if(!path)continue;triedTrees.add(candidate.tree);let from=p,d=0;for(const to of path){d+=Math.hypot(to.x-from.x,to.y-from.y);from=to;}viable.push({...candidate,path,d});
  }
  // Reliable legacy fallback if the nearby shortlist is disconnected.
  if(!viable.length)for(const candidate of candidates){if(checked.has(candidate))continue;const path=rainNavigation.findPath(p,candidate.q);if(path){viable.push({...candidate,path});break;}}
  if(!viable.length)return null;
  const closestTree=q=>{let best=-1,d=Infinity;trees.forEach(([x,y,s],i)=>{const n=Math.hypot(q.x-x,q.y-(y+46*s));if(n<d){d=n;best=i;}});return best;};
  const occupied=new Set(avoid.filter(Boolean).map(closestTree)),distinct=viable.filter(v=>!occupied.has(v.tree)),pool=distinct.length?distinct:viable;
  return pool[Math.min(pool.length-1,Math.floor(Math.max(0,Math.min(.999999,random()))*pool.length))];
 }


 function route(p,q){const path=(p.rainRoute?rainNavigation:navigation).findPath(p,q);if(path){p.path=path;p.goal=point(q);}return !!path;}
 function step(p,dt,speed){let budget=dt*speed,moved=0;while(p.path.length&&budget>0){const q=p.path[0],d=Math.hypot(q.x-p.x,q.y-p.y);if(d<.01){p.path.shift();continue;}const n=Math.min(d,budget),next={x:p.x+(q.x-p.x)/d*n,y:p.y+(q.y-p.y)/d*n};if(!(p.rainRoute?rainNavigation:navigation).lineClear(p,next)){p.path=[];break;}p.facing=catFacing(next.x-p.x,next.y-p.y,p.facing);p.x=next.x;p.y=next.y;budget-=n;moved+=n;if(n===d)p.path.shift();}p.moving=moved>.01;if(p.moving)advancePetGait(p,moved,speed);return moved;}
 const socialFor=p=>social?.actor===p?social:null;
 function endSocial(){
  const {actor,back,returnMode}=social;actor.jump=0;actor.visualOffset=0;social=null;
  if(actor===cat){actor.mode='return';route(actor,returnCat);}
  else{actor.mode='socialReturn';actor.visitRest={back,returnMode};route(actor,back);}
 }
 function lostPartner(){
  const p=social.actor;
  return (social.kind==='playDog'&&(dog.moving||!['home','dryRest'].includes(dog.mode)||Math.hypot(dog.x-p.x,dog.y-p.y)>62))||
   (social.kind==='greet'&&(social.person.walking||Math.hypot(social.person.x-p.x,social.person.y-p.y)>66));
 }
 const dogInVisit=()=>social?.kind==='playDog'&&['socialPause','socialAct'].includes(social.actor.mode);
 const publicSocial=()=>social?.actor.mode==='socialAct'?social.kind:null;
 function availableCats(reduced){
  const actors=[];
  if(cat.mode==='home'){
   const base=gardenLife(clock,reduced,gardenStory).cat;
   // Do not cut off the last part of an established bit of a chase.
   if(!base.running)actors.push({actor:cat,origin:{x:base.x,y:base.groundY},facing:base.facing,avoid:benchCat});
  }
  if(benchCat.mode==='dryRest')actors.push({actor:benchCat,origin:point(benchCat),facing:benchCat.facing,avoid:cat});
  else if(benchCat.mode==='home'&&benchDryDone)
   actors.push({actor:benchCat,origin:benchLanding,facing:'down',avoid:cat,onBench:true});
  return actors;
 }
 function startSocial(t,people,tableFree,reduced){
  socialAfter=t+18000;
  const actors=availableCats(reduced);
  const order=['perch','playDog','greet','groom'];
  for(let offset=0;offset<order.length;offset++){
   const k=order[(socialTurn+offset+gestureOrigin%order.length)%order.length];
   if(!stories.free(k,t+storyOffset))continue;
   const selected=chooseCasualCatVisit(k,actors,{navigation,people,dog,tableFree});
   if(!selected)continue;
   const {actor,origin,target,path,person,facing,onBench}=selected;
   const back=onBench?benchLanding:point(origin);
   social={actor,kind:k,age:0,at:target,person,travel:0,back,returnMode:onBench?'return':'dryRest',
    variation:visitVariation(socialTurn,0x3629),onLanding:onBench?path:null};
   socialTurn+=offset+1;
   if(actor===cat)returnCat=origin;
   if(onBench)jumpBench(false);
   else Object.assign(actor,{...origin,facing,path,mode:'socialTravel',jump:0});
   break;
  }
 }
 function updateSocial(dt,tableFree){
  const p=social.actor;
  if(p.mode==='socialTravel'){
   social.travel+=dt;
   if(!p.path.length){
    if(Math.hypot(p.x-social.at.x,p.y-social.at.y)>2||
     (social.kind==='perch'&&!tableFree)||lostPartner()){endSocial();return;}
    p.mode='socialPause';social.age=0;
   }
  }
  if(p.mode==='socialPause'){
   social.age+=dt;
   if((social.kind==='perch'&&!tableFree)||lostPartner()){endSocial();return;}
   if(social.age>=1.45+social.variation*1.55){
    if(!take(social.kind)){endSocial();return;}
    p.mode='socialAct';social.age=0;
   }
  }
  if(p.mode!=='socialAct')return;
  social.age+=dt;
  const {kind,person}=social;
  const pose=samplePetVisit(kind,social.age,social.variation,social.travel);
  social.pose=pose;
  if(kind==='perch'){
   p.visualOffset=-26*pose.lift;p.jump=27*pose.lift+pose.hop*8;
   if(social.age>2.25&&social.age<pose.dwell)p.facing='left';
   else if(social.age>=pose.dwell)p.facing='down';
   else p.facing='up';
  }else if(kind==='playDog')p.facing=dog.x<p.x?'left':'right';
  else if(kind==='greet'&&person)p.facing=catFacing(person.x-p.x,person.y-p.y,p.facing);
  if((kind==='perch'&&!tableFree&&social.age<1.2)||lostPartner()||pose.done)endSocial();
 }
 function startPond(t){
  // Try both origins, but don't pathfind every frame if neither can get there.
  pondCheck=t+2500;
  if(!stories.free('pondWatch',t+storyOffset))return;
  const choices=[];
  for(const choice of availableCats(false)){
   const path=navigation.findPath(choice.origin,pondLand);
   if(!path)continue;
   let prev=choice.origin,length=0;
   for(const next of path){length+=Math.hypot(next.x-prev.x,next.y-prev.y);prev=next;}
   choices.push({...choice,path,length});
  }
  // Give the other cat the next turn if reachable, otherwise use the available route.
  choices.sort((a,b)=>Number(a.actor===lastPondCat)-Number(b.actor===lastPondCat)||a.length-b.length);
  const selected=choices[0];
  if(!selected||!take('pondWatch'))return;
  const {actor,origin,path,facing,onBench}=selected;
  pond={actor,back:point(origin),onBench,onLanding:onBench?path:null,age:0,beat:-1,reach:0,hop:null,
   variation:visitVariation(Math.floor(t/1800000),0x16f7)};
  lastPondCat=actor;
  if(actor===cat)returnCat=pond.back;
  if(onBench)jumpBench(false);
  else Object.assign(actor,{...origin,facing,path,mode:'pondTravel',jump:0});
 }
 function endPond(){
  const {actor:p,back,onBench}=pond;
  pond=null;p.jump=0;
  if(p===cat||onBench)p.mode='return';
  else{p.mode='socialReturn';p.visitRest={back,returnMode:'dryRest'};}
  route(p,back);
 }
 function updatePond(dt){
  const p=pond.actor;
  if(p.mode==='pondTravel'&&!p.path.length){
   if(Math.hypot(p.x-pondLand.x,p.y-pondLand.y)>1){endPond();return;}
   p.mode='pondWatch';p.facing='left';
  }
  if(p.mode==='pondWatch'){
   pond.age+=dt;const wait=4+2*pond.variation;
   const beats=[[wait,1.45],[wait+4.8,1.62],[wait+10.2,1.8]];
   const index=beats.findIndex(([at,len])=>pond.age>=at&&pond.age<at+len);
   const u=index<0?-1:(pond.age-beats[index][0])/beats[index][1];
   pond.reach=u>=0?ease(u/.48)*(1-ease((u-.60)/.40)):0;
   // Only a fully extended paw reaches the water surface. Latch once per beat.
   if(pond.reach===1&&u>=.48&&u<=.60&&pond.beat!==index){pond.beat=index;pondRipple={age:0};}
   if(pond.age>=wait+14){
    const to={x:p.x+18,y:p.y};
    if(pond.variation>.52&&navigation.lineClear(p,to)){
     pond.hop={from:point(p),to,age:0};p.mode='pondStartle';
    }else{endPond();return;}
   }
  }
  if(pond.hop){
   const h=pond.hop;h.age+=dt;const u=Math.min(1,h.age/.6);
   p.moving=false;p.x=h.from.x+(h.to.x-h.from.x)*u;p.jump=Math.sin(u*Math.PI)*8;
   if(u===1)endPond();
  }
 }
 const pondPose=(p,reduced)=>{
  if(pond?.actor!==p||p.mode!=='pondWatch')return {};
  return {pondPaw:!reduced,pondLean:reduced?0:pond.reach,sit:reduced?0:ease((pond.age-2.2)/1.6)};
 };
 function sharedCatPose(p,wet,reduced){
  const visit=socialFor(p),act=visit&&p.mode==='socialAct',pose=visit?.pose;
  return {social:act?visit?.kind:null,socialPaw:!reduced?(pose?.paw||0):0,
   greetingTail:!reduced&&visit?.kind==='greet'&&(p.mode==='socialTravel'||p.mode==='socialPause'||act)?
    p.mode==='socialTravel'?(Math.hypot(p.x-visit.at.x,p.y-visit.at.y)<83?.88:0):1:0,
   sit:p.moving||['follow','pondWatch','pondStartle'].includes(p.mode)?0:
    p.mode==='socialPause'&&visit?ease(visit.age/1.5):
    act?(visit.kind==='perch'?ease((visit.age-2.05)/1.2)*(1-ease((visit.age-pose?.dwell+.9)/.9)):(pose?.settle??0)):wet?1:0,
   groom:!wet&&!reduced&&visit?.kind==='groom'&&act?(pose?.groom||0):0};
 }
 return {update(time,{weather='sun',player=null,playerUmbrella=null,reduced=false,socialNPC=null,tableFree=false}={}){
  const dt=last===null?0:Math.min(.05,Math.max(0,(time-last)/1000));if(last===null){clock=time;gestureOrigin=(gestureSeed??(time*1000))>>>0;}last=time;
  currentTime=time;
  const wet=weather==='rain';
  if(wet&&!raining){social=null;cat.visualOffset=0;benchCat.visualOffset=0;shelterEpisode++;for(const p of[dog,cat,benchCat])p.rainRoute=true;if(cat.mode==='home'){const base=gardenLife(clock,reduced,gardenStory).cat;Object.assign(cat,{x:base.x,y:base.groundY,facing:base.facing});returnCat=point(cat);}Object.assign(cat,{mode:'notice',path:[],jump:0});if(pond?.actor===benchCat&&!benchJump)benchCat.jump=0;pond=null;pondRipple=null;dog.mode='notice';dog.path=[];dog.listening=0;leafScene=null;rainAge=0;dogGoal=chooseShelter(dog);catGoal=chooseShelter(cat,[dogGoal?.q]);}
  if(!wet&&raining){for(const p of[dog,cat]){p.mode='return';p.path=[];}route(dog,homeDog);route(cat,returnCat);}
  if(reduced)pondRipple=null;
  if(pondRipple){pondRipple.age+=dt;if(pondRipple.age>=1.10)pondRipple=null;}
  raining=wet;rainAge+=dt;replan-=dt;dryAge=wet?0:dryAge+dt;benchAge+=dt;
  if(!reduced){
   if(wet){
    if(dog.mode==='notice'&&rainAge>=dog.wait){dog.mode='shelter';if(dogGoal)dog.path=dogGoal.path.slice();}
    const u=playerUmbrella,near=player&&Math.hypot(player.x-cat.x,player.y-cat.y)<(cat.mode==='follow'?125:82),open=u&&u.opening>=.95;
    if(open&&near){
     if(cat.mode!=='follow'||replan<=0){const side=u.x>=player.x?1:-1,q={x:player.x+side*17,y:player.y+9};if(rainNavigation.isWalkable(q.x,q.y)&&umbrellaCoversGround(u,q.y)&&Number.isFinite(umbrellaTop(u,q.x-22))&&Number.isFinite(umbrellaTop(u,q.x+22))&&route(cat,q)){cat.mode='follow';replan=.45;}}
    }else if(cat.mode==='follow'){cat.mode='shelter';catGoal=chooseShelter(cat,[dogGoal?.q]);cat.path=catGoal?catGoal.path.slice():[];}
    if(cat.mode==='notice'&&rainAge>=cat.wait){cat.mode='shelter';if(catGoal)cat.path=catGoal.path.slice();}
   }
   if(!wet&&!social&&time>=socialAfter)startSocial(time,[player,socialNPC],tableFree,reduced);
   if(social)updateSocial(dt,tableFree);
   if(!wet&&!pond&&dryAge>110&&time>=pondCheck)startPond(time);
   if(pond)updatePond(dt);
   // Dry visits are infrequent and staggered, not a synchronized looping dance.
   if(!wet&&dryAge>34&&time>=dogOutAfter&&dog.mode==='home'&&!dogInVisit()&&take('stretch')){
    dog.mode='dryStretch';dogOutAfter=time+1880000;dog.restAge=0;
   }
   if(leafScene&&(weather!=='breeze'||dog.mode!=='leafWatch')){
    if(dog.mode==='leafWatch')dog.mode='home';
    leafScene=null;
   }
   if(weather==='breeze'&&dryAge>120&&dog.mode==='home'&&!dogInVisit()&&time>=windCheck){
    windCheck=time+12000;
    // The same path feasibility as the pets: only let the leaf cross open, reachable grass.
    const from={x:dog.x-31,y:dog.y+15},to={x:dog.x+37,y:dog.y+17};
    if(stories.free('trackLeaf',time+storyOffset)&&navigation.isWalkable(from.x,from.y)&&navigation.isWalkable(to.x,to.y)&&
       navigation.lineClear(from,to)&&navigation.lineClear(dog,from)&&navigation.lineClear(dog,to)&&take('trackLeaf')){
     dog.mode='leafWatch';leafScene={from,to,age:0};
    }
   }
   if(leafScene){
    leafScene.age+=dt;
    const u=leafScene.age/5.3;
    if(u>=1){dog.mode='home';leafScene=null;}
    else dog.facing=u<.47?'left':'right';
   }
   if(dog.mode==='dryStretch'){dog.restAge+=dt;if(dog.restAge>1.5){dog.mode='dryStroll';route(dog,{x:338,y:260});}}
   if(dog.mode==='dryStroll'&&!dog.path.length){dog.mode=take('sniff')?'drySniff':'dryRest';dog.facing='right';dog.restAge=0;}
   if(dog.mode==='drySniff'){dog.restAge+=dt;if(dog.restAge>2.2){dog.mode='dryRest';dog.restAge=0;}}
   if(dog.mode==='dryRest'){dog.restAge+=dt;
    if(dog.listening>0)dog.listening=Math.max(0,dog.listening-dt);
    if(dog.restAge>2.8&&dog.restAge<5.5&&player&&Math.hypot(player.x-dog.x,player.y-dog.y)<148&&take('listen')){
     dog.listening=1.65;dog.listenFace=catFacing(player.x-dog.x,player.y-dog.y,dog.facing);
    }
if(wet||dog.restAge>24&&!dogInVisit()){dog.mode=wet?'shelter':'return';if(wet){dogGoal=chooseShelter(dog);dog.path=dogGoal?dogGoal.path.slice():[];}else route(dog,homeDog);}}
   if(!wet&&dryAge>18&&!benchDryDone&&benchCat.mode==='home'){
    benchDryDone=true;if(take('catStretch')){benchCat.mode='stretch';benchAge=0;}else jumpBench(false);
   }
   if(benchCat.mode==='stretch'&&benchAge>2){jumpBench(false);benchAge=0;}
   if(wet&&benchCat.mode==='home'){
    if(take('catStretch')){benchCat.mode='stretch';benchAge=0;}else jumpBench(false);
   }
   if(benchJump){benchCat.moving=false;benchJump.age+=dt;const u=Math.min(1,benchJump.age/.8),q=benchJump;benchCat.x=q.from.x+(q.to.x-q.from.x)*u;benchCat.y=q.from.y+(q.to.y-q.from.y)*u;benchCat.jump=Math.sin(u*Math.PI)*14;benchCat.facing=q.up?'up':'down';if(u===1){const up=q.up;benchJump=null;benchCat.jump=0;if(up){benchCat.rainRoute=false;benchCat.mode='home';benchCat.facing='left';}else{const visit=socialFor(benchCat);
    if(!wet&&pond?.actor===benchCat&&pond.onLanding){benchCat.mode='pondTravel';benchCat.path=pond.onLanding;pond.onLanding=null;}
    else if(!wet&&visit?.onLanding){benchCat.mode='socialTravel';benchCat.path=visit.onLanding;visit.onLanding=null;}
    else{benchCat.mode=wet?'shelter':'dryStroll';const place=wet?chooseShelter(benchCat,[dogGoal?.q,catGoal?.q]):null;if(place)benchCat.path=place.path.slice();else route(benchCat,{x:388,y:270});}}}}
   else if(benchCat.mode==='dryStroll'&&!benchCat.path.length){benchCat.mode='dryRest';benchCat.facing='left';benchAge=0;}
   if(wet&&['dryStroll','dryRest','return','socialTravel','socialPause','socialAct','socialReturn','pondTravel','pondWatch','pondStartle'].includes(benchCat.mode)){benchCat.mode='shelter';const place=chooseShelter(benchCat,[dogGoal?.q,catGoal?.q]);benchCat.path=place?place.path.slice():[];}
   if(!wet&&benchCat.mode==='shelter'){benchCat.mode='return';route(benchCat,benchLanding);}
   if(!wet&&benchCat.mode==='dryRest'&&benchAge>31){benchCat.mode='return';route(benchCat,benchLanding);}
   if(benchCat.mode==='return'&&!benchCat.path.length&&Math.hypot(benchCat.x-benchLanding.x,benchCat.y-benchLanding.y)<1)jumpBench(true);
   if(!wet&&benchCat.mode==='socialReturn'&&!benchCat.path.length){
    benchCat.mode=benchCat.visitRest.returnMode;benchCat.visitRest=null;benchAge=0;
   }
   if(!benchJump&&!(pond?.actor===benchCat&&pond.hop)){
    const lastLeg=benchCat.path.length===1&&['socialTravel','socialReturn','pondTravel'].includes(benchCat.mode);
    const q=benchCat.path[0],speed=lastLeg?18+21*ease(Math.hypot(benchCat.x-q.x,benchCat.y-q.y)/35):socialFor(benchCat)?39:29;
    step(benchCat,dt,wet?52:speed);
   }
   step(dog,dt,wet?67:37);
   if(!(pond?.actor===cat&&pond.hop)){const lastLeg=cat.path.length===1,goal=cat.path[0];
    const slowdown=lastLeg&&(cat.mode==='socialTravel'||cat.mode==='return'||cat.mode==='pondTravel')?
     ease(Math.hypot(goal.x-cat.x,goal.y-cat.y)/35):1;
    step(cat,dt,cat.mode==='follow'?160:wet?58:cat.mode==='pondTravel'?21+26*slowdown:18+21*slowdown);
   }
   if(!wet){if(dog.mode==='return'&&!dog.path.length&&Math.hypot(dog.x-homeDog.x,dog.y-homeDog.y)<1){dog.mode='home';dog.rainRoute=false;}if(cat.mode==='return'&&!cat.path.length&&Math.hypot(cat.x-returnCat.x,cat.y-returnCat.y)<1){cat.mode='home';cat.rainRoute=false;}}
  }else {dog.moving=false;cat.moving=false;benchCat.moving=false;}
  if(!wet&&cat.mode==='home')clock+=dt*1000;
  if(wet)for(const p of[dog,cat,benchCat])if(p.mode==='shelter'&&!p.moving&&!p.path.length)p.facing='down';
  const dg=shelterPose(dog,0,wet,reduced,dt),cg=shelterPose(cat,1,wet,reduced,dt),bg=shelterPose(benchCat,2,wet,reduced,dt);
  const wave=Math.floor(clock/30000);
  if(!wet&&!reduced&&cat.mode==='home'){
   if(wave!==gardenWave){gardenWave=wave;gardenStory=false;gardenDecided=false;}
   if(!gardenDecided&&clock%30000>=4000){
    gardenDecided=true;
    gardenStory=clock%30000<4300&&take('chase');
   }
  }
  const life=gardenLife(clock,reduced,gardenStory),activeCat=cat.mode!=='home';
  const catVisitPose=activeCat?sharedCatPose(cat,wet,reduced):null,benchVisitPose=sharedCatPose(benchCat,wet,reduced);
  if(activeCat){life.visitor=null;life.cat={...life.cat,x:cat.x,y:cat.y+(cat.visualOffset||0)-(cat.jump||0),groundY:cat.y+(cat.visualOffset||0),navY:cat.y,facing:cg.look||cat.facing,dir:(cg.look||cat.facing)==='left'?-1:1,pounce:false,paw:0,...catVisitPose,...pondPose(cat,reduced),aim:0,wiggle:0,burst:0,searching:false,running:cat.moving,gaitPhase:cat.gaitPhase||0,moving:cat.moving,stride:cat.moving?Math.sin(cat.gaitPhase||0)*3:0,lie:0,phase:cat.mode,rainAlert:wet&&cat.mode==='shelter'&&!cat.moving,shake:wet&&!cat.moving?cg.shake:0,wetShake:cg.wetShake??null,groom:wet&&!cat.moving?cg.groom:catVisitPose.groom};}
  if(!activeCat){const c=life.cat,dist=homePrevious?Math.hypot(c.x-homePrevious.x,c.groundY-homePrevious.y):0;homePrevious={x:c.x,y:c.groundY};c.moving=!reduced&&dt>0&&dist>.01;c.gaitPhase=advancePetGait(homeGait,c.moving?dist:0,dt>0?dist/dt:0);c.stride=c.moving?Math.sin(c.gaitPhase)*3:0;}else homePrevious=null;
  const leafU=leafScene?Math.min(1,leafScene.age/5.3):0;
  const dogLeaf=leafScene&&!reduced?{x:leafScene.from.x+(leafScene.to.x-leafScene.from.x)*leafU,
   groundY:leafScene.from.y+(leafScene.to.y-leafScene.from.y)*leafU,
   lift:Math.sin(leafU*Math.PI)*(2+10*Math.sin(leafU*Math.PI*3)**2),
   angle:leafU*7,opacity:Math.min(1,leafU*12,(1-leafU)*15)}:null;
  const actor=pond?.actor;
  const reach=actor?.mode==='pondWatch'&&!reduced?pond.reach:0;
  const pondReach=reach>0?{
   colors:actor===benchCat?['#b9854a','#ead4ae','#f5e2c1']:['#a65f37','#d58b43','#f0c892'],
   from:{x:actor.x-14,z:actor.y+3,height:11},
   tip:{x:actor.x-15+(pondWater.x-actor.x+15)*reach,z:actor.y+2+(pondWater.y-actor.y-2)*reach,height:4.7+(2.4-4.7)*reach}
  }:null;
  const pondActor=actor===cat?'garden':actor===benchCat?'bench':null;
  return {life,dogLeaf,pondActor,pondReach,pondContact:!reduced&&pondRipple?{...pondWater,progress:pondRipple.age/1.10}:null,pondFish:actor?.mode==='pondWatch'?pondLife(time,reduced).map(point):null,benchCat:{...point(benchCat),...benchVisitPose,...pondPose(benchCat,reduced),visualOffset:benchCat.visualOffset||0,rainAlert:wet&&benchCat.mode==='shelter'&&!benchCat.moving,shake:wet&&!benchCat.moving?bg.shake:0,wetShake:bg.wetShake??null,groom:wet&&!benchCat.moving?bg.groom:benchVisitPose.groom,facing:bg.look||benchCat.facing,moving:benchCat.moving,mode:benchCat.mode,jump:benchCat.jump||0,gaitPhase:benchCat.gaitPhase||0,stride:benchCat.moving?Math.sin(benchCat.gaitPhase||0)*3:0},benchCatActive:benchCat.mode!=='home',dog:{...point(dog),listening:!reduced&&(dog.listening||0)>.04,leafTracking:!reduced&&dog.mode==='leafWatch',sniff:dog.mode==='drySniff'&&!reduced?Math.sin(Math.min(1,dog.restAge/2.2)*Math.PI)*(.88+.12*Math.sin(dog.restAge*14)):0,playing:!reduced&&publicSocial()==='playDog',playBow:!reduced?(social?.pose?.bow||0):0,rainAlert:wet&&dog.mode==='shelter'&&!dog.moving,shake:wet&&!dog.moving?dg.shake:0,wetShake:dg.wetShake??null,groom:wet&&!dog.moving?dg.groom:0,facing:dg.look||(publicSocial()==='playDog'?(social.actor.x<dog.x?'left':'right'):dog.listening>0?dog.listenFace:dog.facing),moving:dog.moving,mode:dog.mode,gaitPhase:dog.gaitPhase||0,stride:dog.moving?Math.sin(dog.gaitPhase||0)*3:0},dogActive:dog.mode!=='home'||(!reduced&&publicSocial()==='playDog'),catActive:activeCat,stories:{garden:gardenStory,window:wave,social:publicSocial(),gestures:[dg.story||null,cg.story||null,bg.story||null]},covered:{dog:sheltered(dog.x,dog.y),cat:sheltered(cat.x,cat.y)},clock};
 },get positions(){return{dog:point(dog),cat:point(cat),benchCat:point(benchCat)}}};
}

// One beige, floppy-eared dog: same cream muzzle/paws, cocoa flank patch,
// sage collar and curling tail in nap, four directions, and alert sitting.
const DOG_PALETTE={C:'#bda285',D:'#927455',L:'#e4cfaf',E:'#655442',N:'#514b40',B:'#698879',W:'#f7ebd4'};
const DOG_SIDE=[
'.....CCCCCC.......................',
'....CCCCCDDD......................',
'...CCCCCCDDDD.....................',
'...CCEWCCDDDD.....................',
'.LLLCCCCCDDDD....CCCCCCCCCCC.......',
'NLLLLCCCCDDDD..CCCCCDDDDDDCCCC.....',
'LLLLLCCCCDDDDBCCCCCDDDDDDDCCCCC....',
'.LLLLLCCCCCCBBCCCCCDDDDDDCCCCCCC...',
'...CCCCCCCCCBCCCCCCCCCCCCCCCCCCC..',
'.....CCCCCCCCCCCCCCCCCCCCCCCCCCC..',
'......CCCCCCCCCCCCCCCCCCCCCCCCC...',
'.......CCCCCCCCCCCCCCCCCCCCCCC....',
'........CCCC...........CCCC.......',
'........CCCC...........CCCC.......',
'........CCCC...........CCCC.......',
'........LLLL...........LLLL.......'];
const DOG_FRONT=[
'.....CCCCCCCC.....','...CCCCCCCCCCCC...','..DDCCCCCCCCCCDD..',
'..DDDCCCCCCCCDDD..','..DDDCEWCCWECDDD..','..DDDCCCCCCCCDDD..',
'..DDDLLLLLLLLDDD..','...DDLLLNNLLLDD...','.....LLLLLLLL.....',
'.....CBBBBBBC.....','....CCCCCCCCCC....','....CCCCCCCCCC....',
'....CCCCCCCCCC....','....CCCCCCCCCC....','.....CCCCCCCC.....',
'.....CC..CC.......','.....CC..CC.......','.....LL..LL.......'];
const DOG_BACK=[
'.....CCCCCCCC.....','...CCCCCCCCCCCC...','..DDCCCCCCCCCCDD..',
'..DDDCCCCCCCCDDD..','..DDDCCCCCCCCDDD..','..DDDCCCCCCCCDDD..',
'...DDCCCCCCCCDD...','.....CCCCCCCC.....','.....CBBBBBBC.....',
'....CCCCCCCCCC....','....CCDDDDDDCC....','....CCDDDDDDCC....',
'....CCCCCCCCCC....','....CCCCCCCCCC....','.....CCCCCCCC.....',
'.....CC..CC.......','.....CC..CC.......','.....LL..LL.......'];
export function dogPosePixels(facing='left',moving=false,stride=0,alert=false,gaitPhase=null){
 const vertical=facing==='up'||facing==='down',rows=vertical?(facing==='up'?DOG_BACK:DOG_FRONT):DOG_SIDE,w=rows[0].length,h=rows.length,pixels=new Map();
 rows.forEach((row,y)=>[...row].forEach((k,x)=>{if(k!=='.')pixels.set(x+','+y,k)}));
 // Tail attaches at the rump, independent of paw motion.
 const tail=vertical?[[12,13],[13,12],[14,11],[15,10],[15,9]]:[[30,9],[31,9],[32,8],[33,7],[33,6],[32,5]];
 for(const[x,y]of tail)pixels.set(x+','+y,'C');
 if(moving)articulatePaws(pixels,{h,vertical,phase:gaitPhase??(stride>0?1:4),fur:'C',shade:'D',anchors:[8,10,23,25],sideForward:-1,dogEndOn:vertical,back:facing==='up'});
 if(alert&&vertical){for(let y=12;y<h-1;y++){pixels.set('4,'+y,'C');pixels.set('12,'+y,'C');}pixels.set('4,'+(h-1),'L');pixels.set('12,'+(h-1),'L');}
 return {pixels,w,h,vertical};
}
export function drawRainDog(g,d){
 if(!d.moving&&!d.rainAlert&&!d.sniff&&!d.playing&&!d.listening&&!d.leafTracking&&!['return','dryStroll','drySniff'].includes(d.mode)){g.save();g.translate(d.x,d.y);if(d.facing==='right')g.scale(-1,1);if(d.mode==='dryStretch')g.scale(1.08,.93);g.translate(-240,-245);drawBenchLife(g,0,true,{benchCatActive:true});g.restore();return;}
 const {pixels,w,h,vertical}=dogPosePixels(d.facing,d.moving,d.stride,d.rainAlert,d.gaitPhase);
 if(d.sniff&& !vertical){
  const shift=Math.round(d.sniff*3);
  const head=[];
  for(const id of pixels.keys()){const [x,y]=id.split(',').map(Number);if(x<13&&y<7){head.push([x,y,pixels.get(id)]);pixels.delete(id);}}
  for(const [x,y,c] of head)pixels.set(x+','+(y+shift),c);
 }
 if(d.listening||d.leafTracking){
  const ear=vertical?3:9;
  pixels.set(ear+',0','D');pixels.set(ear+',1','C');pixels.set((ear+1)+',1','C');
 }
 if(d.playBow>.08&&!vertical){
  const front=[];
  for(const[id,color]of pixels){const[x,y]=id.split(',').map(Number);
   if(x<16&&y<h-4){front.push([x,y,color]);pixels.delete(id);}
  }
  for(const[x,y,color]of front){const shift=Math.round(d.playBow*(1-x/16)*4);
   pixels.set(x+','+Math.min(h-4,y+shift),color);
  }
 }

 if(!d.wetShake&&d.rainAlert&&d.groom>.3){pixels.set('6,'+(8-Math.round(d.groom*2)),'L');pixels.set('6,9','L');}
 g.save();g.translate(d.x,d.y);g.fillStyle='#4f583329';g.beginPath();g.ellipse(0,3,vertical?12:22,2.5,0,0,Math.PI*2);g.fill();if(!vertical&&d.facing==='right')g.scale(-1,1);g.scale(1.5,1.5);g.translate(-w/2,-h+1);
 const body=petBodyPixels(pixels,h,d.wetShake,'dog');
 g.fillStyle='#79634d';for(const id of body.keys()){const[x,y]=id.split(',').map(Number);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(!body.has((x+dx)+','+(y+dy)))g.fillRect(x+dx,y+dy,1,1);}
 for(const[id,k]of body){const[x,y]=id.split(',').map(Number);g.fillStyle=DOG_PALETTE[k];g.fillRect(x,y,1,1);}g.restore();if(d.wetShake?.spray>.14)drawPetShake(g,d.x,d.y,d.wetShake);
}

export function drawDogLeaf(g,leaf){
 g.save();g.translate(leaf.x,leaf.groundY-leaf.lift);g.rotate(leaf.angle);g.globalAlpha=leaf.opacity;
 const shade=g.createLinearGradient(-5,-3,5,3);
 shade.addColorStop(0,'#d9d66a');shade.addColorStop(.57,'#99833d');shade.addColorStop(1,'#7a6932');
 g.beginPath();g.moveTo(-6,1);g.bezierCurveTo(-4,-4,1,-4,6,-1);g.bezierCurveTo(1,4,-3,4,-6,1);
 g.fillStyle=shade;g.fill();g.lineWidth=.65;g.strokeStyle='#776936';g.beginPath();g.moveTo(-6,1);g.quadraticCurveTo(0,0,5,-1);g.stroke();g.restore();
}

export function drawRainBenchCat(g,c){drawGardenCat(g,{...c,calico:true,groundY:c.y+(c.visualOffset||0),y:c.y+(c.visualOffset||0)-(c.jump||0),dir:c.facing==='left'?-1:1,lie:c.mode==='dryRest'?1:0,sit:c.rainAlert?1:(c.sit||0),pounce:c.mode==='stretch',paw:c.mode==='stretch'?4:0,tail:0,palette:{W:'#fff0cb',I:'#b9854a',H:'#cd955d',O:'#ead4ae',L:'#f5e2c1',S:'#665b50',E:'#6b5944',N:'#ad7f71'}});}

// Local pet splash only; does not create or wet a soil cell or alter fish.
export function drawPetPondReach(g,reach){
 if(!reach)return;
 const {from,tip,colors=['#ac673c','#d58b43','#edc28b']}=reach,toY=tip.z-Math.max(0,tip.height-2.4)*.8,fromY=from.z-(from.height-2.4)*.8;
 const step=Math.ceil(from.x-tip.x);
 for(let i=0;i<=step;i++){
  const u=i/Math.max(1,step),x=Math.round(from.x+(tip.x-from.x)*u),y=Math.round(fromY+(toY-fromY)*u);
  g.fillStyle=i>=step-3?colors[2]:colors[0];g.fillRect(x,y,2,3);
  if(i<step-3){g.fillStyle=colors[1];g.fillRect(x,y,2,2);}
 }
}
export function drawPetPondContact(g,contact){if(!contact)return;const u=contact.progress;g.save();g.globalAlpha=(1-u)*.55;g.strokeStyle='#dce9df';g.lineWidth=1;g.beginPath();g.ellipse(contact.x,contact.y,1+u*5.6,.8+u*2.8,0,0,Math.PI*2);g.stroke();g.restore();}

function drawPetShake(g,x,y,pose){g.save();g.fillStyle='#b6d7d4';g.globalAlpha=.76*pose.spray;for(let i=0;i<4;i++){const side=i%2?1:-1;g.fillRect(Math.round(x+side*(12+i*2+pose.spray*6)),Math.round(y-10-i*3-pose.spray*7),2,2);}g.restore();}
