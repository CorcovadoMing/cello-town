// Independent object footprints, not an allow-list of paths. Coordinates share
// the reference plate's space. In a mesh renderer, these come from each model
// instance's ground projection; the collision/navigation interface stays the same.
import {createNavigation} from './navigation.js?v=562-stream-route';
import {patioObjects} from './target-patio.js?v=138';
import {townBench} from './target-bench.js?v=080';

export const targetSize = {width:1672,height:941};
export const targetObjects = [
 {id:'fence', label:'後方柵欄', solid:[[0,0],[1672,0],[1672,243],[1090,251],[931,249],[705,262],[435,269],[149,259],[0,264]]},
 {id:'cottage', label:'石屋', solid:[[1072,239],[1656,235],[1655,411],[1577,419],[1430,417],[1352,430],[1338,418],[1180,417],[1151,405],[1090,405],[1066,382]],
  depth:413, silhouette:[[1077,189],[1042,179],[1064,62],[1144,50],[1249,0],[1322,1],[1403,52],[1449,53],[1450,12],[1520,12],[1521,54],[1586,56],[1620,76],[1630,179],[1619,192],[1608,375],[1573,409],[1366,409],[1333,429],[1181,429],[1074,390]]},
 // Include the exposed solid eastern root buttress, not the canopy or turf.
 {id:'left-tree', label:'老樹', solid:[[172,370],[213,349],[237,350],[299,351],[328,369],[369,387],[386,391],[402,398],[405,405],[397,409],[373,405],[332,413],[293,418],[274,444],[246,413],[218,409],[194,419],[153,407]],
  depth:409, silhouette:[[191,191],[226,207],[256,237],[268,201],[291,197],[278,238],[311,225],[335,194],[361,181],[356,205],[318,253],[304,304],[327,369],[356,386],[332,408],[290,410],[274,434],[248,408],[218,401],[175,406],[161,394],[223,362],[234,303],[228,275],[209,242]]},
 {id:'right-tree', label:'右側樹幹', solid:[[1622,554],[1672,523],[1672,734],[1629,715],[1604,700],[1622,650]],
  depth:706,silhouette:[[1672,332],[1672,728],[1645,715],[1603,705],[1633,662],[1636,582],[1651,482],[1645,425]]},
 townBench,
 {id:'planter',label:'木桶花盆',solid:[[1343,387],[1408,386],[1406,426],[1395,443],[1353,440],[1347,426]],
  depth:439,silhouette:[[1360,379],[1398,382],[1406,394],[1401,424],[1393,437],[1359,439],[1348,426],[1345,395]]},
 {id:'hydrangeas',label:'小屋前花叢',solid:[[867,392],[929,363],[1013,342],[1115,337],[1168,386],[1171,433],[1119,451],[1064,448],[1022,439],[968,428],[899,422]]},
 {id:'flowerbed',label:'庭院花圃',solid:[[703,730],[754,688],[811,667],[942,649],[981,604],[1077,562],[1193,573],[1301,530],[1453,529],[1528,563],[1589,659],[1591,722],[1538,768],[1451,790],[1359,817],[1224,834],[1130,852],[998,851],[871,821],[786,819],[711,783]]},
 {id:'pond',label:'池水與岸石',solid:[[0,493],[62,491],[106,516],[150,545],[189,562],[233,571],[270,595],[307,630],[356,653],[401,669],[421,716],[458,741],[482,780],[483,811],[459,841],[433,853],[415,878],[420,905],[479,924],[481,941],[0,941]],
  water:[[0,567],[75,572],[158,590],[228,625],[279,650],[312,687],[349,710],[386,747],[394,808],[363,833],[325,854],[299,897],[288,941],[0,941]]},
];
function polygon(points){
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 return (x,y)=>{
  if (x<minX||x>maxX||y<minY||y>maxY) return false;
  let inside=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
   const [a,b]=points[i],[c,d]=points[j];
   if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
  }
  return inside;
 };
}
const colliderCache=new WeakMap();
function collidersFor(patio){
 if(!colliderCache.has(patio))colliderCache.set(patio,[...targetObjects,...patio].reverse().map(o=>({...o,contains:polygon(o.solid)})));
 return colliderCache.get(patio);
}
export const objectAt=(x,y,excluded,patio=patioObjects)=>collidersFor(patio).find(o=>!excluded?.has(o.id)&&o.contains(x,y));
export const inPond=polygon(targetObjects.find(o=>o.id==='pond').water);
export function createTargetNavigation(radius=13,excluded,patio=patioObjects){
 const {width,height}=targetSize;
 const offsets=[[0,0],[radius,0],[-radius,0],[0,radius],[0,-radius],[radius*.707,radius*.707],[radius*.707,-radius*.707],[-radius*.707,radius*.707],[-radius*.707,-radius*.707]];
 // Sample a disk at the actors' feet, not their tall screen-space sprite. Its
 // thickness prevents an actor sprite's feet from resting across a solid edge.
 // Cache static blocking at quarter-tile resolution, shared by all path queries.
 const stride=4,cols=Math.ceil(width/stride),rows=Math.ceil(height/stride);
 const solid=new Uint8Array(cols*rows);
 // Same solid predicates and sample order as objectAt, but this fixed
 // nav map needs no per-sample object lookup or exclusion check.
 // Mark boundary cells and each polygon's expanded rectangle separately.
 // Polygon membership and all nine disk samples stay identical.
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const x=i*stride+stride/2,y=j*stride+stride/2;
  if(x-radius<0||y-radius<0||x+radius>=width||y+radius>=height)solid[j*cols+i]=1;
 }
 for(const o of collidersFor(patio)){
  if(excluded?.has(o.id))continue;
  const xs=o.solid.map(p=>p[0]),ys=o.solid.map(p=>p[1]);
  const lo=(v)=>Math.max(0,Math.ceil((v-radius-stride/2)/stride));
  const hi=(v,n)=>Math.min(n-1,Math.floor((v+radius-stride/2)/stride));
  const l=lo(Math.min(...xs)),r=hi(Math.max(...xs),cols),t=lo(Math.min(...ys)),b=hi(Math.max(...ys),rows);
  for(let j=t;j<=b;j++)for(let i=l;i<=r;i++){
   const k=j*cols+i;if(solid[k])continue;
   const x=i*stride+stride/2,y=j*stride+stride/2;
   for(const [dx,dy] of offsets)if(o.contains(x+dx,y+dy)){solid[k]=1;break;}
  }
 }
 return createNavigation({width,height,tileSize:28,blocked:(x,y)=>solid[Math.floor(y/stride)*cols+Math.floor(x/stride)]===1});
}
