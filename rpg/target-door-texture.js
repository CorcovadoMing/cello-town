import {doorOakMaterial} from './target-door-oak-material.js?v=redraw-01';
// Recover the approved concept painter's actual oak leaf, hardware, UV grain
// and texture from the visible open pose. These are coordinates in the pinned
// 1672x941 generated plate; never redraw the stone, ivy, or surroundings.
const left=1190,top=215,W=153,H=181;
const range=(x,a,b)=>Math.max(a,Math.min(b,x));
const sat=x=>range(x,0,1);
const interp=(u,data)=>{
 for(let i=1;i<data.length;i++)if(u<=data[i][0]){
  const [x0,y0]=data[i-1],[x1,y1]=data[i];return y0+(y1-y0)*sat((u-x0)/(x1-x0));
 }
 return data.at(-1)[1];
};
const topEdge=[[0,53],[.15,27],[.36,14],[.59,12],[.76,15],[.88,27],[1,40]];
const foot=[[0,177],[.30,175],[.65,171],[1,162]];
function channel(p,x,y,i){
 x=range(x,0,W-1.001);y=range(y,0,H-1.001);
 const a=x|0,b=y|0,q=x-a,k=y-b,d=(b*W+a)*4;
 const first=p[d+i]+q*(p[d+i+4]-p[d+i]),j=d+W*4;
 const second=p[j+i]+q*(p[j+i+4]-p[j+i]);
 return first+k*(second-first);
}
function inBox(x,y,x0,y0,x1,y1){
 if(x<x0||y<y0||x>x1||y>y1)return 0;
 return sat(Math.min(x-x0,x1-x,y-y0,y1-y)*.34);
}
export function recoverCottageLeaf(original,buffer,approvedClosedTexture=null,nativeAjar=false){
 if(approvedClosedTexture)return approvedClosedTexture;
 const source=buffer(W,H),sourceContext=source.getContext('2d',{willReadFrequently:true});
 if(nativeAjar)sourceContext.drawImage(original,1196-left,217-top);
 else sourceContext.drawImage(original,left,top,W,H,0,0,W,H);
 const src=sourceContext.getImageData(0,0,W,H).data;
 const width=256,height=352,leaf=buffer(width,height),g=leaf.getContext('2d');
 const bitmap=g.createImageData(width,height),dst=bitmap.data;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const u=x/(width-1),v=y/(height-1),ix=10.8+u*43.4+.26*v;
  const yA=interp(u,topEdge)+5,yB=interp(u,foot)-3;
  const iy=yA+(yB-yA)*v,k=(y*width+x)*4;
  const occlusion=Math.max(inBox(ix,iy,16,93,32,123),inBox(ix,iy,47,85,56,106),inBox(ix,iy,9,51,24,66),inBox(ix,iy,9,149,19,169));
  // Remove the old perspective placement of the hardware from the UV map
  // without flattening the wood. Adjacent samples are from the same plank.
  const yA1=iy-25,yB1=iy+24;
  const edge=(1-sat(u*13))*.14+(1-sat((1-u)*10))*.09;
  const topShade=(1-sat(v*7))*.15;
  const gain=1.20-edge-topShade +.05*Math.sin((u+.12)*Math.PI);
  for(let c=0;c<3;c++){
   const cur=channel(src,ix,iy,c);
   const restored=(channel(src,ix,yA1,c)+channel(src,ix,yB1,c))*.5;
   dst[k+c]=(cur+(restored-cur)*occlusion)*gain;
  }
  dst[k+3]=255;
 }
 g.putImageData(bitmap,0,0);
 // Take the ring pull and both straps from the original art. Pixels
 // unrelated to the wrought iron are discarded by luminance and chroma.
 function brass(x,y,w,h,destX,destY,destW,destH,maxChroma){
  const item=buffer(w,h),c=item.getContext('2d'),b=c.createImageData(w,h),o=b.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const k=(j*w+i)*4,d=((y+j)*W+x+i)*4;
   const r=src[d],gr=src[d+1],b0=src[d+2];
   const lum=.24*r+.66*gr+.10*b0,dark=1-sat((lum-29)/62);
   const chroma=Math.max(r,gr,b0)-Math.min(r,gr,b0),iron=1-sat((chroma-maxChroma)/20);
   const edge=sat(Math.min(i+.5,j+.5,w-i-.5,h-j-.5)*.65);
   o[k]=r*.9+2;o[k+1]=gr*.9+3;o[k+2]=b0*.96+5;o[k+3]=255*dark*iron*edge;
  }
  c.putImageData(b,0,0);g.drawImage(item,destX,destY,destW,destH);
 }
 brass(18,96,13,24,196,193,35,51,18);
 brass(9,54,15,12,0,91,36,20,25);
 brass(9,150,10,19,0,290,29,29,25);
 return leaf;
}

// A new opaque oak plate in local door coordinates; no sampled room/cavity
// pixels, original backdrop, furnishings, or old open pose are used here.
const ironTone=['#1e1917','#635344','#302923','#1a1918'];
const oakSample=atob(doorOakMaterial),oakWidth=128,oakHeight=384;
export function paintNewOakDoor(ctx,w,h,{interior=false}={}){
 const image=ctx.createImageData(w,h),data=image.data,paletteBytes=768;
 const lerp=(a,b,t)=>a+(b-a)*t;
 const shade=(u,v)=>interior?.73+.15*(1-u)*(1-v)+.06*Math.sin(Math.PI*v):.83+.08*Math.sin(Math.PI*v);
 for(let y=0;y<h;y++){
  const v=y/(h-1),sy=v*(oakHeight-1),iy=sy|0,fy=sy-iy,y2=Math.min(iy+1,oakHeight-1);
  for(let x=0;x<w;x++){
   const u=x/(w-1),sx=(interior?1-u:u)*(oakWidth-1),ix=sx|0,fx=sx-ix,x2=Math.min(ix+1,oakWidth-1);
   const a=oakSample.charCodeAt(paletteBytes+iy*oakWidth+ix)*3,b=oakSample.charCodeAt(paletteBytes+iy*oakWidth+x2)*3;
   const c=oakSample.charCodeAt(paletteBytes+y2*oakWidth+ix)*3,d=oakSample.charCodeAt(paletteBytes+y2*oakWidth+x2)*3;
   const gain=shade(u,v),i=(y*w+x)*4;
   for(let q=0;q<3;q++)data[i+q]=lerp(lerp(oakSample.charCodeAt(a+q),oakSample.charCodeAt(b+q),fx),
    lerp(oakSample.charCodeAt(c+q),oakSample.charCodeAt(d+q),fx),fy)*gain;
   data[i+3]=255;
  }
 }
 ctx.putImageData(image,0,0);
}
export function paintDoorIron(ctx,{x,y,scale=1,hingeX,hinges=[],hingeScale=scale}){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 // A little forged escutcheon anchors the pin. Keep its lower edge
 // above the inner opening so the oak is visible *through* the pull.
 const pin=ctx.createLinearGradient(-8,-12,8,-1);
 ironTone.forEach((c,i)=>pin.addColorStop(i/3,c));
 ctx.beginPath();ctx.ellipse(.9,6,7.7,9.8,-.11,0,Math.PI*2);ctx.lineWidth=3.1;ctx.strokeStyle='#2b1d16a0';ctx.stroke();
 ctx.beginPath();ctx.moveTo(-6,-11);ctx.quadraticCurveTo(-3,-12,0,-14);ctx.quadraticCurveTo(3,-12,6,-11);ctx.lineTo(6.9,-5);ctx.quadraticCurveTo(3.2,-2,0,-1);ctx.quadraticCurveTo(-3,-2,-6.7,-4.4);ctx.closePath();
 ctx.fillStyle=pin;ctx.fill();ctx.strokeStyle='#241d18';ctx.lineWidth=.9;ctx.stroke();
 ctx.fillStyle='#a18a68';for(const x of [-3.65,3.55]){ctx.beginPath();ctx.arc(x,-8,.8,0,Math.PI*2);ctx.fill();}
 ctx.fillStyle='#2d261f';ctx.beginPath();ctx.ellipse(0,-3.9,3.4,3.3,0,0,Math.PI*2);ctx.fill();
 // Worn left/top glint and a darker dragged lower edge. This is one
 // unfilled, lightly irregular iron ring, not a disk or second keyhole.
 ctx.beginPath();ctx.moveTo(-.4,-3.8);ctx.bezierCurveTo(-6.2,-4,-8.1,.8,-7.1,7);ctx.bezierCurveTo(-6.6,11.1,-3.5,14.3,.1,14);ctx.bezierCurveTo(5.6,13.8,7.6,9.5,7.7,5.4);ctx.bezierCurveTo(7.7,.6,5.5,-3.8,-.4,-3.8);ctx.closePath();
 ctx.lineJoin='round';ctx.strokeStyle='#241d18';ctx.lineWidth=3.5;ctx.stroke();
 ctx.beginPath();ctx.moveTo(-5.3,8.9);ctx.bezierCurveTo(-9,-.2,-4.6,-5.1,1.2,-2.9);ctx.strokeStyle='#a08a6e';ctx.lineWidth=1.15;ctx.lineCap='round';ctx.stroke();
 ctx.beginPath();ctx.moveTo(6.2,4.6);ctx.quadraticCurveTo(6.6,9.9,1.8,12.4);ctx.strokeStyle='#625246';ctx.lineWidth=.95;ctx.stroke();
 ctx.restore();
 for(const y of hinges){
  const hinge=ctx.createLinearGradient(0,y-2,0,y+3.3);hinge.addColorStop(0,'#8a6e54');hinge.addColorStop(.36,'#45362e');hinge.addColorStop(1,'#211c19');
  ctx.fillStyle=hinge;ctx.beginPath();ctx.moveTo(hingeX,y-2.5);ctx.lineTo(hingeX+11*hingeScale,y-1.6);ctx.lineTo(hingeX+17*hingeScale,y+.6);ctx.lineTo(hingeX+10*hingeScale,y+3.2);ctx.lineTo(hingeX,y+2.9);ctx.closePath();ctx.fill();
  ctx.fillStyle='#9a7b63';ctx.fillRect(hingeX+4*hingeScale,y,.85*hingeScale,1*hingeScale);
 }
}
export function drawExteriorClosedOak(buffer){
 const panel=buffer(128,178),ctx=panel.getContext('2d');
 paintNewOakDoor(ctx,128,178);
 const jamb=ctx.createLinearGradient(0,0,14,0);jamb.addColorStop(0,'rgba(36,22,14,.65)');jamb.addColorStop(1,'rgba(36,22,14,0)');
 ctx.fillStyle=jamb;ctx.fillRect(0,0,14,panel.height);
 const upper=ctx.createLinearGradient(0,12,0,75);upper.addColorStop(0,'rgba(40,22,14,.49)');upper.addColorStop(1,'rgba(40,22,14,0)');ctx.fillStyle=upper;ctx.fillRect(0,0,128,75);
 const sill=ctx.createLinearGradient(0,168,0,178);sill.addColorStop(0,'rgba(30,18,10,0)');sill.addColorStop(1,'rgba(29,15,9,.64)');ctx.fillStyle=sill;ctx.fillRect(0,168,128,10);
 paintDoorIron(ctx,{x:102,y:104,scale:.98,hingeScale:.77,hingeX:2,hinges:[57,146]});
 return panel;
}
