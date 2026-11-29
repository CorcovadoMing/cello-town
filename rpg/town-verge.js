import {softBlade} from './town-plant-form.js?v=1';
// Low, readable botanical silhouettes for the playable foreground. Static
// vertex colours keep the whole planting in one lit batch.
const TAU=Math.PI*2;
export function makeVerge(T,scene,W,H){
 const position=[],color=[],inks=new Map();
 const V=(x,y,z)=>[x-W*.5,y,z-H*.5];
 const tri=(a,b,c,hex,shades=[1,1,1])=>{
  if(!inks.has(hex))inks.set(hex,new T.Color(hex));
  const ink=inks.get(hex);
  position.push(...a,...b,...c);
  for(const q of shades)color.push(ink.r*q,ink.g*q,ink.b*q);
 };
 function blade(x,z,a,h,w,ink){
  const shape=softBlade(x,z,a,h*.82,w*1.16,h*.74,1.45);
  for(const t of shape){
   const v=t.map(({v})=>V(...v)),sh=t.map(({t,s})=>.86+.26*t-.032*s);
   tri(...v,ink,sh);
  }

 }
 // One low, spreading fan, subdued where gravel meets turf. The
 // outer shoot lies almost flat; taller leaves face back into the bed.
 function trailFan(x,z,angle,scale,seed,allows){
  const inks=['#8e9c60','#9eaa6c','#88985b','#a6ac6c'];
  const base=[x,1.53,z];
  for(let j=0;j<3;j++){
   const a=angle+(j-1)*.89+Math.sin(seed*1.8)*.24,u=Math.cos(a),v=Math.sin(a);
   const len=(3.4+j*.72)*scale,w=(.83+j*.15)*scale;
   const at=(r,g,h)=>[x+u*r-v*g,1.53+h,z+v*r+u*g];
   const fold=at(len*.57,0,(.82+j*.30)*scale),tip=at(len,0,(.48+j*.39)*scale);
   const under=at(len*.48,-w,.29*scale),over=at(len*.47,w*.89,.41*scale);
   const trailing=at(len*.79,-w*.64,.48*scale),wax=at(len*.83,w*.56,.61*scale);
   const ink=inks[(seed+j)%4];
   for(const [a,b,c,sh] of [[base,under,fold,[.83,.87,1.03]],[base,fold,over,[.83,1.03,.98]],
    [under,trailing,fold,[.87,.94,1.03]],[fold,wax,over,[1.03,1.10,.98]],
    [trailing,tip,fold,[.94,1.07,1.03]],[fold,tip,wax,[1.03,1.07,1.10]]]){
    if([a,b,c].every(([xx,,zz])=>allows(xx,zz)))tri(V(...a),V(...b),V(...c),ink,sh);
   }
  }
 }
 // Three garden-scale silhouettes: broad buttercup, fine daisy and a
 // shallow, cupped wild rose. Lobes rather than points catch the sun.
 function flower(x,y,z,tone,seed,scale=1){
  const variety=seed%3,p=[{count:5,span:.47,cup:.16},
   {count:8,span:.29,cup:.07},{count:5,span:.52,cup:.28}][variety];
  const radius=(2.65+(seed%4)*.24)*scale,face=seed*2.399963;
  const tilt=.12+.065*(seed%3);
  const v=(a,r,h=0)=>V(x+Math.cos(a)*r,y+Math.sin(a-face)*r*tilt+h*scale,z+Math.sin(a)*r);
  const shade=['#e8a64c','#da963c','#d99750'][variety],pollen=['#f8d47d','#f3be57','#f5bf67'][variety];
  const petalCount=p.count,disc=radius*(variety===1?.29:.24),step=TAU/petalCount;
  const center=v(0,0,.22);
  for(let i=0;i<petalCount;i++){
   const a=face+i*step,d=step*p.span,r=radius*(1+.06*Math.sin(seed+i*2));
   const stem=v(a,r*.16);
   const fan=[
    v(a-d*.38,r*.37,.03),v(a-d,r*.69,p.cup*.91),v(a-d*.79,r*.90,p.cup*1.3),
    v(a-d*.29,r*.995,p.cup*1.04),v(a+d*.29,r,p.cup*.94),
    v(a+d*.79,r*.91,p.cup*.81),v(a+d,r*.70,p.cup*.52),v(a+d*.40,r*.37,.03)
   ];
   const fold=v(a,r*.68,p.cup*.77);
   const rim=[.78,.91,1.035,1.13,1.10,1.02,.92,.82];
   tri(stem,fan[0],fold,tone,[.72,rim[0],1.04]);tri(stem,fold,fan[7],tone,[.72,1.04,rim[7]]);
   for(let j=0;j<fan.length-1;j++)tri(fan[j],fan[j+1],fold,tone,[rim[j],rim[j+1],1.04]);
   // Raised pollen ring and a smaller amber recess distinguish the corolla.
   const a1=a-step*.5,a2=a+step*.5,inner=v(a1,disc*.60,.22),outer=v(a1,disc,.19);
   const inner2=v(a2,disc*.60,.22),outer2=v(a2,disc,.19);
   tri(center,inner,inner2,shade,[.83,1.03,.98]);
   tri(inner,outer,outer2,pollen,[1.15,.91,1.03]);tri(inner,outer2,inner2,pollen,[1.15,1.03,1.06]);
  }
  if(seed%3!==1){
   blade(x-.44,z+.5,face+.6,3.5*scale,.82*scale,'#779557');
   blade(x+.44,z-.5,face-2,4.7*scale,.96*scale,'#8ea665');
  }
 }
 function tuft(x,z,h,ink,seed){
  for(let i=0;i<3+seed%2;i++){
   const a=seed*2.399963+i*1.83;
   blade(x+Math.sin(a)*.86,z+Math.cos(a)*.8,a,h*(.67+(i+seed)%5*.14),.50+(i+seed)%4*.15,ink);
  }
 }
 // Flat leaves form connected islands in the lawn; no upright whiskers
 // in the interior of the village.
 function cover(x,z,seed,scale=1){
  const turn=seed*2.399963,colors=['#8da866','#9bb579','#779655'];
  for(let j=0;j<3;j++){
   const theta=turn+j*TAU/3,u=Math.cos(theta),v=Math.sin(theta),w=.98*scale;
   const at=(f,g,y)=>V(x+u*f-v*g,y,z+v*f+u*g);
   const base=at(0,0,1.62),mid=at(w*1.16,0,2.28),end=at(w*2.20,0,1.96);
   const a=at(w*.87,-w*.62,1.77),b=at(w*.87,w*.62,1.72);
   const c=at(w*1.71,-w*.57,1.96),d=at(w*1.71,w*.57,1.92);
   const color=colors[(seed+j)%3];
   tri(base,a,mid,color,[.87,.95,1.08]);tri(base,mid,b,color,[.87,1.08,.93]);
   tri(a,c,mid,color,[.95,1.02,1.08]);tri(mid,d,b,color,[1.08,.98,.93]);
   tri(c,end,mid,color,[1.02,1.07,1.08]);tri(mid,end,d,color,[1.08,1.07,.98]);
  }
 }
 // Local 3D leaves for the cottage borders. One continuous vertex batch,
 // with open negative space near the ground rather than solid green lumps.
 function shrub(x,z,rx,rz,height,seed,palette){
  for(let i=0;i<54;i++){
   const a=i*2.399963+seed*.19,t=(i+.5)/54,q=Math.sqrt(t),r=.28+.72*q;
   const cx=x+Math.cos(a)*rx*r,cz=z+Math.sin(a)*rz*r;
   const jitter=.8+.20*Math.sin(seed+i*2.43);
   const tier=[.78,1,.91,.62][(i+seed)%4];
   const y=1.66+(height-1.66)*(.22+.78*Math.sqrt(1-t))*jitter*tier;
   const dir=a+(i%5-2)*.13,ux=Math.cos(dir),uz=Math.sin(dir),w=1.5+(i*7+seed)%8*.145;
   const len=2.0+w*(.86+(i%4)*.10);
   const tip=.34+(.26*Math.sin(i*1.337)),edge=i%3===0?.60:.81;
   const f=(r,offset,h)=>V(cx+ux*r-uz*offset,y+h,cz+uz*r+ux*offset);
   const root=f(-len*.35,0,-.45),mid=f(len*.40,0,.89),end=f(len,0,tip);
   const l=f(len*.04,-w*.72,.13),rgt=f(len*.10,w*.63,-.04);
   const ll=f(len*edge,-w*.52,.45),rr=f(len*.75,w*.53,.40);
   const ink=palette[(i+seed)%palette.length];
   tri(root,l,mid,ink,[.76,.88,1.07]);tri(root,mid,rgt,ink,[.76,1.07,.94]);
   tri(l,ll,mid,ink,[.86,1.03,1.13]);tri(mid,rr,rgt,ink,[1.13,.99,.87]);
   tri(ll,end,mid,ink,[1.03,1.16,1.13]);tri(mid,end,rr,ink,[1.13,1.16,.99]);
  }
 }
 function finish(){
  if(!position.length)return null;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(position,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(color,3));
  geo.computeVertexNormals();
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.91,emissive:'#4a5732',emissiveIntensity:.12}));
  mesh.name='Playable meadow: cupped petals and folded leaf blades';mesh.receiveShadow=true;
  scene.add(mesh);
  return mesh;
 }
 return {flower,tuft,cover,shrub,trailFan,finish};
}

// The playable garden uses world-space stems, curved petals and visitors,
// not camera-facing pixel cards. Fixed meshes are reused across turns/cameras.
export function makeGardenLifeMesh(T,scene,W,H){
 const group=new T.Group();group.name='live-garden-detail';scene.add(group);
 const matte=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const plantCache=new Map(),flyCache=new Map();
 function baker(){
  const vertices=[],normals=[],colours=[];
  const pose=new T.Object3D(),ink=new T.Color();
  function piece(g,xyz,size,tint,yaw=0,tilt=0,pitch=0){
   const shape=g.index?g.toNonIndexed():g;
   pose.position.set(...xyz);pose.scale.set(...size);pose.rotation.set(pitch,yaw,tilt);pose.updateMatrix();shape.applyMatrix4(pose.matrix);
   ink.set(tint);vertices.push(...shape.attributes.position.array);normals.push(...shape.attributes.normal.array);
   for(let i=0;i<shape.attributes.position.count;i++)colours.push(ink.r,ink.g,ink.b);
   shape.dispose();if(shape!==g)g.dispose();
  }
  const oval=(xyz,size,tint,yaw=0,tilt=0,pitch=0)=>piece(new T.SphereGeometry(1,12,8),xyz,size,tint,yaw,tilt,pitch);
  const stem=(x,h,z,rad,tint,tilt=0)=>piece(new T.CylinderGeometry(rad*.62,rad,1,8,1),[x,h/2,z],[1,h,1],tint,0,tilt);
  function mesh(){
   const g=new T.BufferGeometry();
   for(const [key,data] of [['position',vertices],['normal',normals],['color',colours]])g.setAttribute(key,new T.Float32BufferAttribute(data,3));
   g.computeBoundingSphere();const m=new T.Mesh(g,matte);m.receiveShadow=true;m.raycast=()=>{};return m;
  }
  return {oval,stem,mesh};
 }
 function bloom(f){
  const b=baker(),i=f.species,stemTone='#547b49',h=[15,21,18,13,17,22][i];
  const flowers=i===3?[[-3.6,h-2,1],[3.2,h+1,-1.9],[.6,h+4,2.2]]:[[0,h,0]];
  b.oval([0,.30,0],[3.2,.35,2.25],'#765b3c');
  b.stem(0,h,0,.67,stemTone);
  for(let j=0;j<(i===1?4:3);j++){
   const a=i*.67+j*2.20,y=3+j*h*.17,c=Math.cos(a),s=Math.sin(a);
   b.oval([c*2.3,y+.65,s*2.3],[3.7,.40,1.12],j%2?'#698d51':'#72965a',-a,.24);
   b.oval([c*2.1,y+.94,s*2.1],[2.4,.12,.11],'#9cb779',-a,.21);
  }
  for(const [dx,y,dz] of flowers){
   if(dx||dz)b.stem(dx*.66,y-.7,dz*.66,.28,stemTone,dx*.026);
   const count=[10,8,5,5,12,6][i],petalLen=[2.4,2.7,2.5,1.45,2.1,3.2][i],radius=[3.4,3.2,2.9,1.65,2.8,3.0][i];
   for(let k=0;k<count;k++){
    const a=k*TAU/count+i*.33,c=Math.cos(a),s=Math.sin(a);
    b.oval([dx+c*radius,y+.28+(k%2)*.16,dz+s*radius],
     [petalLen,i===5?.58:.37,petalLen*(i===0?.42:.60)],k%4===3?f.shade:f.petal,-a,i===5?.33:.12);
    if(i===4)b.oval([dx+c*radius*.74,y+.67,dz+s*radius*.74],[1.48,.31,.65],f.petal,-a,.23);
   }
   b.oval([dx,y+.55,dz],[radius*.48,.85,radius*.48],f.center);
   for(let k=0;k<6;k++){
    const a=k*TAU/6;b.oval([dx+Math.cos(a)*radius*.29,y+1.21,dz+Math.sin(a)*radius*.29],[.32,.26,.32],i===2?'#a98cbe':'#f9dc86');
   }
  }
  return b.mesh();
 }
 function flier(kind){
  const root=new T.Group(),body=baker(),bird=kind==='bird',bee=kind==='bee';
  root.name='garden-visitor-'+kind;
  if(bird){
   body.oval([0,0,0],[2.35,1.8,3.0],'#9db1c0');
   body.oval([0,-.53,1.48],[1.51,1.27,1.89],'#e2cdb7');
   body.oval([0,1.05,2.10],[1.41,1.42,1.40],'#748eaa');
   body.oval([0,.94,3.58],[.67,.43,1.1],'#c49c59');
   body.oval([0,-.10,-3.05],[1.28,.43,2.11],'#627f95',0,0,.22);
   for(const side of [-1,1])body.oval([side*1.10,1.38,2.76],[.25,.34,.29],'#313d43');
  }else{
   body.oval([0,0,.08],[bee?1.44:.60,bee?1.43:.58,bee?2.5:2.0],bee?'#e8ae49':'#745138');
   if(bee)for(const z of [-1.15,.39])body.oval([0,0,z],[1.46,1.40,.34],'#664934');
   body.oval([0,.13,bee?1.95:1.55],[bee?.98:.64,.83,.91],'#634935');
   for(const side of [-1,1])body.oval([side*.48,.74,2.24],[.18,.12,.57],'#543d2e',side*.31);
  }
  root.add(body.mesh());
  const wings=[];
  for(const side of [-1,1]){
   const b=baker(),pivot=new T.Group();pivot.position.x=side*(bird?1.5:bee?.85:.32);
   if(bird){
    for(let j=0;j<5;j++)b.oval([side*(1.04+j*.62),-.14-j*.045,-.8-j*.41],[1.43,.24,.79],
     ['#87a0b1','#7191a7','#7b94a8'][j%3],side*-.28);
    b.oval([side*1.76,.07,.28],[2.0,.32,1.31],'#a7b9c3',side*-.31);
   }else if(bee){
    for(const z of [-.65,.65])b.oval([side*1.53,.13,z],[1.87,.10,.77],'#e5eee4',side*z*.44);
   }else{
    b.oval([side*1.68,0,.68],[2.14,.14,1.93],'#bd8756',side*.38);
    b.oval([side*1.73,.09,.76],[1.92,.10,1.73],'#f3c67e',side*.38);
    b.oval([side*1.47,-.01,-1.49],[1.78,.13,1.29],'#dc986e',side*-.37);
    b.oval([side*2.63,.17,.98],[.43,.075,.41],'#fff0ce');
    b.oval([side*1.88,.15,-1.78],[.28,.075,.38],'#753f42');
   }
   pivot.add(b.mesh());root.add(pivot);wings.push({pivot,side});
  }
  group.add(root);
  return {root,wings};
 }
 function sync(flowers,visitor,clock,weather,moving){
  const seen=new Set();
  for(const f of flowers){
   if(!Number.isInteger(f.species)||f.species<0||f.species>5||seen.has(f.species))continue;
   seen.add(f.species);
   if(!plantCache.has(f.species)){
    const plant=bloom(f);plant.name='earned-flower-'+f.species;group.add(plant);plantCache.set(f.species,plant);
   }
   const plant=plantCache.get(f.species);
   plant.visible=true;plant.position.set(f.x-W/2,1.65,f.y-H/2);plant.rotation.y=f.species*.73;
   plant.rotation.z=moving?Math.sin(clock*.002+f.species)* (weather==='breeze'?.087:.037):0;
  }
  for(const [i,plant] of plantCache)if(!seen.has(i))plant.visible=false;
  for(const f of flyCache.values())f.root.visible=false;
  if(!visitor||!['bird','bee','butterfly'].includes(visitor.kind))return;
  if(!flyCache.has(visitor.kind))flyCache.set(visitor.kind,flier(visitor.kind));
  const {root,wings}=flyCache.get(visitor.kind),wave=moving?(visitor.wing||0):0;
  root.visible=true;root.position.set(visitor.x-W/2,29+wave*.42,visitor.y+25-H/2);
  root.rotation.y=visitor.dir<0?-Math.PI/2:Math.PI/2;
  for(const {side,pivot} of wings)pivot.rotation.z=side*(.21+wave*(visitor.kind==='bee'?.53:.75));
 }
 return {group,sync};
}
