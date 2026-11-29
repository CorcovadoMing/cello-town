// Newly drawn projected leaf silhouettes. No original ground pixels enter
// this buffer. Each group follows one branch and each leaf has its own axis.
function random(v){v=Math.imul(v^0x1395adcb,0x45d9f3b);v=Math.imul(v^(v>>>16),0x119de1f3);return ((v^(v>>>15))>>>0)/4294967296;}
export function leafShadowLayout(seed,count,groups){
 return Array.from({length:count},(_,i)=>{
  const id=i*17+seed,group=i%groups.length,[x,y,rx,ry]=groups[group],a=random(id)*Math.PI*2,r=Math.sqrt(random(id+1));
  return {x:x+Math.cos(a)*r*rx,y:y+Math.sin(a)*r*ry,w:7+random(id+4)*18,h:3+random(id+6)*8,angle:random(id+8)*Math.PI,phase:random(id+10)*6.28,group};
 });
}
export function makeLeafShadowField(w,h,buffer,groups,seed,count){
 const scale=.5,c=buffer(Math.ceil(w*scale),Math.ceil(h*scale)),g=c.getContext('2d',{willReadFrequently:true});
 const stamp=buffer(42,28),st=stamp.getContext('2d');
 const brush=st.createRadialGradient(20,14,3,20,14,20);
 brush.addColorStop(0,'rgba(28,31,20,.78)');brush.addColorStop(.64,'rgba(28,31,20,.58)');brush.addColorStop(1,'rgba(28,31,20,0)');
 st.fillStyle=brush;st.beginPath();st.moveTo(0,15);st.bezierCurveTo(11,3,24,3,41,13);st.bezierCurveTo(29,25,15,26,0,15);st.fill();
 const refs=leafShadowLayout(seed,count,groups);let frame;
 return {
  draw(ms,casts){
   g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(scale,0,0,scale,0,0);
   for(const p of refs){
    const f=casts?.[p.group]??[0,0],wiggle=Math.sin(ms*.0023+p.phase),flick=.55+.28*Math.sin(p.phase);
    g.save();g.translate(p.x+f[0]*flick+wiggle*.96,p.y+f[1]*flick+wiggle*.65);
    g.rotate(p.angle+f[0]*.014+wiggle*.061);g.drawImage(stamp,-p.w/2,-p.h/2,p.w,p.h);g.restore();
   }
   frame=g.getImageData(0,0,c.width,c.height).data;
  },
  alpha(x,y){return frame?frame[4*(Math.min(c.height-1,(y*scale)|0)*c.width+Math.min(c.width-1,(x*scale)|0))+3]/255:0;}
 };
}
