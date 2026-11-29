import test from 'node:test';import assert from 'node:assert/strict';import{umbrellaPose,umbrellaTop,umbrellaShape,umbrellaGroundCovers}from'../rain-geometry.js';import{umbrellaClothProfile}from'../lounge-art.js';import{createRainSystem,firstRainHit}from'../rain-system.js';
test('smooth canopy profile stays on the shared rain envelope through all poses',()=>{
 for(const kind of ['player','teacher'])for(const facing of ['front','back','left','right'])for(const opening of [.1,.25,.5,.75,1]){
  const actor={x:300,y:350,kind,facing},u=umbrellaPose(actor,opening),ridge=umbrellaClothProfile(kind),bands=umbrellaShape(kind).bands;
  assert.equal(ridge.length,bands.length+1);
  assert.equal(ridge.at(-1)[0],bands.at(-1)[0]/2);
  for(const sign of [-1,1])for(let i=1;i<ridge.length;i++){
   const [r,y]=ridge[i],x=u.x+sign*(r-.1)*opening,impact=umbrellaTop(u,x);
   assert.equal(firstRainHit(x,-24,350,350,[],[u]).y,impact);
   assert.ok(Math.abs(impact-u.y-y)<=bands[i-1][2],`${kind}/${facing}/${opening}/${x}`);
  }
 }
});
test('domes bulge above triangular chords and teacher has five curved petal lobes',()=>{const player=umbrellaPose({x:0,y:0}),teacher=umbrellaPose({x:0,y:0,kind:'teacher'});assert.ok(umbrellaTop(player,player.x+20)<-74);assert.ok(umbrellaTop(teacher,teacher.x+20)<-76);assert.equal(umbrellaShape('teacher').hem.length,10);assert.notEqual(umbrellaTop(player,player.x),umbrellaTop(teacher,teacher.x));assert.equal(umbrellaTop({...teacher,opening:0},teacher.x),Infinity);});
test('real actor identity survives sampling and neither round canopy leaks rain locally',()=>{const rain=createRainSystem({seed:4});let impacts=0;for(let t=0;t<18000;t+=16){const actors=[{x:450+(t%4000)/80,y:345,kind:'player'},{x:650,y:340,kind:'teacher'}],f=rain.sample(t,'rain',actors);if(t>2000)assert.deepEqual(f.umbrellas.map(u=>u.canopyKind),['player','teacher']);for(const hit of f.contacts)assert.ok(!f.umbrellas.some(u=>umbrellaGroundCovers(u,hit.x,hit.y)&&umbrellaTop(u,hit.x)<=hit.y));impacts+=f.drops.filter(d=>d.surface==='umbrella'&&d.phase==='impact').length;}assert.ok(impacts>0);const u=umbrellaPose({x:460,y:425},1);assert.ok(Number.isFinite(umbrellaTop(u,477)));assert.ok(umbrellaGroundCovers(u,477,434));});
