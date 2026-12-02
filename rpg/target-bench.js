// One named object owns its visual silhouette, physical footprint, and action.
// The exact reference and model workshop have separate scene projections.
export const townBench = {
 id:'bench',label:'長椅',kind:'bench',action:'sit',
 solid:[[1401,407],[1451,403],[1551,421],[1555,451],[1514,474],[1397,451]],
 depth:457,
 silhouette:[[1422,399],[1548,416],[1554,424],[1545,439],[1532,440],[1526,469],[1511,471],[1510,440],[1427,426],[1419,453],[1403,453],[1407,422],[1398,415]],
 model:{position:[845,0,319],width:44,depth:17,seatHeight:10,slats:3}
};
// The visible top of the seat extends above its ground collision polygon.
export function benchTapHit({x,y},slop=8){
 const points=townBench.silhouette;
 let inside=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [ax,ay]=points[j],[bx,by]=points[i],dx=bx-ax,dy=by-ay;
  if((ay>y)!==(by>y)&&x<ax+dx*(y-ay)/dy)inside=!inside;
  const u=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));
  if((x-ax-u*dx)**2+(y-ay-u*dy)**2<=slop*slop)return true;
 }
 return inside;
}
const X=townBench.solid.map(p=>p[0]),Y=townBench.solid.map(p=>p[1]);
export const benchApproach={
 x:(Math.min(...X)+Math.max(...X))/2,
 y:Math.max(...Y)+16
};
// The artwork projects the seat slightly behind the physical stand-up point.
export const benchFeet = {...benchApproach,y:townBench.depth+8};
// A whole-body native cat's 53–74px frames draw to y=0 at the two
// painted thighs. Keep the fallback stock pose on its inherited support.
export function benchLapSupport(rootX,wholeArt=false){
 return {x:rootX+3,y:benchFeet.y-(wholeArt?24:33)};
}
export const benchSitDuration=390;
export function benchSitProgressMs(elapsed,reducedMotion=false){
 return reducedMotion?benchSitDuration:Math.max(0,Math.min(benchSitDuration,elapsed));
}
export function benchPose(elapsed,reducedMotion=false){
 if(reducedMotion)return 2;
 return elapsed<108?0:elapsed<254?1:2;
}

// Front-leg ground contacts measured in the existing 150×70 transparent
// wood artwork. This is render depth only; the navigation footprint remains
// unchanged. The right-hand foot is farther toward the camera.
export const benchWood = Object.freeze({x:1402,y:399,leftX:1416,leftDepth:454,rightX:1518,rightDepth:469});
export function benchWoodForeground(actor,width=150){
 if(!actor||!Number.isFinite(actor.y)||!Number.isFinite(actor.x)||actor.seat!=null||actor.placeAboveBench||
    actor.x+65<benchWood.x||actor.x-65>benchWood.x+width)return null;
 const y=actor.groundY??actor.y;
 if(y>=benchWood.rightDepth)return null;
 if(y<benchWood.leftDepth)return {sx:0,width};
 const crossing=benchWood.leftX+(y-benchWood.leftDepth)*(benchWood.rightX-benchWood.leftX)/
  (benchWood.rightDepth-benchWood.leftDepth);
 const sx=Math.max(0,Math.min(width,Math.floor(crossing-benchWood.x)+1));
 return sx<width?{sx,width:width-sx}:null;
}

// Three-quarter seated art faces SE. Use the actual standing facings
// before lowering instead of changing by up to four angles in one frame.
export const benchTurnStepMs=64;
export function benchTurnHeadings(from,to=1){
 if(!Number.isInteger(from)||from<0||from>7||!Number.isInteger(to)||to<0||to>7)return [];
 const d=(to-from+8)%8,step=d<=4?1:-1,n=Math.min(d,8-d);
 return n?Array.from({length:n+1},(_,i)=>(from+i*step+8)%8):[];
}


// Map the actual resting cat sprite to its atlas pixel. Transparent corners
// still belong to the exposed bench; world collisions are unchanged.
export function benchLapCatPixel(point,root,pose,scale){
 if(!point||!root||!pose||!(scale>0))return null;
 const [sx,sy,w,h]=pose.rect;
 const x=Math.floor((point.x-root.x)/scale+pose.foot),y=Math.floor((point.y-root.y)/scale+h);
 return x>=0&&x<w&&y>=0&&y<h?{x:sx+x,y:sy+y}:null;
}
