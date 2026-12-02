import test from 'node:test';
import assert from 'node:assert/strict';
import {createHeroStrapIdle,strapFrameAt,strapHoldMs,strapDuration} from '../target-hero-idle-action.js';

test('an uninterrupted wait plays one complete strap gesture then cools down',()=>{
 const idle=createHeroStrapIdle({delay:1500,cooldown:2500});
 const opts={eligible:true,heading:1};
 for(let t=0;t<1500;t+=200)assert.equal(idle.sample(t,opts),null);
 let time=1500;
 for(let i=0;i<strapHoldMs.length;i++){
  assert.deepEqual(idle.sample(time,opts),{key:'strap:'+i,action:'strap',frame:i,heading:1});
  time+=strapHoldMs[i];
 }
 assert.equal(time,1500+strapDuration);
 assert.equal(idle.sample(time,opts),null);
 assert.equal(idle.sample(time+100,opts),null);
});
test('navigation, wrong heading, hidden tab, and reduced-motion immediately stop the whole action',()=>{
 const idle=createHeroStrapIdle({delay:3,maxTick:500});
 const opts={eligible:true,heading:1};
 idle.sample(0,opts);assert.equal(idle.sample(5,opts).frame,0);
 assert.equal(idle.sample(6,{eligible:false,heading:1}),null);
 assert.equal(idle.sample(7,opts),null);
 assert.equal(idle.sample(9,{eligible:true,heading:6}),null);
 assert.equal(idle.sample(10,opts),null);
 assert.equal(idle.sample(1010,opts),null);
 assert.equal(strapFrameAt(-1),-1);assert.equal(strapFrameAt(strapDuration),-1);
});

test('all six registered strap cels share the exact standing origin, size and foot pivot',async()=>{
 const {heroStrapAuthored:atlas}=await import('../target-authored-hero-strap.js');
 const {validateFrames}=await import('../../art/next/actor-sprites.mjs');
 const bytes=Buffer.from(atlas.source.split(',')[1],'base64');
 validateFrames('hero strap',atlas.frames,6,[bytes.readUInt32BE(16),bytes.readUInt32BE(20)]);
 assert.deepEqual(atlas.frames.map(f=>[...f.rect.slice(1),f.foot]),Array(6).fill([0,152,169,76]));
});

test('a movement request during the grip displays held, release and settle cels before handing back input',()=>{
 const idle=createHeroStrapIdle({delay:0});
 idle.sample(0,{eligible:true,heading:1});
 assert.equal(idle.sample(560,{eligible:true,heading:1}).frame,3);
 const release=(time,requested=true)=>idle.recover(time,{requested});
 assert.deepEqual(release(570),{key:'strap:3',action:'strap',frame:3,heading:1,releasing:true});
 assert.equal(release(610).frame,3);
 assert.equal(release(620).frame,4);
 // A second route or a key release must not restart/shorten recovery.
 assert.equal(release(680,false).frame,4);
 assert.equal(release(710).frame,5);
 assert.equal(release(767).frame,5);
 assert.equal(release(768),null);
 assert.equal(idle.active(),false);
});

test('interruption on reach reverses the existing cels and reduced motion goes immediately',()=>{
 const idle=createHeroStrapIdle({delay:0});
 idle.sample(0,{eligible:true,heading:1});
 assert.equal(idle.sample(380,{eligible:true,heading:1}).frame,2);
 assert.equal(idle.recover(400,{requested:true}).frame,2);
 assert.equal(idle.recover(550,{requested:true}).frame,1); // skipped render can't skip the next visual cel
 assert.equal(idle.recover(610,{requested:true}).frame,0);
 assert.equal(idle.recover(620,{requested:true,snap:true}),null);
 assert.equal(idle.active(),false);
});

test('after a suspended tick, obsolete holding artwork does not block fresh movement',()=>{
 const idle=createHeroStrapIdle({delay:0});
 idle.sample(0,{eligible:true,heading:1});
 idle.sample(560,{eligible:true,heading:1});
 assert.equal(idle.recover(1500,{requested:true}),null);
 assert.equal(idle.active(),false);
});

test('procedure fades to exact still pixels before entering and stays neutral after settling',()=>{
 const idle=createHeroStrapIdle(),opts={eligible:true,heading:1};
 for(let t=0;t<=3600;t+=200)idle.sample(t,opts);
 assert.ok(idle.proceduralWeight(3600)>0&&idle.proceduralWeight(3600)<1);
 assert.equal(idle.proceduralWeight(3850),0);
 idle.sample(3950,opts);assert.equal(idle.proceduralWeight(3950),0);
 for(let t=4050;t<=5150;t+=100)idle.sample(t,opts);
 assert.equal(idle.proceduralWeight(5300),0);
 assert.ok(idle.proceduralWeight(5400)>0&&idle.proceduralWeight(5400)<1);
});

test('only the left forearm, hand and strap silhouette changes; 0/5 exactly match the current SE standing cel',async()=>{
 const {heroStrapAuthored}=await import('../target-authored-hero-strap.js');
 const {heroAuthored}=await import('../target-authored-actor-assets.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const pixels=source=>decodePng(Buffer.from(source.split(',')[1],'base64'));
 const base=pixels(heroAuthored.source),actual=pixels(heroStrapAuthored.source);
 const frame=heroAuthored.frames[1], [sx,sy,w,h]=frame.rect;
 const mask=[[61,95],[65,92],[72,91],[74,88],[80,88],[85,90],[91,96],[94,102],[92,110],[91,116],[87,123],[83,127],[78,131],[72,131],[67,127],[65,123],[59,118],[58,112],[58,104]];
 const residue=[[74,95],[84,95],[88,97],[91,102],[93,109],[93,116],[91,122],[88,128],[85,131],[81,132],[75,132],[67,130],[64,126],[62,123],[66,119],[72,120],[78,119],[83,116],[85,109],[82,105],[78,106],[75,104]];
 const elbowArc=[[51,102],[57,93],[80,93],[93,98],[93,124],[80,130],[60,130],[51,123]];
 const admitted=(mask,x,y)=>{let hit=false;for(let i=0,j=mask.length-1;i<mask.length;j=i++){const [a,b]=mask[j],[c,d]=mask[i];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;};
 for(const [i,{rect:[ax,ay,aw,ah],foot}] of heroStrapAuthored.frames.entries()){
  let moves=0;
  for(let y=0;y<ah;y++)for(let x=0;x<aw;x++){
   const bx=x-foot+frame.foot,by=y-ah+h,b=(base.width*(sy+by)+sx+bx)*4;
   const a=(actual.width*(ay+y)+ax+x)*4;
   const v=bx>=0&&bx<w&&by>=0&&by<h?base.pixels.subarray(b,b+4):Buffer.alloc(4);
   if(actual.pixels.subarray(a,a+4).equals(v))continue;
   assert.ok(i!==0&&i!==5&&(admitted(mask,x+.5,y+.5)||admitted(residue,x+.5,y+.5)||admitted(elbowArc,x+.5,y+.5)),`protected pixel changed at ${i}:${x},${y}`);
   moves++;
  }
  assert.ok(i===0||i===5?moves===0:moves>500,`cel ${i} must show the actual gesture`);
 }
});

test('independent east artwork keeps facing through grip and recovery and does not arm unsupported facings',()=>{
 const c=createHeroStrapIdle({delay:10,supportsHeading:h=>h===1||h===2});
 assert.equal(c.sample(0,{heading:4,eligible:true}),null);
 assert.equal(c.sample(500,{heading:4,eligible:true}),null);
 c.sample(510,{heading:2,eligible:true});
 assert.equal(c.sample(520,{heading:2,eligible:true}).heading,2);
 const grip=c.sample(1060,{heading:2,eligible:true});assert.equal(grip.frame,3);assert.equal(grip.heading,2);
 const recovery=c.recover(1100,{requested:true});assert.equal(recovery.heading,2);assert.ok(recovery.releasing);
 c.reset();
 c.sample(1300,{heading:2,eligible:true});
 assert.equal(c.sample(1311,{heading:1,eligible:true}),null);
 assert.equal(c.sample(1322,{heading:1,eligible:true}).heading,1);
});

test('admitted directional artwork shares action timing without turn-in-place or mismatched frame owners',()=>{
 for(let h=0;h<8;h++){
  const c=createHeroStrapIdle({delay:10,supportsHeading:i=>i>=0&&i<8});
  c.sample(100,{heading:h,eligible:true});
  assert.equal(c.sample(110,{heading:h,eligible:true}).heading,h);
  const grip=c.sample(655,{heading:h,eligible:true});
  assert.equal(grip.frame,3);assert.equal(grip.heading,h);
  const recovery=c.recover(660,{requested:true});assert.equal(recovery.heading,h);
 }
});

test('SE reach does not dip backwards, and release advances through a mid-height wrist',async()=>{
 const {heroStrapAuthored}=await import('../target-authored-hero-strap.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const a=decodePng(Buffer.from(heroStrapAuthored.source.split(',')[1],'base64'));
 // Near-side hand only: chest rectangular support excludes the other hand
 // and face; the warm threshold ignores the sleeve and strap darks.
 const skinCenterY=heroStrapAuthored.frames.map(({rect:[sx,sy]})=>{
  let sum=0,count=0;
  for(let y=89;y<=118;y++)for(let x=65;x<97;x++){
   const at=((sy+y)*a.width+sx+x)*4,[r,g,b,alpha]=a.pixels.subarray(at,at+4);
   if(alpha<240||r<162||g<86||b<52||r-g<40||r-b<70||g-b<15)continue;
   count++;sum+=y;
  }
  assert.ok(count>130&&count<200);
  return sum/count;
 });
 const [rest,reach,lift,grip,release,settle]=skinCenterY;
 assert.ok(rest>reach&&reach>lift&&lift>grip,JSON.stringify(skinCenterY));
 assert.ok(grip<release&&release<settle,JSON.stringify(skinCenterY));
 assert.ok(Math.max(...skinCenterY.slice(1).map((y,i)=>Math.abs(y-skinCenterY[i])))<6.5,JSON.stringify(skinCenterY));
});

test('NW active wrist edge has no detached paint islands and belongs to the single connected forearm',async()=>{
 const {heroStrapByFacing}=await import('../target-authored-hero-strap.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const asset=heroStrapByFacing[5],a=decodePng(Buffer.from(asset.source.split(',')[1],'base64'));
 for(const c of [1,2,3,4]){
  const [sx,sy,w,h]=asset.frames[c].rect;
  const alpha=(x,y)=>a.pixels[((sy+y)*a.width+sx+x)*4+3];
  for(const th of [5,80,180,230]){
   const visited=new Uint8Array(w*h),queue=[[54,113]];visited[113*w+54]=1;
   for(let i=0;i<queue.length;i++){
    const [x,y]=queue[i];
    for(let b=y-1;b<=y+1;b++)for(let d=x-1;d<=x+1;d++){
     if(d<0||b<0||d>=w||b>=h||visited[b*w+d]||alpha(d,b)<th)continue;
     visited[b*w+d]=1;queue.push([d,b]);
    }
   }
   for(let y=92;y<=117;y++)for(let x=32;x<=42;x++){
    if(alpha(x,y)>=th)assert.ok(visited[y*w+x],`detached c${c} alpha>=${th} at ${x},${y}`);
   }
  }
 }
});

test('NW moving forearm cannot reveal the scene through the underlying jacket',async()=>{
 const {heroStrapByFacing}=await import('../target-authored-hero-strap.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const asset=heroStrapByFacing[5],a=decodePng(Buffer.from(asset.source.split(',')[1],'base64'));
 const alpha=(c,x,y)=>a.pixels[(y*a.width+asset.frames[c].rect[0]+x)*4+3];
 // The slit was inside the unchanged jacket/case occlusion, not part of
 // the articulated outer elbow gap: these same coordinates are opaque at rest.
 for(let y=101;y<=120;y++)for(let x=66;x<=68;x++){
  if(alpha(0,x,y)<205)continue;
  for(const f of [1,2,3,4])assert.ok(alpha(f,x,y)>=32,`cutout in solid vest at cel ${f}:${x},${y}`);
 }
 for(let y=101;y<=120;y++)for(let x=66;x<=68;x++)assert.equal(alpha(5,x,y),alpha(0,x,y));
});

test('NE has a solid bodice between the body and lifted forearm, not a background slit',async()=>{
 const {heroStrapByFacing}=await import('../target-authored-hero-strap.js');
 const {heroCleanBodyByFacing}=await import('../target-hero-carry-preview-art.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const read=a=>decodePng(Buffer.from(a.source.split(',')[1],'base64'));
 const a=read(heroStrapByFacing[3]),body=read(heroCleanBodyByFacing[3]);
 const alpha=(s,f,x,y)=>s.pixels[(y*s.width+152*f+x)*4+3];
 for(let y=95;y<=116;y++){
  // The same body column is opaque at neutral. The sleeve can move on
  // either side without exposing the town or room within this opaque torso.
  assert.ok(alpha(a,0,91,y)>=230);
  assert.equal(alpha(a,5,91,y),alpha(a,0,91,y));
  for(const f of [1,2,3,4]){
   assert.ok(alpha(a,f,91,y)>=230,`NE cel ${f} opens bodice at ${y}`);
   assert.ok(alpha(body,f,91,y)>=230,`NE cel ${f} bodice wasn't filled on the actor layer`);
  }
 }
});

test('touch takes over at the byte-exact neutral endpoints without an extra frame hold',()=>{
 const idle=createHeroStrapIdle({delay:0,cooldown:3000}),opts={heading:1,eligible:true};
 for(const [time,expected] of [[0,0],[strapDuration-120,5]]){
  idle.reset();idle.sample(0,opts);
  if(time>500)idle.sample(500,opts);
  assert.equal(idle.sample(time,opts)?.frame,expected);
  assert.equal(idle.recover(time+8,{requested:true}),null);
  assert.equal(idle.active(),false);
  assert.equal(idle.sample(time+16,opts),null);
 }
});

test('SE cuff swings out through reach and grip, then stays connected as it releases',async()=>{
 const {heroStrapAuthored:asset}=await import('../target-authored-hero-strap.js');
 const {decodePng}=await import('../../art/next/scene-png.mjs');
 const a=decodePng(Buffer.from(asset.source.split(',')[1],'base64'));
 const cuff=asset.frames.map(({rect:[sx,sy]})=>{
  let mass=0,sum=0;
  for(let y=95;y<124;y++)for(let x=53;x<78;x++){
   const p=((sy+y)*a.width+sx+x)*4,[r,g,b,alpha]=a.pixels.subarray(p,p+4);
   if(alpha>=240&&r>=172&&g>=155&&b>=124&&r-g<=45){mass++;sum+=x;}
  }
  assert.ok(mass>120,'the cream sleeve does not disappear between motions');
  return sum/mass;
 });
 const [rest,reach,lift,grip,release,end]=cuff;
 assert.ok(reach<rest-5&&lift<=reach&&grip<rest-7&&release>grip+3&&release<rest);
 assert.equal(end,rest);
});
