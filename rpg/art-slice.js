import {MUSIC_ROOM_APPROACH} from './music-room-art.js?v=joinery-071';
// Private art-direction study. Original vector pixels, no image assets or filters.
// These caches affect drawing only: world anchors and gameplay stay in app.js.
export function createTownArt(makeCanvas,trees){
 const make=(w,h)=>{const c=makeCanvas();c.width=w;c.height=h;return c;};
 const poly=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
 const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
 const ground=make(960,560),g=ground.getContext('2d');
 rect(g,0,0,960,560,'#a3b783');
 // Low-contrast meadow washes and softly broken contours. No rectangular
 // light planes and no full-map speckle. All irregularity is baked just once.
 const patch=(cx,cy,rx,ry,color,phase=0)=>{
  g.save();g.translate(cx,cy);g.scale(rx,ry);
  const wash=g.createRadialGradient(-.27,-.2,.13,0,0,1.08);
  wash.addColorStop(0,color);wash.addColorStop(.55,color+'bf');wash.addColorStop(1,color+'00');
  g.fillStyle=wash;g.beginPath();
  for(let i=0;i<=22;i++){
   const a=i*Math.PI/11,r=1+.075*Math.sin(3*a+phase)+.05*Math.cos(5*a-phase);
   const x=Math.cos(a)*r,y=Math.sin(a)*r;
   if(i)g.lineTo(x,y);else g.moveTo(x,y);
  }
  g.closePath();g.fill();g.restore();
 };
 [[112,168,80,25,1],[410,157,115,26,3],[856,208,65,32,5]].forEach(([x,y,rx,ry,p])=>patch(x,y,rx,ry,'#9cae7b',p));
 [[224,260,75,40,1],[388,248,104,56,4],[548,402,82,38,6],[756,379,76,31,2]].forEach(([x,y,rx,ry,p])=>{
  patch(x,y,rx,ry,'#a8ba86',p);patch(x-9,y-2,rx*.64,ry*.62,'#adbd89',p+1);
 });
 // Small pools along tree edges dissolve through nearby satellite shapes.
 [[158,248,24,10,1],[345,175,25,10,2],[438,180,27,12,4],[814,347,24,12,3],[368,464,25,11,5],[624,477,29,12,6]].forEach(([x,y,rx,ry,p])=>{
  patch(x,y,rx,ry,'#b4c38f',p);patch(x+rx+9,y+4,8,4,'#aebf89',p);patch(x-12,y-ry-5,7,3,'#afbf8b',p);
 });
 // The old practice clearing stays at its exact station, now a soft irregular
 // material edge instead of three overlapping selection-like rectangles.
 patch(652,268,76,39,'#afbc89',3);patch(636,260,58,28,'#b6c190',5);patch(690,282,31,17,'#aebc88',1);
 // Low, leafy ground cover; painted at full map resolution once.
 const blade=(x,y,dx,h,w,c)=>{
  g.fillStyle=c;g.beginPath();g.moveTo(x-w*.5,y);
  g.quadraticCurveTo(x+dx*.39-w*.55,y-h*.59,x+dx,y-h);
  g.quadraticCurveTo(x+dx*.70+w*.57,y-h*.48,x+w*.5,y);
  g.closePath();g.fill();
 };
 const grassGroups=[[80,184],[133,217],[178,159],[253,153],[360,204],[429,214],[511,176],[549,220],[773,184],[817,236],[882,252],[78,333],[112,360],[217,271],[268,257],[390,269],[471,267],[551,284],[760,273],[817,376],[873,374],[301,395],[357,432],[391,490],[526,412],[561,451],[634,412],[671,448],[726,378],[698,534]];
 grassGroups.forEach(([cx,cy],seed)=>{
  for(let i=0;i<3+seed%3;i++){
   const x=cx+(i*17+seed*7)%43-21,y=cy+(i*11+seed*3)%25-12;
   const h=2.2+(i+seed)%4*.45, f=((i+seed)%3)-1;
   blade(x,y,-2.4+f,h,1.15,'#8ba270bc');blade(x+.35,y,1.6+f,h*1.3,1.12,'#99af75be');
   blade(x-.8,y,.2+f,h*1.42,1.22,'#aec18a90');
  }
 });
 const meadow=[[291,409,23,11],[303,451,20,14],[290,497,15,12],
  [99,551,31,7],[190,553,34,6],[370,239,28,13],[499,190,24,11],
  [532,250,25,12],[800,219,23,12],[825,385,25,9],[540,466,27,12],
  [632,442,26,11],[389,519,18,9]];
 meadow.forEach(([cx,cy,rx,ry],seed)=>{
  patch(cx,cy,rx,ry,seed%2?'#95ad72':'#8fa96c',seed+2);
  for(let i=0;i<9+seed%5;i++){
   const angle=i*2.399+seed*.7,r=.33+.64*((i*7+seed)%13)/13;
   const x=cx+Math.cos(angle)*rx*r,y=cy+Math.sin(angle)*ry*r,h=2.8+(seed+i)%7*.53;
   blade(x,y,-3.4,h*.72,1.8,'#748f61');blade(x+.18,y,1.1,h*1.27,1.12,'#a0b579');
   blade(x,y,2.8,h*.86,1.6,'#8fa769');blade(x-.56,y,-.75,h,1.35,'#819d66');
  }
 });
 // Readable flowers are clustered, with stem, leaf, petal, and warm center.
 const petal=(x,y,rx,ry,a,ink)=>{
  g.beginPath();g.ellipse(x,y,rx,ry,a,0,Math.PI*2);g.fillStyle=ink;g.fill();
 };
 const bouquet=(cx,cy,seed,count=6,spread=29)=>{
  const colors=[['#f2eccf','#d2af65'],['#e7bdc0','#af7f67'],['#ece2a8','#ca9956']][seed%3];
  for(let i=0;i<count;i++){
   const x=cx+((i*13+seed*5)%29-14)*spread/29,y=cy+(i*7)%13-6,h=4.8+(i+seed)%5*.84;
   const top=y-h, curve=(i%3-1)*.73;
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+curve*.4,y-h*.6,x+curve,top);
   g.lineWidth=.80;g.strokeStyle='#6f8b58';g.stroke();
   blade(x,y-1.1,i%2?-2.7:2.5,h*.25,1.28,'#86a165');
   const n=i%3===1?6:5, size=.76+(i%4)*.1;
   for(let k=0;k<n;k++){
    const t=curve+k*Math.PI*2/n;
    petal(x+curve+Math.cos(t)*1.47*size,top+Math.sin(t)*1.2*size,1.25*size,.74*size,t,colors[0]);
   }
   petal(x+curve,top,.65*size,.60*size,0,colors[1]);
  }
 };
 [[302,443],[374,232],[638,438]].forEach(([x,y],s)=>bouquet(x,y,s));
 for(const [x,y,s] of [[172,245,1],[332,242,.9],[343,258,.7],[182,284,.6],[353,285,.7],[539,385,.9],[559,391,.6],[726,392,1],[721,421,.7],[912,461,.7],[711,487,.8],[347,413,.8],[404,432,.6]]){
  for(let i=0;i<5;i++)blade(x+(i-2)*1.14*s,y,(i-2)*1.81*s,(4.1+(i%3)*1.43)*s,1.55*s,['#7f9a67','#b0bf86','#89a06a'][i%3]);
 }
 for(const [x,y]of[[181,264],[330,260],[550,392],[716,396]])bouquet(x,y+6,2,2,6);
 // Layered, flat-edged ground shadows. No blur, opacity filter or reflective floor.
 for(const[x,y,s]of trees){
  const bx=x+.5*s,by=y+46*s;
  poly(g,[[bx-13*s,by-4],[bx+13*s,by-4],[bx+35*s,by+9*s],[bx+30*s,by+15*s],[bx+2*s,by+14*s],[bx-13*s,by+6*s]],'#82976c55');
  poly(g,[[bx-8*s,by-1],[bx+9*s,by-1],[bx+21*s,by+6*s],[bx+12*s,by+9*s],[bx-8*s,by+5*s]],'#637c5b40');
 }
 poly(g,[[180,220],[324,220],[340,233],[330,245],[191,245],[176,234]],'#6f805449');
 poly(g,[[735,507],[907,507],[919,520],[911,527],[742,525]],'#6b765244');
 // Original walking and wet-soil core, painted without regular lane marks.
 const {x:doorX,y:doorY,w:doorW,h:doorH}=MUSIC_ROOM_APPROACH.soil;
 rect(g,170,298,620,72,'#d0c298');rect(g,428,300,72,260,'#d0c298');rect(g,doorX,doorY,doorW,doorH,'#d0c298');
// Paint narrow soft banks outside the walkable soil. Build every band on
// the same wavy profile, so one joined edge reads as earth fading into turf.
const branch=MUSIC_ROOM_APPROACH.soil;
const banks=[
 [170,298,branch.x,298,0,-1],[branch.x+branch.w,298,790,298,0,-1],
 [170,370,428,370,0,1],[500,370,790,370,0,1],
 [170,298,170,370,-1,0],[790,298,790,370,1,0],
 [branch.x,branch.y,branch.x,298,-1,0],[branch.x+branch.w,branch.y,branch.x+branch.w,298,1,0],
 [branch.x,branch.y,branch.x+branch.w,branch.y,0,-1],[428,370,428,560,-1,0],[500,370,500,560,1,0],
];
banks.forEach(([x0,y0,x1,y1,nx,ny],seed)=>{
 const alongX=ny!==0,length=alongX?x1-x0:y1-y0;
 const at=(along,d)=>[x0+(alongX?along:0)+nx*d,y0+(alongX?0:along)+ny*d];
 const steps=Math.ceil(length/7),w=[];
 for(let j=0;j<=steps;j++){
  const a=length*j/steps;
  const shape=6.5+1.9*Math.sin(a*.087+seed*1.72)+1.10*Math.cos(a*.201-seed*.83)+.72*Math.sin(a*.34+seed);
  // Keep junctions and corners free of overpaint. The continuous soil core
  // below never moves, and the wet-soil layer can still use the same mask.
  const taper=Math.min(1,a/11,(length-a)/11);
  w.push([a,shape*taper+.28]);
 }
 for(const [portion,ink] of [[1,'#ceb78e20'],[.81,'#c8b88c3b'],[.63,'#cdbb9253'],[.43,'#d0c29885'],[.24,'#d0c298b2'],[.09,'#d0c298d3']]){
  g.beginPath();g.moveTo(...at(0,0));g.lineTo(...at(length,0));g.lineTo(...at(length,w[steps][1]*portion));
  for(let j=steps-1;j>=0;j--){
   const [a,d]=w[j],[b,e]=w[j+1];
   g.quadraticCurveTo(...at(b,e*portion),...at((a+b)*.5,(d+e)*portion*.5));
  }
  g.lineTo(...at(0,w[0][1]*portion));g.closePath();g.fillStyle=ink;g.fill();
 }
 // Little leaf pairs grow only in loose groups, behind the edge rather
 // than out onto the path. Keep the outer margin quiet between clusters.
 for(let k=0;k<length/35;k++){
  const a=17+k*35+5*Math.sin(seed*6+k*2.14);
  if(a>length-14||Math.cos(seed*1.11+k*1.87)<.08)continue;
  for(let j=0;j<3;j++){
   const [x,y]=at(a+(j-1)*3.3,8.4+j*.74);
   const dir=(seed+j)%2?1:-1,l=2.65+j*.56;
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dir*l,y-l*.88,x+dir*l*1.40,y-l*.48);
   g.quadraticCurveTo(x+dir*l*.94,y+.52,x,y);g.fillStyle=j===1?'#9cae78':'#839a65';g.fill();
  }
 }
});
// Carry detail through the three joined walking surfaces, including the mouths.
// No mask over the rest of the meadow or replacement of wet-soil geometry.
const trail=[[170,298,620,72],[428,370,72,190],[doorX,doorY,doorW,Math.min(doorH,298-doorY)]];
g.save();g.beginPath();for(const [x,y,w,h] of trail)g.rect(x,y,w,h);g.clip();
const wash=(x,y,w,h,c)=>{g.save();g.translate(x,y);g.scale(w,h);
 const dirt=g.createRadialGradient(-.17,-.19,0,0,0,1);
 dirt.addColorStop(0,c);dirt.addColorStop(1,c.slice(0,7)+'00');
 g.fillStyle=dirt;g.fillRect(-1,-1,2,2);g.restore();
};
for(const q of [[230,324,46,21,'#e4d3a7'],[353,341,58,22,'#b6966865'],[463,360,36,34,'#e8d8b066'],
 [572,324,65,23,'#b89f756b'],[731,344,63,26,'#eee3b99a'],[679,280,26,42,'#a58f6552'],
 [454,413,24,44,'#ba9f706b'],[473,510,29,41,'#b49b7366'],[444,548,24,27,'#e7d9a3b8']])wash(...q);
let state=249813;
const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
for(const [x,y,w,h] of trail){
 for(let i=0,n=Math.floor(w*h/330);i<n;i++){
  const px=x+3+rnd()*(w-6),py=y+3+rnd()*(h-6),q=rnd(),a=rnd()*Math.PI;
  const rr=q>.92?2.9+rnd()*2:.37+rnd()*1.35;
  const oval=(ox,oy,r,ry,c)=>{g.beginPath();g.ellipse(px+ox,py+oy,r,ry,a,0,2*Math.PI);g.fillStyle=c;g.fill();};
  if(q>.92){oval(.5,1.1,rr,rr*.48,'#866e4e55');oval(0,-.2,rr*.91,rr*.48,'#b5a381');oval(-.55,-.5,rr*.6,rr*.22,'#dfd0a9');}
  else oval(0,0,rr,.45+rr*.19,q<.49?'#bea88382':'#eadcba97');
 }
}
g.restore();


 // Three separated cedar sleepers. The meadow shows between the planks;
 // neither the house collision nor the wet earthen approach needs to move.
 const {centerX,landing}=MUSIC_ROOM_APPROACH;
 for(const [w,dy,top] of [[50,0,'#b88958'],[44,7,'#bc9060'],[40,15,'#b88958']]){
  const x=centerX-w/2,y=landing.y+dy;
  rect(g,x-1,y+2,w+2,4,'#58553d48');
  rect(g,x,y,w,5,'#79583d');rect(g,x+1,y,w-2,4,top);
  rect(g,x+2,y,w-4,1,'#d2a679');
  rect(g,x+6,y+2,Math.floor(w*.45),1,'#a47751');
  rect(g,x+w-12,y+3,6,1,'#966b47');
 }

 const sprites=trees.map((_,index)=>{
  const scale=trees[index][2],c=make(Math.ceil(64*scale),Math.ceil(88*scale)),p=c.getContext('2d'),seed=index+1;p.scale(scale,scale);p.translate(32,40);
  const family=seed%3;
  const greens=[['#3d654f','#537e54','#779b60','#a2b777','#cad18c'],['#526a44','#6d864e','#8fa45c','#acb570','#d4cd83'],['#3c6254','#507c60','#6a9872','#99b885','#c2cf9b']][family];
  let seedState=(seed+3)*3470131;
  const rand=()=>((seedState=(Math.imul(seedState,1664525)+1013904223)>>>0)/4294967296);
  p.beginPath();p.moveTo(-11,46);p.quadraticCurveTo(-4,43,-3,33);
  p.bezierCurveTo(-1,9,-6,2,-13,-7);p.quadraticCurveTo(-9,-7,0,9);
  p.quadraticCurveTo(3,-4,10,-7);p.quadraticCurveTo(6,9,5,26);
  p.quadraticCurveTo(3,42,11,46);p.quadraticCurveTo(0,44,-11,46);
  const bark=p.createLinearGradient(-8,10,10,42);
  bark.addColorStop(0,'#b18a61');bark.addColorStop(.5,'#8f704e');bark.addColorStop(1,'#604c3b');p.fillStyle=bark;p.fill();
  for(const q of [-5,-1,2]){
   p.beginPath();p.moveTo(q,43);p.bezierCurveTo(q+2,33,q-1,25,q+1,17);
   p.strokeStyle=q===-5?'#c9a47a':'#69543d88';p.lineWidth=.61;p.stroke();
  }
  const shape=family===0?[[-16,-4,15,17],[13,-9,15,21],[-7,-20,21,17],[1,6,21,16]]:
   family===1?[[-14,-1,16,18],[15,-7,14,18],[-5,-22,19,15],[1,-1,20,23]]:
   [[-16,-7,14,19],[13,-7,15,18],[-3,-21,20,17],[0,4,22,16]];
  // Draw separate rounded clusters; no hard stepped silhouette or full-crown flat colour.
  for(let k=0;k<shape.length;k++){
   const [x,y,rx,ry]=shape[k];p.save();p.translate(x,y);p.scale(rx,ry);
   const green=p.createRadialGradient(-.26,-.32,.12,0,0,1.1);
   green.addColorStop(0,greens[2]);green.addColorStop(.69,greens[1]);green.addColorStop(.94,greens[0]);green.addColorStop(1,greens[0]+'00');
   p.beginPath();p.ellipse(0,0,1.065,1.05,-.1,0,2*Math.PI);
   p.fillStyle=green;p.fill();p.restore();
  }
  for(let k=0;k<shape.length;k++){
   const [x,y,rx,ry]=shape[k];p.save();p.beginPath();p.ellipse(x,y,rx*1.035,ry*1.015,-.1,0,2*Math.PI);p.clip();
   for(let i=0;i<65;i++){
    const a=rand()*Math.PI*2,u=Math.sqrt(rand()),px=x+Math.cos(a)*u*rx,py=y+Math.sin(a)*u*ry;
    const l=1.1+rand()*3.15,leafDir=a*.5+rand()*1.6;
    const tone=py<y+2?1+Math.floor(rand()*4):Math.floor(rand()*3);
    p.save();p.translate(px,py);p.rotate(leafDir);
    p.beginPath();p.moveTo(-l,0);p.quadraticCurveTo(-l*.08,-l*.84,l,0);
    p.quadraticCurveTo(l*.08,l*.59,-l,0);p.fillStyle=greens[tone];p.fill();
    if(tone>=3&&i%3===0){p.beginPath();p.moveTo(-l*.57,.02);p.quadraticCurveTo(0,-.2,l*.65,0);p.strokeStyle='#f0eac37f';p.lineWidth=.35;p.stroke();}
    p.restore();
   }
   p.restore();
  }
  return c;
 });
 return {
  drawGround(ctx){ctx.drawImage(ground,0,0);},
  drawTree(ctx,x,y,s,t,seed){const c=sprites[seed-1];ctx.drawImage(c,Math.round(x-32*s),Math.round(y-40*s));},
  drawBench(ctx){
   // Existing wood geometry receives top planes and restrained grain.
   for(const[y,w]of[[176,145],[192,145],[208,153]]){const x=y===208?176:180;rect(ctx,x,y,w,2,'#d0b58b');rect(ctx,x,y+7,w,2,'#80694e');rect(ctx,x+11,y+4,38,1,'#b5976e');rect(ctx,x+77,y+4,43,1,'#947858');}
   rect(ctx,187,174,2,44,'#d2b485');rect(ctx,309,174,2,44,'#c8a777');
  },
  drawBed(ctx){
   rect(ctx,735,404,172,111,'#aa9571');rect(ctx,738,407,166,105,'#6e6450');rect(ctx,744,412,154,93,'#887054');
   rect(ctx,735,404,172,3,'#d0ba91');rect(ctx,735,407,3,105,'#c1a77f');rect(ctx,738,512,166,3,'#78654e');
   for(const[x,y,w,h]of[[744,414,45,1],[801,415,50,1],[856,414,33,1],[750,455,40,1],[821,460,55,1],[752,498,38,1]])rect(ctx,x,y,w,h,'#997d5b');
  },
  // Cache allocation is explicit and bounded, independent of frame count.
  stats:Object.freeze({canvases:1+sprites.length,rgbaBytes:(960*560+sprites.reduce((n,c)=>n+c.width*c.height,0))*4,animatedArtLayers:0})
 };
}

// Identical end-post silhouettes with equal15px margins. The rail terminates
// behind the two posts instead of protruding beyond the right canvas edge.
export const BACK_FENCE_LAYOUT=Object.freeze({startX:15,postCount:34,spacing:28,postWidth:6,top:32,postHeight:29});
export function drawBackFence(ctx){
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);},f=BACK_FENCE_LAYOUT;
 for(let i=0;i<f.postCount-1;i++){const x=f.startX+i*f.spacing+f.postWidth,w=f.spacing-f.postWidth;
  rect(x,38,w,5,i%3===1?'#ad956b':'#b29a70');rect(x,38,w,1,'#d0ba8c');rect(x,42,w,1,'#917a58');rect(x+3,40,7+i%3,1,i%2?'#c3aa7e':'#a28b65');
 }
 for(let i=0;i<f.postCount;i++){const x=f.startX+i*f.spacing;
  rect(x,32,6,29,i%3===2?'#b09a70':'#b6a078');rect(x,32,1,28,'#d1bc90');rect(x+5,33,1,28,'#8f7958');rect(x,32,6,2,'#d5bf91');rect(x+1,59,4,2,'#9d865f');rect(x+2+i%2,46+i%3,1,7,'#a18a63');rect(x+2,39,1,1,'#806d52');
 }
}
