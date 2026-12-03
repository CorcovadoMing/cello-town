import * as T from '../../../../3D/vendor/three.module.js';
const scene=new T.Scene(),portal=new T.Group(),r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
scene.add(portal);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.06;
document.body.append(r.domElement);
const hash=(x,y,k=0)=>{const i=Math.sin(x*127.1+y*311.7+k*47.5)*43758.5453;return i-Math.floor(i);};
function cloud(x,y,key){const ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy;const a=u*u*(3-2*u),b=v*v*(3-2*v),row=j=>hash(ix,j,key)*(1-a)+hash(ix+1,j,key)*a;return row(iy)*(1-b)+row(iy+1)*b;}
const wood=[132,87,53],limestone=[161,146,126],cut=[86,58,40],iron=new T.MeshStandardMaterial({color:0x4e4035,metalness:.46,roughness:.61});
function bitmap(kind,key=0){
 const w=256,h=512,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h),br=kind==='wall'?limestone:kind==='wood'?wood:cut;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const waves=4*Math.sin((x+y)*.15)+7*Math.sin(x*.08+y*.016),mottle=10*Math.sin(x*.018+y*.028)*Math.cos(x*.039-y*.017)+6*Math.sin(x*.057+y*.023+key*2),river=Math.sin(x*.033+y*.042+Math.sin(y*.024)*3);
  const j=y/h;const ox=x+3*Math.sin(y*.027)+1.7*Math.sin(y*.059+x*.016);
  const plank=kind==='wood'?7*Math.sin(x*.031+key*.77)+3*Math.sin(y*.006+key):0;
  const grain=kind==='wall'?waves+mottle+13*river**9+5*Math.cos(x*.21+y*.017)+12*(hash(x>>2,y>>1,key)-.5):
   kind==='wood'?5*Math.sin(ox*.42)+5*Math.sin(ox*.92)+4*Math.sin(ox*1.9+(1-j)*2)+plank+7*Math.sin(x*.077):8*Math.sin(Math.hypot(x*.73-45,y*.4-133)*.42)+4*Math.sin(x*.12+2*Math.sin(y*.019))+9*(hash(x>>2,y>>1,11)-.5);
  const d=grain+(hash(x,y,key)-.5)*(kind==='wall'?32:14),ix=(y*w+x)*4;
  for(let k=0;k<3;k++)im.data[ix+k]=br[k]+d*(1-.12*k)+key*(k===1?2.0:2.8)+(kind==='wall'&&k===1?mottle*.35:0);
  im.data[ix+3]=255;
 }
 g.putImageData(im,0,0);
 if(kind==='wall')for(let i=0;i<38;i++){
  const x=hash(i,7,key)*w,y=hash(i,8,key)*h,c=hash(i,9,key);
  g.strokeStyle=i%3?'rgba(64,48,31,.22)':'rgba(236,208,162,.18)';g.lineWidth=1+c*5;
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+8,y+6,x+24,y-4,x+32,y+c*18);g.stroke();
 }
 if(kind==='wood'){for(const [x,y] of [[18,105],[77,360],[172,170],[234,289]]){g.strokeStyle='rgba(31,17,7,.29)';g.lineWidth=1.2;for(let k=2;k<11;k+=2){g.beginPath();g.ellipse(x,y,k,2.7*k,.05,0,2*Math.PI);g.stroke();}}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
const mk=(kind,key)=>{
 const map=bitmap(kind,key);
 if(kind==='wall')map.wrapS=map.wrapT=T.RepeatWrapping;
 const mat=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:kind==='wall'?.024:kind==='wood'?.007:.012,roughness:kind==='wall'?.93:.83});mat.userData.kind=kind;return mat;
};
const stone=Array.from({length:13},(_,i)=>mk('wall',i-6)),oak=mk('wood',3),edge=mk('cut',5),mortar=new T.MeshStandardMaterial({color:0x514133,roughness:1});
const spring=1.85,rise=.73,half=.88,wallDepth=.72,slabDepth=.34,frame=.26;
const sample=(a,h=half,s=spring,r=rise)=>[h*Math.cos(a),s+r*Math.sin(a)];
const arc=(n,h=half,s=spring,r=rise)=>Array.from({length:n+1},(_,i)=>sample(i*Math.PI/n,h,s,r));
const loop=points=>{const s=new T.Shape();points.forEach((p,j)=>j?s.lineTo(...p):s.moveTo(...p));s.closePath();return s;};
const box=(w,h,d,m,x,y,z,root=portal)=>{const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);return mesh;};
function extrude(points,depth,z,mat,side=mat,root=portal,bevel=.018){
 const pos=points.reduce((o,[x,y])=>[Math.min(o[0],x),Math.max(o[1],x),Math.min(o[2],y),Math.max(o[3],y)],[Infinity,-Infinity,Infinity,-Infinity]);
 const geo=new T.ExtrudeGeometry(loop(points),{depth,bevelEnabled:bevel>0,steps:1,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3});
 const p=geo.attributes.position,u=geo.attributes.uv;
 const norms=geo.attributes.normal;
 for(const grp of geo.groups)for(let i=grp.start;i<grp.start+grp.count;i++){
  const x=p.getX(i),y=p.getY(i),d=p.getZ(i),nature=(grp.materialIndex?side:mat).userData.kind;
  if(nature==='wall'){
   // Project the stone speckle in real units on each principal surface,
   // not from one cropped row across the entire stone's thickness.
   const nx=Math.abs(norms.getX(i)),ny=Math.abs(norms.getY(i)),nz=Math.abs(norms.getZ(i));
   const factor=2.4, phase=hash(pos[0],pos[2],4);
   if(ny>nx&&ny>nz)u.setXY(i,factor*x+phase,factor*d+phase*.33);
   else if(nx>nz)u.setXY(i,factor*d+phase,factor*y+phase*.33);
   else u.setXY(i,factor*x+phase,factor*y+phase*.33);
  }else{
   u.setXY(i,grp.materialIndex?d/depth:(x-pos[0])/(pos[1]-pos[0]),(y-pos[2])/(pos[3]-pos[2]));
  }
 }
 if(mat.userData.kind==='wall'&&side.userData.kind==='wall'){
  const values=[];
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),d=p.getZ(i);
   const fleck=cloud(x*8,d*8+2*y,3),damp=Math.max(0,1-y/1.15),inner=1-Math.min(1,Math.abs(d/depth-.5)*2);
   const lam=.77+.16*fleck-.05*damp-.095*inner;
   values.push(lam+.020*damp,lam+.008*damp,lam-.021*damp);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(values,3));mat.vertexColors=true;side.vertexColors=true;
 }
 const mesh=new T.Mesh(geo,[mat,side]);mesh.position.z=z;mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);return mesh;
}
// One wall with a true aperture, more than twice the oak slab in depth.
// Set the continuous mortar backing behind separately cut reveal blocks,
// rather than occupying the exact same plane and hiding their seams.
const mortarSetback=.071;
const opening=loop([[-half-mortarSetback,-.1],[half+mortarSetback,-.1],...Array.from({length:73},(_,i)=>sample(i*Math.PI/72,half+mortarSetback,spring,rise+mortarSetback))]);
const wall=loop([[-4.7,-.1],[4.7,-.1],[4.7,3.36],[-4.7,3.36]]);
wall.holes.push(new T.Path(opening.getPoints()));
const shell=new T.Mesh(new T.ExtrudeGeometry(wall,{depth:wallDepth,bevelEnabled:false}),mortar);shell.userData.wallField=true;shell.position.z=-wallDepth/2;shell.receiveShadow=shell.castShadow=true;portal.add(shell);
const wedges=[];
for(let i=0;i<12;i++){
 const a=(i+.085)*Math.PI/12,b=(i+.914)*Math.PI/12,n=9;
 const radial=frame+(i===5||i===6?.055:0)+hash(i,5)*.027;
 const around=[...Array.from({length:n+1},(_,k)=>sample(a+(b-a)*k/n,half+radial-(k===0||k===n?.013:hash(i,k,8)*.015),spring,rise+radial-(k===0||k===n?.018:hash(i,k,9)*.022))),...Array.from({length:n+1},(_,k)=>sample(b-(b-a)*k/n))];
 const step=.09+hash(i,2)*.039;
 const face=stone[(i*5+5)%13].clone(),returning=stone[(i*5+1)%13].clone();
 face.userData.kind=returning.userData.kind='wall';
 const depth=wallDepth+2*step,rock=extrude(around,depth,-wallDepth/2-step,face,returning,portal,.014);
 const p=rock.geometry.attributes.position,color=rock.geometry.attributes.color,phi=(a+b)/2;
 const ref=sample(phi,half+radial*.55,spring,rise+radial*.55);
 const bearing=((i*7)%11-5)*.043,lean=((i*5+2)%9-4)*.045;
 for(let k=0;k<p.count;k++){
  const x=p.getX(k)-ref[0],y=p.getY(k)-ref[1],z=p.getZ(k),side=z>depth/2?1:-1;
  const slope=(x*Math.sin(phi)-y*Math.cos(phi))*bearing+(x*Math.cos(phi)+y*Math.sin(phi))*lean;
  p.setZ(k,z+side*slope*Math.min(1,Math.abs(z-depth/2)/.11)+.125*Math.pow(Math.max(0,1-z/(depth*.46)),1.4));
  // A historic arch can flare outward but return to a smaller edge
  // on the room side. Preserve the opening; shorten only excess face
  // material as the same stone passes realistically through the wall.
  const roomProfile=Math.max(0,Math.min(1,(.04-(z+rock.position.z))/.28));
  const px=p.getX(k),py=p.getY(k)-spring;
  const rim=Math.hypot(px/half,py/rise),scale=1-.62*roomProfile*Math.max(0,rim-1)/Math.max(1,rim);
  p.setX(k,px*scale);p.setY(k,spring+py*scale);
  const reflected=1-.12*roomProfile;color.setXYZ(k,color.getX(k)*reflected,color.getY(k)*reflected*.995,color.getZ(k)*reflected*.975);
 }
 p.needsUpdate=color.needsUpdate=true;rock.geometry.computeVertexNormals();rock.userData.crest=true;wedges.push({face,returning,i});

}
const revealMaterials=[];
const sillShade=stone[6].clone();sillShade.userData.kind='wall';
const sills=[];
for(const side of [-1,1])for(let i=0;i<6;i++){
 const height=k=>k*spring/6+(k>0&&k<6?(hash(k,side,811)-.5)*.087:0);
 const lb=height(i)+.013,ub=height(i+1)-.016;
 const outer=half+.244+hash(i,side)*.103;
 const zmin=-wallDepth/2+.062,zmax=wallDepth/2+.107;
 const chain=[zmin,-.106+(hash(i,4*side)-.5)*.072,.157+(hash(i,7*side)-.5)*.12,zmax];
 // Masonry bonds turn into the rebate with staggered joints. Keep the
 // structural aperture edge true, add irregular chamfer only outward.
 for(let j=0;j<3;j++){
  const chip=.027+hash(i,j+side*5)*.030,l=chain[j]+.010,r=chain[j+1]-.010;
  const bump=(hash(i,11+j+side)-.5)*.028,jWidth=outer+bump;
  const innerRim=.022+hash(i,j+17,side)*.024;
  const crown=.005+hash(i,j,side+17)*.017;
  const vertices=[[side*(half+innerRim),lb],[side*(jWidth-chip),lb],[side*jWidth,lb+chip],
   [side*(jWidth+.007),ub-chip*1.2],[side*(jWidth-chip*.86),ub],
   [side*(half+innerRim*.82),ub],[side*(half+crown),ub-.023],
   [side*half,ub-.050],[side*half,lb+.055],[side*(half+crown),lb+.019]];
  const near=(i*5+side+2*j+13)%13,returnKey=(i+j*4+11)%13;
  const facing=stone[near].clone();facing.userData.kind='wall';
  facing.userData.returnKey=near;facing.userData.medialFace=true;
  facing.userData.exposedRock=(hash(i,j+side,138)-.45)*.20;
  revealMaterials.push(facing);
  const returnColor=stone[returnKey].clone();returnColor.userData.kind='wall';
  returnColor.userData.returnKey=returnKey;
  returnColor.userData.exposedRock=(hash(i,j+side,41)-.45)*.19;
  revealMaterials.push(returnColor);
  const piece=extrude(vertices,r-l,l,facing,returnColor,portal,.020+hash(i,j+20)*.011);
  const surface=piece.geometry.attributes.position,dark=piece.geometry.attributes.color;
  for(let k=0;k<surface.count;k++){
   const x=surface.getX(k),z=surface.getZ(k)+l;
   const reverse=Math.max(0,Math.min(1,(.035-z)/.32));
   const outerAmount=Math.max(0,Math.abs(x)-half);
   // Shorter interior facing, bond remains full at the exterior and the
   // central aperture keeps its original clear side and dimensions.
   surface.setX(k,x-side*outerAmount*.70*reverse);
   const reflected=1-.150*reverse;dark.setXYZ(k,dark.getX(k)*reflected,dark.getY(k)*reflected*.992,dark.getZ(k)*reflected*.974);
  }
  surface.needsUpdate=dark.needsUpdate=true;piece.geometry.computeVertexNormals();piece.userData.jamb=true;
 }
}
// Lay irregular masonry courses and trim *each geometry* against the
// continuous arch contour. There is no strip of empty masonry behind it.
function outerWidth(y){
 const cap=rise+frame+.035;
 if(y<spring)return half+frame+.014;
 if(y>spring+cap)return 0;
 return (half+frame-.005)*Math.sqrt(Math.max(0,1-((y-spring)/cap)**2));
}
for(let row=0;row<10;row++)for(const dir of [-1,1]){
 const y0=row*.334+.004,y1=y0+.31;
 let low=(row%2)*-.19, col=0;
 while(low<4.7){
  const high=Math.min(4.713,low+.38+hash(row,col,6)*.23);
  const rr=outerWidth(y0),rt=outerWidth(y1);
  if(high>Math.min(rr,rt)+.016){
   const clipped=low>=rr?y0:rr>high?
      Math.max(y0,spring+(rise+frame+.035)*Math.sqrt(Math.max(0,1-(high/(half+frame-.005))**2))):y0;
   if(clipped<y1-.024){
    const ch=.016+hash(row,col,4)*.017,bot=Math.max(0,clipped),top=y1;
    const pts=[[dir*Math.max(low,outerWidth(bot)),bot],[dir*(high-ch),bot+.014],
      [dir*high,bot+.065],[dir*high,top-.046],[dir*(high-ch),top],
      ...Array.from({length:13},(_,i)=>{const y=top-(top-bot)*i/12;return [dir*Math.max(low+.007,outerWidth(y)),y];})];
    for(const side of [-1,1]){
     const protrude=.052+hash(row,col,side+12)*.029;
     extrude(pts,protrude,side*(wallDepth/2)+(side<0?-protrude:0),stone[(row*7+col*5+dir+13)%13],stone[(row*7+col*5+9)%13],portal,.016).userData.wallField=true;
    }
   }
  }
  low=high+.013;col++;
 }
}
// Lower stone stop closes the real perimeter around the recessed leaf;
// no daylight passes through a hollow rectangular cut at zero travel.
const rebate=[...arc(62,half,spring,rise),...arc(62,half-.065,spring-.026,rise-.014).reverse()];
extrude(rebate,.14,-.195,stone[4],stone[3],portal,.008).userData.stop=true;
const stopStone=stone[4].clone();stopStone.userData.kind='wall';stopStone.vertexColors=false;
for(const side of [-1,1]){
 const x=side*(half-.035);
 box(.088,spring+.012,.15,stopStone,x,spring/2-.008,-.11).userData.stop=true;
}
const groups=[[-.916,-.321,4],[-.290,.275,5],[.310,.912,6]];
for(const [left,right,key] of groups){
 // Proper plan-view rocks: round each exposed toe and offset front edges
 // in depth, instead of one perfectly aligned rectangle from wall to wall.
 const i=key-4,front=.012+(hash(i,5)-.5)*.103,back=.265+hash(i,8)*.097;
 const c=.031+hash(i,71)*.025;
 const plan=[[left+c,front+.021],[left+.042,front+.003],[right-.068,front-.008],
  [right-.018,front+.016],[right,front+.055],[right-.014,back-c],
  [right-.056,back],[left+.059,back-.018],[left+.019,back-.061],[left,front+.063]];
 const mat=sillShade.clone();mat.userData.kind='wall';
 const mesh=extrude(plan,.041,0,mat,mat,portal,.009);
 mesh.rotation.x=Math.PI/2;mesh.position.y=.023+hash(i,72)*.006;
 mesh.userData.sill=true;sills.push({mat,index:i});
}
const floor=new T.Mesh(new T.PlaneGeometry(15,14),stone[3].clone());floor.rotation.x=-Math.PI/2;floor.position.y=.021;floor.receiveShadow=true;scene.add(floor);
const H={x:-half+.026,y:.060,z:.19},leaf=new T.Group(),hw=.827;leaf.position.set(H.x,H.y,H.z);portal.add(leaf);
const silhouette=[[0,0],[2*hw,0],...arc(86,hw,spring-.061,rise-.046).map(([x,y])=>[x+hw,y])];
// Individual exterior and interior board faces seat into one solid core.
// Each board is aged separately, the panel/edge remain one rigid hinge group.
const slab=extrude(silhouette,slabDepth,-slabDepth/2,edge,edge,leaf,.012);
const widths=[.269,.321,.308,.294,.243,.219],aged=widths.map((_,i)=>{
 const o=mk('wood',i-2);o.color.setRGB(.91+hash(i,4)*.075,.86+hash(i,5)*.11,.76+hash(i,6)*.15);return o;
});
const grainContour=x=>spring-.061+(rise-.046)*Math.sqrt(Math.max(0,1-((x-hw)/hw)**2));
for(const side of [-1,1]){
 let start=0;
 for(let i=0;i<widths.length;i++){
  const length=widths[i],l=start+.006,right=start+length-.006;
  const shoulders=Array.from({length:17},(_,j)=>{const x=right-(right-l)*j/16;return [x,grainContour(x)-.008];});
  const m=extrude([[l,.004],[right,.004],...shoulders],.010,side*(slabDepth/2+.001)+(side<0?-.010:0),aged[i],edge,leaf,.004);
  m.receiveShadow=true;start+=length;
 }
}
for(const side of [-1,1]){
 const z=side*(slabDepth/2+.016);
 for(const y of [.44,1.64]){
  box(.38,.087,.036,iron,.166,y,z,leaf);
  const knot=new T.Mesh(new T.SphereGeometry(.018,8,6),iron);knot.position.set(.318,y,z+side*.024);leaf.add(knot);
 }
 const u=side<0?1.223:1.280,y=side<0?1.146:.920;
 box(.126,.167,.032,iron,u,y+.054,z,leaf);
 const ring=new T.Mesh(new T.TorusGeometry(.073,.019,12,40),iron);ring.position.set(u,y,z+side*.082);ring.castShadow=true;leaf.add(ring);
 const stem=new T.Mesh(new T.CylinderGeometry(.023,.023,.057,10),iron);stem.rotation.x=Math.PI/2;stem.position.set(u,y+.071,z+side*.043);leaf.add(stem);
}
for(const y of [.44,1.64]){
 const pin=new T.Mesh(new T.CylinderGeometry(.039,.043,.18,20),iron);pin.position.set(H.x,H.y+y,H.z);pin.castShadow=true;pin.userData.fixedHinge=true;portal.add(pin);
}
scene.add(new T.HemisphereLight(0xfff0d9,0x846d5c,1.94));
// The small lamp remains a foreground fixture in the composition.
// Interior timber receives diffuse room light, not a duplicated point-light hotspot.
for(const side of [-1,1]){
 const l=new T.DirectionalLight(side===1?0xffeac9:0xf9e5cb,side===1?1.75:1.2);
 l.position.set(side===1?-3.1:2.8,5,side*4.8);l.castShadow=true;l.shadow.mapSize.set(1536,1536);
 Object.assign(l.shadow.camera,{left:-3.8,right:3.8,top:4.7,bottom:-3.5});l.shadow.normalBias=.013;scene.add(l);
}
const cams=[[.10,3.05,10],[2.85,4.23,-8.05],[4.0,4.3,6.5]].map(p=>{
 const c=new T.OrthographicCamera(-2.22,2.22,1.84,-1.84,.1,40);c.position.set(...p);c.lookAt(0,1.40,0);return c;});
const point=(x,y,z,lane)=>{cams[lane].updateMatrixWorld(true);const q=new T.Vector3(x,y,z).project(cams[lane]);return [(q.x+1)*.5,(1-q.y)*.5];};
// Use color and surface grain harvested from independent native cottage
// stones away from the portal. The new three-dimensional courses, age wear,
// shadows, edges, all moving wood and the complete door frame are independent.
function paintRevealAtlas(key, palette){
 const w=384,h=384,c=Object.assign(document.createElement('canvas'),{width:w,height:h}),g=c.getContext('2d'),p=g.createImageData(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const ox=x+8*(cloud(x*.035,y*.036,key+1)-.5),oy=y+8*(cloud(x*.039,y*.034,key+2)-.5);
  const mid=cloud(ox*.045,oy*.045,key+33),small=cloud(ox*.111,oy*.128,key+79),noise=hash(x,y,key+110);
  const patch=mid*.77+small*.23;
  const clean=Math.min(1,Math.max(0,(patch-.56)*8)),
   weather=Math.min(1,Math.max(0,(.47-patch)*7)),
   mineral=(clean*.9+Math.max(0,small-.55)*.55)*32-weather*25;
  const q=(y*w+x)*4;
  const chroma=[9,2,-6].map((v,k)=>v*(weather-clean)*.47);
  for(let k=0;k<3;k++)p.data[q+k]=palette[k]+mineral*(1-k*.08)+chroma[k]+(noise-.5)*7;
  p.data[q+3]=255;
 }
 g.putImageData(p,0,0);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;
}
function smoothRevealMapping(m){
 // A single continuous painterly field wraps every bevel. Discrete
 // per-vertex UV axes can stretch a single triangle across orthogonal planes.
 m.normalMap=null;
 m.customProgramCacheKey=()=> 'whole-reveal-triplanar-v1';
 m.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 stoneXYZ; varying vec3 stoneNorm;').replace('#include <begin_vertex>','#include <begin_vertex>\nstoneXYZ=position;stoneNorm=normal;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 stoneXYZ; varying vec3 stoneNorm;').replace('#include <map_fragment>',`
    vec3 n = pow(abs(normalize(stoneNorm)),vec3(3.0));
    n /= (n.x+n.y+n.z);
    vec3 u = stoneXYZ * vec3(1.46,2.54,1.47);
    vec4 paint = texture2D(map,u.zy+vec2(.13,.28))*n.x;
    paint += texture2D(map,u.xz+vec2(.39,.71))*n.y;
    paint += texture2D(map,u.xy+vec2(.63,.21))*n.z;
    diffuseColor *= paint;
  `);
 };
 m.needsUpdate=true;
}
window.applyCottageStyle=async function(){
 const source=async(id,kind)=>await new Promise((resolve,reject)=>{
  const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src='./real-materials/'+id+'.'+kind+'.jpg';
 });
 const calibration=await fetch('./measured-native-voussoir-colors.json').then(res=>{
  if(!res.ok)throw Error('The local masonry color study is missing.');return res.json();
 });
 const mapNames=['Diffuse','nor_gl','Rough'];
 const atlas={};
 for(const id of ['wood_planks','oak_wood_planks','rock_01','sandstone_cracks'])
  atlas[id]=await Promise.all(mapNames.map(kind=>source(id,kind)));
 const texture=(im,roi,{w=384,h=384,rotate=false,kind=0,grade=null,oldOak=null}={})=>{
  const c=Object.assign(document.createElement('canvas'),{width:w,height:h}),ctx=c.getContext('2d',{willReadFrequently:!!grade||rotate&&kind===1});
  if(rotate){ctx.save();ctx.translate(w,0);ctx.rotate(Math.PI/2);ctx.drawImage(im,...roi,0,0,h,w);ctx.restore();}
  else ctx.drawImage(im,...roi,0,0,w,h);
  if(grade||rotate&&kind===1||kind===2&&rotate){
   const p=ctx.getImageData(0,0,w,h),v=p.data;
   let means=[0,0,0];if(grade)for(let i=0;i<v.length;i+=4)for(let j=0;j<3;j++)means[j]+=v[i+j]/(w*h);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4;
    if(kind===1&&rotate){const q=v[i];v[i]=v[i+1];v[i+1]=255-q;}
    if(kind===2&&rotate){for(let k=0;k<3;k++)v[i+k]=Math.round(182+v[i+k]*.279);}
    if(grade){const [rgb,contrast,index]=grade;
     const sunDirt=18*(cloud(x*.048,y*.053,index+12)-.51)+17*(cloud(x*.102,y*.116,index+7)-.51)+8*(cloud(x*.224,y*.191,index+19)-.51);
     if(oldOak){
      const u=x/w,down=y/h,q=oldOak.starts+u*oldOak.width;
      const warp=cloud(x*.034,y*.071,index+17),cross=cloud(x*.032,y*.23,index+84);
      const lowWet=down>.84?18*Math.pow((down-.84)/.16,1.46)*(.50+.66*warp):0;
      // World plank coordinate bound to the actual iron positions. The
      // ring has a mellow handled patch and compact dark old screw pores.
      const rub=Math.exp(-((q-1.25)**2/.015+(down-.56)**2/.034))*12;
      const iron=Math.exp(-((q-1.25)**2/.009+(down-.55)**2/.004))*11;
      const strap=(q<.38?1:0)*(Math.exp(-((down-.84)**2/.004))+Math.exp(-((down-.33)**2/.003)))*6;
      const rim=(Math.exp(-u*14)+Math.exp(-(1-u)*14))*((oldOak.edge?15:6)+6*warp);
      const pore=(cross-.49)*12+(warp-.50)*12;
      const aging=rub+rim-iron-strap-lowWet+pore+sunDirt*.32;
      for(let j=0;j<3;j++)v[i+j]=rgb[j]+(v[i+j]-means[j])*contrast+aging*(1-j*.07);
     }else for(let j=0;j<3;j++)v[i+j]=rgb[j]+(v[i+j]-means[j])*contrast+sunDirt*(1-j*.13);
    }
   }
   ctx.putImageData(p,0,0);
  }
  const t=new T.CanvasTexture(c);if(kind===0)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t;
 };
 const ready=(m,maps,strength)=>{
  [m.map,m.normalMap,m.roughnessMap]=maps;m.bumpMap=null;m.normalScale.set(strength,strength);m.needsUpdate=true;
 };
 for(const [i,m] of stone.entries()){
  const rocky=(i%4===1||i%4===3),
    base=(rocky?[168,151,131]:[173,154,133]).map((v,k)=>v+(i-6)*2.2+(rocky?Math.sin(i*6+k*3)*4:0));
  const id=rocky?'rock_01':'sandstone_cracks';
  const t=atlas[id].map((img,kind)=>texture(img,[Math.floor(hash(i,5)*196),Math.floor(hash(i,8)*208),804,804],
   {kind,grade:kind===0?[base,1.1,i]:null}));
  ready(m,t,.30);
 }
 for(const m of revealMaterials){
  const donor=stone[m.userData.returnKey];
  const medial=m.userData.medialFace,key=m.userData.returnKey,r=m.userData.exposedRock;
  const base=(medial?[183,157,130]:[174,145,119]).map((n,k)=>n+(key-6)*1.32+r*38);
  ready(m,[paintRevealAtlas(key*5+(medial?257:79),base),null,donor.roughnessMap],.33);smoothRevealMapping(m);
  m.vertexColors=true;
  m.color.setRGB((medial?1.14:.89)+r,(medial?1.05:.84)+r,(medial?.97:.79)+r*.88);
 }
 const owner=stone[4];
 // The original two plain box meshes cannot use the vertex-color program
 // shared by beveled jamb pieces (their geometry has no color buffer).
 // Keep the physically required stop and restore honest recessed sandstone.
 ready(stopStone,[owner.map,null,owner.roughnessMap],.15);
 smoothRevealMapping(stopStone);stopStone.color.setRGB(.67,.60,.53);
 const floor=stone[6];ready(sillShade,[floor.map,floor.normalMap,floor.roughnessMap],.25);
 sillShade.vertexColors=true;sillShade.color.setRGB(.55,.52,.49);
 for(const {mat,index} of sills){
  const donor=stone[4+index];
  ready(mat,[paintRevealAtlas(114+index,[159+index*7,140+index*6,122+index*5]),null,donor.roughnessMap],.2);
  mat.vertexColors=true;
 }
 for(const {face,returning,i} of wedges){
  const {original:reference,candidate:sample}=calibration[i];
  const donor=stone[(i*5+5)%13],side=stone[(i*5+1)%13];
  const ratio=reference.map((v,k)=>Math.max(.77,Math.min(1.26,(v/[173,146,119][k])**1.45)));
  // Do not paint a highlight band. Tilted faces catch the lamp and sun;
  // summarized reflected color is varied in the grain below that lighting.
  ready(face,[donor.map,null,donor.roughnessMap],.31);
  ready(returning,[paintRevealAtlas(i+548,[170,145,117]),null,side.roughnessMap],.26);
  smoothRevealMapping(face);smoothRevealMapping(returning);
  face.vertexColors=returning.vertexColors=true;
  face.color.setRGB(...ratio.map((v,k)=>v*Math.min(1.50,(reference[k]/sample[k])**.98)*(1.015+.035*Math.sin(i*2.7+k*.4))));
  returning.color.setRGB(.88*ratio[0],.77*ratio[1],.77*ratio[2]);
 }
 const sections=[[14,0,988,133],[20,145,972,104],[19,260,978,114],[17,388,982,86],[20,493,980,88],[19,597,980,110]];
 for(const [i,m] of aged.entries()){
  const fresh=i===1||i===4,shade=(hash(i,763)-.5)*8;
  const base=[128+shade,91+shade*.93,62+shade*.86];
  const roi=fresh?[18, i===1?166:482,975,i===1?66:72]:sections[i];
  const t=atlas[fresh?'oak_wood_planks':'wood_planks'].map((img,kind)=>texture(img,roi,
   {w:128,h:512,rotate:true,kind,grade:kind===0?[base,fresh?.89:.96,i+1]:null,oldOak:{starts:widths.slice(0,i).reduce((a,b)=>a+b,0),width:widths[i]}}));
  m.color.setHex(0xffffff);m.roughness=1;ready(m,t,.17);
 }
 // True dark long grain for the thick edge. The solid face and beveled
 // rim still use the same contiguous board volume as the independently
 // mapped front/back faces.
 ready(edge,atlas.oak_wood_planks.map((img,kind)=>texture(img,[170,165,762,76],
    {w:128,h:512,rotate:true,kind,grade:kind===0?[[98,69,48],.92,16]:null,oldOak:{starts:0,width:1.65,edge:true}})),.19);
};
window.projectPortal=(lane)=>({floor:point(H.x,0,H.z,lane),hinge:point(H.x,H.y,H.z,lane),free:point(H.x+2*hw,H.y,H.z,lane),crown:point(H.x+hw,H.y+spring-.061+rise-.046,H.z,lane),apertureLeft:point(-half,0,.41,lane),apertureRight:point(half,0,.41,lane),apex:point(0,spring+rise,.41,lane)});
window.renderPortal=(lane,angle,params={})=>{
 leaf.rotation.y=angle;leaf.visible=params.leaf??true;
 for(const child of portal.children){if(child===leaf)continue;child.visible=params.only?!!child.userData[params.only]:!child.userData.wallField||!params.localAssembly;}
 for(const {mat,index} of sills){
  const age=(hash(index,41)-.50)*.15;
  mat.color.setRGB(...(lane===1?[.74,.67,.60]:[.80,.73,.65]).map(x=>x+age+(1-x)*angle/(74*Math.PI/180)*.06));
 }
 floor.visible=!params.transparent||!!params.localAssembly;
 floor.material.colorWrite=!params.transparent;
 floor.renderOrder=params.transparent?-20:0;
 scene.background=params.transparent?null:new T.Color(lane===1?0x483d32:0x565244);
 const w=params.width??740,h=params.height??610;
 r.setSize(w,h,false);r.setClearColor(0x000000,params.transparent?0:1);
 const pass=[];
 if(params.leafMask)for(const mesh of portal.children){
  if(!mesh.isMesh||mesh===leaf)continue;mesh.renderOrder=-10;
  for(const m of Array.isArray(mesh.material)?mesh.material:[mesh.material])if(!pass.includes(m)){m.colorWrite=false;pass.push(m);}
 }
 r.render(scene,cams[lane]);
 for(const m of pass)m.colorWrite=true;
 for(const mesh of portal.children)mesh.renderOrder=0;
 return r.domElement.toDataURL('image/png').split(',')[1];
};
window.projectMoving=(lane,u,h,depth,a)=>point(H.x+u*Math.cos(a)+depth*Math.sin(a),H.y+h,H.z-u*Math.sin(a)+depth*Math.cos(a),lane);
window.canonicalAssembly={openingWidth:2*half,slabDepth,width:2*hw,depthRatio:slabDepth/(2*hw),frameDepth:wallDepth,hinge:H};
window.renderPortal(0,.72,{});
