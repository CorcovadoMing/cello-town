import {townBench} from './target-bench.js?v=080';
// Florence-garden visual slice. Independent geometry and procedural materials;
// concept art is a composition reference, never a renderer dependency.
export function mountTown3D(canvas,T){
 const W=900,H=540,V=.76,scene=new T.Scene();
 scene.background=new T.Color('#a0a973');
 const rend=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true});
 const backing=Math.max(W,Math.round((canvas.clientWidth||W)*Math.min(window.devicePixelRatio||1,1.8)));
 rend.setPixelRatio(1);rend.setSize(backing,Math.round(backing*H/W),false);
 rend.outputColorSpace=T.SRGBColorSpace;rend.toneMapping=T.ACESFilmicToneMapping;rend.toneMappingExposure=1.27;
 rend.shadowMap.enabled=true;rend.shadowMap.type=T.PCFSoftShadowMap;rend.shadowMap.autoUpdate=false;
 const cam=new T.OrthographicCamera(-W/2,W/2,H/2,-H/2,5,2600);
 cam.position.set(W/2,850,H/2+850*V);cam.lookAt(W/2,0,H/2);cam.updateMatrixWorld();
 const pm=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse),a=pm.elements;
 a[0]=2/W;a[4]=0;a[8]=0;a[12]=-1;a[1]=0;a[5]=2*V/H;a[9]=-2/H;a[13]=1;
 cam.projectionMatrix.multiplyMatrices(pm,cam.matrixWorld);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 scene.add(new T.HemisphereLight('#e1e4be','#344c37',2.18));
 const sun=new T.DirectionalLight('#ffe1a1',2.65);sun.position.set(95,540,220);sun.target.position.set(515,0,337);
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-530,right:530,top:400,bottom:-420,near:50,far:1200});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00055;sun.shadow.normalBias=.8;
 scene.add(sun,sun.target);
 let seed=12024;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const range=(l,h)=>l+(h-l)*rand(),pick=a=>a[Math.floor(rand()*a.length)];
 const pi=Math.PI,cos=Math.cos,sin=Math.sin; const col=c=>new T.Color(c);
 const makeMat=(props={})=>new T.MeshStandardMaterial({color:'#fff',roughness:.83,...props});
 const entities=new Map(),rootId='lawn';let owner=rootId;
 function entity(id,label,kind,position,collider=null,action=null){
  const model={id,label,kind,position,collider,action,parts:[]};entities.set(id,model);return id;
 }
 const enter=id=>{const prev=owner;owner=id;return ()=>{owner=prev;};};
 const mark=(x,z,w,d)=>({type:'box',x,z,width:w,depth:d});
 const disk=(x,z,r)=>({type:'circle',x,z,radius:r});
 entity(rootId,'草地','surface',[450,0,270]);
 const batches=new Map(),dummy=new T.Object3D(),rot=new T.Quaternion(),up=new T.Vector3(0,1,0);
 const box=new T.BoxGeometry(1,1,1),round=new T.IcosahedronGeometry(1,1),sphere=new T.SphereGeometry(1,8,6),rod=new T.CylinderGeometry(.65,1,1,7);
 function stamp(key,geom,color,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,cast=true,material){
  if(!batches.has(key))batches.set(key,{geom,cast,material:material||makeMat(),data:[]});
  dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();batches.get(key).data.push([dummy.matrix.clone(),col(color),owner]);
 }
 function beam(key,x,y,z,xx,yy,zz,ra,rb,c,cast=true){
  if(!batches.has(key))batches.set(key,{geom:rod,cast,material:makeMat(),data:[]});
  const axis=new T.Vector3(xx-x,yy-y,zz-z),len=axis.length();
  rot.setFromUnitVectors(up,axis.normalize());dummy.position.set((x+xx)/2,(y+yy)/2,(z+zz)/2);dummy.quaternion.copy(rot);dummy.scale.set(ra,len,rb??ra);dummy.updateMatrix();
  batches.get(key).data.push([dummy.matrix.clone(),col(c),owner]);
 }
 let rocks=0;
 const stone=(x,y,z,sx,sy,sz,c)=>{
  const close=owner===rootId&&sx>3?enter(entity("rock-"+(++rocks),"原野石","rock",[x,y,z],disk(x,z,sx*.86))):null;
  stamp('rocks',round,c,x,y,z,sx,sy,sz,range(-.12,.12),range(-pi,pi),range(-.12,.12));close?.();
 };
 function fieldTexture(kind){
  const c=document.createElement('canvas');c.width=1024;c.height=768;const g=c.getContext('2d');
  const img=g.createImageData(c.width,c.height),p=img.data;let s=1191;
  const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  const base={grass:[89,112,56],earth:[139,103,76],path:[168,141,111],water:[47,101,99]}[kind];
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
   const i=4*(x+y*c.width),h=x/c.width,k=y/c.height;
   const pigment=Math.sin(h*28+k*15)*7+Math.sin(h*10-k*13)*9+Math.cos(h*67+k*57)*2+Math.cos((h-.3)*(19+k*8))*Math.sin(13*k+2)*5;
   const speck=(r()-.5)*(kind==='water'?15:37);
   const d=pigment+speck;
   p[i]=base[0]+d;p[i+1]=base[1]+d*.98;p[i+2]=base[2]+d*.57;p[i+3]=255;
  }
  g.putImageData(img,0,0);
  const colors={grass:['#809246','#879d52','#829650','#566f3a','#a2a557','#708746'],earth:['#ba9470','#936c4d','#815e46','#ad815c','#c69d74'],path:['#c7ad88','#b1997b','#a88b6b','#c1a483','#ae9477'],water:['#61afa9','#78b9a7','#2b6976','#3a8485','#91beaa']}[kind];
  for(let i=0;i<(kind==='grass'?15500:5300);i++){
   const x=r()*1024,y=r()*768,w=r()*(kind==='water'?17:4)+1,h=kind==='water'?r()*1.2+1:r()*3+1;
   g.globalAlpha=.15+r()*.25;g.fillStyle=colors[Math.floor(r()*colors.length)];
   g.beginPath();g.ellipse(x,y,w,h,kind==='water'?0:(r()-.5),0,2*pi);g.fill();
  }
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(8,rend.capabilities.getMaxAnisotropy());return tex;
 }
 function plane(points,y,material){
  const sh=new T.Shape();points.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));sh.closePath();
  const geo=new T.ShapeGeometry(sh),p=geo.getAttribute('position'),uv=geo.getAttribute('uv');
  for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+80)/1060,1-(-p.getY(i)+80)/700);
  const mesh=new T.Mesh(geo,material);mesh.rotation.x=-pi/2;mesh.position.y=y;mesh.receiveShadow=true;scene.add(mesh);entities.get(owner).parts.push({mesh,index:null,key:"surface"});return mesh;
 }
 const grass=fieldTexture('grass'),earth=fieldTexture('earth'),pathMap=fieldTexture('path'),waterMap=fieldTexture('water');
 plane([[-80,-120],[990,-120],[990,655],[-80,655]],0,makeMat({map:grass,color:'#d2dda1'}));
 const pathGuide=[[477,561],[448,505],[423,454],[431,407],[480,372],[563,342],[646,324],[708,302],[723,276]];
 const branchGuide=[[-36,332],[75,339],[175,350],[287,369],[389,401],[445,401]];
 function trail(guide,r0,r1){
  const curve=new T.CatmullRomCurve3(guide.map(([x,z])=>new T.Vector3(x,0,z))),left=[],right=[];
  for(let i=0;i<=48;i++){
   const u=i/48,p=curve.getPoint(u),n=curve.getTangent(u),r=r0+(r1-r0)*u+sin(i*.63)*1.8+sin(i*.27)*2.8;
   left.push([p.x-n.z*r,p.z+n.x*r]);right.push([p.x+n.z*r,p.z-n.x*r]);
  }
  return left.concat(right.reverse());
 }
 const laneA=trail(pathGuide,33,18),laneB=trail(branchGuide,19,22);
 const fade=makeMat({map:earth,color:'#d6c2a0'}), paved=makeMat({map:pathMap,color:'#d9ceb7'});
 let leave=enter(entity("path","土徑","surface",[460,0,411]));
 plane(trail(pathGuide,39,22),.10,fade);plane(trail(branchGuide,23,28),.11,fade);
 plane(laneA,.18,paved);plane(laneB,.185,paved);leave();
 const pondEdge=[[-58,360],[-13,368],[27,375],[61,391],[86,420],[118,436],[146,461],[163,486],[160,516],[142,548],[130,574],[-67,607]];
 leave=enter(entity("pond","池塘","water",[89,0,458],{type:"polygon",points:pondEdge},"ripples"));
 const pool=plane(pondEdge,.22,makeMat({map:waterMap,color:'#81b9b5',roughness:.31,metalness:.12,emissive:'#235755',emissiveIntensity:.14}));
 leave();
 const plot=[];for(let i=0;i<68;i++){const u=i*2*pi/68,f=1+.043*sin(u*3+.4)+.041*cos(u*7)+.022*sin(u*15);plot.push([688+154*f*cos(u),448+60*f*sin(u)+9*cos(u)]);}
 leave=enter(entity("garden","花圃","garden",[688,0,448],{type:"polygon",points:plot}));
 plane(plot,.26,makeMat({map:earth,color:'#b4a08b'}));leave();
 const inside=(x,z,p)=>{let v=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)v=!v;}return v;};
 const lane=(x,z)=>inside(x,z,laneA)||inside(x,z,laneB);
 // Soft ground blades between the larger leaf silhouettes; no wire stubble.
 const blade=new T.BufferGeometry();blade.setAttribute('position',new T.Float32BufferAttribute([-.25,0,0,.30,0,0,.35,.48,.08,.17,1,.34,-.02,.53,.2],3));blade.setIndex([0,1,2,0,2,4,4,2,3]);blade.computeVertexNormals();
 const bladeMat=makeMat({side:T.DoubleSide});const gPal=['#8d9e50','#a5a65a','#516e3d','#71884a','#7e914c','#9ea451'];
 for(let i=0;i<3500;i++){
  const x=range(-16,930),z=range(115,576);
  if(lane(x,z)||inside(x,z,pondEdge)||inside(x,z,plot)||(x>614&&x<861&&z<300&&z>154))continue;
  if(rand()<.56&&Math.sin(x*.036+z*.037)+Math.sin(x*.015-z*.044)<0)continue;
  const sz=range(.9,3.7),tone=pick(gPal);
  for(let k=0;k<2+(i%3===0);k++)stamp('blades',blade,tone,x+range(-2,2),.11,z+range(-2,2),sz,range(1.15,3.7)*sz*.69,sz,range(-.23,.23),range(0,2*pi),range(-.16,.16),false,bladeMat);
 }
 // Shore rocks keep an open grassy border and lilies sit just atop the water.
 for(let i=1;i<pondEdge.length-1;i++){
  const [x,z]=pondEdge[i];if(x<3||z>544)continue;
  const close=enter(entity("shore-"+i,"池岸石","rock",[x,0,z],disk(x,z,8)));
  for(let j=0;j<2;j++)stone(x+range(-5,6),range(1,4),z+range(-5,7),range(5,12),range(3,7),range(5,10),pick(['#8a8a70','#a8a088','#787b67','#a79c80']));close();
 }
 const lily=new T.CylinderGeometry(1,1,1,13,1,false,.2,5.83);
 for(let i=0;i<30;i++){
  const x=range(-7,148),z=range(410,558);if(!inside(x,z,pondEdge)||rand()<.4)continue;
  const close=enter(entity('lily-'+i,'睡蓮葉','lily',[x,.63,z],null,'bob'));
  stamp('lily',lily,pick(['#7c9148','#8fa754','#617c43','#98a55c']),x,.63,z,range(3,7),.4,range(3,6),0,range(-pi,pi),0,false);close();
 }
 leave=enter("pond");
 for(let i=0;i<92;i++){
  const x=range(-30,153),z=range(380,576);if(!inside(x,z,pondEdge))continue;
  stamp('ripples',sphere,pick(['#438684','#75aba0','#71a59b','#598f8f']),x,.36,z,range(.65,7),.05,range(.19,.63),0,range(-.22,.22),0,false);
 }
 // Architectural solid wall; separately colored masonry and ridged clay tiles.
 leave();
 const width=212,front=285,back=147,wall=84,cx=734;
 const x0=cx-width/2,x1=cx+width/2;
 const wStone=['#bf9e75','#ceb18d','#a98a66','#d5bc94','#b39b7f','#b99877','#d8c0a0','#c4a680'];
 const timber=['#6a4a32','#855c39','#9d6d43','#755237','#b3804e'];
 const tilePal=['#a95532','#b56136','#d18247','#c16b37','#df9148','#ae5a34','#c27644'];
 leave=enter(entity("cottage","琴房","building",[cx,0,(front+back)/2],mark(cx,(front+back)/2,width,front-back)));
 stamp('mortared-wall',box,'#917a60',cx,wall/2,(front+back)/2,width,wall,front-back);
 function wallBricks(z,side=0){
  const xstart=side?back+2:x0,xend=side?front-2:x1;
  for(let h=0;h<8;h++){
   let x=xstart-(h%2)*11;const y=h*10.4+4.3;
   while(x<xend){
    const w=range(13,26),l=Math.max(xstart,x),r=Math.min(xend,x+w);x+=w+1.14;if(r-l<4)continue;
    if(!side&&((l>693&&r<754&&y<65)||(l>771&&r<823&&y>32&&y<68)))continue;
    if(side)stamp('wall-blocks',box,pick(wStone),z,y,(r+l)/2,range(1.4,3.0),range(8.6,9.8),r-l,0,0,range(-.02,.02));
    else stamp('wall-blocks',box,pick(wStone),(r+l)/2,y,z,r-l,range(8.5,9.9),range(1.6,3.3),range(-.03,.03),0,range(-.021,.021));
   }
  }
 }
 wallBricks(front+.8);wallBricks(x0-.9,1);
 for(const x of [x0+3,x1-3])stamp('wood',box,pick(timber),x,43,front+2.8,5.4,86,6.7);
 stamp('wood',box,'#91643e',cx,77,front+5,width+8,7,9);
 stamp('wood',box,'#6e4d33',cx,10,front+3.5,width+7,4,7);
 const roofBack=back-9,roofFront=front+14,roofHalf=width/2+9,ridge=142,eave=82;
 function gable(z){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([-roofHalf,eave,z,roofHalf,eave,z,0,ridge,z],3));geo.computeVertexNormals();
  const m=new T.Mesh(geo,makeMat({color:'#be9c77',side:T.DoubleSide}));m.position.x=cx;scene.add(m);m.castShadow=m.receiveShadow=true;
 }
 gable(front+2);gable(back-2);
 const roofAngle=Math.atan((ridge-eave)/roofHalf),slope=Math.hypot(roofHalf,ridge-eave);
 for(const side of [-1,1]){
  stamp('roof-under',box,'#864626',cx+side*roofHalf*.5,(ridge+eave)*.5,(roofBack+roofFront)/2,slope,3.8,roofFront-roofBack,0,0,-side*roofAngle);
  for(let row=0;row<15;row++)for(let j=0;j<21;j++){
   const t=(row+.51)/15,x=cx+side*roofHalf*t,y=ridge-(ridge-eave)*t+2.4;
   const z=roofBack+4+j*(roofFront-roofBack-7)/20;
   stamp('tiles',sphere,pick(tilePal),x+range(-.7,.7),y+range(-.5,.8),z,6.4,range(1.0,2.5),5.5,0,range(-.028,.028),-side*roofAngle);
  }
  beam('roof-trim',cx,ridge,roofFront+1,cx+side*roofHalf,eave,roofFront+1,3.5,4.8,'#855337');
  beam('roof-trim',cx,ridge,roofBack,cx+side*roofHalf,eave,roofBack,3.2,3.9,'#774b32');
 }
 for(let i=0;i<21;i++)stamp('roof-ridge',sphere,pick(tilePal),cx,ridge+3,roofBack+4+i*(roofFront-roofBack-7)/20,4.2,4.3,5.7);
 for(let y=136;y<175;y+=7.5){
  stamp('chimney',box,pick(wStone),796,y,180,21,6.7,18);
  stamp('chimney',box,pick(wStone),795,y,189,15,6.7,2.7);
 }
 stamp('chimney',box,'#b69a77',796,175,180,24,4.3,22);
 // Opening, individual arch voussoirs and inset arched timber door.
 function arch(x,y,z,r,height,c){
  const sh=new T.Shape();sh.moveTo(-r,0);sh.lineTo(r,0);sh.lineTo(r,height);sh.absarc(0,height,r,0,pi,false);sh.lineTo(-r,0);
  const m=new T.Mesh(new T.ShapeGeometry(sh,14),makeMat({color:c,side:T.DoubleSide}));m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);entities.get(owner).parts.push({mesh:m,index:null,key:"panel",base:m.position.clone()});
 }
 const doorX=720;
 const hideKnock=enter(entity('door','琴房木門','door',[doorX,5,front+5],null,'knock'));
 arch(doorX,5,front+4.3,23,43,'#4b382e');arch(doorX,6,front+4.7,19.5,38,'#8f5b35');
 for(let i=0;i<7;i++){const dx=(i-3)*5.4,y=41+Math.sqrt(19.5**2-dx**2)-4;stamp('door-planks',box,pick(timber),doorX+dx,6+y*.5,front+5.1,4.7,y,1.3);}
 hideKnock();
 for(let i=0;i<10;i++){const u=(i+.5)*pi/10;stamp('arch-blocks',box,pick(wStone),doorX+26*cos(u),48+26*sin(u),front+7.2,7.5,9.7,6.8,0,0,u-pi/2);}
 for(const s of [-1,1])for(let i=0;i<5;i++)stamp('arch-blocks',box,pick(wStone),doorX+s*26,9+i*8.2,front+7,7.5,7.3,7);
 const restoreDoor=enter('door');
 stamp('wood',box,'#5b4737',doorX,25,front+6.2,34,2.2,1.7);stamp('door-knob',sphere,'#a99559',doorX+10,28,front+7.8,1.9,1.9,1.9);
 restoreDoor();
 for(let j=0;j<3;j++)stamp('arch-blocks',box,pick(wStone),doorX,1.2+j*1.43,front+17-j*4,58-j*4,2.7,10);
 function windowed(x,y,scale=1){
  const close=enter(entity("window-"+x,"琴房木窗","window",[x,y,front]));
  stamp('wood',box,'#775035',x,y,front+6,30*scale,33*scale,4);
  stamp('glass',box,'#5b6a58',x,y,front+8.7,22*scale,23*scale,1.2);
  for(const d of [-1,1]){stamp('wood',box,'#ad8052',x+d*19*scale,y,front+6,8.5*scale,27*scale,3.3);for(let k=-1;k<=1;k++)stamp('shutter',box,pick(timber),x+d*19*scale+k*2.2*scale,y,front+7.9,1.0*scale,24*scale,1);}
  stamp('wood',box,'#bd9969',x,y,front+9.7,2.6*scale,25*scale,1.3);stamp('wood',box,'#b99368',x,y,front+9.7,24*scale,2.1*scale,1.4);
  stamp('arch-blocks',box,'#d4b791',x,y-19*scale,front+9,35*scale,4*scale,8.5*scale);close();
 }
 windowed(795,49,1);windowed(671,47,.71);windowed(735,109,.46);
 const endLantern=enter(entity('lantern','門廊燈','lamp',[688,53,front+10],null,'toggle'));
 stamp('lantern',box,'#3c382b',688,53,front+9.0,5.2,11,4.3);
 stamp('lit-lantern',box,'#ebc471',688,53,front+11.4,3.0,7.2,1.0,0,0,0,false,makeMat({emissive:'#e1a847',emissiveIntensity:.6}));endLantern();leave();
 // Fence and bench. Deliberate material variance and parallel hand-cut edges.
 for(let i=0;i<24;i++){
  const x=-25+43*i,z=158+6*sin(i*.41),close=enter(entity("fence-"+i,"木圍欄","fence",[x,0,z],mark(x+(i===23?0:21),z,i===23?8:44,8)));
  stamp('wood',box,pick(timber),x,12,z,7,24,8,0,range(-.17,.17),range(-.08,.08));
  if(i===23){close();continue;}
  for(const y of [9,18])stamp('wood',box,pick(timber),x+21,y,z,42,3.2,3.8,0,range(-.04,.04),range(-.05,.05));close();
 }
 const bench=townBench.model,[bx,,bz]=bench.position;
 leave=enter(entity(townBench.id,townBench.label,townBench.kind,bench.position,mark(bx,bz,bench.width,bench.depth),townBench.action));
 for(const x of [bx-16,bx+15])stamp('wood',box,'#745f43',x,bench.seatHeight*.45,bz-1,5.6,bench.seatHeight*.92,11);
 for(let i=0;i<bench.slats;i++){const z=bz+6*(i-(bench.slats-1)/2);stamp('wood',box,pick(timber),bx,bench.seatHeight,z,bench.width-2,2.4,5.6);}leave();
 // Physically curved leaf + midrib. Vein drawn as a shallow raised ridge,
 // not as a flat texture. Transform rotates a botanical form seed-to-seed.
 function leafGeo(){
  const p=[],idx=[];
  for(let i=0;i<=8;i++){
   const t=i/8,w=Math.pow(Math.max(0,sin(pi*t)),.72)*(1-.28*t),y=.19*t+.42*sin(t*pi*.8);
   for(const s of [-1,0,1])p.push(s*w,y+(!s?.07*sin(t*pi):-.11*w),t);
   if(i){const a=(i-1)*3;idx.push(a,a+1,a+3,a+3,a+1,a+4,a+1,a+2,a+4,a+4,a+2,a+5);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();return g;
 }
 const leaf=leafGeo(),leafMat=makeMat({side:T.DoubleSide,roughness:.87});const leafColors=['#719043','#789b4d','#5d813f','#a0ad59','#426c43','#8caa60','#547d4c'];
 let plants=0,flowers=0,trees=0;
 function plant(x,z,scale,tall=1){
  const close=enter(entity("plant-"+(++plants),"闊葉植物","plant",[x,0,z],null,"sway"));
  for(let i=0,n=5+Math.floor(rand()*5);i<n;i++){
   const a=i*2*pi/n+range(-.25,.25),s=scale*range(.64,1.19);
   stamp('garden-leaves',leaf,pick(leafColors),x,range(.55,3.0),z,s*(scale>=12?.34:.29),s*tall,s,range(-.20,.38),a,range(-.19,.19),false,leafMat);
   if(scale>=13&&i%2===0)beam('leaf-ribs',x,2,z,x+sin(a)*s*.54,s*tall*.49,z+cos(a)*s*.54,.15,.15,'#a4ac64',false);
  }close();
 }
 function bloom(x,z,h,type,size){
  const close=enter(entity("flower-"+(++flowers),({ivory:"白花",rose:"玫紅花",gold:"金黃花",blue:"藍紫花"})[type],"flower",[x,0,z],null,"sway"));
  const palette={ivory:['#f3ebc8','#fff8da','#ebdfb9'],rose:['#c96072','#d67b83','#df9490','#e58d88'],gold:['#e2b346','#f5cf64','#f4be4d'],blue:['#9c98bd','#a6a8cc','#817fa9','#bab0cf']}[type];
  const xx=x+range(-1.65,1.65),zz=z+range(-1.65,1.65);
  beam('flower-stem',x,.4,z,xx,h,zz,.26*size,.24*size,pick(['#64864f','#597846','#8a9c5f']),false);
  const a0=range(0,2*pi),n=type==='ivory'?8:5;
  for(let k=0;k<n;k++){
   const a=a0+k*2*pi/n,r=1.0*size;
   stamp('flower-petals',sphere,pick(palette),xx+sin(a)*r,h+range(-.14,.18)*size,zz+cos(a)*r,.68*size,.24*size,1.19*size,range(-.27,.17),a,0,false);
  }
  stamp('flower-centers',sphere,type==='gold'?'#9f6632':type==='blue'?'#d9ce91':'#d3a249',xx,h+.14,zz,.63*size,.40*size,.63*size,0,0,0,false);close();
 }
 function gardenPatch(x,z,rx,rz,n,type,scale){
  for(let i=0;i<n;i++){
   const a=range(0,2*pi),d=Math.sqrt(rand()),xx=x+cos(a)*rx*d,zz=z+sin(a)*rz*d;
   if(lane(xx,zz)||inside(xx,zz,pondEdge))continue;
   if(i%2===0)plant(xx,zz,range(3.4,6.7)*scale,.93);
   bloom(xx,zz,range(type==='ivory'?7:4.2,type==='ivory'?14:10.7)*scale,type,range(.70,1.30)*scale);
  }
 }
 for(const [x,z,s] of [[742,423,24],[760,423,21],[787,436,21],[655,466,12],[614,458,12],[565,448,12],[701,441,11],[797,459,11],[812,446,13],[594,467,11],[753,478,10]])plant(x,z,s,1.12);
 gardenPatch(648,438,43,17,61,'ivory',1.25);
 gardenPatch(698,422,46,12,41,'ivory',1.04);
 gardenPatch(755,463,63,17,89,'rose',1.13);
 gardenPatch(675,477,38,15,58,'gold',.96);
 gardenPatch(589,453,40,12,39,'rose',.96);
 // A broken line of runners and creeping leaves is rooted just along
 // the soil's edge; a visible garden rather than a flat brown sticker.
 for(let i=0;i<plot.length;i++){
   const [x,z]=plot[i],n=plot[(i+1)%plot.length],a=Math.atan2(n[0]-x,n[1]-z);
   if(lane(x,z))continue;
   for(let j=0;j<3;j++){
     const xx=x+range(-3.8,3.8),zz=z+range(-3.8,3.8),s=range(1.6,4.7);
     stamp('garden-leaves',leaf,pick(['#71864b','#829350','#688045','#99a55f']),xx,range(.24,.55),zz,s*.28,s*.48,s,range(-.22,.14),a+j*.8,0,false,leafMat);
   }
   if(i%7===0)plant(x,z,range(3.5,6.4),.7);
 }
 for(const [x,z,t] of [[638,283,'blue'],[652,289,'ivory'],[865,300,'rose'],[841,283,'gold'],[186,465,'ivory'],[112,435,'ivory']]){for(let q=0;q<5;q++)plant(x+range(-12,12),z+range(-9,9),range(7,13));gardenPatch(x,z,19,9,23,t,.9);}
 for(let i=0;i<95;i++){const x=range(-7,935),z=range(138,538);if(!lane(x,z)&&!inside(x,z,pondEdge)&&!inside(x,z,plot)&&(x<608||z>302||z<149)){plant(x,z,range(2.4,5.2),.85);if(i%9===0)bloom(x,z,range(4,7),'ivory',.62);}}
 for(const [x,z,s] of [[536,452,5],[592,484,8],[619,482,8],[814,468,6],[710,495,5],[858,456,7],[622,274,4],[647,304,5],[683,304,8],[860,319,5]])stone(x,2.8,z,s,range(1.7,4.1),s*.63,pick(wStone));
 // Individually grown broadleaf crowns, clustered but not identical balls.
 const crownMat=makeMat({side:T.DoubleSide,roughness:.94});
 const crownColors=['#587743','#4f7443','#395f3c','#71924d','#839947','#a3a951','#567d4d','#7e984d','#426b44'];
 const barkPal=['#73563b','#8c6646','#9e754c','#876343','#725437'];
 function tree(x,z,s=1,big=false){
  const close=enter(entity("tree-"+(++trees),"闊葉樹","tree",[x,0,z],disk(x,z,8*s),"sway"));
  const h=range(72,102)*s,base=range(7,11)*s,lean=range(-12,12)*s,lc=z+range(-6,6)*s;
  beam('trunks',x,-2,z,x+lean*.35,h*.52,lc,base,base*.83,pick(barkPal));
  beam('trunks',x+lean*.35,h*.47,lc,x+lean,h*.86,lc-4,base*.67,base*.53,pick(barkPal));
  for(let i=0;i<7;i++){const a=i*.89,dx=sin(a)*base*1.9,dz=cos(a)*base*1.3;beam('roots',x+dx*.07,7*s,z+dz*.07,x+dx,.4,z+dz,base*.23,base*.24,pick(barkPal));}
  for(let i=0;i<(big?11:7);i++){
   const a=i*2.399+range(-.4,.4),r=range(14,51)*s;
   const bx=x+lean+cos(a)*r,bz=z+sin(a)*r,by=h*range(.61,1.20),r2=range(18,32)*s;
   beam('branches',x+lean*.55,h*.42,lc,bx,by,bz,base*range(.13,.30),base*.16,pick(barkPal));
   stamp('crowns-core',round,pick(crownColors.slice(0,4)),bx,by,bz,r2*.78,r2*.63,r2*.83,0,a,0,true);
   for(let q=0;q<(big?137:65);q++){
    const f=range(0,2*pi),r3=r2*Math.sqrt(rand()),dy=range(.18,.87)*r2;
    const u=bx+cos(f)*r3, v=bz+sin(f)*r3;
    const l=s*range(3.1,8.7),c=pick(crownColors);
    stamp('crowns-leaf',leaf,c,u,by+dy,v,l*.43,l*.87,l,range(-.5,.75),f,range(-.65,.65),true,crownMat);
   }
  }
  close();
 }
 tree(205,256,1.51,true);tree(925,261,1.27,true);tree(385,142,.76);tree(563,130,.69);
 for(let i=0;i<16;i++){
  const x=-24+i*62+range(-16,16),z=range(107,145);if(x>602&&x<845)continue;
  const s=range(.54,.75);tree(x,z,s);
 }
 for(let i=0;i<157;i++){
  const x=range(-30,945),z=range(113,158);if(x>625&&x<861)continue;
  stamp('hedge',round,pick(['#546f40','#587747','#718847','#7b8b4c']),x,range(6,11),z,range(7,20),range(6,14),range(7,18),0,0,0,true);
  if(i%3===0){plant(x,z+range(1,6),range(9,15));bloom(x,z+4,range(8,12),i%7===0?'rose':'ivory',.66);}
 }
 for(let i=0;i<44;i++){
  const x=range(392,565),z=range(372,535);if(!lane(x,z))continue;
  stone(x,.10,z,range(.65,2.2),range(.09,.23),range(.6,1.9),pick(['#a99275','#beab8e','#c9ad89']));
 }
 const meshOwners=new Map(),temp=new T.Matrix4(),point=new T.Vector3(),ray=new T.Raycaster(),pointer=new T.Vector2();
 for(const [key,{geom,cast,material,data}] of batches){
  const mesh=new T.InstancedMesh(geom,material,data.length);for(let i=0;i<data.length;i++){mesh.setMatrixAt(i,data[i][0]);mesh.setColorAt(i,data[i][1]);entities.get(data[i][2]).parts.push({mesh,index:i,key,base:data[i][0]});}
  mesh.castShadow=cast;mesh.receiveShadow=true;mesh.computeBoundingSphere();scene.add(mesh);meshOwners.set(mesh,data.map(x=>x[2]));
 }
 for(const e of entities.values())for(const p of e.parts)if(p.index===null)meshOwners.set(p.mesh,e.id);
 const active=new Map(),preferences=window.matchMedia?.('(prefers-reduced-motion: reduce)');
 let frame=0,lanternOn=true,selected=null,disposed=false;
 const selectable=[...meshOwners.keys()].filter(m=>{
  const ids=meshOwners.get(m);return typeof ids==='string'?ids!==rootId:ids.some(id=>id!==rootId);
 });
 function updatePart(part,dx,dy,dz,sx=1,sz=1){
  if(part.index===null){part.mesh.position.copy(part.base).add(point.set(dx,dy,dz));return;}
  temp.copy(part.base);for(let i=0;i<3;i++){temp.elements[i]*=sx;temp.elements[8+i]*=sz;}
  temp.elements[12]+=dx;temp.elements[13]+=dy;temp.elements[14]+=dz;
  part.mesh.setMatrixAt(part.index,temp);part.mesh.instanceMatrix.needsUpdate=true;
 }
 const durations={knock:480,ripples:1900,sway:1450,bob:1100};
 function animate(now){
  frame=0;if(disposed)return;
  for(const [e,start] of active){
   const progress=Math.min(1,(now-start)/durations[e.action]),wave=Math.sin(Math.PI*2*progress)*Math.sin(Math.PI*progress);
   for(const part of e.parts){
    if(e.action==='knock')updatePart(part,0,0,Math.sin(progress*Math.PI*6)*Math.sin(progress*Math.PI)*.9);
    else if(e.action==='ripples'&&part.key==='ripples')updatePart(part,wave*1.4,0,0,1+wave*.32,1+wave*.28);
    else if(e.action==='bob')updatePart(part,wave*.65,wave*.38,0);
    else if(e.action==='sway'&&!['trunks','roots'].includes(part.key)){
      const height=Math.max(0,part.base.elements[13]-e.position[1]);updatePart(part,wave*Math.min(3,height*.035),0,wave*.2);
    }
   }
   if(progress===1)active.delete(e);
  }
  rend.render(scene,cam);if(active.size)frame=requestAnimationFrame(animate);
 }
 function interact(id){
  const e=entities.get(id);if(!e)return null;selected=id;
  if(e.action==='toggle'){
   lanternOn=!lanternOn;
   const lamp=e.parts.find(p=>p.key==='lit-lantern');if(lamp){
    lamp.mesh.material.emissiveIntensity=lanternOn?.6:0;
    lamp.mesh.setColorAt(lamp.index,col(lanternOn?'#ebc471':'#877750'));lamp.mesh.instanceColor.needsUpdate=true;
   }
   rend.render(scene,cam);
  }else if(durations[e.action]&&!preferences?.matches){
   active.set(e,performance.now());if(!frame)frame=requestAnimationFrame(animate);
  }
  const msg={knock:'敲了敲琴房的木門。',toggle:lanternOn?'點亮門廊燈。':'熄了門廊燈。',ripples:'看見池面泛起波紋。',sway:'風輕輕拂過。',bob:'睡蓮葉在水面浮動。',sit:'長椅可以坐下（尚未接入角色）。'}[e.action]||'已選取模型。';
  const result={id,label:e.label,kind:e.kind,action:e.action,message:msg};
  canvas.dispatchEvent(new CustomEvent('town-interaction',{detail:result}));return result;
 }
 function pickModel(event){
  const rect=canvas.getBoundingClientRect();pointer.set(2*(event.clientX-rect.left)/rect.width-1,1-2*(event.clientY-rect.top)/rect.height);
  ray.setFromCamera(pointer,cam);
  for(const hit of ray.intersectObjects(selectable,false)){
   const ids=meshOwners.get(hit.object),id=typeof ids==='string'?ids:ids[hit.instanceId];
   if(id&&id!==rootId){interact(id);break;}
  }
 }
 canvas.addEventListener('click',pickModel);
 rend.shadowMap.needsUpdate=true;rend.render(scene,cam);
 return {render(){rend.render(scene,cam);},scene,camera:cam,renderer:rend,interact,
  get selected(){return selected;},
  get activeAnimations(){return active.size;},
  describe(){return [...entities.values()].map(({parts,...e})=>({...structuredClone(e),pieceCount:parts.length}));},
  dispose(){
   disposed=true;if(frame)cancelAnimationFrame(frame);canvas.removeEventListener('click',pickModel);
   const geoms=new Set(),mats=new Set();
   scene.traverse(o=>{if(o.geometry)geoms.add(o.geometry);if(o.material)mats.add(o.material);});
   for(const g of geoms)g.dispose();for(const m of mats)m.dispose();
   for(const t of [grass,earth,pathMap,waterMap])t.dispose();rend.dispose();
  }};
}
