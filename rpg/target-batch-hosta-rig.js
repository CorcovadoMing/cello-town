// One independently generated blade is instanced at independently attached joints.
// Offsets are in the approved 310×209 hosta plate, back-to-front. The roots
// are fixed. Each blade has its own reach, roll, bend and phase, not a shared
// sheet transform.
const leaf=(root,tip,width,tone,phase,roll)=>({root,tip,width,tone,phase,roll});
export const batchHostaLeaves=Object.freeze([
 leaf([147,170],[66,89],49,2,.40,-.32),
 leaf([147,156],[86,59],49,0,1.5,-.18),
 leaf([149,152],[129,44],53,0,4.9,.27),
 leaf([154,154],[191,49],55,1,1.9,.15),
 leaf([158,159],[253,68],54,1,3.7,-.20),
 leaf([161,166],[287,106],65,2,5.4,.29),
 leaf([145,172],[36,121],53,2,2.3,-.22),
 leaf([143,169],[72,106],66,0,5.6,.29),
 leaf([150,165],[113,82],60,0,3.2,-.31),
 leaf([154,162],[181,86],66,1,.3,.21),
 leaf([160,166],[235,98],65,1,4.1,-.27),
 leaf([164,168],[289,141],64,2,1.4,.20),
 leaf([152,172],[142,113],49,2,.83,.18),
 leaf([159,174],[189,124],46,1,3.1,-.13),
 leaf([145,175],[48,166],62,0,6.1,.32),
 leaf([147,175],[102,184],58,1,3.9,-.25),
 leaf([154,173],[162,188],65,0,2.4,.24),
 leaf([158,174],[229,173],65,1,5.2,-.33),
]);
const tau=Math.PI*2;
export function batchHostaPose(ms,i,t){
 const p=batchHostaLeaves[i], [rx,ry]=p.root,[tx,ty]=p.tip;
 const dx=tx-rx,dy=ty-ry,len=Math.max(1,Math.hypot(dx,dy));
 const time=Number.isFinite(ms)&&ms>0?ms/1000:0, active=time>0;
 const gust=active?(Math.sin(time*1.77+(rx-144)*.023)*.70+Math.sin(time*2.86+(i*.04))*.30):0;
 const flutter=active?Math.sin(time*(3.5+(i%5)*.31)+p.phase):0;
 const cross=len*(.042*gust+.024*flutter)*t*t;
 const reach=len*(.012*gust+.009*flutter)*t*t*t;
 // A curved blade rolls at a fixed petiole. Separate foreshortening changes
 // its silhouette independently even at similar wind phases.
 const arch=p.roll*len*.31*Math.sin(Math.PI*t);
 return {x:rx+dx*t+(dx*reach-dy*(cross+arch))/len,
  y:ry+dy*t+(dy*reach+dx*(cross+arch))/len,
  sideX:-dy/len,sideY:dx/len,
  width:p.width*(1+(.12*gust+.08*flutter)*t*t)};
}
function cropLeaf(leaf,buffer){
 const w=leaf.naturalWidth||leaf.width,h=leaf.naturalHeight||leaf.height;
 if(!w||!h)throw Error('Missing hosta blade image');
 const scan=buffer(w,h),c=scan.getContext('2d',{willReadFrequently:true});
 c.drawImage(leaf,0,0);
 const pixels=c.getImageData(0,0,w,h).data;
 let minX=w,minY=h,maxX=-1,maxY=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]>96){
  minX=Math.min(x,minX);minY=Math.min(y,minY);maxX=Math.max(x,maxX);maxY=Math.max(y,maxY);
 }
 if(maxX<minX||maxY-minY<8)throw Error('No valid hosta blade alpha');
 let sx=0,n=0;
 for(let y=Math.max(minY,maxY-Math.ceil((maxY-minY)*.065));y<=maxY;y++)
  for(let x=minX;x<=maxX;x++)if(pixels[(y*w+x)*4+3]>96){sx+=x;n++;}
 const left=Math.max(0,minX-2),top=Math.max(0,minY-2);
 const sw=Math.min(w,maxX+3)-left,sh=Math.min(h,maxY+3)-top;
 const pivot=(n?sx/n:(minX+maxX)/2)-left;
 const out=buffer(104,128),g=out.getContext('2d');
 g.imageSmoothingQuality='high';g.drawImage(leaf,left,top,sw,sh,0,0,104,128);
 scan.width=1;scan.height=1;
 return {sprite:out,pivot:Math.max(.15,Math.min(.85,pivot/sw))};
}
function pigment(base,buffer,color){
 const c=buffer(base.width,base.height),g=c.getContext('2d');g.drawImage(base,0,0);
 g.globalCompositeOperation='source-atop';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
 return c;
}
function drawBlade(g,img,pivot,poses){
 const sh=img.height,sw=img.width,n=poses.length-1;
 for(let j=0;j<n;j++){
  const a=poses[j],b=poses[j+1],midWidth=(a.width+b.width)*.5;
  // Map each small horizontal texture strip between two points on the curved
  // midrib. Using exact shared boundaries avoids detached bands.
  g.save();
  g.transform(a.sideX*midWidth,a.sideY*midWidth,a.x-b.x,a.y-b.y,b.x,b.y);
  const top=sh*(1-(j+1)/n),rows=sh/n;
  g.drawImage(img,0,top,sw,rows,-pivot,0,1,1.018);
  g.restore();
 }
}
export function makeBatchHostaRig({leaf,reference,buffer,box,root}){
 if(reference)return makeRefHostaRig({reference,buffer,box,root});
 const {sprite,pivot}=cropLeaf(leaf,buffer);
 const leaves=[pigment(sprite,buffer,'rgba(223,193,94,.09)'),sprite,
  pigment(sprite,buffer,'rgba(18,56,35,.21)')];
 const silhouette=pigment(sprite,buffer,'#222517');
 const shade=buffer(330,112),s=shade.getContext('2d');
 const segments=8;
 return {count:batchHostaLeaves.length,paint(ctx,ms){
  const poses=batchHostaLeaves.map((_,i)=>Array.from({length:segments+1},(_,j)=>batchHostaPose(ms,i,j/segments)));
  ctx.save();ctx.translate(box.x,box.y+12*box.height/209);ctx.scale(box.width/310,box.height/209);
  ctx.imageSmoothingEnabled=true;
  // Shadow is a single composited silhouette from the same per-blade
  // positions (not a static shadow or stacked alpha darkening).
  s.clearRect(0,0,330,112);s.save();
  s.setTransform(1,.025,-.19,.25,43,1);
  for(const p of poses)drawBlade(s,silhouette,pivot,p);
  s.restore();
  ctx.save();ctx.globalAlpha=.22;ctx.drawImage(shade,0,132);ctx.restore();
  ctx.save();ctx.translate(151,170);ctx.scale(1,.26);
  const contact=ctx.createRadialGradient(0,0,1,0,0,46);
  contact.addColorStop(0,'rgba(49,41,21,.32)');contact.addColorStop(1,'rgba(49,41,21,0)');
  ctx.fillStyle=contact;ctx.beginPath();ctx.arc(0,0,46,0,tau);ctx.fill();ctx.restore();
  for(let i=0;i<poses.length;i++)drawBlade(ctx,leaves[batchHostaLeaves[i].tone],pivot,poses[i]);
  ctx.restore();
 }};
}

// Visible faces traced on the approved 1536×1024 Ref pass. Polygon order is
// back to front; overlapping marks express leaf occlusion, not duplicated
// pixels. A two-pixel feather between semantic zones lets adjacent sampled
// faces slide without holes or seams at their junctions.
const refBlade=(root,tip,edges)=>Object.freeze({root,tip,edges});
export const refHostaFaces=Object.freeze([
 refBlade([700,348],[571,128], [[570,128],[610,105],[648,118],[682,136],[721,128],[746,149],[772,178],[777,217],[751,259],[677,259],[606,212],[607,166]]),
 refBlade([780,279],[997,185], [[755,204],[809,151],[857,133],[900,140],[923,148],[960,146],[990,165],[999,187],[968,174],[920,176],[902,196],[872,226],[830,251],[770,271]]),
 refBlade([618,422],[319,193], [[319,193],[349,164],[381,156],[447,161],[488,157],[550,152],[579,170],[610,196],[640,206],[664,242],[674,283],[654,320],[626,347],[571,359],[491,360],[454,339],[412,318],[390,265],[389,222],[373,178],[347,177]]),
 refBlade([462,492],[191,376], [[186,374],[200,334],[229,300],[254,281],[284,268],[309,273],[329,271],[380,292],[416,320],[455,338],[491,371],[479,404],[452,434],[394,437],[355,416],[314,405],[282,381],[266,349],[244,331],[220,342],[199,365]]),
 refBlade([401,513],[204,493], [[201,491],[207,455],[231,433],[269,413],[309,405],[338,419],[367,438],[396,466],[419,492],[394,510],[346,489],[304,474],[278,459],[243,457],[217,476]]),
 refBlade([429,647],[278,744], [[286,655],[310,632],[332,619],[367,617],[391,624],[426,643],[420,667],[390,691],[352,709],[306,717],[277,746],[271,716]]),
 refBlade([781,468],[884,296], [[659,259],[687,260],[721,255],[758,251],[791,247],[825,236],[859,240],[880,260],[887,289],[880,306],[864,281],[835,274],[809,265],[788,280],[767,338],[757,424],[745,438],[746,373],[745,331],[727,300],[706,283]]),
 refBlade([1132,443],[1348,379], [[878,284],[923,256],[969,252],[1011,253],[1045,242],[1092,237],[1134,242],[1175,259],[1208,280],[1265,290],[1289,302],[1324,317],[1341,343],[1351,385],[1335,363],[1302,337],[1264,326],[1216,344],[1147,370],[1082,386],[1012,384],[955,348],[903,329]]),
 refBlade([1027,467],[1246,396], [[1064,359],[1125,363],[1191,376],[1243,399],[1207,408],[1154,405],[1122,422],[1107,459],[1076,476],[1036,464],[1015,443]]),
 refBlade([1150,561],[1447,610], [[1037,443],[1065,429],[1096,431],[1114,423],[1138,413],[1193,399],[1253,396],[1299,403],[1346,430],[1382,473],[1418,518],[1444,566],[1451,622],[1440,590],[1422,560],[1390,536],[1361,524],[1304,521],[1248,532],[1197,520],[1157,503],[1125,490],[1099,463]]),
 refBlade([1160,708],[1402,843], [[1115,582],[1140,556],[1183,535],[1223,526],[1255,535],[1294,536],[1334,557],[1369,594],[1399,641],[1417,686],[1430,743],[1427,788],[1416,823],[1399,850],[1407,800],[1401,776],[1360,756],[1323,741],[1272,739],[1225,715],[1175,703],[1150,670],[1133,629]]),
 refBlade([1050,785],[1193,856], [[1058,685],[1092,682],[1127,689],[1166,717],[1194,748],[1210,781],[1212,812],[1193,860],[1185,826],[1165,811],[1134,803],[1096,795],[1071,772]]),
 refBlade([884,454],[1068,346], [[775,365],[786,330],[817,307],[860,296],[914,297],[964,309],[1018,319],[1051,329],[1071,344],[1075,374],[1054,352],[1028,352],[1003,377],[980,395],[948,413],[901,417],[862,412],[829,420],[795,408],[782,389]]),
 refBlade([673,528],[408,493], [[402,483],[405,454],[424,415],[450,389],[481,364],[511,345],[558,344],[604,332],[644,340],[679,354],[715,374],[733,400],[733,430],[721,458],[698,479],[651,493],[607,491],[564,491],[528,474],[493,446],[470,433],[444,442],[419,456],[411,472],[413,505]]),
 refBlade([514,617],[81,718], [[80,728],[82,685],[98,649],[119,620],[145,575],[167,544],[199,512],[233,498],[277,481],[326,461],[363,457],[395,468],[432,492],[454,511],[478,539],[477,559],[451,544],[436,577],[413,600],[371,615],[328,620],[288,618],[235,620],[174,620],[133,630],[98,666]]),
 refBlade([1025,585],[1101,618], [[868,481],[895,448],[919,427],[954,416],[994,418],[1028,436],[1061,462],[1094,495],[1118,527],[1129,558],[1116,616],[1104,629],[1103,589],[1070,560],[1045,539],[1008,528],[978,523],[945,536],[921,551],[890,568],[871,546]]),
 refBlade([734,638],[836,662], [[651,522],[665,494],[689,481],[716,482],[741,495],[742,469],[758,449],[779,435],[808,434],[849,446],[877,459],[899,486],[905,513],[896,544],[877,576],[858,602],[847,629],[836,666],[828,635],[795,613],[757,606],[723,601],[688,588],[664,566]]),
 refBlade([615,616],[464,806], [[438,779],[427,711],[425,666],[438,631],[458,600],[487,576],[518,561],[548,549],[578,551],[610,568],[635,593],[651,584],[664,590],[671,608],[660,644],[639,667],[601,693],[559,717],[519,740],[487,768],[461,813]]),
 refBlade([667,746],[560,780], [[553,777],[562,750],[586,725],[616,713],[638,713],[653,704],[672,710],[682,728],[677,749],[651,746],[625,737],[600,744],[575,758]]),
 refBlade([749,748],[833,835], [[731,724],[743,708],[758,704],[776,717],[795,714],[809,697],[828,691],[848,703],[859,724],[864,758],[854,790],[832,837],[827,817],[813,798],[791,788],[771,768],[759,744],[746,734]]),
 refBlade([979,657],[1030,871], [[860,637],[875,607],[899,590],[923,592],[949,609],[965,594],[989,583],[1024,580],[1058,592],[1085,617],[1109,644],[1121,677],[1124,708],[1116,743],[1103,775],[1082,807],[1060,830],[1030,876],[1035,842],[1025,815],[1003,791],[969,776],[939,764],[913,741],[891,712],[868,678]]),
]);
function inside(poly,x,y){
 let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [ax,ay]=poly[i],[bx,by]=poly[j];
  if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)yes=!yes;
 }
 return yes;
}
function fitRef(reference,buffer,width,height,pad){
 const w=reference.naturalWidth||reference.width,h=reference.naturalHeight||reference.height;
 if(!w||!h)throw Error('Hosta Ref pass is not decoded');
 const temp=buffer(w,h),g=temp.getContext('2d',{willReadFrequently:true});
 g.drawImage(reference,0,0);
 const d=g.getImageData(0,0,w,h).data;
 let x=w,y=h,right=-1,bottom=-1;
 for(let iy=0;iy<h;iy++)for(let ix=0;ix<w;ix++)if(d[(iy*w+ix)*4+3]>=96){
  x=Math.min(x,ix);y=Math.min(y,iy);right=Math.max(right,ix);bottom=Math.max(bottom,iy);
 }
 if(right<x||bottom<y)throw Error('Ref pass needs a transparent leaf image');
 x=Math.max(0,x-2);y=Math.max(0,y-2);
 const sw=Math.min(w,right+3)-x,sh=Math.min(h,bottom+3)-y;
 const c=buffer(width+pad*2,height+pad*2),p=c.getContext('2d',{willReadFrequently:true});
 p.imageSmoothingQuality='high';p.drawImage(reference,x,y,sw,sh,pad,pad,width,height);
 temp.width=1;temp.height=1;
 return {c,p,source:{x:(x-pad*sw/width)*1536/w,y:(y-pad*sh/height)*1024/h,w:sw*c.width/width*1536/w,h:sh*c.height/height*1024/h}};
}
export function refHostaWind(ms,i){
 if(!Number.isFinite(ms)||ms<=0)return [0,0];
 const t=ms/1000,drift=(i%7)*.17;
 return [
  2.28*Math.sin(t*1.73-drift)+1.18*Math.sin(t*(3.1+i%4*.23)+i*1.54),
  1.35*Math.sin(t*1.76-drift+.6)+.76*Math.sin(t*(3.7+i%3*.26)+i*1.07),
 ];
}
export function makeRefHostaRig({reference,buffer,box,root}){
 const pad=5;
 const {c:still,p,source}=fitRef(reference,buffer,Math.round(box.width),Math.round(box.height),pad);
 const {width:w,height:h}=still;
 const warped=buffer(w,h),g=warped.getContext('2d');
 const shade=buffer(w,h),s=shade.getContext('2d');
 const original=p.getImageData(0,0,w,h),rgba=original.data,out=g.createImageData(w,h);
 const blendIds=new Int8Array(w*h*4).fill(-1),blendWeights=new Float32Array(w*h*4);
 const fields=refHostaFaces.map(d=>{
  const [rx,ry]=d.root,[tx,ty]=d.tip,dx=tx-rx,dy=ty-ry;
  const x=d.edges.map(a=>a[0]),y=d.edges.map(a=>a[1]);
  return {...d,rx,ry,dx,dy,len:dx*dx+dy*dy,l:Math.min(...x),r:Math.max(...x),t:Math.min(...y),b:Math.max(...y)};
 });
 const dxSample=source.w/w,dySample=source.h/h;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const p=y*w+x,px=source.x+dxSample*(x+.5),py=source.y+dySample*(y+.5);
  const votes=new Map();
  for(const ox of [-1,0,1])for(const oy of [-1,0,1]){
   const xa=px+ox*dxSample,ya=py+oy*dySample;
   let id=-1;for(let i=fields.length-1;i>=0;i--){
    const f=fields[i];if(xa>=f.l&&xa<=f.r&&ya>=f.t&&ya<=f.b&&inside(f.edges,xa,ya)){id=i;break;}
   }
   if(id>=0)votes.set(id,(votes.get(id)??0)+1);
  }
  let i=0;
  for(const [id,n] of [...votes].sort((a,b)=>b[1]-a[1])){
   const f=fields[id],reach=Math.max(0,Math.min(1,((px-f.rx)*f.dx+(py-f.ry)*f.dy)/f.len));
   blendIds[p*4+i]=id;blendWeights[p*4+i]=(n/9)*reach*reach;
   if(++i===4)break;
  }
 }
 const active=new Uint32Array(w*h);let n=0,previous;
 // Restrict remaps to the trace/halo. Fixed stems and other untouched pixels
 // come from the same source pass, never a second full-plant image beneath.
 for(let p=0;p<w*h;p++)if(blendIds[p*4]>=0)active[n++]=p;
 function deform(ms){
  const frame=Math.round(ms/29);
  if(frame===previous)return;
  previous=frame;out.data.set(rgba);
  const gust=fields.map((_,i)=>refHostaWind(frame*29,i));
  const dst=out.data;
  for(let i=0;i<n;i++){
   const p=active[i],b=p*4;let sx=p%w,sy=(p/w)|0;
   for(let j=0;j<4;j++){
    const id=blendIds[b+j];if(id<0)break;
    const wt=blendWeights[b+j];sx-=wt*gust[id][0];sy-=wt*gust[id][1];
   }
   if(sx<0||sy<0||sx>=w-1||sy>=h-1)continue;
   const x=sx|0,y=sy|0,fx=sx-x,fy=sy-y;
   const p0=(y*w+x)*4,p1=p0+4,p2=p0+w*4,p3=p2+4;
   const a=rgba[p0+3]*(1-fx)*(1-fy),c=rgba[p1+3]*fx*(1-fy),d=rgba[p2+3]*(1-fx)*fy,e=rgba[p3+3]*fx*fy;
   const alpha=a+c+d+e;
   dst[b+3]=alpha;
   if(alpha>.001)for(let k=0;k<3;k++)dst[b+k]=(rgba[p0+k]*a+rgba[p1+k]*c+rgba[p2+k]*d+rgba[p3+k]*e)/alpha;
   else dst[b]=dst[b+1]=dst[b+2]=0;
  }
  g.putImageData(out,0,0);
  s.clearRect(0,0,w,h);s.globalCompositeOperation='source-over';s.drawImage(warped,0,0);
  s.globalCompositeOperation='source-in';s.fillStyle='#29301b';s.fillRect(0,0,w,h);
 }
 const caster={x:box.x-pad,y:box.y-pad,w,h,depth:root?.y??box.y+box.height,
  raster(ms){if(ms>0){deform(ms);return warped;}return still;}};
 return {count:fields.length,caster,paint(ctx,ms,ground=true){
  const moving=Number.isFinite(ms)&&ms>0;
  if(moving){
   deform(ms);
   if(ground){ctx.save();ctx.globalAlpha=.13;
    ctx.drawImage(shade,box.x+7,box.y+box.height*.85,box.width,box.height*.20);
    ctx.restore();}
  }
  if(root&&ground){
   ctx.save();ctx.translate(root.x,root.y+2);ctx.scale(1,.21);
   const shadow=ctx.createRadialGradient(0,0,0,0,0,65);
   shadow.addColorStop(0,'rgba(39,34,19,.31)');shadow.addColorStop(1,'rgba(39,34,19,0)');
   ctx.fillStyle=shadow;ctx.fillRect(-65,-65,130,130);ctx.restore();
  }
  ctx.drawImage(moving?warped:still,box.x-pad,box.y-pad);
 }};
}
